// Sankalp Career Academy — Lightweight PWA Service Worker
// Caches the app shell for fast repeat loads and offline resilience on GitHub Pages.
const SCA_CACHE = "sankalp-shell-v4";
const SHELL_ASSETS = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SCA_CACHE).then((cache) => cache.addAll(SHELL_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== SCA_CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = req.url || "";
  // Never cache live Apps Script backend, Drive APIs, or external payment/WhatsApp requests
  if (
    url.includes("script.google.com") ||
    url.includes("script.googleusercontent.com") ||
    url.includes("drive.google.com") ||
    url.includes("googleapis.com") ||
    url.includes("wa.me") ||
    url.includes("api.qrserver.com")
  ) {
    return;
  }
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && req.url.startsWith(self.location.origin)) {
          const clone = res.clone();
          caches.open(SCA_CACHE).then((cache) => cache.put(req, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match("./index.html")))
  );
});