const CACHE_NAME = 'duw-lernen-v6';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './questions.js',
  './living-bg.js',
  './app.js',
  './manifest.webmanifest',
  './assets/app-icon.png',
  './assets/apple-touch-icon.png',
  './assets/coins.jpg',
  './assets/dice.jpg',
  './assets/cafe.jpg',
  './assets/grid-tiles.jpg',
  './assets/handwriting.jpg',
  './assets/atlas-globe.jpg',
  './assets/marbles.jpg',
  './assets/rain-window.jpg',
  './assets/study-books.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (event.request.url.endsWith('.mp4') || event.request.headers.has('range')) return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetchPromise = fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
