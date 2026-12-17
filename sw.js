const C = 'musikplayer-v7';
const FILES = ['./', 'index.html', 'horst.html', 'manifest.webmanifest', 'manifest-horst.webmanifest',
  'icon-192.png', 'icon-512.png', 'icon-horst-180.png', 'icon-horst-192.png', 'icon-horst-512.png'];
self.addEventListener('install', e => {
  // einzeln cachen: fehlt eine Datei im Repo, läuft der Rest trotzdem
  e.waitUntil(caches.open(C).then(c => Promise.allSettled(FILES.map(f => c.add(f)))));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))));
  self.clients.claim();
});
// Netzwerk zuerst (Updates kommen an), offline aus dem Cache
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); return r;
  }).catch(() => caches.match(e.request)));
});
