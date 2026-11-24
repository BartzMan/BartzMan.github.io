(function(){
  var NS='http://www.w3.org/2000/svg';
  function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
  function pt(r,deg){var t=(deg-90)*Math.PI/180;return [220+r*Math.cos(t),220+r*Math.sin(t)]}

  // dial ticks on every barometer
  document.querySelectorAll('[data-ticks]').forEach(function(g){
    for(var d=-130;d<=130;d+=5){
      var major=d%25===0,a=pt(major?160:168,d),b=pt(182,d);
      el('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],'class':'dtick','stroke-width':major?3:1.5},g);
    }
  });

  // services barometer
  var S=[
    {w:'Stormy',a:-100,t:'AC repair',img:'images/own-window-lg.jpg',alt:'White window air conditioner fitted in a wooden window frame',b:'When the unit runs but the room will not cool, or it stops, rattles or leaks, it needs a repair visit.'},
    {w:'Rain',a:-60,t:'Heating repair',img:'images/stock-boiler.jpg',alt:'Old iron boiler door with brass details (illustrative photo)',b:'When the heat is weak, uneven or will not come on, a repair visit finds out why and puts it right.'},
    {w:'Change',a:-20,t:'Seasonal tune-ups',img:'images/own-window-sash.jpg',alt:'Window air conditioner under a sash window with blue sky',b:'A check-over as the season turns, so cooling or heating is ready before the first hot or cold week.'},
    {w:'Fair',a:20,t:'Thermostats',img:'images/stock-thermostat.jpg',alt:'A hand pressing a wall thermostat (illustrative photo)',b:'Replacing or setting up the control that tells your system when to run and how warm or cool to be.'},
    {w:'Set fair',a:60,t:'AC installation and replacement',img:'images/own-ptac.jpg',alt:'White wall-mounted air conditioning unit above a wood floor',b:'A new air conditioner fitted when the old one cannot keep up or has stopped for good.'},
    {w:'Frost',a:100,t:'Furnace and heat pump service',img:'images/stock-coil.jpg',alt:'Coil of copper tubing (illustrative photo)',b:'Cleaning, checking and adjusting the equipment that heats the home through the cold months.'}
  ];
  var words=document.querySelector('[data-dial-words]');
  if(words){
    S.forEach(function(s,i){
      var p=pt(128,s.a),t=el('text',{x:p[0],y:p[1],'text-anchor':'middle','class':'dword'+(i===0?' on':''),transform:'rotate('+s.a+' '+p[0]+' '+p[1]+')'},words);
      t.textContent=s.w;
    });
    el('text',{x:220,y:262,'text-anchor':'middle','class':'d-small'},words).textContent='WEATHER AIR';
  }
  var tabs=[].slice.call(document.querySelectorAll('.fc-tabs button'));
  var needle=document.getElementById('fcNeedle');
  function pick(i){
    var s=S[i];
    tabs.forEach(function(b,k){b.setAttribute('aria-selected',k===i?'true':'false')});
    if(needle)needle.style.transform='rotate('+s.a+'deg)';
    document.querySelectorAll('.dword').forEach(function(w,k){w.classList.toggle('on',k===i)});
    var im=document.getElementById('fcImg');im.src=s.img;im.alt=s.alt;
    document.getElementById('fcLabel').textContent='Reading: '+s.w;
    document.getElementById('fcTitle').textContent=s.t;
    document.getElementById('fcBody').textContent=s.b;
  }
  tabs.forEach(function(b){b.addEventListener('click',function(){pick(+b.dataset.i)})});
  pick(0);
  // dial words are tappable too
  document.querySelectorAll('.dword').forEach(function(w,k){w.style.cursor='pointer';w.addEventListener('click',function(){pick(k)})});

  // before-you-call gauge
  var list=document.getElementById('checkList');
  if(list){
    var g=document.getElementById('gTicks'),n=document.getElementById('gNeedle'),out=document.getElementById('gOut');
    for(var i=0;i<=5;i++){var a=(-80+i*32)*Math.PI/180,x1=100+68*Math.sin(a),y1=100-68*Math.cos(a),x2=100+80*Math.sin(a),y2=100-80*Math.cos(a);
      el('line',{x1:x1,y1:y1,x2:x2,y2:y2,stroke:'#14213d','stroke-width':3},g)}
    var boxes=list.querySelectorAll('input');
    function upd(){var c=0;boxes.forEach(function(b){if(b.checked)c++});
      n.style.transform='rotate('+(-80+c*32)+'deg)';
      out.textContent=c+' of 5 checked'+(c===5?' - pressure steady. Still stuck? Call a pro.':'')}
    boxes.forEach(function(b){b.addEventListener('change',upd)});upd();
  }

  // plates filter
  var chips=document.querySelectorAll('.chip');
  chips.forEach(function(c){c.addEventListener('click',function(){
    chips.forEach(function(x){x.classList.toggle('on',x===c)});
    document.querySelectorAll('.pl').forEach(function(f){f.classList.toggle('hide',c.dataset.f!=='all'&&f.dataset.k!==c.dataset.f)});
  })});
})();
