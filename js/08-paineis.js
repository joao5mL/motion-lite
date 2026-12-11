/* Motion Lite — Painéis inferiores: adicionar, cor, opacidade, ajustes, presets */
function setTab(n){cur=cur===n?'':n;document.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===cur));$('sh').classList.toggle('open',!!cur);if(cur)sheet()}
document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{hp();setTab(b.dataset.t)});
function sheet(){const s=$('sh');let h='';
if(cur==='add')h='<div class="g">'+['rect','circ','text','image'].map(k=>'<button class="cd" data-add="'+(k==='image'?'img':k)+'">'+ic(k)+(k==='image'?'Imagem':NM[k])+'</button>').join('')+'</div>';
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
if(b=T('[data-add]')){if(b.dataset.add==='img')return $('fi').click();mk(b.dataset.add,b.dataset.add==='circ'?{h:240}:{});commit();setTab('');refresh()}
else if(b=T('[data-c]')){sel.color=b.dataset.c;commit()}
else if(b=T('[data-d]')){dur=+b.dataset.d;t=Math.min(t,dur);commit();tl();sheet()}
else if(T('[data-clear]')){L=[];sel=null;commit();refresh()}
else if(b=T('[data-act]')){const l=L.find(x=>x.id==T('.lr').dataset.id),a=b.dataset.act;sel=l;
if(a==='eye')l.hide=!l.hide;else if(a==='dup'){const c=JSON.parse(JSON.stringify(l));Object.assign(c,{id:uid++,name:l.name+' cópia'});c.x+=40;c.y+=40;L.push(c);sel=c}
else if(a==='up'){const i=L.indexOf(l);if(i<L.length-1){L.splice(i,1);L.splice(i+1,0,l)}}else{L=L.filter(x=>x!==l);sel=L[L.length-1]||null}commit();refresh()}
else if(b=T('.lr')){sel=L.find(x=>x.id==b.dataset.id);refresh()}};
$('fi').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(500/im.width,400/im.height,1),l=mk('img',{w:im.width*k,h:im.height*k});l.imgId=l.id;imgs[l.id]=im;isrc[l.id]=r.result;commit();setTab('');refresh()};im.src=r.result};r.readAsDataURL(f);e.target.value=''};
function selUI(){$('app').classList.toggle('hasel',!!sel);$('ti').textContent=sel?sel.name:(curP?curP.name:'Motion Lite');if(!sel&&['adj','op','col','pre'].includes(cur))setTab('')}
function refresh(){selUI();tl();if(cur)sheet();sync()}
$('un').onclick=()=>go(-1);$('re').onclick=()=>go(1);
