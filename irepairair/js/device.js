(function(){
  var D=window.IR_SVC||[],segs=[].slice.call(document.querySelectorAll('#models .seg')),tiles=[].slice.call(document.querySelectorAll('.choose'));
  var img=document.getElementById('stageImg'),stage=document.getElementById('stage'),svgs=[].slice.call(document.querySelectorAll('.stage-svg'));
  function show(i,focus){
    var s=D[i];segs.forEach(function(x,k){x.classList.toggle('is-on',k===i);x.setAttribute('aria-selected',k===i);});
    document.getElementById('stageNo').textContent='0'+(i+1)+' / 06';document.getElementById('stageT').textContent=s.t;document.getElementById('stageD').textContent=s.d;
    document.getElementById('stageB').innerHTML=s.b.map(function(b){return '<li>'+b+'</li>';}).join('');
    svgs.forEach(function(v){v.hidden=String(v.dataset.svg)!==String(i);});
    if(s.k==='photo'){img.hidden=false;img.src='images/'+s.img+'.jpg';img.srcset='images/'+s.img+'-720.jpg 720w, images/'+s.img+'.jpg 1800w';img.alt=s.alt;}else{img.hidden=true;}
    stage.classList.remove('swap');void stage.offsetWidth;stage.classList.add('swap');
  }
  segs.forEach(function(x,i){x.addEventListener('click',function(){show(i);});});
  tiles.forEach(function(t,i){t.addEventListener('click',function(){show(i);document.getElementById('models').scrollIntoView({behavior:'smooth'});});});
  show(0);
  var CARE=[
   [['Replace the filter','A fresh air filter keeps air moving freely and the system from working harder than it needs to.'],['Clear the outdoor unit','Trim back plants and clear leaves and debris so the unit has room to breathe.'],['Test the cooling','Run the AC for a few minutes before the heat arrives and check that every room cools.']],
   [['Check the filter again','Dust builds up faster in dry, windy weeks. A quick look every month or two is enough.'],['Keep vents open','Make sure furniture and rugs are not blocking supply and return vents.'],['Listen and look','Note new noises, odd smells or ice on the unit and mention them when you call.']],
   [['Test the heat','Switch the system to heat on a mild day to confirm it comes on before you need it.'],['Check the thermostat','Fresh batteries where needed, and a schedule that matches how your household lives.'],['Replace the filter','Start the cold season with a clean filter so heated air moves freely.']]];
  var grid=document.getElementById('careGrid'),cs=[].slice.call(document.querySelectorAll('#care .seg'));
  function care(i){cs.forEach(function(x,k){x.classList.toggle('is-on',k===i);x.setAttribute('aria-selected',k===i);});grid.innerHTML=CARE[i].map(function(c){return '<li><span></span><div><h3>'+c[0]+'</h3><p>'+c[1]+'</p></div></li>';}).join('');}
  cs.forEach(function(x,i){x.addEventListener('click',function(){care(i);});});care(0);
})();
