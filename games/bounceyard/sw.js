// Only own files below this game's scope. Other games share the same origin.
const PREFIX = 'bounceyard-';
const CACHE = PREFIX + 'v5';
const root = new URL(self.registration.scope);
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(k => /^bounceyard-v\d+$/.test(k) && k !== CACHE).map(k => caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || request.headers.has('Range') ||
      url.origin !== root.origin || !url.pathname.startsWith(root.pathname)) return;
  // Prefer new code when online; static art can be reused immediately.
  const art = /\.(png|woff2)$/.test(url.pathname);
  event.respondWith((async () => {
    const cache = await caches.open(CACHE).catch(() => null);
    const hit = cache && await cache.match(request).catch(() => null);
    if (hit && art) return hit;
    let response;
    try { response = await fetch(request); }
    catch (err) { if (hit) return hit; throw err; }
    if (hit && response.status >= 500) return hit;
    if (cache && response.status === 200 && !/\.(mp3|ogg|wav)$/.test(url.pathname)) {
      event.waitUntil(cache.put(request, response.clone()).catch(() => {}));
    }
    return response;
  })());
});
