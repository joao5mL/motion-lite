/* Motion Lite — Palco: desenho no canvas e arrastar objetos com o dedo */
function draw(){cx.globalAlpha=1;cx.fillStyle='#16171d';cx.fillRect(0,0,W,H);
for(const l of L){if(!vis(l))continue;const[w,h]=size(l);cx.save();cx.translate(val(l,'x',t),val(l,'y',t));cx.rotate(val(l,'r',t)*Math.PI/180);const s=val(l,'s',t);cx.scale(s,s);cx.globalAlpha=val(l,'o',t);cx.fillStyle=l.color;
if(l.type==='rect'){cx.beginPath();cx.roundRect(-w/2,-h/2,w,h,24);cx.fill()}else if(l.type==='circ'){cx.beginPath();cx.arc(0,0,h/2,0,7);cx.fill()}
else if(l.type==='text'){cx.font='bold 96px system-ui,sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(l.text,0,0)}else if(imgs[l.imgId])cx.drawImage(imgs[l.imgId],-w/2,-h/2,w,h);
if(l===sel&&!expo){cx.globalAlpha=1;cx.strokeStyle='#35e0c2';cx.lineWidth=3/s;cx.setLineDash([12/s,7/s]);cx.strokeRect(-w/2-8,-h/2-8,w+16,h+16);cx.setLineDash([]);cx.fillStyle='#fff';for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){cx.beginPath();cx.arc(a*(w/2+8),b*(h/2+8),9/s,0,7);cx.fill();cx.stroke()}}cx.restore()}}
function hit(px,py){for(let i=L.length-1;i>=0;i--){const l=L[i];if(!vis(l))continue;const[w,h]=size(l),s=val(l,'s',t),a=-val(l,'r',t)*Math.PI/180,dx=px-val(l,'x',t),dy=py-val(l,'y',t),u=(dx*Math.cos(a)-dy*Math.sin(a))/s,v=(dx*Math.sin(a)+dy*Math.cos(a))/s;if(Math.abs(u)<=w/2+8&&Math.abs(v)<=h/2+8)return l}return null}
const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
cv.onpointerdown=e=>{const[px,py]=pt(e),l=hit(px,py);sel=l;moved=false;if(cur&&!l)setTab('');if(l){drag={dx:px-val(l,'x',t),dy:py-val(l,'y',t)};cv.setPointerCapture(e.pointerId);hp()}refresh()};
cv.onpointermove=e=>{if(!drag||!sel)return;moved=true;const[px,py]=pt(e);setP(sel,'x',px-drag.dx);setP(sel,'y',py-drag.dy)};
cv.onpointerup=()=>{if(drag&&moved)commit();drag=null};
