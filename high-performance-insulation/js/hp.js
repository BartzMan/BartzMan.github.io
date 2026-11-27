(function(){
 var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
 /* thermal / visible toggles (per group) */
 $('[data-thermal-toggle]').forEach(function(b){b.addEventListener('click',function(){
  var g=b.closest('[data-thermal-group]');var vis=g.classList.toggle('is-visible');
  $('[data-thermal-toggle]',g).forEach(function(x){x.setAttribute('aria-pressed',!vis);x.querySelector('b').textContent=vis?'Visible':'Thermal'})})});
 /* scan targets */
 var T=[['TARGET T-01','Roof repair','Fixing a specific problem such as damaged or missing roofing, a weak patch or a failed seam, when the rest of the roof still has life in it.','images/roofer.jpg','Roofer working on a shingled roof with a nail gun'],
 ['TARGET T-02','Roof replacement','When repairs no longer make sense, the old roofing comes off and a new roof goes on: a fresh, even surface over the whole house.','images/courses.jpg','Workers installing roof tiles on a new building'],
 ['TARGET T-03','Leak inspections','If you see a ceiling stain or a drip after rain, an inspection follows the water back to where it is getting in.','images/roof-deck.jpg','Workers drilling roof decking with power tools'],
 ['TARGET T-04','Storm damage repair','Wind and monsoon storms can lift, crack or strip roofing. This is the repair work that follows, before the next storm arrives.','images/slate.jpg','Two people working on a tiled roof']];
 var tabs=$('.hp-targets [role=tab]'),img=document.getElementById('tg-img');
 function pick(i){tabs.forEach(function(b,j){b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1});var d=T[i];document.getElementById('tg-no').textContent=d[0];document.getElementById('tg-h').textContent=d[1];document.getElementById('tg-p').textContent=d[2];img.src=d[3];img.alt=d[4];document.getElementById('tg').setAttribute('aria-labelledby','tb'+i)}
 tabs.forEach(function(b,i){b.addEventListener('click',function(){pick(i)});b.addEventListener('keydown',function(e){var n=e.key==='ArrowDown'||e.key==='ArrowRight'?1:e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:0;if(n){var k=(i+n+4)%4;tabs[k].focus();pick(k);e.preventDefault()}})});
 /* heat layers */
 var H=[['LAYER 1','Roof surface','Desert sun hits the outside of the roof all day, and dark or worn surfaces soak it up. This is the hottest layer, which is why roofing condition matters so much for the rooms underneath.'],
 ['LAYER 2','Roof deck & seams','Heat passes through the deck and any gaps, joints or worn spots. A roof surface that is continuous with no seams gives heat and water fewer ways in.'],
 ['LAYER 3','Attic air','The space under the roof can trap that heat and stay hot long after sunset. Insulation in this layer slows how fast it reaches the ceiling below.'],
 ['LAYER 4','Ceiling & rooms','Whatever is left arrives here, and the air conditioner has to remove it. Warm ceilings and rooms that are hard to cool are common signs that heat is getting through above.']];
 var ls=$('.hp-layer');
 function show(n){ls.forEach(function(x){x.classList.toggle('on',x===n)});var d=H[+n.dataset.k];document.getElementById('ht-no').textContent=d[0];document.getElementById('ht-h').textContent=d[1];document.getElementById('ht-p').textContent=d[2]}
 ls.forEach(function(n){n.addEventListener('click',function(){show(n)});n.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){show(n);e.preventDefault()}})});
})();
