(function(){
var tabs=document.querySelectorAll('[data-tabs] [role=tab]');
tabs.forEach(function(t){t.addEventListener('click',function(){
 tabs.forEach(function(x){x.setAttribute('aria-selected',x===t);});
 document.querySelectorAll('[data-tabs] .panel').forEach(function(p){p.toggleAttribute('data-on',p.id===t.getAttribute('aria-controls'));});
});});
var AN={
ridge:['Joint 01','Ridge','The line where two roof slopes meet at the top. Ridge pieces cap it, so water runs away from the join and not into it.','gable','Green timber gable trim on a pitched roof'],
rafter:['Joint 02','Rafters','The sloped beams that carry the whole roof. Sagging or sprung lines along the roof can mean something is happening in the frame.','deck','Workers using power drills on a roof'],
deck:['Joint 03','Deck','The boards under the roofing. A sound deck gives the shingles or tiles a flat, solid base to sit on.','tearoff','Old shingles being torn off a roof'],
flash:['Joint 04','Flashing','Thin metal around vents, chimneys and where roof meets wall. It is a common place for leaks to start.','vent','Roof vent and shingles seen from below against a grey sky'],
eave:['Joint 05','Eaves and gutter','The lower edge of the roof. It sends water off the roof and into the gutter, away from the walls.','gutter','Gutter and white downpipe under a blue sky']};
var hs=document.querySelectorAll('.truss .hot');
function show(h){var d=AN[h.getAttribute('data-an')];
 hs.forEach(function(x){x.setAttribute('aria-pressed',x===h);});
 document.getElementById('an-meta').textContent=d[0];document.getElementById('an-h').textContent=d[1];document.getElementById('an-p').textContent=d[2];
 var i=document.getElementById('an-img');i.src='images/'+d[3]+'-720.jpg';i.alt=d[4];}
hs.forEach(function(h){h.addEventListener('click',function(){show(h)});h.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();show(h)}});});
document.querySelectorAll('[data-steps] .step button').forEach(function(b){b.addEventListener('click',function(){
 document.querySelectorAll('[data-steps] .step').forEach(function(s){s.classList.remove('on');s.querySelector('button').setAttribute('aria-expanded','false');});
 b.parentNode.classList.add('on');b.setAttribute('aria-expanded','true');});});
})();
