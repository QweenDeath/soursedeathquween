// Service Worker للتخزين المؤقت (Cache) وتسريع تحميل الموقع

const CACHE_NAME = "bot-cache-v1";
const urlsToCache = [
  "/",
  "/index.html",
  "/style.css",
  "/manifest.json",
  "/images/logo.png",
  "/images/preview.png",
  "/images/security.png",
  "/images/ban.png",
  "/images/stats.png",
  "/images/custom.png"
];

// تثبيت الـ Service Worker وتخزين الملفات
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(urlsToCache);
    })
  );
});

// تشغيل الـ Service Worker
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      )
    )
  );
});

// اعتراض الطلبات وإظهار الملفات من الكاش
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});





