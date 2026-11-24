(function(){
var $=function(s,e){return Array.prototype.slice.call((e||document).querySelectorAll(s))};
var T={
 drip:['A dripping tap or fixture','Turn the handle off firmly; a worn washer or cartridge is the usual cause.','Look under the sink for a small shut-off valve and turn it clockwise if the drip continues.','If it keeps dripping, give us a call.'],
 slow:['A slow or blocked drain','Remove any visible hair or debris from the drain opening.','Check whether only one fixture is slow (a local clog) or several (a deeper blockage).','Avoid mixing chemical cleaners; if it is still slow, call a pro.'],
 hot:['No hot water','Check the water heater has power or gas and that no breaker has tripped.','Look at the temperature setting on the heater and see if other taps are also cold.','If it is still cold, call a pro. Never open a tank or relief valve yourself.'],
 wet:['A damp wall, ceiling or floor','Find the water shut-off valve for the house and know where it is.','If the patch is growing, turn the water off at the main and keep electrics away from the wet area.','Then call a pro to trace the leak.']
};
var out=document.getElementById('result');
function show(k){var t=T[k];out.innerHTML='<b>'+t[0]+'</b>Try this first:<ol><li>'+t[1]+'</li><li>'+t[2]+'</li><li>'+t[3]+'</li></ol>'}
$('input[name=sym]').forEach(function(r){r.addEventListener('change',function(){show(r.value)})});show('drip');
$('[data-f]').forEach(function(c){c.addEventListener('click',function(){
 $('[data-f]').forEach(function(x){x.classList.toggle('is-on',x===c);x.setAttribute('aria-pressed',x===c)});
 $('.wo-pol').forEach(function(w){w.classList.toggle('gone',c.dataset.f!=='all'&&!w.classList.contains(c.dataset.f))})})});
})();
