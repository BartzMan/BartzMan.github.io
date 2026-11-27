(function(){
var bs=[].slice.call(document.querySelectorAll('.board'));
bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b)});
[].forEach.call(document.querySelectorAll('.qpane'),function(p){p.hidden=p.dataset.id!==b.dataset.id})})});
[].forEach.call(document.querySelectorAll('.tide li button'),function(c){c.addEventListener('click',function(){c.setAttribute('aria-expanded',c.getAttribute('aria-expanded')!=='true')})});
var chips=[].slice.call(document.querySelectorAll('.chip'));
chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});
[].forEach.call(document.querySelectorAll('.grid figure'),function(f){f.hidden=!(c.dataset.f==='all'||f.dataset.k===c.dataset.f)})})});
})();
