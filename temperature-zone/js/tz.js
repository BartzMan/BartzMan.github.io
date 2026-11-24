(function(){
var zs=[].slice.call(document.querySelectorAll('.zone')),legs=[].slice.call(document.querySelectorAll('.leg')),cards=[].slice.call(document.querySelectorAll('.zcard'));
function sel(i){zs.forEach(function(z){z.classList.toggle('on',z.dataset.z===i)});legs.forEach(function(l){l.setAttribute('aria-pressed',l.dataset.z===i)});cards.forEach(function(c){c.hidden=c.dataset.p!==i})}
zs.forEach(function(z){z.addEventListener('click',function(){sel(z.dataset.z)});z.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();sel(z.dataset.z)}})});
legs.forEach(function(l){l.addEventListener('click',function(){sel(l.dataset.z)})});sel('0');
var P=[["0","Zone 1 · Living room","Check the easy things first","Make sure the thermostat is set to cool and the temperature is set below the room. Check that the air filter isn't clogged and vents are open. If the room is still warm, an AC repair may be needed."],
["2","Zone 3 · Family room","Start at the thermostat","Check the thermostat is on heat with the set point above the room, and look at the air filter. Never block the vents with furniture. If there is still no warmth, it is time for heating repair."],
["4","Zone 5 · Entry hall","Blank or unresponsive screen","Check for fresh batteries if your thermostat uses them, and look at the breaker panel for a tripped switch. If the display stays blank, the thermostat may need replacing."],
["5","Zone 6 · Upstairs hall","Listen, then call","Rattles, squeals or grinding mean something is worn or loose. Switch the system off at the thermostat and don't keep running it. A tune-up or repair visit can find the cause."]];
var pb=[].slice.call(document.querySelectorAll('.pk-btns button')),cur="0";
pb.forEach(function(b,i){b.addEventListener('click',function(){pb.forEach(function(x){x.setAttribute('aria-pressed',x===b)});cur=P[i][0];document.getElementById('pk-tag').textContent=P[i][1];document.getElementById('pk-h').textContent=P[i][2];document.getElementById('pk-p').textContent=P[i][3]})});
document.getElementById('pk-go').addEventListener('click',function(){sel(cur);document.getElementById('zones').scrollIntoView({behavior:'smooth'})});
var chips=[].slice.call(document.querySelectorAll('.chips button')),figs=[].slice.call(document.querySelectorAll('.pgrid figure'));
chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});document.querySelector('.pgrid').classList.toggle('filtered',c.dataset.f!=='all');figs.forEach(function(f){f.hidden=!(c.dataset.f==='all'||f.dataset.g===c.dataset.f)})})});
})();
