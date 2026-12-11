/* Motion Lite — Inicialização do app e registro do service worker (PWA) */
loadAll();if(!P.length)mkSample();
$('pl').innerHTML=ic('play',1);renderHome();fit();requestAnimationFrame(tick);
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
