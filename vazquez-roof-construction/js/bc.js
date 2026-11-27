var BCTIPS=[["Look at the roofline", "From the ground, scan the whole roof. Cracked or slipped tiles, missing shingles and dark patches are worth noting."], ["Check the ceilings", "Inside, look for new stains, bubbling paint or a damp smell on ceilings and upper walls, especially after rain."], ["Look in the gutters", "Bits of tile, grit or shingle granules in gutters and at downspouts can point to a roof that is wearing."], ["Photograph and call", "Take dated photos of anything that looks off. If water is coming in, protect belongings and call a roofer. Stay off the roof."]];
(function(){
 var tl=[].slice.call(document.querySelectorAll('.tl')),box=document.querySelector('.tipbox');
 var tips=window.BCTIPS;
 tl.forEach(function(t,i){t.addEventListener('click',function(){tl.forEach(function(x){x.setAttribute('aria-selected',x===t)});box.querySelector('h3').textContent=tips[i][0];box.querySelector('p').textContent=tips[i][1]})});
 var chips=[].slice.call(document.querySelectorAll('.chip')),figs=[].slice.call(document.querySelectorAll('.mos figure'));
 chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});var f=c.dataset.f;figs.forEach(function(g){g.classList.toggle('hide',f!=='all'&&g.dataset.t.indexOf(f)<0)})})});
})();
