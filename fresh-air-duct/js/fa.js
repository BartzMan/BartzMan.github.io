(function(){
var $$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var pins=$$('.plan .pin'),pv=$$('.pv');
function pick(n){pins.forEach(function(p,k){p.setAttribute('aria-selected',k===n?'true':'false')});pv.forEach(function(v,k){v.classList.toggle('on',k===n)})}
pins.forEach(function(p,i){p.addEventListener('click',function(){pick(i)});p.addEventListener('keydown',function(e){var n=null;if(e.key==='ArrowRight'||e.key==='ArrowDown')n=(i+1)%pins.length;if(e.key==='ArrowLeft'||e.key==='ArrowUp')n=(i+pins.length-1)%pins.length;if(n!==null){e.preventDefault();pick(n);pins[n].focus()}})});
var checks=$$('.check'),rr=$$('.rr'),mn=document.getElementById('meter-n');
var cols=['#aab9b6','#6fdcb8'];
function upd(){var n=checks.filter(function(c){return c.hasAttribute('data-done')}).length;mn.textContent=n+' of 5';
 rr.forEach(function(r,i){var f=n/5;r.style.stroke=n>=i*1.6+1?'#1f8f73':(n>0?'#8fdcc0':'#aab9b6');r.style.opacity=.45+.55*f;r.style.strokeWidth=9;});
 var w=document.querySelector('.ribbons svg');w.style.filter='none'}
checks.forEach(function(c){var b=c.querySelector('button');b.addEventListener('click',function(){var o=c.hasAttribute('data-open');checks.forEach(function(x){x.removeAttribute('data-open');x.querySelector('button').setAttribute('aria-expanded','false')});if(!o){c.setAttribute('data-open','');b.setAttribute('aria-expanded','true')}
 if(c.hasAttribute('data-done')&&o)c.removeAttribute('data-done');else c.setAttribute('data-done','');upd()})});
upd();
var chips=$$('.chip'),figs=$$('.gal figure');
chips.forEach(function(c){c.addEventListener('click',function(){var f=c.getAttribute('data-f');chips.forEach(function(x){x.setAttribute('aria-pressed',x===c?'true':'false')});figs.forEach(function(g){g.classList.toggle('hide',f!=='all'&&g.getAttribute('data-c')!==f)})})});
})();