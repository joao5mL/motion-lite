/* Motion Lite — Exportação do vídeo (MediaRecorder) e ajuste do palco à tela */
$('ex').onclick=()=>{if(!window.MediaRecorder||!cv.captureStream){$('mm').textContent='Este navegador não suporta exportação de vídeo.';$('vd').removeAttribute('src');$('md').style.display='flex';return}
if(cur)setTab(cur);const mt=['video/mp4','video/webm;codecs=vp9','video/webm'].find(m=>MediaRecorder.isTypeSupported(m))||'',ch=[];
rec=new MediaRecorder(cv.captureStream(30),mt?{mimeType:mt,videoBitsPerSecond:6e6}:{});rec.ondataavailable=e=>e.data.size&&ch.push(e.data);
rec.onstop=()=>{expo=false;const b=new Blob(ch,{type:mt||'video/webm'});$('vd').src=URL.createObjectURL(b);$('md').style.display='flex';$('mm').textContent='Segure o vídeo ou toque em Compartilhar para salvar.';window._f=new File([b],'animacao.'+(mt.includes('mp4')?'mp4':'webm'),{type:b.type})};
sel0=sel;sel=null;expo=true;t=0;rec.start();playing=true;$('pl').innerHTML=ic('pause',1)};
$('sr').onclick=async()=>{try{await navigator.share({files:[window._f]})}catch(e){$('mm').textContent='Compartilhar indisponível. Segure o vídeo para salvar.'}};
$('cl').onclick=()=>{$('md').style.display='none';$('vd').pause();if(sel0){sel=sel0;sel0=null}refresh()};
function fit(){const r=$('stage').getBoundingClientRect(),k=Math.min((r.width-24)/W,(r.height-24)/H);cv.style.width=W*k+'px';cv.style.height=H*k+'px';sync()}
new ResizeObserver(fit).observe($('stage'));addEventListener('resize',fit);
