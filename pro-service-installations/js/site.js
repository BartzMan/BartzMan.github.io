(function(){
  var tabs=[].slice.call(document.querySelectorAll('.bay-tabs [role=tab]'));
  function show(t){tabs.forEach(function(b){var on=b===t;b.setAttribute('aria-selected',on);var p=document.getElementById(b.getAttribute('aria-controls'));p.hidden=!on;});}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){show(t)});t.addEventListener('keydown',function(e){var n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(n){var x=tabs[(i+n+tabs.length)%tabs.length];x.focus();show(x);}});});
  [].forEach.call(document.querySelectorAll('.steps button'),function(b){b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',!o);b.parentNode.classList.toggle('open',!o);});});
  var chips=[].slice.call(document.querySelectorAll('.chips button')),figs=[].slice.call(document.querySelectorAll('.gal figure'));
  chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});var f=c.getAttribute('data-f');figs.forEach(function(g){g.hidden=!(f==='all'||g.getAttribute('data-c')===f);});});});
})();
