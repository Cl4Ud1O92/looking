// Service Worker PWA
const CACHE = 'salone-admin-v1';
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(cache => cache.addAll(['/']))
));
self.addEventListener('fetch', e => 
  caches.match(e.request).then(res => res || fetch(e.request))
);
