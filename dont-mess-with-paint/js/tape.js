(function(){
var $=function(s,e){return Array.prototype.slice.call((e||document).querySelectorAll(s))};
var ps=$('.pt-panel');
ps.forEach(function(p){p.querySelector('.pt-ptab').addEventListener('click',function(){
 ps.forEach(function(q){var o=q===p;q.classList.toggle('is-open',o);q.querySelector('.pt-ptab').setAttribute('aria-expanded',o)})})});
var R=document.querySelector('.pt-result'),w=document.getElementById('chipwall');
function show(i){document.getElementById('sheenT').textContent=window.SHEEN_N[i];document.getElementById('sheenD').textContent=window.SHEENS[i];w.style.setProperty('--n',i)}
$('input[name=sheen]').forEach(function(r){r.addEventListener('change',function(){show(+r.value)})});show(0);
$('[data-f]').forEach(function(c){c.addEventListener('click',function(){
 $('[data-f]').forEach(function(x){x.classList.toggle('is-on',x===c);x.setAttribute('aria-pressed',x===c)});
 $('.pt-g').forEach(function(g){g.classList.toggle('gone',c.dataset.f!=='all'&&!g.classList.contains(c.dataset.f))})})});
})();
