(function(){
[].forEach.call(document.querySelectorAll('.shutter'),function(s){s.addEventListener('click',function(){s.setAttribute('aria-expanded',s.getAttribute('aria-expanded')!=='true')})});
var tabs=[].slice.call(document.querySelectorAll('.tab'));
tabs.forEach(function(t){t.addEventListener('click',function(){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);document.getElementById(x.getAttribute('aria-controls')).hidden=!on})})});
var chips=[].slice.call(document.querySelectorAll('.chip'));
chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});
[].forEach.call(document.querySelectorAll('.grid figure'),function(f){f.hidden=!(c.dataset.f==='all'||f.dataset.k===c.dataset.f)})})});
})();
