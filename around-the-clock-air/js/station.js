(function(){
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var NS='http://www.w3.org/2000/svg',R=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
  function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
  function pt(h,r){var a=h/12*2*Math.PI;return [200+r*Math.sin(a),200-r*Math.cos(a)]}
  function build(host,opts){
    var s=el('svg',{viewBox:'0 0 400 400','aria-hidden':opts.pick?'false':'true'});host.appendChild(s);
    el('circle',{cx:200,cy:200,r:196,fill:'#14577f'},s);
    el('circle',{cx:200,cy:200,r:184,fill:'#0f2740'},s);
    el('circle',{cx:200,cy:200,r:176,fill:'#fbf6e9'},s);
    for(var i=0;i<60;i++){var a=pt(i/5,170),b=pt(i/5,i%5?162:152);el('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:'#0f2740','stroke-width':i%5?1.5:4},s)}
    if(!opts.pick){for(var h=1;h<=12;h++){var p=pt(h,128),t=el('text',{x:p[0],y:p[1],class:'num'},s);t.textContent=R[h-1]}}
    else{
      var labels={2:'AC repair',4:'Installation',6:'Heating repair',8:'Furnace & heat pump',10:'Tune-ups',12:'Thermostats'};
      var order=[2,4,6,8,10,12];
      for(var h2=1;h2<=12;h2++){
        var q=pt(h2,126);
        if(order.indexOf(h2)>-1){
          var idx=order.indexOf(h2);
          var g=el('g',{class:'svc-mk'+(idx===0?' on':''),tabindex:0,role:'button','aria-label':R[h2-1]+' '+labels[h2],'data-i':idx,'data-h':h2},s);
          el('circle',{cx:q[0],cy:q[1],r:26},g);var tt=el('text',{x:q[0],y:q[1]},g);tt.textContent=R[h2-1];
        }else{var tx=el('text',{x:q[0],y:q[1],class:'num',opacity:.35},s);tx.textContent=R[h2-1]}
      }
      el('text',{x:200,y:262,'text-anchor':'middle','font-family':'Share Tech Mono,monospace','font-size':14,fill:'#14577f','letter-spacing':'2'},s).textContent='SERVICES';
    }
    el('text',{x:200,y:138,'text-anchor':'middle','font-family':'Share Tech Mono,monospace','font-size':11,fill:'#14577f','letter-spacing':'3',opacity:opts.pick?0:1},s).textContent=opts.pick?'':'ROWLETT';
    var hr=el('g',{class:'hand hr'},s);el('path',{d:'M194 206 L197 120 L200 112 L203 120 L206 206Z',fill:'#0f2740'},hr);
    var mn=el('g',{class:'hand mn'},s);el('path',{d:'M195 210 L198 52 L200 44 L202 52 L205 210Z',fill:'#0f2740'},mn);
    var sc;if(!opts.pick){sc=el('g',{class:'hand sec'},s);el('line',{x1:200,y1:225,x2:200,y2:36,stroke:'#c8372d','stroke-width':3},sc);el('circle',{cx:200,cy:68,r:9,fill:'#c8372d'},sc)}
    el('circle',{cx:200,cy:200,r:9,fill:'#c8372d'},s);
    return {hr:hr,mn:mn,sc:sc};
  }
  function rot(g,d){g.style.transform='rotate('+d+'deg)'}
  // live clock
  var live=$('.clock.live');
  if(live){var c=build(live,{});var tick=function(){var d=new Date(),s=d.getSeconds()+d.getMilliseconds()/1000,m=d.getMinutes()+s/60,h=d.getHours()%12+m/60;rot(c.hr,h*30);rot(c.mn,m*6);rot(c.sc,s*6)};tick();
    if(!matchMedia('(prefers-reduced-motion:reduce)').matches){setInterval(tick,1000)}}
  // service picker
  var sv=[
   ['AC repair','For an air conditioner that runs but does not blow cold, cycles on and off, or stops altogether. A technician finds which part is the problem.','images/condenser.jpg','Outdoor condenser unit'],
   ['AC installation and replacement','A new system when the old one is worn out or the house has changed. The right size matters more than the biggest size.','images/house.jpg','A home among trees'],
   ['Heating repair','For a heater that will not start, blows lukewarm air, or stops mid-cycle. Start here on the first cold morning.','images/copper.jpg','Copper pipe and wrench'],
   ['Furnace and heat pump service','Cleaning, checking and adjusting the equipment that heats your home so it is ready when you need it.','images/fitting.jpg','Gloved hands fitting a pipe'],
   ['Seasonal tune-ups','A routine check before summer and before winter, so small problems are found while they are still small.','images/coil.jpg','Coil of copper tubing'],
   ['Thermostats','Replace or set up the control on your wall when it is out of date, unreliable or does not match your system.','images/thermostat.jpg','Hand on a wall thermostat']];
  var hours=[2,4,6,8,10,12];
  var pk=$('#pick');
  if(pk){var P=build(pk,{pick:true});
    var cards=$$('.hour-card');
    var set=function(i,go){rot(P.hr,hours[i]*30);rot(P.mn,(i*95)%360);$$('.svc-mk',pk).forEach(function(m){m.classList.toggle('on',+m.dataset.i===i)});
      cards.forEach(function(c){c.classList.toggle('on',+c.dataset.i===i)});
      if(go&&cards[i]){var r=cards[i].getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)cards[i].scrollIntoView({behavior:'smooth',block:'center'})}};
    $$('.svc-mk',pk).forEach(function(m){m.addEventListener('click',function(){set(+m.dataset.i,1)});m.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();set(+m.dataset.i,1)}})});
    cards.forEach(function(c){c.addEventListener('mouseenter',function(){set(+c.dataset.i)});c.addEventListener('click',function(){set(+c.dataset.i)})});
    set(0)}
  // timetable
  var rows={
   summer:[['9:00','Change or clean the air filter','DUE'],['9:15','Clear leaves and grass from around the outdoor unit','DUE'],['9:30','Check that every vent is open and not blocked by furniture','CHECK'],['9:45','Run the AC for a few minutes on a mild day to see it cools','TEST'],['10:00','Look for water around the indoor unit or damp ceiling stains','LOOK']],
   winter:[['6:00','Change or clean the filter before heating season','DUE'],['6:15','Keep the area around the furnace clear of boxes and clutter','CHECK'],['6:30','Set the thermostat to heat and listen for odd noises','TEST'],['6:45','Replace thermostat batteries if it has them','DUE'],['7:00','Make sure carbon monoxide and smoke alarms have working batteries','CHECK']],
   any:[['0:00','Note the date of the last filter change','NOTE'],['0:15','Do not stack things against the outdoor unit','KEEP CLEAR'],['0:30','Listen for new rattles, buzzes or squeals','LISTEN'],['0:45','Notice rooms that are always hotter or colder than others','NOTE'],['1:00','Burning smell, sparks or a breaker that keeps tripping: switch off and call a pro','CALL']]};
  function draw(k){var h='';rows[k].forEach(function(r,i){h+='<div class="brow flip" style="animation-delay:'+i*70+'ms"><span>'+r[0]+'</span><span>'+r[1]+'</span><span class="st">'+r[2]+'</span></div>'});$('#rows').innerHTML=h}
  draw('summer');
  var st=$$('.seasons button');
  st.forEach(function(b,i){b.addEventListener('click',function(){st.forEach(function(x){x.setAttribute('aria-selected',x===b);x.tabIndex=x===b?0:-1});draw(b.dataset.s)});b.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){var n=st[(i+(e.key==='ArrowRight'?1:2))%3];n.click();n.focus()}})});
  // gallery filter
  $$('.chips button').forEach(function(b){b.addEventListener('click',function(){$$('.chips button').forEach(function(x){x.classList.toggle('on',x===b)});$$('.gal figure').forEach(function(f){f.hidden=!(b.dataset.f==='all'||f.dataset.c===b.dataset.f)})})});
})();
