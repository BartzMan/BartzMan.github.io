(function(){
var S=[['Leak repair','Finding where water is escaping and fixing it. You need it when you see damp spots, hear dripping behind walls, or your water bill climbs for no clear reason.','supply','Pipe fittings and flexible supply lines on a plan'],
['Drain cleaning','Clearing a blocked or slow drain so water runs away again. You need it when a sink, shower or tub drains slowly or backs up.','bathsink','Mint-green bathroom sink with taps'],
['Water heaters','Repair or replacement of the tank that makes your hot water. You need it when the water runs cold, takes too long to heat, or the tank is leaking.','manifold','Valves on grey pipes'],
['Faucets, toilets and fixtures','Fixing or swapping taps, toilets and other fixtures. You need it when something drips, runs on, rocks or looks worn out.','tub','Brass tub filler against a dark green wall'],
['Pipe repair','Mending or replacing a section of damaged pipe. You need it when a pipe is cracked, corroded, or has been leaking at a joint.','copperline','Copper pipe with a tool']];
var b=document.querySelectorAll('[data-srv] [role=tab]');
b.forEach(function(x){x.addEventListener('click',function(){var d=S[+x.dataset.i];b.forEach(function(y){y.setAttribute('aria-selected',y===x)});
document.getElementById('s-h').textContent=d[0];document.getElementById('s-p').textContent=d[1];var i=document.getElementById('s-img');i.src='images/'+d[2]+'-720.jpg';i.alt=d[3];})});
var V=[['Valve 1','Main valve','The main shut-off stops water to the whole house. It is often near where the supply pipe enters the home, or by the water meter. Find it now and check that the handle turns.','manifold','Valves on grey pipes'],
['Valve 2','Under a sink','Most sinks and toilets have a small oval or round valve on the supply line. Turning it clockwise stops water to just that fixture, handy for a drip or a spray.','bathsink','Mint-green bathroom sink with taps'],
['Valve 3','Water heater','The cold-water supply to the heater has its own valve on top. If the tank is leaking, turn that valve off and leave the rest to a plumber.','pipes','Copper pipes running through a wall']];
var t=document.querySelectorAll('[data-valve] [role=tab]');
t.forEach(function(x){x.addEventListener('click',function(){var d=V[+x.dataset.k];t.forEach(function(y){y.setAttribute('aria-selected',y===x)});
document.getElementById('v-tag').textContent=d[0];document.getElementById('v-h').textContent=d[1];document.getElementById('v-p').textContent=d[2];var i=document.getElementById('v-img');i.src='images/'+d[3]+'-720.jpg';i.alt=d[4];})});
})();
