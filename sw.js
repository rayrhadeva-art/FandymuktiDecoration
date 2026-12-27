const C = 'wcc-studio-gabungan-1';
const STATIS = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'wcc-templates.json'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => Promise.allSettled(STATIS.map(s => c.add(s)))));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== C).map(k => caches.delete(k))))
      .then(() => clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith((async () => {
      const cache = await caches.open(C);
      const cached = await cache.match(req);
      if (cached) return cached;
      const response = await fetch(req);
      if (response && response.ok) {
        const copy = response.clone();
        e.waitUntil(cache.put(req, copy).catch(() => {}));
      }
      return response;
    })().catch(() => Response.error()));
    return;
  }
  // Jangan pernah cache musik, foto/video unggahan, atau hasil export.
  if (url.pathname.includes('/musik/')) return;
  if (req.headers.has('range')) return;

  const statis = url.origin === location.origin && (
    url.pathname.endsWith('/') ||
    url.pathname.endsWith('/index.html') ||
    url.pathname.endsWith('/manifest.json') ||
    url.pathname.endsWith('/icon-192.png') ||
    url.pathname.endsWith('/icon-512.png') ||
    url.pathname.endsWith('/wcc-templates.json')
  );
  if (!statis) return;

  // Network-first: versi baru langsung kepakai, cache hanya cadangan offline.
  e.respondWith(
    fetch(req).then(res => {
      if (res && res.ok) {
        const salin = res.clone();
        e.waitUntil(caches.open(C).then(c => c.put(req, salin)));
      }
      return res;
    }).catch(async () => {
      const cached = await caches.match(req, { ignoreSearch: true });
      if (cached) return cached;
      if (req.mode === 'navigate') return caches.match('index.html');
      return Response.error();
    })
  );
});
