// BOUNCEYARD – Seite und Code zuerst aus dem Netz (neue Version sofort da), Bilder/Musik zuerst aus dem Speicher
const C = 'bounceyard-v61';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.indexOf('bounceyard') === 0 && k !== C).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const page = e.request.mode === 'navigate' || /\.(html|json)$/.test(new URL(e.request.url).pathname);
  e.respondWith(caches.open(C).then(async (c) => {
    const net = () => fetch(e.request).then((r) => { if (r && r.ok && r.status === 200) c.put(e.request, r.clone()); return r; });
    if (page) return net().catch(() => c.match(e.request, { ignoreSearch: true }));
    const hit = await c.match(e.request); return hit || net();
  }));
});
