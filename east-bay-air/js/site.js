(function(){
  var st=[].slice.call(document.querySelectorAll('.stave'));
  st.forEach(function(s){s.querySelector('button').addEventListener('click',function(){st.forEach(function(x){var on=x===s;x.classList.toggle('on',on);x.querySelector('button').setAttribute('aria-expanded',on);});});});
  var tabs=[].slice.call(document.querySelectorAll('.tabs [role=tab]'));
  function show(t){tabs.forEach(function(b){var on=b===t;b.setAttribute('aria-selected',on);document.getElementById(b.getAttribute('aria-controls')).hidden=!on;});}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){show(t)});t.addEventListener('keydown',function(e){var n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(n){var x=tabs[(i+n+tabs.length)%tabs.length];x.focus();show(x);}});});
  var chips=[].slice.call(document.querySelectorAll('.chips button')),figs=[].slice.call(document.querySelectorAll('.gal figure'));
  chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});var f=c.getAttribute('data-f');figs.forEach(function(g){g.hidden=!(f==='all'||g.getAttribute('data-c')===f);});});});
})();
