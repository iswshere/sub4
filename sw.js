const V="sub4-d0ead39f53",F=["./","manifest.webmanifest","icon2-180.png","icon2-192.png"];
addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).then(()=>skipWaiting())));
addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("sub4-")&&x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!="GET"||u.origin!=location.origin||/\.bin$|v\.json$/.test(u.pathname))return;
e.respondWith(caches.open(V).then(c=>c.match(e.request.mode=="navigate"?"./":e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
