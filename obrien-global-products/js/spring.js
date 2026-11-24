(function(){'use strict';
var say=document.getElementById('sp-say');
document.querySelectorAll('.sp-ripples button').forEach(function(b){b.addEventListener('click',function(){
  document.querySelectorAll('.sp-stone.hit').forEach(function(s){s.classList.remove('hit')});
  var t=document.getElementById(b.getAttribute('data-go'));
  say.textContent=b.getAttribute('data-say');
  document.querySelectorAll('.sp-ripples button').forEach(function(x){x.classList.toggle('on',x===b)});
  if(t){t.classList.add('hit');t.scrollIntoView({behavior:'smooth',block:'center'})}
})});
var chips=document.querySelectorAll('.sp-filters button'),figs=document.querySelectorAll('.sp-gal figure'),gal=document.querySelector('.sp-gal');
chips.forEach(function(c){c.addEventListener('click',function(){
  chips.forEach(function(x){var on=x===c;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});
  var f=c.getAttribute('data-f');gal.classList.toggle('flt',f!=='all');
  figs.forEach(function(g){g.hidden=!(f==='all'||g.getAttribute('data-c')===f)});
})});
})();
