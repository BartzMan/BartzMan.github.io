(function(){
var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var ps=$('[data-acc]');
ps.forEach(function(p){p.querySelector('.acc-h').addEventListener('click',function(){ps.forEach(function(x){var on=x===p;x.classList.toggle('is-on',on);x.querySelector('.acc-h').setAttribute('aria-expanded',on)})})});
var st=$('[data-se]');
st.forEach(function(b){b.addEventListener('click',function(){st.forEach(function(x){var on=x===b;x.setAttribute('aria-selected',on);document.getElementById('sp-'+x.dataset.se).hidden=!on})})});
var chips=$('.chips button'),figs=$('.g-row figure');
chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});figs.forEach(function(f){f.hidden=!(c.dataset.f==='all'||f.dataset.cat===c.dataset.f)})})});
})();
