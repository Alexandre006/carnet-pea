/* Carnet Speedway 5 — fonctionne hors ligne. Réseau d'abord (nouvelle version dès qu'elle existe), sinon copie locale. */
const CACHE = 'carnet-speedway5-v6';
const SHELL = ['./', './index.html', './guides.js', './plans.js', './viewer3d.js', './lib/three.module.min.js', './lib/OrbitControls.js', './lib/RoomEnvironment.js', './lib/RoundedBoxGeometry.js', './manifest.webmanifest', './icons/apple-touch-icon.png', './icons/icon-192.png', './icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('carnet-speedway5-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(fetch(req).then(res => {
    if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
});
