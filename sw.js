const CACHE = "apexint-v3";
const ASSETS = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "assets/style.css",
  "assets/app.js",
  "assets/logo.webp",
  "assets/grain.png",
  "assets/ArchivoBlack-Regular.woff2",
  "assets/Vazirmatn-Regular.woff2",
  "assets/Vazirmatn-Medium.woff2",
  "assets/Vazirmatn-Bold.woff2",
  "assets/Vazirmatn-ExtraBold.woff2",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/apple-touch-icon.png",
  "assets/work-nfc.webp",
  "assets/work-visa.webp",
  "assets/work-web.webp",
  "assets/work-tap.webp",
  "assets/work-deal.webp",
  "assets/work-paris.webp",
  "assets/work-brainwash.webp",
  "assets/work-sevin.webp"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(e.request).then((res) => {
        if (res.ok && new URL(e.request.url).origin === self.location.origin) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      }).catch(() => caches.match("./"));
    })
  );
});
