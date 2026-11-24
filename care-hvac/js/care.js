(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
$$('.tabs button').forEach(function(b,i){b.addEventListener('click',function(){
$$('.tabs button').forEach(function(x){x.setAttribute('aria-selected',x===b)});
$$('.panel').forEach(function(p,j){var on=j===i;p.classList.toggle('on',on);p.hidden=!on});});});
var S=[["The thermostat","Check that it is set to cool or heat as you want, set below or above the room temperature, and that the display is on. Replace the batteries if it has them.","If it is blank or still wrong, that is a good moment to call."],
["The air filter","Slide the filter out and hold it to the light. If you cannot see through it, it is clogged and the system has to work harder. Swap in the right size.","A fresh filter is the easiest habit for steadier airflow."],
["The breaker","Look at the electrical panel for a tripped breaker for the system. If one has tripped, reset it once. If it trips again, leave it off.","Turn the power off and call a pro rather than trying again."],
["The outdoor unit","From the ground, see that nothing blocks the unit: leaves, grass clippings or stacked items. Keep a little clear space around it.","Never open the unit or touch the wiring yourself."]];
function show(i){var b=$('#stepbody');b.innerHTML='<h3>'+S[i][0]+'</h3><p>'+S[i][1]+'</p><small>'+S[i][2]+'</small>';
$$('.steps button').forEach(function(x,j){x.setAttribute('aria-selected',j===i)});$$('.r').forEach(function(x,j){x.classList.toggle('on',j===i)});}
$$('.steps button').forEach(function(b){b.addEventListener('click',function(){show(+b.dataset.i)})});
$$('.r').forEach(function(c){c.addEventListener('click',function(){show(+c.dataset.i)})});show(0);
$$('.chips button').forEach(function(b){b.addEventListener('click',function(){
$$('.chips button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
$$('.mosaic figure').forEach(function(f){f.classList.toggle('hide',b.dataset.f!=='all'&&f.dataset.cat!==b.dataset.f)});});});
})();
