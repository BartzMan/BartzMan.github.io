(function(){
  var bands=[].slice.call(document.querySelectorAll('.sb'));
  function open(b){bands.forEach(function(x){var on=x===b;x.classList.toggle('open',on);x.querySelector('.sb-h').setAttribute('aria-expanded',on)})}
  bands.forEach(function(b){b.querySelector('.sb-h').addEventListener('click',function(){open(b.classList.contains('open')?null:b)})});
  if(bands[0])open(bands[0]);
  var cks=[].slice.call(document.querySelectorAll('.checks input')),sun=document.querySelector('.sunrise'),pct=document.querySelector('.sunrise .pct');
  function rise(){var n=cks.filter(function(c){return c.checked}).length;if(sun){sun.style.setProperty('--rise',n/cks.length);pct.textContent=n+' of '+cks.length+' checked'}}
  cks.forEach(function(c){c.addEventListener('change',rise)});rise();
  var chips=[].slice.call(document.querySelectorAll('.chip')),figs=[].slice.call(document.querySelectorAll('.arches figure'));
  chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});figs.forEach(function(g){g.classList.toggle('off',c.dataset.f!=='all'&&g.dataset.t!==c.dataset.f)})})});
})();
