(function(){
  var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  /* floor walk tabs */
  var tabs=$('.aw-tabs [role=tab]');
  function sel(t){tabs.forEach(function(b){var on=b===t;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;document.getElementById(b.getAttribute('aria-controls')).hidden=!on})}
  tabs.forEach(function(b,i){b.addEventListener('click',function(){sel(b)});b.addEventListener('keydown',function(e){var n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(n){var t=tabs[(i+n+tabs.length)%tabs.length];t.focus();sel(t);e.preventDefault()}})});
  /* cycle diagram */
  var D=[
   ['Part A','Evaporator coil','Inside the house, cold refrigerant runs through this coil while the blower pushes warm room air across it. The coil soaks up the heat and the air leaves cooler.'],
   ['Part B','Compressor','The pump of the loop, outside. It squeezes the heat-laden refrigerant gas so it becomes hot and high-pressure, ready to shed its heat.'],
   ['Part C','Condenser coil','Outdoors, a fan pulls air across this coil. The refrigerant gives its heat up to the outside air and turns back into a liquid. This is why the outdoor unit needs clear space.'],
   ['Part D','Expansion valve','A narrow control point where the liquid refrigerant is let down in pressure. It turns very cold and heads back to the evaporator to start the loop again.']];
  var nodes=$('.aw-node');
  function show(n){nodes.forEach(function(x){x.classList.toggle('on',x===n)});var d=D[+n.dataset.k];document.getElementById('cy-no').textContent=d[0];document.getElementById('cy-h').textContent=d[1];document.getElementById('cy-p').textContent=d[2]}
  nodes.forEach(function(n){n.addEventListener('click',function(){show(n)});n.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){show(n);e.preventDefault()}})});
  if(nodes[0])nodes[0].classList.add('on');
  /* gallery filter */
  var chips=$('.aw-chips button'),figs=$('.aw-plate-grid figure');
  chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});figs.forEach(function(f){f.hidden=c.dataset.f!=='all'&&f.dataset.g!==c.dataset.f})})});
})();
