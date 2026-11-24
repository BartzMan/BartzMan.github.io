(function(){
  var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));};
  var cols=['#2f7bff','#ff7a1a','#19c37d','#ffd23f','#a066ff','#ff4d4d'];
  // patch panel ports in hero
  var wrap=$('[data-ports]')[0];
  if(wrap){
    var n=+wrap.getAttribute('data-ports'),h='';
    var plugged={1:0,3:1,4:2,7:3,9:4,12:0,14:1,15:2,18:3,20:5,22:4};
    for(var i=1;i<=n;i++){
      var c=plugged[i]!==undefined?cols[plugged[i]]:null;
      h+='<div class="port">'+(c?'<span class="cab" style="--c:'+c+';--h:'+(48+(i*7)%34)+'px;--d:-'+(i%5)+'s"></span>':'')+'<b>'+(i<10?'0'+i:i)+'</b></div>';
    }
    wrap.innerHTML=h;
  }
  // services tabs
  var tabs=$('.svc-tabs [role=tab]');
  function pick(i,focus){
    tabs.forEach(function(t,j){
      var on=i===j;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;
      var p=document.getElementById(t.getAttribute('aria-controls'));p.hidden=!on;
      t.style.setProperty('--c',t.getAttribute('data-c'));
      if(on&&focus)t.focus();
    });
  }
  tabs.forEach(function(t,i){
    t.style.setProperty('--c',t.getAttribute('data-c'));
    t.addEventListener('click',function(){pick(i);});
    t.addEventListener('keydown',function(e){
      if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();pick((i+1)%tabs.length,true);}
      if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();pick((i+tabs.length-1)%tabs.length,true);}
    });
  });
  // trace a fault
  var data={
    wifi:{c:'#2f7bff',port:3,label:'03 Network and data wiring',steps:['Restart the router and wait two minutes before testing again.','Test in the weak room with a laptop or phone standing right next to the router. If it is fine there, distance or walls are the likely cause.','Keep the router in the open and away from thick walls, if you can.','Plug a laptop into the router with a cable to see whether the wired connection is steady.']},
    dead:{c:'#ff7a1a',port:4,label:'04 Electrical repairs',steps:['Plug a lamp you know works into the outlet to rule out the device.','Look for a TEST/RESET button on nearby outlets, usually in kitchens, bathrooms and garages, and press RESET.','Check the breaker panel for a switch that has moved to the middle or off position.','If anything feels warm, smells burnt or crackles, stop using it, turn off the power and call a pro.']},
    trip:{c:'#19c37d',port:4,label:'04 Electrical repairs',steps:['Unplug everything on that circuit, especially heaters and appliances.','Switch the breaker fully off, then back on, once.','Plug things back in one at a time and note which one trips it.','If it trips again with nothing plugged in, leave it off and call a pro. Do not open the panel.']},
    add:{c:'#ffd23f',port:1,label:'01 Structured cabling and low-voltage',steps:['Decide where the desk, TV or camera will sit, and where the nearest outlet is.','Note whether it needs a network cable as well as power.','Measure the route from the router or switch to that spot and think about walls and ceilings in the way.','Take photos of the room and send them with your questions.']}
  };
  var opts=$('.trace-opts button'),out=document.getElementById('trace-steps'),route=document.getElementById('trace-route'),box=$('.trace-out')[0];
  function show(k){
    var d=data[k];if(!d)return;
    out.innerHTML=d.steps.map(function(s){return '<li>'+s+'</li>';}).join('');
    route.innerHTML='Likely port: '+d.label+' <span aria-hidden="true">&rarr;</span>';
    route.setAttribute('data-port',d.port);
    box.style.setProperty('--tc',d.c);
    opts.forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-k')===k);});
  }
  opts.forEach(function(b){b.style.setProperty('--c',b.getAttribute('data-c'));b.addEventListener('click',function(){show(b.getAttribute('data-k'));});});
  show('wifi');
  route.addEventListener('click',function(){pick(+route.getAttribute('data-port')-1);});
  // gallery filter
  var chips=$('.chips button'),figs=$('.bay figure');
  chips.forEach(function(c){c.addEventListener('click',function(){
    var f=c.getAttribute('data-f');
    chips.forEach(function(x){x.setAttribute('aria-pressed',x===c);});
    figs.forEach(function(g){g.hidden=!(f==='all'||g.getAttribute('data-t')===f);});
  });});
})();
