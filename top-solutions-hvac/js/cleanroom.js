/* The Clean Room: service bays, symptom readout with wafer map, inspection-frame strip. */
(function(){
  /* 1. service bays: one open at a time */
  var bays=[].slice.call(document.querySelectorAll('.lx-bay'));
  function openBay(i){
    bays.forEach(function(b,k){
      var on=k===i;b.classList.toggle('is-open',on);
      b.querySelector('.lx-bay-btn').setAttribute('aria-expanded',on?'true':'false');
    });
  }
  bays.forEach(function(b,k){b.querySelector('.lx-bay-btn').addEventListener('click',function(){openBay(k)})});

  /* 2. symptom readout */
  var NAMES=['AC repair','AC installation & replacement','Heating repair','Furnace & heat pump service','Seasonal tune-ups','Thermostats'];
  var SYM=[
    ['Warm air from the vents',0,['Check the thermostat is on Cool and set below the room temperature.','Look at the air filter. A clogged filter chokes the airflow.','Clear leaves and clutter from around the outdoor unit.']],
    ['No heat on a cold night',2,['Check the thermostat is on Heat and set above the room temperature.','Replace the thermostat batteries if the screen is faint.','Check that the breaker for the furnace or indoor unit has not tripped.']],
    ['Ice on the lines or unit',0,['Turn the system off and let the ice melt on its own.','Never chip or scrape at the ice.','Check the air filter while it thaws, then call a professional.']],
    ['Thermostat screen is blank',5,['Replace the batteries, if it uses them.','Check the breaker for the heating and cooling system.','Still blank? The control may need replacing or setting up again.']],
    ['Summer or winter is coming',4,['Replace the air filter.','Clear around the outdoor unit and keep vents free of furniture.','Run Cool or Heat for a few minutes on a mild day to see that it starts.']],
    ['Old, loud, keeps needing repair',1,['Write down the noises and when they happen.','Note how often it has needed repair lately.','A replacement quote lets you compare it with another repair.']]
  ];
  var cur=0,svg=document.getElementById('ro-wafer'),dies=[];
  if(svg){
    var ns='http://www.w3.org/2000/svg',c=110,r=100,s=17;
    var ring=document.createElementNS(ns,'circle');ring.setAttribute('cx',c);ring.setAttribute('cy',c);ring.setAttribute('r',r+4);ring.setAttribute('fill','#132631');ring.setAttribute('stroke','#7fe3f7');ring.setAttribute('stroke-opacity','.5');ring.setAttribute('stroke-dasharray','2 5');svg.appendChild(ring);
    for(var y=c-6*s;y<c+6*s;y+=s){for(var x=c-6*s;x<c+6*s;x+=s){
      var cx=x+s/2-c,cy=y+s/2-c,far=Math.max(Math.hypot(x-c,y-c),Math.hypot(x+s-c,y-c),Math.hypot(x-c,y+s-c),Math.hypot(x+s-c,y+s-c));
      if(far>r)continue;
      var d=document.createElementNS(ns,'rect');d.setAttribute('x',x+1);d.setAttribute('y',y+1);d.setAttribute('width',s-2);d.setAttribute('height',s-2);d.setAttribute('class','d');svg.appendChild(d);dies.push(d);
    }}
    /* six service dies spread over the wafer */
    var pick=[Math.round(dies.length*.18),Math.round(dies.length*.3),Math.round(dies.length*.45),Math.round(dies.length*.55),Math.round(dies.length*.7),Math.round(dies.length*.84)];
    pick.forEach(function(p){dies[p]&&dies[p].classList.add('s')});
    svg._pick=pick;
  }
  var t=document.getElementById('ro-t'),l=document.getElementById('ro-l'),id=document.getElementById('ro-id'),bay=document.getElementById('ro-bay');
  var symBtns=[].slice.call(document.querySelectorAll('.lx-sym button'));
  function show(i){
    cur=i;var v=SYM[i];t.textContent=v[0];id.textContent='S'+(i+1);
    bay.textContent='Bay 0'+(v[1]+1)+' · '+NAMES[v[1]];
    l.innerHTML='';v[2].forEach(function(x){var li=document.createElement('li');li.textContent=x;l.appendChild(li)});
    symBtns.forEach(function(b,k){b.setAttribute('aria-pressed',k===i?'true':'false')});
    if(svg&&svg._pick){dies.forEach(function(d){d.classList.remove('on')});var p=dies[svg._pick[v[1]]];p&&p.classList.add('on')}
  }
  symBtns.forEach(function(b,k){b.addEventListener('click',function(){show(k)})});
  if(t)show(0);
  var go=document.getElementById('ro-go');
  if(go)go.addEventListener('click',function(){
    var b=SYM[cur][1];openBay(b);
    var target=bays[b]||document.getElementById('services');
    target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});
    setTimeout(function(){var btn=bays[b]&&bays[b].querySelector('.lx-bay-btn');btn&&btn.focus({preventScroll:true})},500);
  });

  /* 3. inspection-frame strip */
  var tr=document.getElementById('fr-track'),cnt=document.getElementById('fr-count');
  if(tr){
    var figs=[].slice.call(tr.querySelectorAll('.lx-fr')),n=figs.length;
    function idx(){var best=0,bd=1e9,left=tr.getBoundingClientRect().left+parseFloat(getComputedStyle(tr).paddingLeft);
      figs.forEach(function(f,k){var d=Math.abs(f.getBoundingClientRect().left-left);if(d<bd){bd=d;best=k}});return best}
    function upd(){var i=idx();cnt.textContent=(i<9?'0':'')+(i+1)+' / '+(n<10?'0':'')+n}
    var raf;tr.addEventListener('scroll',function(){cancelAnimationFrame(raf);raf=requestAnimationFrame(upd)},{passive:true});
    document.querySelectorAll('[data-fr]').forEach(function(b){b.addEventListener('click',function(){
      var i=Math.max(0,Math.min(n-1,idx()+(+b.getAttribute('data-fr'))));
      tr.scrollTo({left:figs[i].offsetLeft-figs[0].offsetLeft,behavior:'smooth'});
    })});
    upd();
  }
})();
