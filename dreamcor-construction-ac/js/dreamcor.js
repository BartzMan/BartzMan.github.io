(function(){
var tabs=[].slice.call(document.querySelectorAll('.stall'));
tabs.forEach(function(t){t.addEventListener('click',function(){
tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);var p=document.getElementById(x.getAttribute('aria-controls'));p.hidden=!on;p.classList.toggle('on',on)})})});
[].forEach.call(document.querySelectorAll('.jump'),function(j){j.addEventListener('click',function(){j.setAttribute('aria-expanded',j.getAttribute('aria-expanded')!=='true')})});
var chips=[].slice.call(document.querySelectorAll('.chip'));
chips.forEach(function(c){c.addEventListener('click',function(){
chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});
var f=c.dataset.f;[].forEach.call(document.querySelectorAll('.grid figure'),function(fg){fg.hidden=!(f==='all'||fg.dataset.k===f)})})});
})();
