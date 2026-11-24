(function(){
var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
/* ticks */
var tk=document.getElementById('ticks'),ns='http://www.w3.org/2000/svg';
for(var i=0;i<=12;i++){var a=(-90+i*15)*Math.PI/180;var r1=146,r2=i%3===0?126:136;var l=document.createElementNS(ns,'line');l.setAttribute('x1',200+Math.sin(a+Math.PI/2*0)*0);
var ang=(-180+i*15)*Math.PI/180;l.setAttribute('x1',200+Math.cos(ang)*r1);l.setAttribute('y1',210+Math.sin(ang)*r1);l.setAttribute('x2',200+Math.cos(ang)*r2);l.setAttribute('y2',210+Math.sin(ang)*r2);tk.appendChild(l)}
var S=[
["AC repair","Finding out why an air conditioner has stopped cooling, or is acting up, and fixing it. Right when the system runs but the house is not getting cooler.","images/condenser.jpg","images/condenser-720.jpg 720w, images/condenser.jpg 1600w","Outdoor air conditioner unit in a garden beside a wooden fence","Illustrative: an outdoor AC unit"],
["AC installation and replacement","Fitting a new air conditioner, or swapping out an old one that is worn out. Right when repairs keep coming or the system has reached the end of its life.","images/fence.jpg","images/fence-720.jpg 720w, images/fence.jpg 1600w","Backyard with a wooden fence and an outdoor air conditioner unit","Illustrative: an outdoor unit in a backyard"],
["Heating repair","Tracing and fixing the reason a heating system is not keeping the house warm. Right when it blows cold, will not start or keeps shutting off.","images/boiler.jpg","images/boiler-720.jpg 720w, images/boiler.jpg 1200w","Old iron boiler with a round hatch","Illustrative: an old boiler"],
["Furnace and heat pump service","Checking and servicing the equipment that warms the home, whether a furnace or a heat pump. Right when it is due a check before a cold season.","images/fireplace.jpg","images/fireplace-720.jpg 720w, images/fireplace.jpg 1600w","Living room with a lit stone fireplace","Illustrative: a warm living room"],
["Seasonal tune-ups","A routine check of heating and cooling equipment so small problems are found early. Right at the change of season, before the system works hardest.","images/coil.jpg","images/coil-720.jpg 720w, images/coil.jpg 1400w","Large coil of copper tubing","Illustrative: copper tubing"],
["Thermostats","Fitting, replacing or setting up the thermostat that tells the system what to do. Right when the display is blank, wrong, or you want simpler control.","images/thermostat.jpg","images/thermostat-720.jpg 720w, images/thermostat.jpg 1600w","A hand pressing a modern wall thermostat","Illustrative: a wall thermostat"]];
var tabs=$('.lights [role=tab]'),needle=document.getElementById('needle');
function go(i){var t=tabs[i];tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1});
var d=S[i];needle.style.transform='rotate('+(-78+i*31.2)+'deg)';
document.getElementById('r-k').textContent='0'+(i+1)+' / 06';document.getElementById('r-h').textContent=d[0];
document.getElementById('sp').setAttribute('aria-labelledby',t.id);
document.getElementById('sp-h').textContent=d[0];document.getElementById('sp-p').textContent=d[1];
var im=document.getElementById('sp-img');im.src=d[2];im.srcset=d[3];im.alt=d[4];document.getElementById('sp-cap').textContent=d[5]}
tabs.forEach(function(t,i){t.addEventListener('click',function(){go(i)});t.addEventListener('keydown',function(e){var n=e.key==='ArrowRight'||e.key==='ArrowDown'?1:e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:0;if(n){e.preventDefault();var j=(i+n+tabs.length)%tabs.length;go(j);tabs[j].focus()}})});
go(0);
/* warning lights */
var R=[
["Check the thermostat is set to the right mode (cool or heat) and to a temperature past the room temperature.","Look at your breaker panel for a tripped breaker for the system.","Check the air filter. A clogged filter is a common cause."],
["Turn the system off at the thermostat and look for loose items near the indoor or outdoor unit, such as branches or toys.","Listen for whether the noise is constant or only at start-up.","Do not open any panels. Note the sound and call a pro."],
["Check that vents and returns are open and not blocked by furniture or rugs.","Check the air filter and replace it if it is dirty.","If air is still weak in every room, call a pro."],
["Check the thermostat's batteries, if it takes them.","Make sure it is set to the right mode and temperature.","If the display is blank or wrong, note what it shows and call a pro."],
["Turn the system off at the thermostat.","Check that the air filter is clean, since a blocked filter can lead to ice.","Let any ice melt, do not chip at it, and call a pro."]];
var lamps=$('.lamps button');
lamps.forEach(function(b){b.addEventListener('click',function(){lamps.forEach(function(x){x.setAttribute('aria-pressed',x===b)});var l=document.getElementById('res-l');l.innerHTML='';R[b.dataset.k].forEach(function(t){var li=document.createElement('li');li.textContent=t;l.appendChild(li)})})});
/* season */
var P=[["Cooling <em>season</em>","Before the first hot days, switch the system on and make sure it blows cool. Replace a dirty filter and keep plants and clutter clear of the outdoor unit.","Illustrative: cooling season"],
["Between <em>seasons</em>","Spring and autumn are a good time to check the thermostat, change the filter and book a check-up before the system has to work hard again.","Illustrative: a wall thermostat"],
["Heating <em>season</em>","Before the first cold snap, run the heat for a short time to check it works and smells normal. Replace the filter and keep vents clear.","Illustrative: a warm living room"]];
var r=document.getElementById('season-r');
function sea(){var v=+r.value;$('#scene img').forEach(function(im,i){im.classList.toggle('on',i===v)});document.getElementById('season-h').innerHTML=P[v][0];document.getElementById('season-p').textContent=P[v][1];document.getElementById('scene-cap').textContent=P[v][2]}
r.addEventListener('input',sea);
$('.chips button').forEach(function(c){c.addEventListener('click',function(){$('.chips button').forEach(function(x){x.setAttribute('aria-pressed',x===c)});var f=c.dataset.f;$('.gal figure').forEach(function(g){g.hidden=!(f==='all'||g.dataset.c===f)})})});
})();
