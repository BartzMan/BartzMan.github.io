(function(){
  var $=function(s,e){return (e||document).querySelector(s)};
  // scroll progress ember line + parallax ridges
  var root=document.documentElement,prog=$('.ember-progress i'),hero=$('.hero');
  function tick(){
    var s=parseFloat(getComputedStyle(root).getPropertyValue('--kit-scroll'))||0;
    if(prog)prog.style.transform='scaleX('+s+')';
    if(hero){var y=Math.min(window.scrollY,900);hero.style.setProperty('--py',y+'px')}
  }
  window.addEventListener('scroll',tick,{passive:true});tick();

  // before / after
  var jobs={
    tile:{a:'images/tile-after.jpg',b:'images/tile-before.jpg',aw:657,ah:1440,bw:714,bh:1440,r:'4/5',
      t:'Clay tile roof from above: weathered tile on the left, the finished roof on the right.',aa:'Clay tile roof after the work',ba:'Clay tile roof before the work'},
    shingle:{a:'images/shingle-after.jpg',b:'images/shingle-before.jpg',aw:657,ah:1440,bw:714,bh:1440,r:'4/5',
      t:'Shingle roof: a grey, weathered surface before, a clean finished roof after.',aa:'Shingle roof after the work',ba:'Shingle roof before the work'},
    tarp:{a:'images/tarp-after.jpg',b:'images/tarp-before.jpg',aw:1080,ah:480,bw:1080,bh:540,r:'16/9',
      t:'A lakeside home with a blue tarp over its roof, then the same view with the finished roof.',aa:'Lakeside home with a finished roof',ba:'Lakeside home with a blue tarp over the roof'}
  };
  var frame=$('#ba-frame'),range=$('#ba-range'),ia=$('#ba-after'),ib=$('#ba-before'),note=$('#ba-note');
  function setPos(v){frame.style.setProperty('--pos',v+'%')}
  if(range){
    range.addEventListener('input',function(){setPos(range.value)});
    document.querySelectorAll('.ba-tabs button').forEach(function(b){
      b.addEventListener('click',function(){
        var j=jobs[b.dataset.job];
        document.querySelectorAll('.ba-tabs button').forEach(function(x){x.setAttribute('aria-selected',x===b)});
        ia.src=j.a;ia.width=j.aw;ia.height=j.ah;ia.alt=j.aa;ib.src=j.b;ib.width=j.bw;ib.height=j.bh;ib.alt=j.ba;
        frame.style.setProperty('--ratio',j.r);note.textContent=j.t;range.value=50;setPos(50);
      });
    });
  }

  // after-a-storm steps
  var steps=[
    {k:'Step 1 of 5',t:'Walk the yard',b:'After the wind drops, walk around the house and the yard. Pieces of tile, shingle or flashing on the ground tell you something came off. Pick up nothing sharp with bare hands, and keep clear of downed lines.',
     s:'<svg viewBox="0 0 160 120"><path d="M0 100H160" stroke="#14181d" stroke-width="3"/><path d="M20 100L60 50L100 100Z" fill="#ff6a1a"/><path d="M70 100L110 70L150 100Z" fill="#6cc3ee"/><circle cx="40" cy="108" r="3" fill="#14181d"/></svg>'},
    {k:'Step 2 of 5',t:'Look up from a safe spot',b:'From the street or yard, scan the roof line. Look for tiles or shingles that are missing, lifted or cracked, and for any part of the roof that sags or looks wavy. Binoculars or your phone camera zoom help. Never climb up to look.',
     s:'<svg viewBox="0 0 160 120"><path d="M10 80L80 25L150 80Z" fill="none" stroke="#14181d" stroke-width="4" stroke-linejoin="round"/><path d="M50 50L80 25L110 50" stroke="#ff6a1a" stroke-width="6" fill="none"/><circle cx="80" cy="102" r="10" fill="none" stroke="#14181d" stroke-width="4"/><circle cx="80" cy="102" r="3" fill="#14181d"/></svg>'},
    {k:'Step 3 of 5',t:'Check gutters and downspouts',b:'Look at gutters and downspouts from the ground. Roof grit in the downspout outflow, bent or hanging gutters and debris piled along the edge all point to roof wear or storm hits worth having looked at.',
     s:'<svg viewBox="0 0 160 120"><path d="M10 40H150V56H10Z" fill="#6cc3ee"/><path d="M130 56V100" stroke="#14181d" stroke-width="8"/><path d="M130 100Q130 112 112 112" stroke="#14181d" stroke-width="6" fill="none"/><circle cx="40" cy="48" r="3" fill="#14181d"/><circle cx="70" cy="48" r="3" fill="#14181d"/></svg>'},
    {k:'Step 4 of 5',t:'Check ceilings and the attic hatch',b:'Inside, look at ceilings and upper walls for brown stains, bubbling paint or a damp smell. If there is an attic hatch, peek in from the ladder at the top rung with a flashlight, looking for damp wood or daylight. Do not walk on the attic floor.',
     s:'<svg viewBox="0 0 160 120"><rect x="20" y="20" width="120" height="80" fill="#f4eee6" stroke="#14181d" stroke-width="4"/><ellipse cx="90" cy="42" rx="26" ry="14" fill="#ff6a1a" opacity=".75"/><ellipse cx="90" cy="42" rx="14" ry="7" fill="#b84a0c" opacity=".6"/></svg>'},
    {k:'Step 5 of 5',t:'Photograph it and call a pro',b:'Take dated photos of everything you see, inside and out, from the ground. If water is coming in, move belongings away, catch drips with a bucket and turn off power to any wet area. Then call a roofer to look at it properly.',
     s:'<svg viewBox="0 0 160 120"><rect x="25" y="35" width="110" height="70" rx="10" fill="#14181d"/><circle cx="80" cy="70" r="22" fill="#6cc3ee"/><circle cx="80" cy="70" r="11" fill="#14181d"/><rect x="55" y="25" width="30" height="12" rx="3" fill="#ff6a1a"/></svg>'}
  ];
  var tabs=document.querySelectorAll('.climb-track button'),fill=$('#climb-fill');
  function step(i){
    var s=steps[i];
    tabs.forEach(function(b,n){b.setAttribute('aria-selected',n===i);b.classList.toggle('done',n<=i)});
    $('#climb-kicker').textContent=s.k;$('#climb-title').textContent=s.t;$('#climb-body').textContent=s.b;$('#climb-art').innerHTML=s.s;
    fill.style.strokeDashoffset=String(100-(i+1)*20);
  }
  tabs.forEach(function(b){b.addEventListener('click',function(){step(+b.dataset.step)})});
  if(tabs.length)step(0);
})();
