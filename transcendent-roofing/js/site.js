(function(){
  var sky=document.getElementById('sky'),tabs=[].slice.call(document.querySelectorAll('.clock [role=tab]'));
  function show(t){tabs.forEach(function(b){var on=b===t;b.setAttribute('aria-selected',on);document.getElementById(b.getAttribute('aria-controls')).hidden=!on;});sky.setAttribute('data-t',t.getAttribute('data-t'));}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){show(t)});t.addEventListener('keydown',function(e){var n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(n){var x=tabs[(i+n+tabs.length)%tabs.length];x.focus();show(x);}});});
  [].slice.call(document.querySelectorAll('[data-go]')).forEach(function(a){a.addEventListener('click',function(){var t=tabs[+a.getAttribute('data-go')];if(t)show(t);});});
  var cb=[].slice.call(document.querySelectorAll('#ticks input')),mc=document.getElementById('mcount'),mn=document.getElementById('mnote');
  var N=['Nothing ticked yet. A roof that looks fine from the ground can still deserve a proper look now and then.','One thing noticed. Worth keeping an eye on, and mentioning to a roofer if it grows.','Two signs. A roof inspection would help you understand what is going on.','Three signs. It is a good time to have a roofer take a proper look.','Four signs. Have the roof looked at soon, and keep off it yourself.','All five. Please have a roofer inspect it, and stay off the roof yourself.'];
  cb.forEach(function(c){c.addEventListener('change',function(){var n=cb.filter(function(x){return x.checked}).length;mc.textContent=n;mn.textContent=N[n];});});
  var chips=[].slice.call(document.querySelectorAll('.chips button')),figs=[].slice.call(document.querySelectorAll('.gal figure'));
  chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});var f=c.getAttribute('data-f');figs.forEach(function(g){g.hidden=!(f==='all'||g.getAttribute('data-c')===f);});});});
})();
