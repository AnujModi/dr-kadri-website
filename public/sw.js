// Offline fallback only. Scripts, photos, and videos use the normal browser
// cache: the previous version rechecked every file on every visit and broke
// video seeking by trying to store partial (206) responses.
const CACHE_NAME = 'carrollton-perio-v3';
const OFFLINE_PAGE = '/';

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME)
    .then((cache) => cache.add(OFFLINE_PAGE))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys()
    .then((names) => Promise.all(names
      .filter((name) => name.startsWith('carrollton-perio-') && name !== CACHE_NAME)
      .map((name) => caches.delete(name))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  if (event.request.mode !== 'navigate') return;
  event.respondWith(fetch(event.request).catch(async () =>
    (await caches.match(OFFLINE_PAGE)) ?? Response.error()));
});
