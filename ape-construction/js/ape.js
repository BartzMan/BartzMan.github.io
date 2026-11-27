(function(){
var T=[
["Look at the roofline","From the ground, or from across the street, look along the roof. Missing, curled or cracked shingles and tiles, and any line that sags or dips, are worth noting.","images/shingles-720.jpg"],
["Check the gutters","Look at the gutters and downspouts. Loose sections, debris, or a gritty build-up of shingle granules near the downspout can point to a roof that is wearing.","images/gutter-720.jpg"],
["Scan the ceilings","Indoors, look at ceilings and the tops of walls for brown stains, bubbling paint or a damp smell. A ring that grows after rain is a clue to where water is getting in.","images/drip-720.jpg"],
["Walk the yard","After a storm, walk around the outside of the house. Pieces of shingle, tile or flashing on the ground tell you something came loose up above.","images/storm-720.jpg"],
["Know when to call","Photos of what you found, plus a note of when you saw it, make a roofer's job easier. If water is coming in or something is loose, turn off power in the wet area and call a pro.","images/slate-720.jpg"]];
var tabs=[].slice.call(document.querySelectorAll('.check-tab')),h=document.getElementById('cp-h'),p=document.getElementById('cp-p'),im=document.getElementById('cp-img');
function sel(i){tabs.forEach(function(t,k){t.setAttribute('aria-selected',k===i)});h.textContent=T[i][0];p.textContent=T[i][1];im.style.opacity=0;setTimeout(function(){im.src=T[i][2];im.style.opacity=.55},180)}
tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(i)});t.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();tabs[(i+1)%5].focus();sel((i+1)%5)}if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();tabs[(i+4)%5].focus();sel((i+4)%5)}})});
var chips=[].slice.call(document.querySelectorAll('.chip')),figs=[].slice.call(document.querySelectorAll('.gal figure'));
chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});var f=c.dataset.f;figs.forEach(function(g){g.hidden=!(f==='all'||g.dataset.t===f)})})});
})();
