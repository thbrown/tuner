// Bump VERSION whenever any file below changes, so installed copies update.
const PREFIX = "tuner-";
const VERSION = "2";
const CACHE = PREFIX + VERSION;
const FILES = [
  "./",
  "index.html",
  "style.css",
  "tuner.js",
  "meter.js",
  "frequency-bars.js",
  "notes.js",
  "app.js",
  "pwa.js",
  "manifest.webmanifest",
  "lib/sweetalert2.all.min.js",
  "lib/aubio.js",
  "lib/aubio.wasm",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) =>
        cache.addAll(FILES.map((url) => new Request(url, { cache: "reload" })))
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  // Other sites on the same github.io origin share this storage, so only
  // remove caches that belong to the tuner.
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(PREFIX) && key !== CACHE)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") {
    return;
  }
  event.respondWith(
    caches
      .open(CACHE)
      .then((cache) => cache.match(event.request, { ignoreSearch: true }))
      .then((cached) => cached || fetch(event.request))
  );
});
