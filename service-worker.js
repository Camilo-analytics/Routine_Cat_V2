const CACHE_NAME = 'gymcat-cockpit-v2';
const APP_ASSETS = ['./','./index.html','./manifest.json','./gymcat-icon-180-v6.png','./gymcat-icon-192-v6.png','./gymcat-icon-512-v6.png','./gymcat-icon-192-v1.png','./gymcat-icon-192-v1.png','./gymcat-emblem-64.png'];
self.addEventListener('install', event => { event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_ASSETS))); self.skipWaiting(); });
self.addEventListener('activate', event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))); self.clients.claim(); });
self.addEventListener('fetch', event => { if (event.request.method !== 'GET') return; event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).catch(() => caches.match('./index.html')))); });
