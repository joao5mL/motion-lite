/* Motion Lite — Camadas e keyframes: propriedades, easing e valores no tempo */
const PR=[['x','Posição X',0,W,1],['y','Posição Y',0,H,1],['s','Escala',.1,4,.01],['r','Rotação',-360,360,1],['o','Opacidade',0,1,.01]];
const COL=['#35e0c2','#ff4fa3','#ffc247','#7c8cff','#ff7a45'],NM={rect:'Retângulo',circ:'Círculo',text:'Texto',img:'Imagem'};
let L=[],sel=null,t=0,dur=5,playing=false,last=0,uid=1,rec=null,expo=false,smooth=true,drag=null,cur='',sel0=null,imgs={},hist=[],hi=-1,moved=false;
function mk(type,o){const l={id:uid++,type,name:NM[type]+' '+uid,x:W/2,y:H/2,s:1,r:0,o:1,color:COL[uid%5],w:320,h:220,text:'Olá!',kf:{},hide:false,st:Math.round(t*20)/20,en:null};Object.assign(l,o);if(l.en==null)l.en=l.st+5;L.push(l);sel=l;return l}
const ez=u=>smooth?u*u*(3-2*u):u,vis=l=>!l.hide&&t>=(l.st||0)&&t<=(l.en==null?dur:l.en);
function val(l,p,tt){const k=l.kf[p];if(!k||!k.length)return l[p];if(tt<=k[0].t)return k[0].v;const n=k[k.length-1];if(tt>=n.t)return n.v;for(let i=0;i<k.length-1;i++)if(tt<k[i+1].t){const a=k[i],b=k[i+1];return a.v+(b.v-a.v)*ez((tt-a.t)/(b.t-a.t))}}
function put(l,p,tt,v){const k=l.kf[p]=l.kf[p]||[];const f=k.find(q=>Math.abs(q.t-tt)<.03);if(f)f.v=v;else{k.push({t:tt,v});k.sort((a,b)=>a.t-b.t)}}
function setP(l,p,v){if(l.kf[p]&&l.kf[p].length){put(l,p,t,v);tl()}else l[p]=v}
const hasKf=l=>l&&PR.some(([k])=>(l.kf[k]||[]).some(q=>Math.abs(q.t-t)<.03));
function size(l){if(l.type==='text'){cx.font='bold 96px system-ui,sans-serif';return[cx.measureText(l.text).width,110]}return l.type==='circ'?[l.h,l.h]:[l.w,l.h]}
