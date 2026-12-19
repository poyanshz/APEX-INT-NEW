const CACHE = "apexint-v4";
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
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  const staleSafe = url.pathname.endsWith(".webp") || url.pathname.endsWith(".png")
    || url.pathname.endsWith(".woff2") || url.pathname.endsWith(".jpg");
  if (staleSafe) {
    e.respondWith(
      caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      }))
    );
    return;
  }
  e.respondWith(
    fetch(e.request).then((res) => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || caches.match("./")))
  );
});
