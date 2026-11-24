(function(){'use strict';
document.querySelectorAll('.yd-door').forEach(function(b){b.addEventListener('click',function(){
  var open=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',open);
  b.closest('.yd-car').classList.toggle('open',open);
  b.querySelector('.yd-opener').textContent=open?'Close door':'Slide door';
})});
document.querySelectorAll('.yd-row>button').forEach(function(b){b.addEventListener('click',function(){
  document.querySelectorAll('.yd-row>button').forEach(function(x){var on=x===b&&x.getAttribute('aria-expanded')!=='true';x.setAttribute('aria-expanded',on);document.getElementById(x.getAttribute('aria-controls')).hidden=!on;x.querySelector('.yd-st').textContent=on?'Now boarding':'Boarding'});
})});
var chips=document.querySelectorAll('.yd-chips button'),figs=document.querySelectorAll('.yd-mosaic figure'),m=document.querySelector('.yd-mosaic');
chips.forEach(function(c){c.addEventListener('click',function(){
  chips.forEach(function(x){var on=x===c;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});
  var f=c.getAttribute('data-f');m.classList.toggle('flt',f!=='all');
  figs.forEach(function(g){g.hidden=!(f==='all'||g.getAttribute('data-c')===f)});
})});
})();
