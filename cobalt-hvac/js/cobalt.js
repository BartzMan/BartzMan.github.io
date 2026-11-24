(function(){
var $=function(s,e){return Array.prototype.slice.call((e||document).querySelectorAll(s))};
// season + steps
$('.cg-season [data-season]').forEach(function(c){c.addEventListener('click',function(){
 $('.cg-season [data-season]').forEach(function(x){x.classList.toggle('is-on',x===c);x.setAttribute('aria-pressed',x===c)});
 $('.cg-step').forEach(function(s){s.hidden=s.dataset.season!==c.dataset.season})})});
$('.cg-step button').forEach(function(b){b.addEventListener('click',function(){var li=b.parentNode,o=li.classList.toggle('is-open');b.setAttribute('aria-expanded',o)})});
var first=$('.cg-step button')[0];if(first){first.click()}
// gallery filter
$('[data-f]').forEach(function(c){c.addEventListener('click',function(){
 $('[data-f]').forEach(function(x){x.classList.toggle('is-on',x===c);x.setAttribute('aria-pressed',x===c)});
 $('.cg-w').forEach(function(w){w.classList.toggle('gone',c.dataset.f!=='all'&&!w.classList.contains(c.dataset.f))})})});
})();
