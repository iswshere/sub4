const V="sub4-b5c782f9de",F=["./","manifest.webmanifest","icon3-180.png","icon3-192.png"];
addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).then(()=>skipWaiting())));
addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("sub4-")&&x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!="GET"||u.origin!=location.origin||/\.bin$|v\.json$/.test(u.pathname))return;
const old=()=>caches.open(V).then(c=>c.match(e.request.mode=="navigate"?"./":e.request,{ignoreSearch:true}));
if(e.request.mode!="navigate"){e.respondWith(old().then(r=>r||fetch(e.request)));return}
// the page itself: the saved one at once, and a fresh copy for the next time
const net=()=>fetch("./",{cache:"no-store"}).then(async r=>{if(!r.ok)throw 0;const c=await caches.open(V);await c.put("./",r.clone());return r});
let late;e.respondWith(old().then(r=>{if(!r)return net();late();return r}));e.waitUntil(new Promise(ok=>{late=()=>setTimeout(()=>net().catch(()=>{}).then(ok),2500);setTimeout(ok,20000)}))});
