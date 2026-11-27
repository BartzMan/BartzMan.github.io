(function(){
var $$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
function tabs(btns,panels,cls){btns.forEach(function(b,i){
 function pick(n){btns.forEach(function(x,k){x.setAttribute('aria-selected',k===n?'true':'false')});panels.forEach(function(p,k){p.classList.toggle('on',k===n);if(k===n)p.removeAttribute('hidden');else p.setAttribute('hidden','')})}
 b.addEventListener('click',function(){pick(i)});
 b.addEventListener('keydown',function(e){var n=null;if(e.key==='ArrowRight'||e.key==='ArrowDown')n=(i+1)%btns.length;if(e.key==='ArrowLeft'||e.key==='ArrowUp')n=(i+btns.length-1)%btns.length;if(n!==null){e.preventDefault();pick(n);btns[n].focus()}});
})}
tabs($$('.wp'),$$('.pn'));tabs($$('.phase button'),$$('.bl'));
var chips=$$('.chip'),figs=$$('.gal figure');
chips.forEach(function(c){c.addEventListener('click',function(){var f=c.getAttribute('data-f');chips.forEach(function(x){x.setAttribute('aria-pressed',x===c?'true':'false')});figs.forEach(function(g){g.classList.toggle('hide',f!=='all'&&g.getAttribute('data-c')!==f)})})});
})();