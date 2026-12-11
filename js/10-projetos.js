/* Motion Lite — Projetos: salvar, abrir, tela inicial e projeto de exemplo */
const AR={'16:9':[1280,720],'9:16':[720,1280],'1:1':[1000,1000],'4:5':[960,1200]},K='ml_p';
let P=[],curP=null,isrc={},tmr=0,noSave=false,nA='16:9',nD=5;
const loadAll=()=>{try{P=JSON.parse(localStorage.getItem(K)||'[]')}catch(e){P=[]}},saveAll=()=>{try{localStorage.setItem(K,JSON.stringify(P))}catch(e){}};
function thumb(tt){const o=t,oe=expo;t=tt||0;expo=true;draw();const k=Math.min(360/W,360/H),c=document.createElement('canvas');c.width=W*k;c.height=H*k;c.getContext('2d').drawImage(cv,0,0,c.width,c.height);t=o;expo=oe;return c.toDataURL('image/jpeg',.7)}
const sched=()=>{if(noSave||!curP)return;clearTimeout(tmr);tmr=setTimeout(saveCur,700)};
function saveCur(){if(!curP)return;Object.assign(curP,{W,H,dur,uid,L:JSON.parse(JSON.stringify(L)),isrc,date:Date.now(),thumb:thumb()});saveAll()}
function openP(p){noSave=true;curP=p;W=p.W;H=p.H;cv.width=W;cv.height=H;PR[0][3]=W;PR[1][3]=H;dur=p.dur;uid=p.uid;L=JSON.parse(JSON.stringify(p.L));L.forEach(l=>{l.st=l.st||0;if(l.en==null)l.en=p.dur||5});calcDur();isrc=p.isrc||{};imgs={};for(const id in isrc){const im=new Image();im.src=isrc[id];imgs[id]=im}
sel=null;t=0;playing=false;$('pl').innerHTML=ic('play',1);hist=[];hi=-1;if(cur)setTab(cur);commit();$('ti').textContent=p.name;$('home').style.display='none';noSave=false;fit();refresh()}
function goHome(){clearTimeout(tmr);saveCur();curP=null;playing=false;if(cur)setTab(cur);renderHome();$('home').style.display='block'}
$('bk').onclick=()=>{hp();if(sel){sel=null;refresh()}else goHome()};
function renderHome(){P.sort((a,b)=>b.date-a.date);$('pg').innerHTML=P.length?P.map(p=>'<div class="pc" data-id="'+p.id+'"><div class="pt">'+(p.thumb?'<img src="'+p.thumb+'">':'')+'<button class="mb" data-m="'+p.id+'">'+ic('more',1)+'</button></div><div class="pi"><b>'+esc(p.name)+'</b><span>'+p.dur+' s · '+p.W+'×'+p.H+' · '+new Date(p.date).toLocaleDateString('pt-BR')+'</span></div></div>').join(''):'<div class="mu" style="grid-column:1/3">Nenhum projeto ainda. Toque no + para criar.</div>'}
function mkP(name,a,d){const[w,h]=AR[a],p={id:Date.now(),name,W:w,H:h,dur:d,uid:1,L:[],isrc:{},date:Date.now(),thumb:''};P.push(p);saveAll();closeNS();openP(p);setTab('add')}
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
