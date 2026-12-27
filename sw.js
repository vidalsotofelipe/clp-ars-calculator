const CACHE='clp-ars-v1';
const SHELL=['./','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
const LIBS=['cdn.jsdelivr.net','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('clp-ars-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
const save=(req,res)=>{if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy)).catch(()=>{})}return res};
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  // App: red primero, para recibir actualizaciones; copia local si no hay conexión.
  if(url.origin===location.origin)e.respondWith(fetch(e.request).then(r=>save(e.request,r)).catch(async()=>await caches.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?await caches.match('./'):undefined)||Response.error()));
  // Librerías con versión fija y fuentes: copia local primero.
  else if(LIBS.includes(url.hostname))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(x=>save(e.request,x))));
});
