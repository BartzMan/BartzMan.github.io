(function(){var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var D={shut:['Shutoff valves','The valves at each end of the assembly. They let water be turned off so the device can be worked on or tested safely.'],
c1:['First check valve','A spring-loaded gate that opens for water moving forward and closes if water tries to move backwards.'],
c2:['Second check valve','A second gate in line behind the first, so there are two chances to stop water running the wrong way.'],
tc:['Test cocks','Small ports on the body of the device. A tester connects gauges here to measure how the check valves are holding.'],
dir:['Flow direction','Look for the arrow cast into the body. It shows the way water is meant to travel, from supply to the building. It should never run the other way.']};
var rd=$('.dread')[0];
function show(k,b){$('.hot').forEach(function(h){h.setAttribute('aria-pressed',h===b)});rd.querySelector('.n').textContent=b.dataset.n;rd.querySelector('h3').textContent=D[k][0];rd.querySelector('.txt').textContent=D[k][1]}
$('.hot').forEach(function(h){var k=h.dataset.k;h.addEventListener('click',function(){show(k,h)});h.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();show(k,h)}})});
var chips=$('.chip'),figs=$('.gal figure');
chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});var f=c.dataset.f;figs.forEach(function(g){g.hidden=!(f==='all'||g.dataset.g===f)})})});
})();
