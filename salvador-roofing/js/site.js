(function(){
var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
/* seam panels */
var panels=$('.panel');
panels.forEach(function(p){p.addEventListener('click',function(){panels.forEach(function(q){q.classList.remove('on');q.setAttribute('aria-expanded','false')});p.classList.add('on');p.setAttribute('aria-expanded','true')});
p.addEventListener('mouseenter',function(){if(matchMedia('(hover:hover) and (min-width:721px)').matches)p.click()})});
/* storm steps */
var steps=$('.step'),imgs=$('.stage img'),h=$('#stage-h'),t=$('#stage-t'),n=$('#stage-n');
function setStep(i){steps.forEach(function(s,k){s.setAttribute('aria-selected',k===i)});imgs.forEach(function(m,k){m.classList.toggle('on',k===i)});var s=steps[i];h.textContent=s.dataset.h;t.textContent=s.dataset.t;n.textContent='Step '+(i+1)+' of '+steps.length}
steps.forEach(function(s,i){s.addEventListener('click',function(){setStep(i)})});if(steps.length)setStep(0);
/* anatomy */
var info={panel:['Metal panel','The visible roof surface. Standing-seam panels run from the ridge to the eave in long strips and lock together along raised seams, so there are no exposed fasteners across the flat of the roof.'],clip:['Seam and clip','The raised seam joins neighbouring panels. Hidden clips hold each panel to the deck while letting the metal expand and contract with Texas heat.'],under:['Underlayment','A water-resistant layer under the panels. It is a second line of defence against wind-driven rain and condensation.'],deck:['Roof deck','The structural base, usually plywood or boards on the rafters. A roofer checks it for soft or damaged spots before anything new goes on top.'],flash:['Flashing','Formed metal at edges, valleys, chimneys and vents. Most leaks start at these joins rather than in the middle of a roof surface.']};
var pins=$('.pin'),ah=$('#anat-h'),ap=$('#anat-p');
pins.forEach(function(p){p.addEventListener('click',function(){pins.forEach(function(q){q.setAttribute('aria-pressed','false')});p.setAttribute('aria-pressed','true');var d=info[p.dataset.k];ah.textContent=d[0];ap.textContent=d[1]})});
/* gallery filter */
var chips=$('.chip'),shots=$('.shot');
chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});shots.forEach(function(s){s.hidden=!(c.dataset.f==='all'||s.dataset.t.indexOf(c.dataset.f)>-1)})})});
})();
