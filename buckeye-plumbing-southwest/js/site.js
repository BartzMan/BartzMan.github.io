(function(){
function tabs(listSel,tabSel){
  var list=document.querySelector(listSel);if(!list)return;
  var t=[].slice.call(list.querySelectorAll(tabSel));
  function pick(i,focus){t.forEach(function(b,j){var on=i===j;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;var p=document.getElementById(b.getAttribute('aria-controls'));if(p)p.classList.toggle('on',on)});if(focus)t[i].focus()}
  t.forEach(function(b,i){b.addEventListener('click',function(){pick(i)});b.addEventListener('keydown',function(e){var k=e.key;if(k==='ArrowDown'||k==='ArrowRight'){e.preventDefault();pick((i+1)%t.length,1)}if(k==='ArrowUp'||k==='ArrowLeft'){e.preventDefault();pick((i+t.length-1)%t.length,1)}})});
  pick(0);list._pick=pick;
}
tabs('.rootmap','.node');
var roots=document.querySelector('.rootmap');
var ans=document.getElementById('ans');
var S=[
["Hot water runs cold","Check that the unit's temperature setting has not been changed. Look around the base of a tank for water, and listen for unusual noises.","If you see water pooling, shut off the supply to the heater and call a plumber.",2,"water heaters"],
["Water on the floor or a damp spot","Dry the area and put a dry paper towel under the pipe. If it is wet again in an hour, there is a leak. Close the small shut-off valve under that fixture if it has one.","If you cannot find the source, shut off the main water valve and call a plumber.",0,"leak repair"],
["A drain is slow or gurgling","Clear what you can see in the stopper or strainer. If several drains slow down at once, the problem is probably further along the line, not in one sink.","Skip harsh chemical drain cleaners in old pipes: they can do more harm than good.",1,"drain cleaning"],
["A faucet drips or a toilet keeps running","Close the shut-off valve beneath the fixture to stop the waste. A running toilet is often a worn flapper or fill valve, and a dripping tap a worn cartridge or washer.","Never force a stuck handle: you can crack the fixture.",3,"faucets, toilets and fixtures"],
["A pipe looks green, white or wet at a joint","Corrosion and mineral crust on a pipe or joint are signs it is wearing out. Wipe it dry and watch whether it weeps again.","Do not tighten a leaking joint hard: call a plumber before it lets go.",4,"pipe repair"]];
var sy=[].slice.call(document.querySelectorAll('.symp button'));
function show(i){sy.forEach(function(b,j){b.setAttribute('aria-pressed',j===i)});var s=S[i];
ans.innerHTML='<h3></h3><p></p><p class="n"></p><a class="btn" href="#services"></a>';
ans.querySelector('h3').textContent=s[0];ans.children[1].textContent=s[1];ans.children[2].textContent=s[2];
var a=ans.querySelector('a');a.textContent='See '+s[4];a.addEventListener('click',function(){roots._pick(s[3])})}
sy.forEach(function(b,i){b.addEventListener('click',function(){show(i)})});
if(ans)show(0);
})();
