(function(){
var fan=document.getElementById('fan');
if(fan){requestAnimationFrame(function(){setTimeout(function(){fan.classList.add('open')},250)});}
/* fan chips pick a service chip */
var svcs=[].slice.call(document.querySelectorAll('.svc'));
function pick(i){svcs.forEach(function(c,k){c.classList.toggle('picked',k===i)})}
[].forEach.call(document.querySelectorAll('[data-go]'),function(a){a.addEventListener('click',function(){pick(+a.dataset.go)})});
svcs.forEach(function(c,i){c.addEventListener('click',function(){pick(i)})});
/* tips */
var data=[
['Test on the wall','Paint a large sample patch, not a tiny dab. Colours shift next to your floor, furniture and trim, so look at it beside them for a few days before you commit.','images/roller-blue-720.jpg','Blue paint rolled onto a white wall'],
['Check the light','Look at the patch in morning, afternoon and lamp light. North-facing rooms and warm bulbs can make the same shade look quite different.','images/swatches-720.jpg','Rows of colour swatches fanned out'],
['Choose the sheen','Matte hides small flaws, satin and semi-gloss wipe clean more easily. Many people use a tougher sheen on trim, doors and busy walls.','images/tray-720.jpg','Roller in a paint tray'],
['Clear the room','Move furniture away from the walls, cover floors and remove outlet covers. Repair holes and cracks first so the new coat sits on a smooth surface.','images/putty-720.jpg','A putty knife smoothing a wall']];
var st=[].slice.call(document.querySelectorAll('.step'));
function tip(i){st.forEach(function(s,k){s.setAttribute('aria-selected',k===i)});document.getElementById('sv-h').textContent=data[i][0];document.getElementById('sv-p').textContent=data[i][1];var im=document.getElementById('sv-img');im.src=data[i][2];im.removeAttribute('srcset');im.alt=data[i][3]}
st.forEach(function(s,i){s.addEventListener('click',function(){tip(i)})});
/* gallery filters */
var fb=[].slice.call(document.querySelectorAll('.filters button')),figs=[].slice.call(document.querySelectorAll('#mosaic figure')),gal=document.querySelector('.gal');
fb.forEach(function(b){b.addEventListener('click',function(){fb.forEach(function(x){x.setAttribute('aria-pressed',x===b)});var f=b.dataset.f;gal.classList.toggle('filtered',f!=='all');figs.forEach(function(g){g.hidden=!(f==='all'||g.dataset.k===f)})})});
})();
