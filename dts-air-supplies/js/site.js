(function(){
 var q=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
 var info={cool:['AC repair','When the system runs but the house will not cool, or it will not start at all, the fault is found and fixed.'],heat:['Heating repair','When the heat is weak, uneven or gone on a cold morning, this is the service to ask for.'],old:['AC installation & replacement','An old or worn-out system swapped for a new one sized for the home, or a first system in a new space.'],tune:['Seasonal tune-ups','A check-over before summer and winter, so small problems are caught before the weather tests the system.'],stat:['Thermostats','The control on the wall that tells the system what to do. Replaced or set up when it is faulty or out of date.'],furn:['Furnace & heat pump service','Furnaces warm the air with fuel or electricity; heat pumps move heat in and out. Both need servicing to keep going.']};
 var sy=q('.symptoms button'),vt=q('[data-vt]')[0],vp=q('[data-vp]')[0],vl=q('[data-vl]')[0];
 sy.forEach(function(b){b.addEventListener('click',function(){sy.forEach(function(x){x.setAttribute('aria-pressed',x===b)});var i=info[b.dataset.k];vt.textContent=i[0];vp.textContent=i[1];vl.setAttribute('href','#svc-'+b.dataset.k)})});
 vl.addEventListener('click',function(){var t=document.getElementById(vl.getAttribute('href').slice(1));if(t){t.classList.add('hit');setTimeout(function(){t.classList.remove('hit')},2200)}});
 q('[data-tabs]').forEach(function(w){var tabs=q('[role=tab]',w),pn=q('[role=tabpanel]',w);
  function sel(i){tabs.forEach(function(t,k){t.setAttribute('aria-selected',k===i)});pn.forEach(function(p,k){p.classList.toggle('on',k===i)})}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(i)});t.addEventListener('keydown',function(e){var n=e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0;if(n){e.preventDefault();var j=(i+n+tabs.length)%tabs.length;sel(j);tabs[j].focus()}})})});
 var chips=q('.chips button'),figs=q('[data-gallery] figure');
 chips.forEach(function(b){b.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===b)});figs.forEach(function(f){f.classList.toggle('off',b.dataset.f!=='all'&&f.dataset.c!==b.dataset.f)})})});
})();
