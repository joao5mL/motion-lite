const C='motion-lite-v2',F=['index.html','manifest.json','icon.svg','css/style.css',
'js/01-estado.js','js/02-icones.js','js/03-camadas.js','js/04-palco.js','js/05-historico.js',
'js/06-timeline.js','js/07-reproducao.js','js/08-paineis.js','js/09-exportar.js',
'js/10-projetos.js','js/11-operacoes.js','js/12-inicio.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
