<script lang="ts">
  let { date }: { date: string } = $props();

  const label = $derived(
    new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    }),
  );
</script>

<time datetime={date} class="text-small text-mist">{label}</time>
