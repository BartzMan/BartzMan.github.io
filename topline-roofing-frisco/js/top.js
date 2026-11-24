(function(){
var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var t=$('[data-rl]');
t.forEach(function(b){b.addEventListener('click',function(){t.forEach(function(x){var on=x===b;x.setAttribute('aria-selected',on);document.getElementById('rp-'+x.dataset.rl).hidden=!on})})});
var chips=$('.chips button'),figs=$('.gal-row figure');
chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});figs.forEach(function(f){f.hidden=!(c.dataset.f==='all'||f.dataset.cat===c.dataset.f)})})});
})();
