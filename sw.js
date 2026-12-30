const CACHE = "apps-educativas-v1";
const CORE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/hub-180.png",
  "./icons/hub-512.png",
  "./sistema-solar/index.html",
  "./sistema-solar/styles.css",
  "./sistema-solar/app.js",
  "./sistema-solar/manifest.webmanifest",
  "./sistema-solar/icon-180.png",
  "./sistema-solar/icon-512.png",
  "./planeta-tierra/index.html",
  "./planeta-tierra/styles.css",
  "./planeta-tierra/app.js",
  "./planeta-tierra/geo.js",
  "./planeta-tierra/names.js",
  "./planeta-tierra/life.js",
  "./planeta-tierra/life-places.js",
  "./planeta-tierra/life-countries.js",
  "./planeta-tierra/life-more.js",
  "./planeta-tierra/manifest.webmanifest",
  "./planeta-tierra/icon-180.png",
  "./planeta-tierra/icon-512.png",
  "./tabla-periodica/index.html",
  "./tabla-periodica/styles.css",
  "./tabla-periodica/app.js",
  "./tabla-periodica/elements.js",
  "./tabla-periodica/en.js",
  "./tabla-periodica/manifest.webmanifest",
  "./tabla-periodica/icon-180.png",
  "./tabla-periodica/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((resp) => {
        if (resp && resp.status === 200) {
          const copy = resp.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return resp;
      });
    })
  );
});
