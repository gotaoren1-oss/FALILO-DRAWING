/* FALILO offline: network first for the app, cache as fallback */
const C='falilo-v20';const CORE=['./','index.html','config.js','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  /* the page itself and this file always come fresh from the server (no 10-minute browser cache) */
  const fresh=e.request.mode==='navigate'||/\/(index\.html|sw\.js)?$/.test(u.pathname);
  e.respondWith(fetch(e.request,fresh?{cache:'no-cache'}:undefined).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
