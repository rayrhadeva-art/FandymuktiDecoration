const C='fandy-mukty-wcc-editorial-9';
const STATIS=['./','index.html','manifest.json','icon-512.png','wcc-templates.json'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(C).then(c=>Promise.allSettled(STATIS.map(s=>c.add(s)))));
  self.skipWaiting();
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>clients.claim()));
});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  // Jangan pernah cache musik, foto/video unggahan, atau hasil export.
  if(url.pathname.includes('/musik/'))return;
  if(req.headers.has('range'))return;
  const statis=url.origin===location.origin&&(
    url.pathname.endsWith('/')||
    url.pathname.endsWith('/index.html')||
    url.pathname.endsWith('/manifest.json')||
    url.pathname.endsWith('/icon-512.png')||
    url.pathname.endsWith('/wcc-templates.json'));
  const font=url.hostname==='fonts.googleapis.com'||url.hostname==='fonts.gstatic.com';
  if(!statis&&!font)return;
  e.respondWith(fetch(req).then(res=>{
    if(res&&(res.ok||(font&&res.type==='opaque'))){
      const salin=res.clone();
      e.waitUntil(caches.open(C).then(c=>c.put(req,salin)));
    }
    return res;
  }).catch(()=>caches.match(req,{ignoreSearch:statis})));
});
