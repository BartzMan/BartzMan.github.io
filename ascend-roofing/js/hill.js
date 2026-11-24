(function(){
var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var tabs=$('[role=tab]');
function pick(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on})}
tabs.forEach(function(t,i){t.addEventListener('click',function(){pick(t)});t.addEventListener('keydown',function(e){var n=e.key==='ArrowRight'||e.key==='ArrowDown'?1:e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:0;if(n){e.preventDefault();var x=tabs[(i+n+tabs.length)%tabs.length];pick(x);x.focus()}})});
var n=document.getElementById('step-n');
$('#flight button').forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');n.textContent=$('#flight button[aria-pressed=true]').length})});
$('.chips button').forEach(function(c){c.addEventListener('click',function(){$('.chips button').forEach(function(x){x.setAttribute('aria-pressed',x===c)});var f=c.dataset.f;$('.gal figure').forEach(function(g){g.hidden=!(f==='all'||g.dataset.c===f)})})});
})();
