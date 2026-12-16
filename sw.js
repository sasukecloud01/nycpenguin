// Network first, so a new version always wins. The saved copy is only used when there is no connection.
const C = 'nyc-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => { const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  const fresh = r.mode === 'navigate' || /\/(index\.html)?$/.test(new URL(r.url).pathname);
  e.respondWith(fetch(r, fresh ? {cache: 'no-cache'} : {}).then((res) => { if (res.ok){ const c = res.clone(); caches.open(C).then((k) => k.put(r, c)).catch(() => {}); } return res; })
    .catch(() => caches.match(r, {ignoreSearch: true}).then((m) => m || (r.mode === 'navigate' ? caches.match('./') : Response.error())))); });
