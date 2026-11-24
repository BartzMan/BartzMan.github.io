(function(){
var cards=[].slice.call(document.querySelectorAll('.rd-card'));
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target);}});},{threshold:.4});cards.forEach(function(c){io.observe(c)});}else{cards.forEach(function(c){c.classList.add('is-in')});}
var chips=[].slice.call(document.querySelectorAll('.chip')),gis=[].slice.call(document.querySelectorAll('.gal .gi'));
chips.forEach(function(c){c.addEventListener('click',function(){var f=c.getAttribute('data-f');chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});gis.forEach(function(g){g.classList.toggle('is-off',f!=='all'&&g.getAttribute('data-cat')!==f)});});});
var s=[].slice.call(document.querySelectorAll('.sym')),g=document.querySelector('.big-gauge .needle');
function sym(i){s.forEach(function(b,k){b.setAttribute('aria-pressed',k==i);});[].forEach.call(document.querySelectorAll('.sym-out'),function(o,k){o.hidden=k!=i;});g.style.setProperty('--a',s[i].dataset.a+'deg');}
s.forEach(function(b,i){b.addEventListener('click',function(){sym(i)});});sym(0);
})();
