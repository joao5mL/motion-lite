/* Motion Lite — Histórico: desfazer e refazer */
const snap=()=>JSON.stringify({L,sel:sel&&sel.id,dur,uid});
function commit(){hist=hist.slice(0,hi+1);hist.push(snap());hi=hist.length-1;if(hist.length>40){hist.shift();hi--}ubtn();sched()}
function go(d){const n=hi+d;if(n<0||n>=hist.length)return;hi=n;const o=JSON.parse(hist[n]);L=o.L;dur=o.dur;t=Math.min(t,dur);sel=L.find(l=>l.id==o.sel)||null;refresh();ubtn()}
const ubtn=()=>{$('un').disabled=hi<1;$('re').disabled=hi>=hist.length-1};
