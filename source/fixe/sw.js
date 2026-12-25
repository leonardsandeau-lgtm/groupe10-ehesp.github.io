// Affiche la dernière version dès qu'il y a du réseau, et garde l'appli sur l'appareil pour l'ouvrir sans connexion
const P="premier-poste:"+new URL("./",location).pathname+":r:",C=P+"{{version}}",F=["./","manifest.webmanifest","icone-180.png","icone-512.png"];
const ancien=x=>x.startsWith(P.slice(0,-2))&&!x.startsWith(P)||/^premier-poste-[0-9a-f]{8}$/.test(x);
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil((async()=>{
  const k=await caches.keys(),vieux=k.some(ancien);
  await Promise.all(k.filter(x=>ancien(x)||x.startsWith(P)&&x!=C).map(x=>caches.delete(x)));
  await self.clients.claim();
  // les pages d'avant ce mécanisme ne savent pas se recharger : on le fait pour elles, une seule fois
  if(vieux)for(const c of await self.clients.matchAll({type:"window"}))if(new URL(c.url).pathname.replace(/index\.html$/,"")==new URL("./",location).pathname)c.navigate(c.url).catch(()=>{});
})()));
self.addEventListener("fetch",e=>{
  if(e.request.method!="GET"||new URL(e.request.url).origin!=location.origin)return;
  const u=new URL(e.request.url);
  if(e.request.mode=="navigate"&&(u.pathname==new URL("./",self.registration.scope).pathname||u.pathname.endsWith("/index.html"))){
    const net=fetch("./",{cache:"no-cache"}).then(async r=>{if(!r.ok)throw 0;const d=r.clone();e.waitUntil(caches.open(C).then(c=>c.put("./",d)));return r});
    e.respondWith((async()=>{const garde=await(await caches.open(C)).match("./");if(!garde)return net;
      return Promise.race([net.catch(()=>garde),new Promise(f=>setTimeout(()=>f(garde),4000))])})());
    return;
  }
  if(u.pathname.endsWith("/sw.js"))return;
  e.respondWith(caches.open(C).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));
});
