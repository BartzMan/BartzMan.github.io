(function(){
  var NS='http://www.w3.org/2000/svg';
  function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
  // hour marks on the sundial (semicircle, -75..+75 deg)
  var S=[
    {h:'VII',a:-75,tone:'sun',t:'Heating repair',img:'images/stock-boiler.jpg',alt:'Old iron boiler door with brass details (illustrative photo)',b:'When the heat is weak, uneven or will not come on, a repair visit finds out why and puts it right.'},
    {h:'IX',a:-45,tone:'sun',t:'Furnace and heat pump service',img:'images/stock-coil.jpg',alt:'Large coil of copper tubing (illustrative photo)',b:'Cleaning, checking and adjusting the equipment that heats the home, so it is ready for the cold months.'},
    {h:'XII',a:-15,tone:'mix',t:'Seasonal tune-ups',img:'images/stock-brick-home.jpg',alt:'Brick house with a large front yard (illustrative photo)',b:'A check-over when the season turns, so heating or cooling is ready before you need it.'},
    {h:'I',a:15,tone:'mix',t:'Thermostats',img:'images/stock-thermostat.jpg',alt:'Hand pressing a wall thermostat (illustrative photo)',b:'Replacing or setting up the control on the wall that tells the system when to run and how warm or cool to be.'},
    {h:'III',a:45,tone:'shade',t:'AC repair',img:'images/stock-condenser.jpg',alt:'Outdoor air conditioner unit among ferns (illustrative photo)',b:'When the air is not cold, the unit stops, rattles or leaks, it needs a repair visit.'},
    {h:'V',a:75,tone:'shade',t:'AC installation and replacement',img:'images/stock-livingroom.jpg',alt:'Bright living room with a couch and armchair (illustrative photo)',b:'A new air conditioner fitted when the old one cannot keep up or has stopped for good.'}
  ];
  var g=document.querySelector('[data-hours]');
  if(g){S.forEach(function(s){var r=(s.a-0)*Math.PI/180,x1=220+176*Math.sin(r),y1=240-176*Math.cos(r),x2=220+196*Math.sin(r),y2=240-196*Math.cos(r),tx=220+150*Math.sin(r),ty=240-150*Math.cos(r);
    el('line',{x1:x1,y1:y1,x2:x2,y2:y2,stroke:'#13264d','stroke-width':4,'stroke-linecap':'round'},g);
    var t=el('text',{x:tx,y:ty+6,'text-anchor':'middle','font-size':16,'font-family':'Sora,sans-serif','font-weight':600,fill:'#13264d'},g);t.textContent=s.h;});}
  var tabs=[].slice.call(document.querySelectorAll('.hours button'));
  var gn=document.getElementById('gnomon'),slate=document.getElementById('slate');
  function pick(i){var s=S[i];
    tabs.forEach(function(b,k){b.setAttribute('aria-selected',k===i?'true':'false')});
    if(gn)gn.style.transform='rotate('+(s.a)+'deg)';
    var im=document.getElementById('slImg');im.src=s.img;im.alt=s.alt;
    slate.dataset.tone=s.tone;
    document.getElementById('slHour').textContent='Hour '+s.h+' · '+(s.tone==='sun'?'Sun side':s.tone==='shade'?'Shade side':'Sun and shade');
    document.getElementById('slTitle').textContent=s.t;
    document.getElementById('slBody').textContent=s.b;}
  tabs.forEach(function(b){b.addEventListener('click',function(){pick(+b.dataset.i)})});
  pick(0);

  // sun rising along the arc
  var list=document.getElementById('checkList');
  if(list){var boxes=list.querySelectorAll('input'),dot=document.getElementById('sunDot'),out=document.getElementById('arcOut');
    function upd(){var c=0;boxes.forEach(function(b){if(b.checked)c++});
      var f=c/5,a=Math.PI*(1-f),x=150+130*Math.cos(a),y=150-130*Math.sin(a);
      dot.style.transform='translate('+x+'px,'+y+'px)';
      out.textContent=c+' of 5 checked'+(c===5?'. Still stuck? Call a pro.':'')}
    boxes.forEach(function(b){b.addEventListener('change',upd)});upd();}

  var chips=document.querySelectorAll('.chip');
  chips.forEach(function(c){c.addEventListener('click',function(){
    chips.forEach(function(x){x.classList.toggle('on',x===c)});
    document.querySelectorAll('.gp').forEach(function(f){f.classList.toggle('hide',c.dataset.f!=='all'&&f.dataset.k!==c.dataset.f)});
  })});
})();
