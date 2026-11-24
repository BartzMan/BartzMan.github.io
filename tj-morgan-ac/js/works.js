(function(){
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  // service tabs
  var tabs=$$('.tabs [role=tab]');
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){sel(t)});
    t.addEventListener('keydown',function(e){var k=e.key;if(k==='ArrowRight'||k==='ArrowLeft'){var n=tabs[(i+(k==='ArrowRight'?1:tabs.length-1))%tabs.length];sel(n);n.focus()}});
  });
  function sel(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;var p=document.getElementById(x.getAttribute('aria-controls'));p.hidden=!on;p.classList.toggle('on',on)})}
  // P&ID
  var parts=[
   ['V-01','Thermostat','The control on your wall. It tells the system when to start and stop to hold the temperature you set.','images/thermostat.jpg'],
   ['V-02','Condenser (outdoor unit)','The outdoor box with the fan. It releases the heat pulled out of your house. Keep leaves and clutter away from it.','images/condenser.jpg'],
   ['V-03','Refrigerant lines','Copper lines that carry refrigerant between the outdoor and indoor parts. The thicker one is usually insulated.','images/copper-line.jpg'],
   ['V-04','Indoor coil','A coil of fins and tubing inside the air handler. Warm indoor air passes over it and gives up its heat.','images/coil.jpg'],
   ['V-05','Air handler and ducts','The blower and the duct work that move cooled air to each room and bring warm air back.','images/supply-lines.jpg']];
  function show(i){
    var p=parts[i];$('#d-t').textContent=p[0];$('#d-n').textContent=p[1];$('#d-p').textContent=p[2];$('#d-img').src=p[3];$('#d-img').alt=p[1]+', illustrative stock photo';
    $$('.vt').forEach(function(v){v.classList.toggle('on',+v.dataset.i===i)});
  }
  $$('.vt').forEach(function(v){v.addEventListener('click',function(){show(+v.dataset.i)});v.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();show(+v.dataset.i)}})});
  // walkdown
  var steps=[
   ['P1 Thermostat','Check the mode is set to AC (or heat) and the target is a few degrees away from the room temperature. Replace the batteries if the screen is blank.'],
   ['P2 Power','Look at the breaker panel and the switch near the indoor unit. If a breaker has tripped, reset it once. If it trips again, leave it off and call a pro.'],
   ['P3 Air filter','A clogged filter chokes airflow. Slide it out, hold it to the light, and replace it if you cannot see through it.'],
   ['P4 Outdoor unit','Look from a distance: is the fan turning, and is the unit clear of leaves, grass and debris? Never put your hands near the fan. Still not right? Call a pro.']];
  var cur=0;
  function step(i){cur=i;$$('#steps li').forEach(function(li,n){li.classList.toggle('on',n===i);li.classList.toggle('done',n<i)});$('#s-h').textContent=steps[i][0];$('#s-p').textContent=steps[i][1];$('#s-next').textContent=i<3?'Next point →':'Start over'}
  $$('#steps button').forEach(function(b){b.addEventListener('click',function(){step(+b.dataset.s)})});
  $('#s-next').addEventListener('click',function(){step((cur+1)%4)});
  // gallery filter
  $$('.chips button').forEach(function(b){b.addEventListener('click',function(){
    $$('.chips button').forEach(function(x){x.classList.toggle('on',x===b)});
    $$('.gal figure').forEach(function(f){f.hidden=!(b.dataset.f==='all'||f.dataset.c===b.dataset.f)});
  })});
})();
