// Garde l'appli sur l'appareil pour qu'elle s'ouvre sans connexion
const P="premier-poste:"+new URL("./",location).pathname+":",C=P+"7b7f7a33",F=["./","manifest.webmanifest","icone-180.png","icone-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!=C||/^premier-poste-[0-9a-f]{8}$/.test(x)).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  if(e.request.method!="GET"||new URL(e.request.url).origin!=location.origin)return;
  const u=new URL(e.request.url),q=e.request.mode=="navigate"&&(u.pathname==new URL("./",self.registration.scope).pathname||u.pathname.endsWith("/index.html"))?"./":e.request;
  e.respondWith(caches.open(C).then(c=>c.match(q)).then(r=>r||fetch(e.request)));
});
