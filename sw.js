const C="yakit-v4",F=["./","index.html","manifest.json","icon.png","tesseract.min.js","worker.min.js","tesseract-core-simd-lstm.wasm.js","tur.traineddata.gz"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n))))));
self.addEventListener("fetch",e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))));
