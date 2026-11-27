(function(){
var D=[
["The house is not cooling",["Check the thermostat is set to Cool and the temperature is below the room temperature.","Look at the air filter; a very dirty one can restrict airflow.","Check the breaker panel for a tripped breaker."],"If it still is not cooling, the system likely needs a diagnosis and repair.","#s-repair"],
["Cold house, no heat",["Check the thermostat is set to Heat and the temperature is set above the room temperature.","Replace the thermostat batteries if it has any.","Check that the filter is not badly clogged."],"A heating system that stays off after those basics usually needs a repair visit. If it is a heat pump, it is a heat pump service.","#s-heat"],
["Odd noises or smells",["Switch the system off at the thermostat.","Note what the sound is and when it happens: rattling, buzzing, squealing or banging.","A burning or gas smell is a reason to leave the house and call the utility, not wait."],"Describing the noise clearly helps a technician narrow it down faster.","#s-repair"],
["Some rooms too warm",["Make sure vents are open and not blocked by furniture or rugs.","Check that interior doors are not cutting off airflow.","Notice whether the thermostat sits in a hot or sunny spot."],"Uneven rooms can point to the thermostat, the airflow or the system size. A tune-up is a good place to start.","#s-tune"],
["The system is old",["Think about how often it has needed repairs lately.","Notice whether the house takes longer to cool than it used to.","Check whether the outdoor unit is rusty, noisy or leaking."],"If repairs keep stacking up, ask about replacement. A newer system can also come with a new thermostat.","#s-install"]];
var b=[].slice.call(document.querySelectorAll('.pick-b')),h=document.getElementById('pk-h'),l=document.getElementById('pk-l'),p=document.getElementById('pk-p'),a=document.getElementById('pk-a');
function s(i){b.forEach(function(x,k){x.setAttribute('aria-selected',k===i)});h.textContent=D[i][0];l.innerHTML='';D[i][1].forEach(function(t){var li=document.createElement('li');li.textContent=t;l.appendChild(li)});p.textContent=D[i][2];a.setAttribute('href',D[i][3])}
b.forEach(function(x,i){x.addEventListener('click',function(){s(i)});x.addEventListener('keydown',function(e){var n=null;if(e.key==='ArrowDown')n=(i+1)%5;if(e.key==='ArrowUp')n=(i+4)%5;if(n!==null){e.preventDefault();b[n].focus();s(n)}})});
a.addEventListener('click',function(){var t=document.querySelector(a.getAttribute('href'));if(t){t.classList.add('hl');setTimeout(function(){t.classList.remove('hl')},2400)}});
s(0);
var c=[].slice.call(document.querySelectorAll('.chip')),f=[].slice.call(document.querySelectorAll('.gal figure'));
c.forEach(function(x){x.addEventListener('click',function(){c.forEach(function(y){y.setAttribute('aria-pressed',y===x)});var k=x.dataset.f;f.forEach(function(g){g.hidden=!(k==='all'||g.dataset.t===k)})})});
})();
