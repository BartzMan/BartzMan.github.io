(function(){
  var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
  var sv=[
   ['Electrical repairs and troubleshooting','Finding why something has stopped working: a dead outlet, a circuit that keeps tripping, lights that flicker. Start here when you are not sure what is wrong.','images/multimeter.jpg','Hands testing a circuit with a multimeter, illustrative stock photo','Illustrative stock photo'],
   ['Panel upgrades','Replacing or upgrading the main electrical panel, usually when it is old, full, or the home is adding things like an EV charger or new appliances.','images/breaker.jpg','Breaker panel with labelled terminals, illustrative stock photo','Illustrative stock photo'],
   ['Wiring and rewiring','New runs of wire for an addition or renovation, or replacing old wiring that no longer suits how the home is used.','images/wiring.jpg','Electrician in a yellow hard hat working at a meter box, illustrative stock photo','Illustrative stock photo'],
   ['Lighting installation','Hanging and wiring fixtures: chandeliers, pendants, recessed lights and more, set up so they sit right and work properly.','images/own-pendant.jpg','Glass pendant cluster over a kitchen counter','Photo from the business'],
   ['Outlets and switches','Adding, moving or replacing outlets and switches, from a worn-out plug to a dimmer or an extra socket where you need one.','images/socket.jpg','Hands working on an outlet, illustrative stock photo','Illustrative stock photo'],
   ['EV charger installation','A wall-mounted charger for an electric car, wired to a suitable circuit and mounted where the cable reaches the car.','images/own-charger.jpg','Wall-mounted electric car charger on a brick wall','Photo from the business']];
  var cards=$$('.stn-card');
  function stop(i,go){$$('.stop').forEach(function(b){b.classList.toggle('on',+b.dataset.i===i)});cards.forEach(function(c){c.classList.toggle('on',+c.dataset.i===i)});
    if(go&&cards[i]){var r=cards[i].getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)cards[i].scrollIntoView({behavior:'smooth',block:'center'})}}
  $$('.stop').forEach(function(b){b.addEventListener('click',function(){stop(+b.dataset.i,1)})});
  cards.forEach(function(c){c.addEventListener('mouseenter',function(){stop(+c.dataset.i)});c.addEventListener('click',function(){stop(+c.dataset.i)})});
  // panel reader
  var adv=[
   ['A dead outlet',['Check whether it is controlled by a wall switch.','Kitchens and bathrooms often have a GFCI outlet with a Reset button nearby. Press it.','Look at the panel for a breaker that sits in the middle or off position. Switch it fully off, then on once.','If it trips again or stays dead, stop and call a pro.'],[2]],
   ['Lights flicker',['Is it one fixture or the whole house? One fixture is often the bulb or the fixture itself.','Try a new bulb of the right type.','Several rooms flickering can point to a loose connection. Do not open anything yourself: call a pro.'],[1,4]],
   ['A breaker keeps tripping',['Unplug or switch off everything on that circuit.','Reset the breaker once.','If it trips with nothing plugged in, or trips again, leave it off and call a pro. Repeated resetting is not a fix.'],[3]],
   ['A warm outlet or switch',['Stop using it and unplug whatever is in it.','Switch off its breaker at the panel.','Do not use it again until a pro has looked. Warmth or discolouration should always be checked.'],[0,5]],
   ['A burning smell',['Switch off the power at the breaker or main if you can reach it safely.','Unplug what you can without touching anything that looks damaged.','Keep away from it and call a pro.'],[2,3]]];
  var brk=$('#brk');var h='';for(var i=0;i<12;i++)h+='<div class="brk"></div>';brk.innerHTML=h;
  var cells=$$('.brk');
  function sym(k){var a=adv[k];$('#a-h').textContent=a[0];$('#a-l').innerHTML=a[1].map(function(t){return '<li>'+t+'</li>'}).join('');
    cells.forEach(function(c){c.classList.remove('hot','trip')});
    a[2].forEach(function(n,j){cells[n*2%12].classList.add('hot');if(k===0||k===2)cells[n*2%12].classList.add('trip')});
    $$('.symptoms button').forEach(function(b){b.classList.toggle('on',+b.dataset.k===k)})}
  $$('.symptoms button').forEach(function(b){b.addEventListener('click',function(){sym(+b.dataset.k)})});
  sym(0);
  $$('.chips button').forEach(function(b){b.addEventListener('click',function(){$$('.chips button').forEach(function(x){x.classList.toggle('on',x===b)});$$('.reel figure').forEach(function(f){f.hidden=!(b.dataset.f==='all'||f.dataset.c===b.dataset.f)})})});
})();
