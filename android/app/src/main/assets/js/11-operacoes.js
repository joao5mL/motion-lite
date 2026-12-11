/* Motion Lite — Operações da camada (cortar, dividir, duplicar) e presets de animação */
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
