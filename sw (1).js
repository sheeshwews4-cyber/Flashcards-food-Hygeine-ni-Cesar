const C='flashcards-v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// Saved copy first so slow or dead internet doesn't matter; refresh it in the background.
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const net=fetch(e.request).then(async r=>{
  if(r.ok||r.type==='opaque'){const c=await caches.open(C);await c.put(e.request,r.clone())}
  return r;
 });
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||net));
});
