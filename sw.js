const V="sub4-f95ef17c3c",F=["./","manifest.webmanifest","icon2-180.png","icon2-192.png"];
addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).then(()=>skipWaiting())));
addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("sub4-")&&x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!="GET"||u.origin!=location.origin||/\.bin$|v\.json$/.test(u.pathname))return;
const old=()=>caches.open(V).then(c=>c.match(e.request.mode=="navigate"?"./":e.request,{ignoreSearch:true}));
if(e.request.mode!="navigate"){e.respondWith(old().then(r=>r||fetch(e.request)));return}
// the page itself: newest when the network answers within 3 seconds, else the saved one
e.respondWith(new Promise(ok=>{const t=setTimeout(()=>old().then(r=>r&&ok(r)),3000);fetch("./",{cache:"no-store"}).then(async r=>{clearTimeout(t);if(!r.ok)throw 0;const c=await caches.open(V);await c.put("./",r.clone());ok(r)}).catch(async()=>{clearTimeout(t);ok(await old()||Response.error())})}))});
