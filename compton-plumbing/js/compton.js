(function(){
var hots=[].slice.call(document.querySelectorAll('.hot,.index button'));
function pick(id){hots.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.id===id)});
[].forEach.call(document.querySelectorAll('.dpane'),function(p){p.hidden=p.dataset.id!==id})}
hots.forEach(function(b){b.addEventListener('click',function(){pick(b.dataset.id)})});
[].forEach.call(document.querySelectorAll('.dcard'),function(c){c.addEventListener('click',function(){c.setAttribute('aria-expanded',c.getAttribute('aria-expanded')!=='true')})});
var chips=[].slice.call(document.querySelectorAll('.chip'));
chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});
[].forEach.call(document.querySelectorAll('.grid figure'),function(f){f.hidden=!(c.dataset.f==='all'||f.dataset.k===c.dataset.f)})})});
})();
