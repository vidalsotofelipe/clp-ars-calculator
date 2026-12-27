const CACHE='clp-ars-v3',READER='clp-ars-reader-v1';
const SHELL=['./','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
const FONTS=['fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('clp-ars-')&&k!==CACHE&&k!==READER).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
const put=(name,req,res)=>{if(res.ok||res.type==='opaque'){const copy=res.clone();return caches.open(name).then(c=>c.put(req,copy)).catch(()=>{})}};
const cacheFirst=async(name,e)=>{
  const hit=await caches.match(e.request);if(hit)return hit;
  const res=await fetch(e.request);e.waitUntil(Promise.resolve(put(name,e.request,res)));return res;
};
// Red primero, para recibir actualizaciones; con mala señal, copia local a los 3 segundos.
const networkFirst=async e=>{
  const net=fetch(e.request).then(res=>{e.waitUntil(Promise.resolve(put(CACHE,e.request,res)));return res});
  const local=async()=>await caches.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?await caches.match('./'):undefined);
  e.waitUntil(net.then(()=>{},()=>{}));
  const slow=new Promise(ok=>setTimeout(ok,3000)).then(local).then(r=>r||net);
  return Promise.race([net,slow]).catch(async()=>await local()||Response.error());
};
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  if(url.searchParams.has('dl'))return; // descarga del lector: la página la guarda ella misma
  if(url.origin===location.origin)e.respondWith(url.pathname.includes('/reader/')?cacheFirst(READER,e):networkFirst(e));
  else if(FONTS.includes(url.hostname))e.respondWith(cacheFirst(CACHE,e));
});
