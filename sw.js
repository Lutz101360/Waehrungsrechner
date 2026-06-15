const CACHE_NAME = 'eurdkk-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // API-Aufrufe: Netzwerk zuerst, sonst nichts cachen (App regelt das selbst per localStorage)
  if(url.hostname === 'api.frankfurter.app'){
    event.respondWith(
      fetch(event.request).catch(() => new Response('{}', {headers:{'Content-Type':'application/json'}}))
    );
    return;
  }

  // App-Shell: Cache zuerst
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
