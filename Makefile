.ONESHELL:
SHELL := /bin/bash
.PHONY: all help dev-staging dev-production build preview svelte-check check docker docker-build docker-push releases

all: help

################################################################################
# APP
init: ## install dependencies
	bun install

dev-staging: ## run the development server with the staging releases
	RELEASE_CHANNEL=staging bun run dev --host 0.0.0.0

dev-production: ## run the development server with the production releases
	RELEASE_CHANNEL=production bun run dev --host 0.0.0.0

build: ## build the Svelte project for production
	NODE_ENV=production bun run build

preview: build
	bun run preview

svelte-check: ## type check svelte + ts
	bunx svelte-kit sync
	bunx svelte-check --tsconfig ./tsconfig.json --fail-on-warnings

check: svelte-check build ## svelte-check + production build, run before every commit

create-images: ## create images
	scripts/create_conversion_image.sh

format: ## format code
	@bun run prettier --write "src/**/*.{svelte,ts,js}" --log-level silent
	@echo -n "fomatted"

trivy-fs: ## scan repo with trivy (HIGH, CRITICAL)
	trivy fs --scanners vuln,secret,misconfig --severity HIGH,CRITICAL --skip-dirs node_modules --skip-dirs build --skip-dirs releases .

trivy-license: ## list all dependency licenses with trivy (needs node_modules)
	trivy fs --scanners license --severity UNKNOWN,LOW,MEDIUM,HIGH,CRITICAL --skip-dirs build --skip-dirs releases .

trivy-img: ## scan docker image with trivy (HIGH, CRITICAL), other tag with TAG=...
	trivy image --scanners vuln,secret,misconfig --severity HIGH,CRITICAL $(IMAGE_NAME):$${TAG:-latest}

################################################################################
# DOCKER
PROJECT_NAME := tcg-lightning
CONTAINER_NAME := website
IMAGE_REGISTRY := registry.fugashu.dev
IMAGE_NAME := $(PROJECT_NAME)/$(CONTAINER_NAME)
RELEASE_DATE := $(shell date -u +'%Y-%m-%dT%H:%M:%SZ')
RELEASE_DATE_TAG := $(shell date -u +'%Y-%m-%dT%H-%M-%SZ')

UNAME := $(shell uname -s)
ifeq ($(UNAME),Darwin)
	DOCKER := docker-buildx
else
	DOCKER := docker buildx
endif

docker: docker-build docker-push ## build and push docker image

docker-build: ## Build the docker image, extra args with DOCKER_ARGS=...
	$(DOCKER) \
		build \
		$${DOCKER_ARGS} \
		--platform linux/amd64 \
		--build-arg BUILD_DATE=$(RELEASE_DATE) \
		-t $(IMAGE_NAME):$(RELEASE_DATE_TAG) \
		-t $(IMAGE_NAME):latest \
		-t $(IMAGE_REGISTRY)/$(IMAGE_NAME):$(RELEASE_DATE_TAG) \
		-t $(IMAGE_REGISTRY)/$(IMAGE_NAME):latest \
		.

docker-push: ## push docker image to registry
	docker image push $(IMAGE_REGISTRY)/$(IMAGE_NAME):latest \
		&& docker image push $(IMAGE_REGISTRY)/$(IMAGE_NAME):$(RELEASE_DATE_TAG)

docker-run: ## run the docker container
	docker run --name tcg-lightning-website --rm tcg-lightning/website:latest

################################################################################
# RELEASE
release-production: ## publish latest production release from releases/ folder
	@echo "Finding latest release..."
	@VERSION=$$(ls -1 releases/ | grep -v '\-rc' | sed -n 's/.*tcg-lightning_\([0-9]*\.[0-9]*\.[0-9]*\).*/\1/p' | sort -V | uniq | tail -n1); \
	if [ -z "$$VERSION" ]; then \
		echo "Error: No releases found in releases/ folder"; \
		exit 1; \
	fi; \
	echo "Latest version: $$VERSION"; \
	echo ""; \
	echo "Files to publish:"; \
	ls -lh releases/ | grep "$$VERSION" | grep -v '\-rc'; \
	echo ""; \
	read -p "Publish release v$$VERSION? [y/N] " -n 1 -r; \
	echo ""; \
	if [[ $$REPLY =~ ^[Yy]$$ ]]; then \
		NOTES_FILE="notes/$$VERSION.md"; \
		if [ ! -f "$$NOTES_FILE" ]; then \
			echo "Error: No notes file found at $$NOTES_FILE"; \
			echo "Please create release notes before publishing."; \
			exit 1; \
		fi; \
		echo "Publishing release v$$VERSION..."; \
		gh release create "v$$VERSION" $$(ls releases/*tcg-lightning_$${VERSION}* | grep -v '\-rc') \
			--title "v$$VERSION" \
			--notes-file "$$NOTES_FILE" \
			--latest; \
	else \
		echo "Release cancelled"; \
		exit 1; \
	fi
	$(MAKE) release-aur

release-staging: ## publish staging release TAG=vX.Y.Z-rc.N as prerelease (staging files from releases/, notes/X.Y.Z-rc.N.md if present)
	@set -euo pipefail
	if [ -z "$(TAG)" ]; then echo "TAG is required (vX.Y.Z-rc.N)"; exit 1; fi
	version="$(TAG:v%=%)"
	shopt -s nullglob
	files=(releases/*tcg-lightning-staging_$${version}_*)
	if [ $${#files[@]} -eq 0 ]; then echo "No staging files for $$version in releases/"; exit 1; fi
	notes=(--notes "")
	if [ -f "notes/$$version.md" ]; then notes=(--notes-file "notes/$$version.md"); fi
	ls -lh "$${files[@]}"
	gh release create "$(TAG)" "$${files[@]}" --title "$(TAG)" "$${notes[@]}" --prerelease
	$(MAKE) release-aur-staging TAG=$(TAG)

################################################################################
# AUR
release-aur: ## update AUR package with correct version and hash
	@set -e && \
	echo "Finding latest release..." && \
	VERSION=$$(ls -1 releases/ | sed -n 's/.*tcg-lightning_\([0-9]*\.[0-9]*\.[0-9]*\).*/\1/p' | sort -V | uniq | tail -n1) && \
	if [ -z "$$VERSION" ]; then echo "Error: No releases found in releases/ folder"; exit 1; fi && \
	DEB_FILE="releases/linux-tcg-lightning_$${VERSION}_amd64.deb" && \
	if [ ! -f "$$DEB_FILE" ]; then echo "Error: .deb file not found: $$DEB_FILE"; exit 1; fi && \
	echo "Updating AUR package for version $$VERSION" && \
	SHA256=$$(shasum -a 256 "$$DEB_FILE" | awk '{print $$1}') && \
	echo "SHA256: $$SHA256" && \
	sed -i.bak "s/^pkgver=.*/pkgver=$$VERSION/" aur-package/PKGBUILD && rm -f aur-package/PKGBUILD.bak && \
	sed -i.bak "s/^sha256sums=.*/sha256sums=('$$SHA256')/" aur-package/PKGBUILD && rm -f aur-package/PKGBUILD.bak && \
	echo "Generating .SRCINFO..." && \
	printf '%s\n' \
		"pkgbase = tcg-lightning-bin" \
		"	pkgdesc = Magic: The Gathering deck building app with Scryfall, EDHREC, Archidekt, Commander Spellbook support and AI-powered suggestions" \
		"	pkgver = $$VERSION" \
		"	pkgrel = 1" \
		"	url = https://github.com/Dimfred/tcg-lightning" \
		"	arch = x86_64" \
		"	license = custom" \
		"	depends = webkit2gtk-4.1" \
		"	depends = gtk3" \
		"	provides = tcg-lightning" \
		"	conflicts = tcg-lightning" \
		"	source = tcg-lightning-bin-$$VERSION.deb::https://github.com/Dimfred/tcg-lightning/releases/download/v$$VERSION/linux-tcg-lightning_$${VERSION}_amd64.deb" \
		"	sha256sums = $$SHA256" \
		"" \
		"pkgname = tcg-lightning-bin" > aur-package/.SRCINFO && \
	echo "Copying to AUR repo..." && \
	cp aur-package/PKGBUILD ../tcg-lightning-bin/PKGBUILD && \
	cp aur-package/.SRCINFO ../tcg-lightning-bin/.SRCINFO && \
	echo "Cleaning up build artifacts..." && \
	cd aur-package && rm -rf src/ pkg/ *.pkg.tar.zst *.deb && cd .. && \
	git add aur-package notes && \
	git commit -m "Bump to $$VERSION" && \
	echo "AUR package updated successfully!" && \
	echo "" && \
	echo "Committing to AUR repo..." && \
	cd ../tcg-lightning-bin && \
	git add PKGBUILD .SRCINFO && \
	git commit -m "Bump to $$VERSION" && \
	git push

release-aur-staging: ## update the AUR tcg-lightning-staging-bin package to TAG=vX.Y.Z-rc.N (debs from releases/)
	@set -euo pipefail
	if [ -z "$(TAG)" ]; then echo "TAG is required (vX.Y.Z-rc.N)"; exit 1; fi
	tag="$(TAG:v%=%)"
	aur=../tcg-lightning-staging-bin
	if [ ! -d "$$aur" ]; then git clone ssh://aur@aur.archlinux.org/tcg-lightning-staging-bin.git "$$aur"; fi
	x64=$$(shasum -a 256 "releases/linux-tcg-lightning-staging_$${tag}_amd64.deb" | awk '{print $$1}')
	arm=$$(shasum -a 256 "releases/linux-tcg-lightning-staging_$${tag}_arm64.deb" | awk '{print $$1}')
	for file in PKGBUILD .SRCINFO; do
		sed -e "s/@TAG@/$$tag/g" -e "s/@PKGVER@/$${tag//-/}/g" -e "s/@SHA256_X86_64@/$$x64/g" -e "s/@SHA256_AARCH64@/$$arm/g" \
			"aur-package-staging/$$file" > "$$aur/$$file"
	done
	git -C "$$aur" add PKGBUILD .SRCINFO
	git -C "$$aur" commit -m "Bump to $$tag"
	git -C "$$aur" push origin HEAD:master

################################################################################
# SEO
INDEXNOW_KEY := c2397d9d-ecfd-4ffa-8a1d-4938633d6f0c
INDEXNOW_HOST := tcg-lightning.com

indexnow: ## notify search engines of changed URLs via IndexNow
	@URLS=$$(git diff HEAD~1 --name-only | grep -E 'src/routes|static/sitemap' | \
		sed -n 's|src/routes/\(.*\)/+page\.svelte|/\1|p; s|src/routes/+page\.svelte|/|p' | \
		sort -u); \
	if git diff HEAD~1 --name-only | grep -q 'static/sitemap.xml'; then \
		URLS=$$(grep '<loc>' static/sitemap.xml | sed 's|.*<loc>https://$(INDEXNOW_HOST)||; s|</loc>||'); \
	fi; \
	if [ -z "$$URLS" ]; then \
		echo "No changed URLs to submit"; \
		exit 0; \
	fi; \
	URL_JSON=$$(echo "$$URLS" | awk '{printf "\"https://$(INDEXNOW_HOST)%s\",", $$0}' | sed 's/,$$//'); \
	echo "Submitting to IndexNow: $$URLS"; \
	curl -s -X POST "https://api.indexnow.org/indexnow" \
		-H "Content-Type: application/json" \
		-d "{\"host\":\"$(INDEXNOW_HOST)\",\"key\":\"$(INDEXNOW_KEY)\",\"keyLocation\":\"https://$(INDEXNOW_HOST)/$(INDEXNOW_KEY).txt\",\"urlList\":[$$URL_JSON]}" \
		&& echo "" && echo "IndexNow submitted"

################################################################################
# HELP
help: ## print this help
	@awk '/^##+$$/ { \
		getline; \
		if ($$0 ~ /^# /) { \
			gsub(/^# /, ""); \
			printf "\n\033[1;34m%s\033[0m\n", $$0; \
		} \
	} \
	/^[a-zA-Z0-9_-]+:.*?## / { \
		split($$0, a, ":.*?## "); \
		printf "  \033[32m%-28s\033[0m %s\n", a[1], a[2]; \
	}' $(MAKEFILE_LIST)
