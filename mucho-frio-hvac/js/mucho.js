(function(){
var $=function(s){return document.querySelector(s)},$$=function(s){return document.querySelectorAll(s)};
var st=$('.mf-stick i');function t(){var s=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--kit-scroll'))||0;st.style.height=(s*100)+'%'}
addEventListener('scroll',t,{passive:true});t();
function tabs(sel,fn){var b=$$(sel);b.forEach(function(x,i){x.addEventListener('click',function(){b.forEach(function(y){y.setAttribute('aria-selected',y===x)});fn(i)})});fn(0)}
var POP=function(c){return '<svg viewBox="0 0 40 90" aria-hidden="true"><rect x="16" y="56" width="8" height="30" rx="4" fill="#f1d9b0"/><path d="M6 56V20a14 14 0 0 1 28 0v36z" fill="'+c+'"/><path d="M10 30c4-3 8-3 12 0M10 40c4-3 8-3 12 0" stroke="#fff" stroke-opacity=".6" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>'};
var D=[
{t:'AC repair',c:'#ff4f7b',p:'When the air is not cooling, or the unit is noisy or not turning on, the problem is found and fixed.',i:'images/condenser.jpg',a:'New outdoor air conditioning unit on a pad beside a stucco wall',cap:"From the business's job photos"},
{t:'AC installation and replacement',c:'#b8e04a',p:'A new air conditioner in place of one that is worn out, or an installation where there was none.',i:'images/trailer.jpg',a:'Truck and trailer carrying new boxed air conditioning equipment',cap:"From the business's job photos"},
{t:'Heating repair',c:'#ffb36b',p:'Winter nights in Phoenix still need heat. If the heating is off or weak, it gets looked at and fixed.',i:'images/stock-coil.jpg',a:'Coil of copper tubing, shown for illustration',cap:'Illustrative photo'},
{t:'Heat pump service',c:'#7fd0f5',p:'One system that both cools and heats. Service keeps it working in summer and winter.',i:'images/condenser.jpg',a:'Outdoor air conditioning unit',cap:"From the business's job photos"},
{t:'Seasonal tune-ups',c:'#c9a6ff',p:'A regular check of the system before the season changes, so small things get caught early.',i:'images/stock-red-mountain.jpg',a:'Red desert mountain, shown for illustration',cap:'Illustrative photo'},
{t:'Thermostats',c:'#7fd0f5',p:'The control on your wall: replaced or set up so the house keeps the temperature you choose.',i:'images/stock-thermostat.jpg',a:'Hand pressing a wall thermostat, shown for illustration',cap:'Illustrative photo'}];
tabs('.mf-list button',function(i){var s=D[i];$('#dish-t').textContent=s.t;$('#dish-p').textContent=s.p;$('#dish-pop').innerHTML=POP(s.c);var im=$('#dish-img');im.src=s.i;im.alt=s.a;$('#dish-cap').textContent=s.cap});
var C=[
{t:'Check the filter',p:'A clogged air filter makes the system work harder and the air weaker. Look at it, and replace it if it is dirty.'},
{t:'Clear the outdoor unit',p:'Keep leaves, boxes and plants back from the outdoor unit so air can move through it. Turn the power off before you touch anything, and never spray it with force.'},
{t:'Check the thermostat',p:'Make sure it is set to cool, the temperature is below the room temperature, and the screen is on. A dead battery in the thermostat is a simple thing to rule out.'},
{t:'Open the vents',p:'Walk through the house and make sure supply vents are open and not blocked by furniture or rugs. Blocked airflow can make one room hot while the rest feels fine.'},
{t:'Listen and look',p:'Notice grinding, rattling or ice on the unit, or a burning smell. If you see ice or smell something burning, switch the system off at the thermostat and call a pro.'}];
tabs('.mf-pops button',function(i){var s=C[i];$('#tip-n').textContent=i+1;$('#tip-t').textContent=s.t;$('#tip-p').textContent=s.p;$('#tip').style.setProperty('--c',$$('.mf-pops button')[i].style.getPropertyValue('--c'))});
})();