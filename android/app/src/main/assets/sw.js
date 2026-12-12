const C='motion-lite-v2',F=['index.html','manifest.json','icon.svg','css/styles.css','js/app.js','js/modules/media.js','js/modules/storage.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
