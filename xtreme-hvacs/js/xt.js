(function(){
 var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
 var w=document.querySelector('[data-wipe]');
 if(w){var r=w.querySelector('input');r.addEventListener('input',function(){w.style.setProperty('--p',r.value+'%')})}
 var ch=$('.xt-chips button'),ts=$('.xt-tile');
 ch.forEach(function(b){b.addEventListener('click',function(){ch.forEach(function(x){x.setAttribute('aria-pressed',x===b)});ts.forEach(function(t){t.classList.toggle('dim',b.dataset.f!=='all'&&t.dataset.g!==b.dataset.f)})})});
 var D=[['06:00 · coolest part of the day','Pre-cool while it is mild','Let the house cool down while the air outside is at its mildest. Open blinds on the shaded sides for light, then close the east-facing ones as the sun climbs.',63,106],
 ['12:00 · sun overhead','Shut the sun out','Close blinds or curtains on sun-facing windows. Cooking and laundry add heat to the house, so save them for later in the day if you can.',200,48],
 ['16:00 · peak heat','Hold steady, keep air moving','Resist constantly changing the thermostat; a steady setting is easier on the system. Check that furniture is not blocking vents and that the outdoor unit has clear space around it.',290,71],
 ['22:00 · outside cools off','Check the filter','After a hard-working day, look at the air filter: if you cannot see light through it, replace it with the same size. Ceiling fans can help move cooler air around the room.',351,120]];
 var tabs=$('.xt-times [role=tab]'),sun=document.getElementById('xt-sun');
 function pick(i){tabs.forEach(function(b,j){b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1});var d=D[i];document.getElementById('xd-n').textContent=d[0];document.getElementById('xd-h').textContent=d[1];document.getElementById('xd-p').textContent=d[2];sun.setAttribute('cx',d[3]);sun.setAttribute('cy',d[4]);sun.setAttribute('fill',i===3?'#8fe3ff':'#ffb000');document.getElementById('xt-dp').setAttribute('aria-labelledby','xd'+i)}
 tabs.forEach(function(b,i){b.addEventListener('click',function(){pick(i)});b.addEventListener('keydown',function(e){var n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(n){var k=(i+n+4)%4;tabs[k].focus();pick(k);e.preventDefault()}})});
})();
