(function(){
var pl=document.querySelectorAll('[data-plates] .plate');
pl.forEach(function(p){p.querySelector('.tg').addEventListener('click',function(){pl.forEach(function(x){x.setAttribute('data-open',x===p);x.querySelector('.tg').setAttribute('aria-expanded',x===p)})})});
var R=[['Drain cleaning','Slow drain','Hair, soap and grease build up inside a drain over time. A drain strainer helps catch hair. Skip harsh chemical cleaners, which can be rough on pipes.','If the drain keeps slowing, it is time to call a plumber.','drain','Chrome sink drain strainer seen from above'],
['Faucets, toilets and fixtures','Dripping tap','A steady drip is usually a worn part inside the tap. Check the handle is fully closed, and turn off the small valve under the sink if you need to stop it.','A drip that carries on is worth a repair, as it wastes water.','brass','Brass tap over a white sink'],
['Water heaters','Lukewarm water','First check the heater is switched on and set to a normal temperature, and that nothing has tripped at the breaker. Do not open the tank yourself.','If it is still lukewarm, or the tank is wet, call a plumber.','manifold','Cluster of valves on grey pipes'],
['Leak repair or pipe repair','Damp spot or hissing','Find your main water shut-off valve before you ever need it. If you hear hissing or find a damp wall, turn the water off there.','Then call a plumber. Do not cut into walls yourself.','pipes2','Bundle of copper pipes meeting at a junction']];
var b=document.querySelectorAll('[data-syms] button');
b.forEach(function(x){x.addEventListener('click',function(){var d=R[+x.dataset.k];b.forEach(function(y){y.setAttribute('aria-pressed',y===x)});
document.getElementById('r-tag').textContent='Points to: '+d[0];document.getElementById('r-h').textContent=d[1];document.getElementById('r-p').textContent=d[2];document.getElementById('r-s').textContent=d[3];
var i=document.getElementById('r-img');i.src='images/'+d[4]+'-720.jpg';i.alt=d[5];})});
var ch=document.querySelectorAll('[data-chips] button'),fg=document.querySelectorAll('.gal figure');
ch.forEach(function(c){c.addEventListener('click',function(){ch.forEach(function(y){y.setAttribute('aria-pressed',y===c)});fg.forEach(function(f){f.hidden=!(c.dataset.f==='all'||f.dataset.c===c.dataset.f)})})});
})();
