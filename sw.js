/* Maç Defteri · internetsiz çalışma (service worker) · © 2026 ChefSoft
   Uygulama dosyaları ilk açılışta telefona kaydedilir; sonra hep telefondan açılır.
   İnternet varsa arka planda yeni sürüm indirilir, bir sonraki açılışta devreye girer. */
const CACHE = 'macdefteri-app-v1';
const FONTS = 'macdefteri-fonts-v1';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== FONTS).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Önce telefondaki kopya; aynı anda internetten yenisini çekip kaydet (sonraki açılış için). */
function fromCacheThenRefresh(e, key) {
  const refresh = fetch(e.request).then(res => {
    if (res && res.ok) caches.open(CACHE).then(c => c.put(key, res.clone()));
    return res;
  }).catch(() => null);
  e.waitUntil(refresh.then(() => {}));
  return caches.match(key, { ignoreSearch: true }).then(hit => hit || refresh.then(res => res || caches.match('./index.html')));
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin === location.origin) {
    if (req.mode === 'navigate') { e.respondWith(fromCacheThenRefresh(e, './index.html')); return; }
    e.respondWith(fromCacheThenRefresh(e, req));
    return;
  }

  /* Yazı tipleri (Google Fonts): bir kez indir, sonra hep telefondan. */
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(FONTS).then(c => c.match(req).then(hit => hit || fetch(req).then(res => {
      if (res && (res.ok || res.type === 'opaque')) c.put(req, res.clone());
      return res;
    }))));
  }
});