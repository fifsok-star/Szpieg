const KOD = 'szpieg-kod-1', OBR = 'szpieg-obrazki-1';
const PLIKI = ['./', 'css/style.css', 'js/app.js', 'js/hasla.js', 'js/pytania.js', 'js/szukaj.js', 'js/silnik.js', 'js/siec.js', 'js/pokoj.js', 'js/karta.js', 'js/dzwiek.js', 'lib/qrcode.mjs', 'lib/peerjs.min.js', 'manifest.webmanifest', 'ikony/rewers.svg', 'ikony/ikona-192.png',
  'fonty/shrikhand-latin-400-normal.woff2', 'fonty/shrikhand-latin-ext-400-normal.woff2', 'fonty/rubik-latin-wght-normal.woff2', 'fonty/rubik-latin-ext-wght-normal.woff2'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(KOD).then(c => c.addAll(PLIKI))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('szpieg-') && x !== KOD && x !== OBR).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener('message', e => { if (Array.isArray(e.data)) e.waitUntil(caches.open(OBR).then(async c => { for (const u of e.data) if (!await c.match(u)) await c.add(u).catch(() => {}); })); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/wideo/')) return; // film prosto z sieci
  if (/\/(img|fonty)\//.test(u.pathname)) { // stałe pliki: najpierw pamięć
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(o => { if (o.ok) { const k = o.clone(); caches.open(OBR).then(c => c.put(e.request, k)); } return o; })));
  } else { // kod: najpierw sieć, żeby aktualizacje wchodziły od razu
    e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(o => { if (o.ok) { const k = o.clone(); caches.open(KOD).then(c => c.put(u.search ? u.origin + u.pathname : e.request, k)); } return o; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
  }
});
