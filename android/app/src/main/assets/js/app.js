import { loadMediaFile, restoreMedia, syncVideoMedia } from './modules/media.js';
import { loadProjects, saveProjects } from './modules/storage.js';

let W=1280,H=720;const $=i=>document.getElementById(i),cv=$('cv'),cx=cv.getContext('2d');
const IC={back:'M15 5l-7 7 7 7',x:'M6 6l12 12M18 6L6 18',trimL:'M5 4v16M9 8h10v8H9z',trimR:'M19 4v16M5 8h10v8H5z',split:'M12 3v18M4 8h5v8H4zM15 8h5v8h-5z',palette:'M12 3a9 9 0 100 18c1.500 0 2-1 1.500-2s0-2 1.500-2H18a3 3 0 003-3c0-6-4-11-9-11z',drop:'M12 3s6 6.500 6 11a6 6 0 01-12 0c0-4.500 6-11 6-11z',move:'M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3',star:'M12 3l2.800 5.800 6.200.9-4.500 4.400 1.100 6.200L12 17.300 6.400 20.300l1.100-6.200L3 9.700l6.200-.9z',skip0:'M6 5v14M19 5l-9 7 9 7z',skip1:'M18 5v14M5 5l9 7-9 7z',fit:'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',more:'M12 4a2 2 0 100 4 2 2 0 000-4zM12 10a2 2 0 100 4 2 2 0 000-4zM12 16a2 2 0 100 4 2 2 0 000-4z',undo:'M9 14L4 9l5-5M4 9h10a6 6 0 010 12h-3',redo:'M15 14l5-5-5-5M20 9H10a6 6 0 000 12h3',play:'M7 4l13 8-13 8z',pause:'M7 4h3v16H7zM14 4h3v16h-3z',plus:'M12 5v14M5 12h14',sliders:'M4 7h10M18 7h2M4 17h2M10 17h10M14 4v6M6 14v6',layers:'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',diamond:'M12 3l8 9-8 9-8-9z',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6',trash:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',copy:'M8 8h12v12H8zM4 16V4h12',up:'M12 19V5M5 12l7-7 7 7',export:'M12 15V3M7 8l5-5 5 5M4 15v6h16v-6',rect:'M4 6h16v12H4z',circ:'M12 4a8 8 0 100 16 8 8 0 000-16',text:'M5 6V4h14v2M12 4v16M9 20h6',image:'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6',gear:'M12 9a3 3 0 100 6 3 3 0 000-6M19 12l2-1-1-3-2 .5-1.5-1.5.5-2-3-1-1 2h-2l-1-2-3 1 .5 2L6.500 7.500 4.500 7l-1 3 2 1v2l-2 1 1 3 2-.5L8 18.500l-.5 2 3 1 1-2h2l1 2 3-1-.5-2L18 17l2 .5 1-3-2-1z'};
const FILLED={play:1,pause:1,diamond:0};
const ic=(n,f)=>'<svg viewBox="0 0 24 24" fill="'+(f?'currentColor':'none')+'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+IC[n]+'"/></svg>';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const hp=()=>navigator.vibrate&&navigator.vibrate(6);
document.querySelectorAll('[data-ic]').forEach(e=>e.innerHTML=ic(e.dataset.ic,e.dataset.f)+(e.dataset.l?'<span>'+e.dataset.l+'</span>':''));
const PR=[['x','Posição X',0,W,1],['y','Posição Y',0,H,1],['s','Escala',.1,4,.01],['r','Rotação',-360,360,1],['o','Opacidade',0,1,.01]];
const COL=['#35e0c2','#ff4fa3','#ffc247','#7c8cff','#ff7a45'],NM={rect:'Retângulo',circ:'Círculo',text:'Texto',img:'Imagem',video:'Vídeo'};
let L=[],sel=null,t=0,dur=5,playing=false,last=0,uid=1,rec=null,expo=false,smooth=true,drag=null,cur='',sel0=null,imgs={},itype={},hist=[],hi=-1,moved=false,audioCtx=null,audioBus=null;
function mk(type,o){const l={id:uid++,type,name:NM[type]+' '+uid,x:W/2,y:H/2,s:1,r:0,o:1,color:COL[uid%5],w:320,h:220,text:'Olá!',kf:{},hide:false,st:Math.round(t*20)/20,en:null};Object.assign(l,o);if(l.en==null)l.en=l.st+5;L.push(l);sel=l;return l}
const ez=u=>smooth?u*u*(3-2*u):u,vis=l=>!l.hide&&t>=(l.st||0)&&t<=(l.en==null?dur:l.en);
function val(l,p,tt){const k=l.kf[p];if(!k||!k.length)return l[p];if(tt<=k[0].t)return k[0].v;const n=k[k.length-1];if(tt>=n.t)return n.v;for(let i=0;i<k.length-1;i++)if(tt<k[i+1].t){const a=k[i],b=k[i+1];return a.v+(b.v-a.v)*ez((tt-a.t)/(b.t-a.t))}}
function put(l,p,tt,v){const k=l.kf[p]=l.kf[p]||[];const f=k.find(q=>Math.abs(q.t-tt)<.03);if(f)f.v=v;else{k.push({t:tt,v});k.sort((a,b)=>a.t-b.t)}}
function setP(l,p,v){if(l.kf[p]&&l.kf[p].length){put(l,p,t,v);tl()}else l[p]=v}
const hasKf=l=>l&&PR.some(([k])=>(l.kf[k]||[]).some(q=>Math.abs(q.t-t)<.03));
function size(l){if(l.type==='text'){cx.font='bold 96px system-ui,sans-serif';return[cx.measureText(l.text).width,110]}return l.type==='circ'?[l.h,l.h]:[l.w,l.h]}
function draw(){cx.globalAlpha=1;cx.fillStyle='#16171d';cx.fillRect(0,0,W,H);
for(const l of L){if(!vis(l))continue;const[w,h]=size(l);cx.save();cx.translate(val(l,'x',t),val(l,'y',t));cx.rotate(val(l,'r',t)*Math.PI/180);const s=val(l,'s',t);cx.scale(s,s);cx.globalAlpha=val(l,'o',t);cx.fillStyle=l.color;
if(l.type==='rect'){cx.beginPath();cx.roundRect(-w/2,-h/2,w,h,24);cx.fill()}else if(l.type==='circ'){cx.beginPath();cx.arc(0,0,h/2,0,7);cx.fill()}
else if(l.type==='text'){cx.font='bold 96px system-ui,sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(l.text,0,0)}else if((l.type==='img'||l.type==='video')&&imgs[l.imgId])cx.drawImage(imgs[l.imgId],-w/2,-h/2,w,h);
if(l===sel&&!expo){cx.globalAlpha=1;cx.strokeStyle='#35e0c2';cx.lineWidth=3/s;cx.setLineDash([12/s,7/s]);cx.strokeRect(-w/2-8,-h/2-8,w+16,h+16);cx.setLineDash([]);cx.fillStyle='#fff';for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){cx.beginPath();cx.arc(a*(w/2+8),b*(h/2+8),9/s,0,7);cx.fill();cx.stroke()}}cx.restore()}}
function hit(px,py){for(let i=L.length-1;i>=0;i--){const l=L[i];if(!vis(l))continue;const[w,h]=size(l),s=val(l,'s',t),a=-val(l,'r',t)*Math.PI/180,dx=px-val(l,'x',t),dy=py-val(l,'y',t),u=(dx*Math.cos(a)-dy*Math.sin(a))/s,v=(dx*Math.sin(a)+dy*Math.cos(a))/s;if(Math.abs(u)<=w/2+8&&Math.abs(v)<=h/2+8)return l}return null}
const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
cv.onpointerdown=e=>{const[px,py]=pt(e),l=hit(px,py);sel=l;moved=false;if(cur&&!l)setTab('');if(l){drag={dx:px-val(l,'x',t),dy:py-val(l,'y',t)};cv.setPointerCapture(e.pointerId);hp()}refresh()};
cv.onpointermove=e=>{if(!drag||!sel)return;moved=true;const[px,py]=pt(e);setP(sel,'x',px-drag.dx);setP(sel,'y',py-drag.dy)};
cv.onpointerup=()=>{if(drag&&moved)commit();drag=null};
const snap=()=>JSON.stringify({L,sel:sel&&sel.id,dur,uid});
function commit(){hist=hist.slice(0,hi+1);hist.push(snap());hi=hist.length-1;if(hist.length>40){hist.shift();hi--}ubtn();sched()}
function go(d){const n=hi+d;if(n<0||n>=hist.length)return;hi=n;const o=JSON.parse(hist[n]);L=o.L;dur=o.dur;t=Math.min(t,dur);sel=L.find(l=>l.id==o.sel)||null;refresh();ubtn()}
const ubtn=()=>{$('un').disabled=hi<1;$('re').disabled=hi>=hist.length-1};
let PAD=190,pz=80,tdrag=null;const ICN={rect:'rect',circ:'circ',text:'text',img:'image',video:'image'};
const fmt=x=>{const m=Math.floor(x/60),q=Math.floor(x%60),f=Math.floor((x%1)*30);return[m,q,f].map(v=>String(v).padStart(2,'0')).join(':')};
function calcDur(){dur=L.length?Math.max(1,...L.map(l=>l.en==null?(l.st||0)+5:l.en)):5}
function rulerH(){const stp=[.5,1,2,5,10,30,60,120,300].find(x=>x*pz>=56)||600;let h='';for(let x=0;x<=dur+1e-6;x+=stp)h+='<u style="left:'+(PAD+x*pz)+'px">'+(x>=60?Math.floor(x/60)+':'+String(Math.round(x%60)).padStart(2,'0'):x+'s')+'</u>';return h}
function tl(){calcDur();const el=$('tb'),sy=el.scrollTop;PAD=Math.max(32,(el.clientWidth/2||190)-28);
let h='<div class="rows" style="width:'+(PAD*2+dur*pz)+'px"><div class="rl">'+rulerH()+'</div>'+(L.length?L.slice().reverse().map(l=>{const st=l.st||0,en=l.en==null?st+5:l.en,k=[...new Set(Object.values(l.kf).flat().map(q=>q.t.toFixed(2)))];
return '<div class="tl-row'+(l===sel?' on':'')+(l.hide?' h':'')+'" data-id="'+l.id+'"><div class="nc"><div class="pill"><i data-eye="1">'+ic('eye')+'</i><b style="background:'+l.color+'">'+ic(ICN[l.type])+'</b></div></div><div class="clip'+(l===sel?' on':'')+'" style="left:'+(PAD+st*pz)+'px;width:'+Math.max(8,(en-st)*pz)+'px;background-color:'+l.color+'">'+(l===sel?'<i class="hd l" data-h="l"></i><i class="hd r" data-h="r"></i>':'')+'<span>'+esc(l.name)+'</span></div>'+k.map(q=>'<i class="kd" data-kt="'+q+'" style="left:'+(PAD+q*pz)+'px"></i>').join('')+'</div>'}).join(''):'<div class="mu" style="position:sticky;left:0;width:'+el.clientWidth+'px">Toque em + para começar</div>')+'</div>';
el.innerHTML=h;el.scrollTop=sy;scr()}
function scr(){const e=$('tb');if(Math.abs(e.scrollLeft-t*pz)>1)e.scrollLeft=t*pz}
$('tb').onscroll=()=>{if(playing||tdrag)return;t=Math.max(0,Math.min(dur,$('tb').scrollLeft/pz))};
function dragUpd(){const d=tdrag;if(!d)return;const tb=$('tb'),dt=((d.cx-d.x)+(tb.scrollLeft-d.sl))/pz;let st=d.st,en=d.en;
if(d.m==='l')st=Math.max(0,Math.min(d.st+dt,d.en-.1));else if(d.m==='r')en=Math.max(d.en+dt,d.st+.1);else{const n=d.en-d.st;st=Math.max(0,d.st+dt);en=st+n}
d.l.st=st;d.l.en=en;calcDur();const rw=tb.querySelector('.rows');if(rw){rw.style.width=(PAD*2+dur*pz)+'px';tb.querySelector('.rl').innerHTML=rulerH()}
d.el.style.left=(PAD+st*pz)+'px';d.el.style.width=Math.max(8,(en-st)*pz)+'px'}
function edge(){const d=tdrag;if(!d)return;const tb=$('tb'),r=tb.getBoundingClientRect();if(d.cx>r.right-50)tb.scrollLeft+=10;else if(d.cx<r.left+50)tb.scrollLeft-=10;dragUpd();requestAnimationFrame(edge)}
$('tb').addEventListener('pointerdown',e=>{if(playing&&!expo){playing=false;$('pl').innerHTML=ic('play',1)}
const hd=e.target.closest('.hd'),cl=e.target.closest('.clip.on');if(!(hd||cl)||!sel)return;const l=sel;if(l.en==null)l.en=(l.st||0)+5;
tdrag={m:hd?hd.dataset.h:'m',x:e.clientX,cx:e.clientX,sl:$('tb').scrollLeft,st:l.st||0,en:l.en,l,el:cl||hd.parentNode,mv:false};$('tb').setPointerCapture(e.pointerId);e.preventDefault();requestAnimationFrame(edge)},true);
$('tb').addEventListener('pointermove',e=>{if(!tdrag)return;tdrag.cx=e.clientX;tdrag.mv=true;dragUpd()});
$('tb').addEventListener('pointerup',()=>{if(tdrag){const m=tdrag.mv;tdrag=null;if(m){t=Math.max(0,Math.min(dur,$('tb').scrollLeft/pz));commit();tl()}}});
$('tb').onclick=e=>{const k=e.target.closest('.kd'),r=e.target.closest('.tl-row'),rl=e.target.closest('.rl'),ey=e.target.closest('[data-eye]');hp();
if(r)sel=L.find(l=>l.id==r.dataset.id);
if(ey&&sel){sel.hide=!sel.hide;commit();refresh();return}
if(k)seek(+k.dataset.kt);else if(rl){const b=$('tb').getBoundingClientRect();seek((e.clientX-b.left+$('tb').scrollLeft-PAD)/pz)}
if(r)refresh();else if(!k&&!rl&&sel){sel=null;refresh()}};
const zm=f=>{pz=Math.max(6,Math.min(400,pz*f));tl();scr()};$('zi').onclick=()=>zm(1.35);$('zo').onclick=()=>zm(1/1.35);
$('zf').onclick=()=>{pz=Math.max(6,Math.min(400,$('tb').clientWidth*.8/dur));tl();scr()};
$('sk0').onclick=()=>{hp();seek(0)};$('sk1').onclick=()=>{hp();seek(dur)};$('fab').onclick=()=>{hp();setTab('add')};
addEventListener('resize',tl);
function seek(v){t=Math.max(0,Math.min(dur,v));syncVideoMedia(L,imgs,t,playing);scr();if(!playing)$('pl').innerHTML=ic('play',1)}
const fill=i=>i.style.setProperty('--v',(i.value-i.min)/(i.max-i.min)*100+'%');
function sync(){$('tm').textContent=fmt(t);
$('kb').classList.toggle('act',hasKf(sel));
if(sel&&(cur==='adj'||cur==='op'))document.querySelectorAll('[data-p]').forEach(i=>{if(document.activeElement!==i){i.value=val(sel,i.dataset.p,t);fill(i);i.parentNode.parentNode.lastElementChild.textContent=Math.round(i.value*100)/100}})}
function tick(ts){if(playing){t+=(ts-last)/1000;if(t>=dur){t=dur;fin()}scr()}syncVideoMedia(L,imgs,t,playing);last=ts;draw();sync();requestAnimationFrame(tick)}
function fin(){playing=false;syncVideoMedia(L,imgs,t,false);$('pl').innerHTML=ic('play',1);if(rec){const r=rec;rec=null;setTimeout(()=>r.stop(),150)}}
$('pl').onclick=()=>{hp();if(t>=dur)t=0;playing=!playing;syncVideoMedia(L,imgs,t,playing);$('pl').innerHTML=ic(playing?'pause':'play',1)};
$('kb').onclick=()=>{if(!sel)return;hp();const h=hasKf(sel);PR.forEach(([k])=>{if(h)sel.kf[k]=(sel.kf[k]||[]).filter(q=>Math.abs(q.t-t)>=.03);else put(sel,k,t,val(sel,k,t))});commit();tl()};
function setTab(n){cur=cur===n?'':n;document.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===cur));$('sh').classList.toggle('open',!!cur);if(cur)sheet()}
document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{hp();setTab(b.dataset.t)});
function sheet(){const s=$('sh');let h='';
if(cur==='add')h='<div class="g">'+['rect','circ','text','image','video'].map(k=>'<button class="cd" data-add="'+(k==='image'?'img':k)+'">'+ic(k==='video'?'image':k)+(k==='image'?'Imagem':k==='video'?'Vídeo':NM[k])+'</button>').join('')+'</div>';
else if(cur==='pre')h='<div class="g" style="grid-template-columns:repeat(3,1fr)">'+PRE.map(([k,n,i])=>'<button class="cd" data-pre="'+k+'">'+ic(i)+n+'</button>').join('')+'</div>';
else if(cur==='adj'||cur==='op')h=!sel?'<div class="mu">Selecione um objeto</div>':(cur==='op'?PR.slice(4):PR.slice(0,4)).map(([k,n,a,b,st])=>'<div class="sl"><span>'+n+'</span><input type="range" data-p="'+k+'" min="'+a+'" max="'+b+'" step="'+st+'"><span></span></div>').join('');
else if(cur==='col')h=!sel?'<div class="mu">Selecione um objeto</div>':'<div class="sw">'+COL.concat(['#ffffff']).map(c=>'<button data-c="'+c+'" style="background:'+c+'"></button>').join('')+'<input type="color" id="co" value="'+sel.color+'"></div>'+(sel.type==='text'?'<input type="text" id="tx" value="'+esc(sel.text)+'">':'');
else if(cur==='lay')h=L.length?L.slice().reverse().map(l=>'<div class="lr'+(l===sel?' on':'')+(l.hide?' h':'')+'" data-id="'+l.id+'"><b style="background:'+l.color+'"></b><span class="nn">'+esc(l.name)+'</span>'+[['eye','eye'],['copy','dup'],['up','up'],['trash','del']].map(([i,a])=>'<button class="ib" data-act="'+a+'">'+ic(i)+'</button>').join('')+'</div>').join(''):'<div class="mu">Nenhuma camada ainda</div>';
else if(cur==='prj')h='<div class="tg"><span>Duração total</span><b>'+dur.toFixed(1)+' s</b></div><label class="tg">Suavizar movimento<input type="checkbox" id="sm"'+(smooth?' checked':'')+'></label><button class="dg" data-clear="1">Limpar projeto</button>';
h='<div class="sh-h"><b>'+TT[cur]+'</b><button class="ib" data-x="1">'+ic('x')+'</button></div>'+h;s.innerHTML=h;
s.querySelectorAll('[data-p]').forEach(i=>{i.oninput=()=>{fill(i);setP(sel,i.dataset.p,+i.value);i.parentNode.lastElementChild.textContent=Math.round(i.value*100)/100};i.onchange=commit});sync();
if($('co'))$('co').oninput=e=>sel.color=e.target.value;if($('co'))$('co').onchange=commit;if($('tx')){$('tx').oninput=e=>sel.text=e.target.value;$('tx').onchange=commit}
if($('sm'))$('sm').onchange=e=>smooth=e.target.checked}
$('sh').onclick=e=>{const T=e.target.closest.bind(e.target);let b;hp();if(T('[data-x]'))return setTab('');if(b=T('[data-pre]')){preset(b.dataset.pre);return}
if(b=T('[data-add]')){if(b.dataset.add==='img'||b.dataset.add==='video'){$('fi').dataset.mediaType=b.dataset.add;return $('fi').click()}mk(b.dataset.add,b.dataset.add==='circ'?{h:240}:{});commit();setTab('');refresh()}
else if(b=T('[data-c]')){sel.color=b.dataset.c;commit()}
else if(b=T('[data-d]')){dur=+b.dataset.d;t=Math.min(t,dur);commit();tl();sheet()}
else if(T('[data-clear]')){L=[];sel=null;commit();refresh()}
else if(b=T('[data-act]')){const l=L.find(x=>x.id==T('.lr').dataset.id),a=b.dataset.act;sel=l;
if(a==='eye')l.hide=!l.hide;else if(a==='dup'){const c=JSON.parse(JSON.stringify(l));Object.assign(c,{id:uid++,name:l.name+' cópia'});c.x+=40;c.y+=40;L.push(c);sel=c}
else if(a==='up'){const i=L.indexOf(l);if(i<L.length-1){L.splice(i,1);L.splice(i+1,0,l)}}else{L=L.filter(x=>x!==l);sel=L[L.length-1]||null}commit();refresh()}
else if(b=T('.lr')){sel=L.find(x=>x.id==b.dataset.id);refresh()}};
$('fi').onchange=e=>{const f=e.target.files[0];if(!f)return;loadMediaFile(f,{onReady:asset=>{const k=Math.min(500/asset.width,400/asset.height,1),type=asset.type.startsWith('video/')?'video':'img',st=Math.round(t*20)/20,l=mk(type,{w:asset.width*k,h:asset.height*k,en:Math.max(st+.1,st+asset.duration)});l.imgId=l.id;imgs[l.id]=asset.media;isrc[l.id]=asset.src;itype[l.id]=asset.type;dur=Math.max(dur,l.en);commit();setTab('');refresh()},onError:err=>{console.error(err);alert(err.message||'Falha ao abrir mídia.')}});e.target.value=''};
function selUI(){$('app').classList.toggle('hasel',!!sel);$('ti').textContent=sel?sel.name:(curP?curP.name:'Motion Lite');if(!sel&&['adj','op','col','pre'].includes(cur))setTab('')}
function refresh(){selUI();tl();if(cur)sheet();sync()}
$('un').onclick=()=>go(-1);$('re').onclick=()=>go(1);
$('ex').onclick=()=>{if(!window.MediaRecorder||!cv.captureStream){$('mm').textContent='Este navegador não suporta exportação de vídeo.';$('vd').removeAttribute('src');$('md').style.display='flex';return}
if(cur)setTab(cur);const mt=['video/mp4','video/webm;codecs=vp9','video/webm'].find(m=>MediaRecorder.isTypeSupported(m))||'',ch=[];
rec=new MediaRecorder(cv.captureStream(30),mt?{mimeType:mt,videoBitsPerSecond:6e6}:{});rec.ondataavailable=e=>e.data.size&&ch.push(e.data);
rec.onstop=()=>{expo=false;const b=new Blob(ch,{type:mt||'video/webm'});$('vd').src=URL.createObjectURL(b);$('md').style.display='flex';$('mm').textContent='Segure o vídeo ou toque em Compartilhar para salvar.';window._f=new File([b],'animacao.'+(mt.includes('mp4')?'mp4':'webm'),{type:b.type})};
sel0=sel;sel=null;expo=true;t=0;rec.start();playing=true;$('pl').innerHTML=ic('pause',1)};
$('sr').onclick=async()=>{try{await navigator.share({files:[window._f]})}catch(e){$('mm').textContent='Compartilhar indisponível. Segure o vídeo para salvar.'}};
$('cl').onclick=()=>{$('md').style.display='none';$('vd').pause();if(sel0){sel=sel0;sel0=null}refresh()};
function fit(){const r=$('stage').getBoundingClientRect(),k=Math.min((r.width-24)/W,(r.height-24)/H);cv.style.width=W*k+'px';cv.style.height=H*k+'px';sync()}
new ResizeObserver(fit).observe($('stage'));addEventListener('resize',fit);
const AR={'16:9':[1280,720],'9:16':[720,1280],'1:1':[1000,1000],'4:5':[960,1200]};
let P=[],curP=null,isrc={},tmr=0,noSave=false,nA='16:9',nD=5;
const loadAll=()=>{P=loadProjects()},saveAll=()=>{if(!saveProjects(P))console.warn('Não foi possível salvar: o armazenamento local pode estar cheio.')};
function thumb(tt){const o=t,oe=expo;t=tt||0;expo=true;draw();const k=Math.min(360/W,360/H),c=document.createElement('canvas');c.width=W*k;c.height=H*k;c.getContext('2d').drawImage(cv,0,0,c.width,c.height);t=o;expo=oe;return c.toDataURL('image/jpeg',.7)}
const sched=()=>{if(noSave||!curP)return;clearTimeout(tmr);tmr=setTimeout(saveCur,700)};
function saveCur(){if(!curP)return;Object.assign(curP,{W,H,dur,uid,L:JSON.parse(JSON.stringify(L)),isrc,itype,date:Date.now(),thumb:thumb()});saveAll()}
function openP(p){noSave=true;curP=p;W=p.W;H=p.H;cv.width=W;cv.height=H;PR[0][3]=W;PR[1][3]=H;dur=p.dur;uid=p.uid;L=JSON.parse(JSON.stringify(p.L));L.forEach(l=>{l.st=l.st||0;if(l.en==null)l.en=p.dur||5});calcDur();isrc=p.isrc||{};itype=p.itype||{};imgs={};for(const id in isrc)restoreMedia(isrc[id],itype[id],media=>{imgs[id]=media;refresh()})
sel=null;t=0;playing=false;$('pl').innerHTML=ic('play',1);hist=[];hi=-1;if(cur)setTab(cur);commit();$('ti').textContent=p.name;$('home').style.display='none';noSave=false;fit();refresh()}
function goHome(){clearTimeout(tmr);saveCur();curP=null;playing=false;if(cur)setTab(cur);renderHome();$('home').style.display='block'}
$('bk').onclick=()=>{hp();if(sel){sel=null;refresh()}else goHome()};
function renderHome(){P.sort((a,b)=>b.date-a.date);$('pg').innerHTML=P.length?P.map(p=>'<div class="pc" data-id="'+p.id+'"><div class="pt">'+(p.thumb?'<img src="'+p.thumb+'">':'')+'<button class="mb" data-m="'+p.id+'">'+ic('more',1)+'</button></div><div class="pi"><b>'+esc(p.name)+'</b><span>'+p.dur+' s · '+p.W+'×'+p.H+' · '+new Date(p.date).toLocaleDateString('pt-BR')+'</span></div></div>').join(''):'<div class="mu" style="grid-column:1/3">Nenhum projeto ainda. Toque no + para criar.</div>'}
function mkP(name,a,d){const[w,h]=AR[a],p={id:Date.now(),name,W:w,H:h,dur:d,uid:1,L:[],isrc:{},itype:{},date:Date.now(),thumb:''};P.push(p);saveAll();closeNS();openP(p);setTab('add')}
const ns=h=>{$('ns').innerHTML=h;$('ns').classList.add('open');$('bd').style.display='block'},closeNS=()=>{$('ns').classList.remove('open');$('bd').style.display='none'};
function newSheet(nm){ns('<h3>Novo projeto</h3><span class="lb">Nome</span><input type="text" id="nn" value="'+esc(nm)+'"><span class="lb">Formato</span><div>'+Object.keys(AR).map(a=>'<button class="ch'+(a===nA?' on':'')+'" data-ar="'+a+'">'+a+'</button>').join('')+'</div><button class="pb" data-go="1">Criar projeto</button>')}
function menu(id){const p=P.find(x=>x.id==id);ns('<h3>Projeto</h3><span class="lb">Nome</span><input type="text" id="rn" value="'+esc(p.name)+'"><button class="pb" data-rn="'+id+'">Salvar nome</button><button class="mn" data-dp="'+id+'">Duplicar</button><button class="mn rd" data-dl="'+id+'">Excluir projeto</button>')}
$('bd').onclick=closeNS;
$('home').onclick=e=>{const T=e.target.closest.bind(e.target);let b;hp();
if(b=T('[data-m]'))menu(b.dataset.m);else if(b=T('.pc'))openP(P.find(p=>p.id==b.dataset.id));else if(b=T('[data-q]'))mkP('Projeto '+(P.length+1),b.dataset.q,5);else if(T('#nw'))newSheet('Projeto '+(P.length+1))};
$('ns').onclick=e=>{const T=e.target.closest.bind(e.target);let b;hp();
if(b=T('[data-ar]')){nA=b.dataset.ar;newSheet($('nn').value)}else if(b=T('[data-nd]')){nD=+b.dataset.nd;newSheet($('nn').value)}
else if(T('[data-go]'))mkP($('nn').value.trim()||'Projeto',nA,nD);
else if(b=T('[data-rn]')){const p=P.find(x=>x.id==b.dataset.rn);p.name=$('rn').value.trim()||p.name;saveAll();renderHome();closeNS()}
else if(b=T('[data-dp]')){const p=P.find(x=>x.id==b.dataset.dp),c=JSON.parse(JSON.stringify(p));c.id=Date.now();c.name=p.name+' cópia';c.date=Date.now();P.push(c);saveAll();renderHome();closeNS()}
else if(b=T('[data-dl]')){if(!b.dataset.a){b.dataset.a=1;b.textContent='Toque de novo para confirmar'}else{P=P.filter(x=>x.id!=b.dataset.dl);saveAll();renderHome();closeNS()}}};
function mkSample(){L=[];uid=1;const c=mk('circ',{h:200,x:200,y:360,name:'Bola',color:'#ff4fa3'});[[0,200],[2.5,1080],[5,200]].forEach(([a,v])=>put(c,'x',a,v));[[0,1],[2.5,1.6],[5,1]].forEach(([a,v])=>put(c,'s',a,v));
const x=mk('text',{text:'Motion Lite',x:640,y:130,name:'Título',color:'#35e0c2'});[[0,0],[1,1]].forEach(([a,v])=>put(x,'o',a,v));sel=null;
P=[{id:1,name:'Exemplo animado',W:1280,H:720,dur:5,uid,L:JSON.parse(JSON.stringify(L)),isrc:{},date:Date.now(),thumb:thumb(1.5)}];saveAll();L=[]}
const PRE=[['fade','Aparecer','eye'],['up','Subir','up'],['pop','Pop','circ'],['spin','Girar','redo'],['slide','Deslizar','skip1'],['out','Sumir','drop']],TT={add:'Inserir',adj:'Movimentação e transformação',op:'Opacidade',col:'Cor e preenchimento',pre:'Presets',lay:'Camadas',prj:'Projeto'};
function lyr(a){if(!sel)return;hp();const l=sel,i=L.indexOf(l);
if(a==='cl'&&t>l.st&&t<l.en)l.st=t;else if(a==='cr'&&t>l.st&&t<l.en)l.en=t;
else if(a==='sp'&&t>l.st+.05&&t<l.en-.05){const c=JSON.parse(JSON.stringify(l));c.id=uid++;c.name=l.name+' 2';c.st=t;l.en=t;L.splice(i+1,0,c);sel=c}
else if(a==='dp'){const c=JSON.parse(JSON.stringify(l));Object.assign(c,{id:uid++,name:l.name+' cópia'});c.x+=40;c.y+=40;L.splice(i+1,0,c);sel=c}
else if(a==='up'){if(i<L.length-1){L.splice(i,1);L.splice(i+1,0,l)}}
else if(a==='dl'){L=L.filter(x=>x!==l);sel=null}
commit();refresh()}
function preset(n){const l=sel;if(!l)return;const st=l.st,en=l.en,b={};['x','y','s','r','o'].forEach(p=>b[p]=val(l,p,st));const{x,y,s,r,o}=b;
const K=(p,a)=>{l.kf[p]=a.map(([d,v])=>({t:st+d,v}))};
if(n==='fade')K('o',[[0,0],[.8,o]]);
if(n==='up'){K('y',[[0,y+180],[.8,y]]);K('o',[[0,0],[.5,o]])}
if(n==='pop')K('s',[[0,0],[.45,s*1.2],[.7,s]]);
if(n==='spin'){K('r',[[0,r-180],[.9,r]]);K('o',[[0,0],[.4,o]])}
if(n==='slide'){K('x',[[0,x-340],[.8,x]]);K('o',[[0,0],[.4,o]])}
if(n==='out')l.kf.o=[{t:Math.max(st,en-.8),v:o},{t:en,v:0}];
commit();setTab('');seek(n==='out'?Math.max(st,en-1.2):st);playing=true;$('pl').innerHTML=ic('pause',1);refresh()}
$('gr').onclick=()=>{hp();setTab('prj')};$('dp').onclick=()=>lyr('dp');$('dl').onclick=()=>lyr('dl');
document.querySelectorAll('[data-op]').forEach(b=>b.onclick=()=>lyr(b.dataset.op));
loadAll();if(!P.length)mkSample();
$('pl').innerHTML=ic('play',1);renderHome();fit();requestAnimationFrame(tick);
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
