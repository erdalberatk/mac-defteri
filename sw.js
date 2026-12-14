/* Maç Defteri · internetsiz çalışma (service worker) · © 2026 ChefSoft
   Uygulama dosyaları ilk açılışta telefona kaydedilir; sonra hep telefondan açılır.
   Sayfa açılınca GitHub'a gerçekten sorulur (telefonun 10 dakikalık kopyasına değil); yeni sürüm varsa
   kaydedilir ve sayfada "Yeni sürüm hazır · Yenile" çıkar. */
const CACHE = 'macdefteri-app-v2';
const FONTS = 'macdefteri-fonts-v1';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', e => {
  /* cache:'reload' → tarayıcının 10 dakikalık kopyasını değil, sunucudaki son hali al */
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== FONTS).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Sayfa açılınca / öne gelince "check" der: sunucudaki uygulama sayfası telefondakinden farklıysa
   yenisini kaydet ve "update" diye cevap ver (sayfa "Yeni sürüm hazır · Yenile" gösterir). */
self.addEventListener('message', e => {
  if (!e.data || e.data.type !== 'check') return;
  const src = e.source;
  e.waitUntil((async () => {
    try {
      const res = await fetch('./index.html', { cache: 'no-cache', credentials: 'same-origin' });
      if (!res.ok) return;
      const c = await caches.open(CACHE);
      const old = await c.match('./index.html');
      const [a, b] = await Promise.all([old ? old.text() : null, res.clone().text()]);
      if (a === b) return;
      await c.put('./index.html', res.clone());
      await c.put('./', res.clone());
      if (a !== null && src) src.postMessage({ type: 'update' });
    } catch (err) { /* internet yok: telefondaki sürümle devam */ }
  })());
});

/* Önce telefondaki kopya; yoksa internetten al ve kaydet. */
function cacheFirst(e, key) {
  return caches.match(key, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(res => {
    if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(key, copy)); }
    return res;
  }).catch(() => caches.match('./index.html')));
}
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin === location.origin) {
    if (req.mode === 'navigate') { e.respondWith(cacheFirst(e, './index.html')); return; }
    if (url.pathname.endsWith('/sw.js')) return;
    e.respondWith(cacheFirst(e, req));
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
