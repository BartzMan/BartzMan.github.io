(function(){
var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
// service tabs
var tabs=$('.tab'),panels=$('.panel');
function pick(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1});
panels.forEach(function(p){p.hidden=p.id!==t.getAttribute('aria-controls')})}
tabs.forEach(function(t,i){t.addEventListener('click',function(){pick(t)});
t.addEventListener('keydown',function(e){var n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(n){var x=tabs[(i+n+tabs.length)%tabs.length];x.focus();pick(x)}})});
$('.strip a').forEach(function(a){a.addEventListener('click',function(){var t=document.getElementById(a.dataset.tab);if(t)pick(t)})});
// roof plan
var D={
ridge:['Ridge and hips','The high lines of the roof. From the ground, look for a ridge that sags, waves or looks uneven against the sky. A straight line is a good sign.'],
field:['Shingle field','Scan the flat areas for missing, curled, cracked or lifted pieces, and for bare patches where the surface grit has worn away. Binoculars help.'],
valley:['Valleys','Where two roof slopes meet, rainwater runs fast. Look for debris piling up, or stains on the wall or ceiling below this line.'],
flash:['Flashing and vents','Metal and rubber seals around chimneys, vents and walls. Rust, gaps or cracked sealant at these spots are a common place for leaks to begin.'],
eave:['Eaves and gutters','Check that gutters are clear, straight and firmly attached, and that no water is running down the wall behind them.'],
attic:['Inside, at the ceiling','Brown rings, peeling paint or a damp smell on a ceiling are worth a photo and a phone call. Look after rain, with the light on.']};
var out=$('.plan-read')[0];
function show(k,b){$('.hot').forEach(function(h){h.setAttribute('aria-pressed',h===b)});
out.querySelector('.n').textContent=b.dataset.n;out.querySelector('h3').textContent=D[k][0];out.querySelector('.txt').textContent=D[k][1]}
$('.hot').forEach(function(h){var k=h.dataset.k;
h.addEventListener('click',function(){show(k,h)});
h.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();show(k,h)}})});
// gallery filter
var chips=$('.chip'),figs=$('.gal figure');
chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});
var f=c.dataset.f;figs.forEach(function(g){g.hidden=!(f==='all'||g.dataset.g===f)})})});
})();
