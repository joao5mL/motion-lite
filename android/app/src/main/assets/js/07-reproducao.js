/* Motion Lite — Reprodução: play, busca no tempo e botão de keyframe */
function seek(v){t=Math.max(0,Math.min(dur,v));scr();if(!playing)$('pl').innerHTML=ic('play',1)}
const fill=i=>i.style.setProperty('--v',(i.value-i.min)/(i.max-i.min)*100+'%');
function sync(){$('tm').textContent=fmt(t);
$('kb').classList.toggle('act',hasKf(sel));
if(sel&&(cur==='adj'||cur==='op'))document.querySelectorAll('[data-p]').forEach(i=>{if(document.activeElement!==i){i.value=val(sel,i.dataset.p,t);fill(i);i.parentNode.parentNode.lastElementChild.textContent=Math.round(i.value*100)/100}})}
function tick(ts){if(playing){t+=(ts-last)/1000;if(t>=dur){t=dur;fin()}scr()}last=ts;draw();sync();requestAnimationFrame(tick)}
function fin(){playing=false;$('pl').innerHTML=ic('play',1);if(rec){const r=rec;rec=null;setTimeout(()=>r.stop(),150)}}
$('pl').onclick=()=>{hp();if(t>=dur)t=0;playing=!playing;$('pl').innerHTML=ic(playing?'pause':'play',1)};
$('kb').onclick=()=>{if(!sel)return;hp();const h=hasKf(sel);PR.forEach(([k])=>{if(h)sel.kf[k]=(sel.kf[k]||[]).filter(q=>Math.abs(q.t-t)>=.03);else put(sel,k,t,val(sel,k,t))});commit();tl()};
