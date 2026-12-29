// Ține aplicația în telefon: cu internet se ia varianta nouă, fără internet cea salvată.
// Orice fișier adăugat în public/ trebuie trecut aici (npm run check verifică lista).
const CACHE = 'vidra-1';
const FILES = [
  './', 'device.js', 'py.js', 'js.js', 'runner.js', 'skulpt.min.js', 'stdlib.js', 'fonts.css', 'manifest.webmanifest',
  'fonts/baloo-2-latin-wght-normal.woff2', 'fonts/baloo-2-latin-ext-wght-normal.woff2',
  'fonts/nunito-latin-wght-normal.woff2', 'fonts/nunito-latin-ext-wght-normal.woff2',
  'fonts/jetbrains-mono-latin-wght-normal.woff2', 'fonts/jetbrains-mono-latin-ext-wght-normal.woff2',
  'icons/180.png', 'icons/192.png', 'icons/512.png', 'icons/512-maskable.png',
  'licenses/skulpt.txt', 'licenses/fonturi.txt', 'licenses/capacitor.txt'
];
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('vidra-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), old = await c.match(r.mode === 'navigate' ? './' : r, { ignoreSearch: true });
    const net = fetch(r), fresh = net.then(async x => { if (x.ok && old) await c.put(r.mode === 'navigate' ? './' : r, x.clone()) }).catch(() => {});
    e.waitUntil(fresh);
    if (!old) return net;
    // rețea foarte lentă: după 3 secunde pornește varianta salvată
    return Promise.race([net.then(x => x.ok ? x : old, () => old), new Promise(ok => setTimeout(ok, 3000, old))]);
  })());
});
