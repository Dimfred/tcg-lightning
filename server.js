import { createServer } from "node:http";
import { handler } from "./build/handler.js";

const SECURITY_HEADERS = {
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
  "X-Frame-Options": "SAMEORIGIN",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Content-Security-Policy":
    "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; font-src 'self'; frame-ancestors 'self';",
};

const STATIC_FILE = /\.(webp|png|jpg|jpeg|gif|ico|svg|woff2?|ttf|eot|css|js)$/;

const server = createServer((req, res) => {
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    res.setHeader(name, value);
  }
  if (STATIC_FILE.test(new URL(req.url ?? "/", "http://localhost").pathname)) {
    res.setHeader("Cache-Control", "public, max-age=604800");
  }
  handler(req, res, () => {
    res.statusCode = 404;
    res.end("Not Found");
  });
});

server.listen(Number(process.env.PORT ?? 3000), process.env.HOST ?? "0.0.0.0");
