(function(){var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var holes=$('.hole[data-p]'),cards=$('.card');
function pick(h){holes.forEach(function(x){x.setAttribute('aria-pressed',x===h)});cards.forEach(function(c){c.hidden=c.id!==h.dataset.p})}
holes.forEach(function(h){h.addEventListener('click',function(){pick(h)});h.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(h)}})});
var K=[['Find the main shutoff','Know where the main water shutoff is, and that it turns. If water is gushing, turning it off first limits the damage.'],
['Look under the sink','Check the pipes and the cabinet floor for damp spots, drips or a musty smell. A dry paper towel held to a joint shows slow leaks.'],
['Watch the water meter','With every tap off, see whether the meter is still moving. If it is, water is going somewhere it should not.'],
['Note what you hear and see','Write down which drain is slow, which tap drips, and when it started. It helps a plumber find the problem faster.']];
var rd=$('.kread')[0];
function key(i,b){$('.key').forEach(function(x){x.setAttribute('aria-pressed',x===b)});rd.querySelector('.n').textContent=i+1;rd.querySelector('h3').textContent=K[i][0];rd.querySelector('.txt').textContent=K[i][1]}
$('.key').forEach(function(b,i){b.addEventListener('click',function(){key(i,b)})});
var chips=$('.chip'),figs=$('.gal figure');
chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});var f=c.dataset.f;figs.forEach(function(g){g.hidden=!(f==='all'||g.dataset.g===f)})})});
})();
