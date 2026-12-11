/* Motion Lite — Timeline: régua, trilhas, arrastar bordas, zoom e transporte */
let PAD=190,pz=80,tdrag=null;const ICN={rect:'rect',circ:'circ',text:'text',img:'image'};
const fmt=x=>{const m=Math.floor(x/60),q=Math.floor(x%60),f=Math.floor((x%1)*30);return[m,q,f].map(v=>String(v).padStart(2,'0')).join(':')};
function calcDur(){dur=L.length?Math.max(1,...L.map(l=>l.en==null?(l.st||0)+5:l.en)):5}
function rulerH(){const stp=[.5,1,2,5,10,30,60,120,300].find(x=>x*pz>=56)||600;let h='';for(let x=0;x<=dur+1e-6;x+=stp)h+='<u style="left:'+(PAD+x*pz)+'px">'+(x>=60?Math.floor(x/60)+':'+String(Math.round(x%60)).padStart(2,'0'):x+'s')+'</u>';return h}
function tl(){calcDur();const el=$('tb'),sy=el.scrollTop;PAD=el.clientWidth/2||190;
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
