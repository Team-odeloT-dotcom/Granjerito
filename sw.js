const C='granjerito-1';
const F=['./','index.html','juego.html','manifest.json','icono-192.png','icono-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(caches.open(C).then(async c=>{
    const guardado=await c.match(e.request,{ignoreSearch:true});
    const red=fetch(e.request).then(r=>{if(r.status===200)c.put(e.request,r.clone());return r});
    if(guardado){e.waitUntil(red.catch(()=>{}));return guardado}
    return red;
  }));
});
