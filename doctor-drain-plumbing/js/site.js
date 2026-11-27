(function(){
var list=document.querySelector('.tabs');
if(list){var t=[].slice.call(list.querySelectorAll('button'));
function pick(i,f){t.forEach(function(b,j){var on=i===j;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;var p=document.getElementById(b.getAttribute('aria-controls'));if(p)p.classList.toggle('on',on)});if(f)t[i].focus()}
t.forEach(function(b,i){b.addEventListener('click',function(){pick(i)});b.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();pick((i+1)%t.length,1)}if(e.key==='ArrowLeft'){e.preventDefault();pick((i+t.length-1)%t.length,1)}})});pick(0)}
var box=document.getElementById('tri-box');if(!box)return;
var Q=[["Is water coming from somewhere it should not be?",1,"r0"],["Is just one drain slow or blocked?",2,"r1"],["Are several drains slow or gurgling at once?","r3","r2"]];
var R={r0:["Shut it off first","Close the small shut-off valve under the fixture, or the main water valve if you cannot find it. Mop up standing water.","Then call a plumber: a leak rarely fixes itself."],
r1:["Probably a local clog","Clear what you can see in the stopper or strainer. Run hot water for a minute and see if it clears.","Skip harsh chemical cleaners in older pipes. If it comes back, call."],
r2:["Points to the main line","When several drains slow down together, the blockage is often further along the line, not in one fixture. Go easy on water use.","Call a plumber before it backs up."],
r3:["Check the hot water or the fixture","If only the hot water is wrong, check the heater's setting and look at its base for water. If a tap or toilet misbehaves, close its shut-off valve.","If it keeps happening, call."]};
function q(i){var d=Q[i];var dots='';for(var k=0;k<3;k++)dots+='<i'+(k<=i?' class="on"':'')+'></i>';
box.innerHTML='<div class="dots" aria-hidden="true">'+dots+'</div><div class="mono">Question '+(i+1)+' of 3</div><h3></h3><div class="yn"><button class="y">Yes</button><button class="n">No</button></div>';
box.querySelector('h3').textContent=d[0];
box.querySelector('.y').onclick=function(){go(d[1])};box.querySelector('.n').onclick=function(){go(d[2])}}
function go(x){if(typeof x==='number')q(x);else res(x)}
function res(k){var r=R[k];box.innerHTML='<div class="mono">Likely next step</div><h3></h3><div class="res"><p></p><p class="note"></p></div><div class="links"><a class="btn rd" href="tel:+16236963434">Call (623) 696-3434</a><button class="again">Start over</button></div>';
box.querySelector('h3').textContent=r[0];var p=box.querySelectorAll('.res p');p[0].textContent=r[1];p[1].textContent=r[2];box.querySelector('.again').onclick=function(){q(0)};}
q(0);
})();
