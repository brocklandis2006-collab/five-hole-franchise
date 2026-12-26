// Five-Hole Franchise offline helper. Build 401c733bc4
const CACHE="fivehole-401c733bc4",FILES=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("fivehole-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// The game page: newest from the network when online (3 s limit), otherwise the saved copy.
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 if(r.mode==="navigate"||u.pathname.endsWith("/")||u.pathname.endsWith("index.html")){
  e.respondWith((async()=>{const c=await caches.open(CACHE);try{const net=await Promise.race([fetch(r,{cache:"no-store"}),new Promise((_,j)=>setTimeout(()=>j(new Error("slow")),3000))]);if(net&&net.ok)c.put("index.html",net.clone());return net}catch(err){return (await c.match("index.html"))||(await c.match("./"))||Response.error()}})());return}
 e.respondWith(caches.match(r).then(hit=>hit||fetch(r)))});
