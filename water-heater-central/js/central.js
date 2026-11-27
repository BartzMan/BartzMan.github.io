(function(){
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  function flap(el, delay){
    var text = el.getAttribute('data-flap');
    el.setAttribute('role','img'); el.setAttribute('aria-label', text);
    el.innerHTML = '';
    var cells = [];
    for (var i = 0; i < text.length; i++){
      var c = document.createElement('span'); c.className = 'cell'; c.setAttribute('aria-hidden','true');
      c.textContent = text[i] === ' ' ? ' ' : text[i].toUpperCase();
      if (text[i] === ' ') c.className += ' sp';
      el.appendChild(c); cells.push(c);
    }
    if (reduce) return;
    cells.forEach(function(c, i){
      if (c.classList.contains('sp')) return;
      var final = c.textContent, n = 0, total = 5 + Math.floor(Math.random()*6) + i;
      c.textContent = CH[Math.floor(Math.random()*CH.length)];
      setTimeout(function tick(){
        n++;
        if (n >= total){ c.textContent = final; c.classList.remove('flip'); return; }
        c.textContent = CH[Math.floor(Math.random()*CH.length)];
        c.classList.remove('flip'); void c.offsetWidth; c.classList.add('flip');
        setTimeout(tick, 55);
      }, (delay||0) + i*38);
    });
  }
  var flaps = [].slice.call(document.querySelectorAll('[data-flap]'));
  var done = new WeakSet();
  function run(el, d){ if (done.has(el)) return; done.add(el); flap(el, d); }
  if ('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting){ run(e.target, 0); io.unobserve(e.target); } }); }, {threshold:.3});
    flaps.forEach(function(el, i){ el.setAttribute('aria-label', el.getAttribute('data-flap')); el.textContent = el.getAttribute('data-flap').toUpperCase(); io.observe(el); });
  } else flaps.forEach(function(el){ run(el, 0); });

  /* departures board */
  var SVC = {
    leak:{plat:'Platform 1', name:'Leak repair', img:'drip', alt:'Water dripping off a roof edge', desc:'A drip under the sink, a stain on the ceiling or a damp patch on a wall. A leak repair finds where the water is getting out and fixes that spot.'},
    drain:{plat:'Platform 2', name:'Drain cleaning', img:'drain', alt:'Chrome sink drain strainer seen from above', desc:'For sinks, tubs and showers that drain slowly or gurgle. Cleaning clears what is built up in the line so water moves again.'},
    heater:{plat:'Platform 3', name:'Water heaters', img:null, desc:'For a tank that has stopped making hot water, runs out too soon or is due for replacement. This is the platform the station is named after.'},
    fixture:{plat:'Platform 4', name:'Faucets, toilets and fixtures', img:'faucet', alt:'Kitchen faucet running into a sink', desc:'A faucet that drips, a toilet that keeps running or a fixture you want swapped. Small parts, but they add up on the water bill.'},
    pipe:{plat:'Platform 5', name:'Pipe repair', img:'copperpipes', alt:'Copper tubing bundled in tight parallel runs', desc:'When a section of supply or drain pipe is cracked, corroded or worn out, that section gets repaired or replaced.'}
  };
  var stage = document.getElementById('depImg'), heater = document.getElementById('depHeater');
  var img = stage.querySelector('img');
  function show(key){
    var s = SVC[key];
    document.getElementById('stagePlat').textContent = s.plat;
    document.getElementById('stageName').textContent = s.name;
    document.getElementById('stageDesc').textContent = s.desc;
    if (s.img){
      heater.hidden = true; stage.hidden = false;
      img.src = 'images/'+s.img+'.jpg'; img.srcset = 'images/'+s.img+'-720.jpg 720w, images/'+s.img+'.jpg 1600w'; img.alt = s.alt; img.dataset.key = key;
    } else { stage.hidden = true; heater.hidden = false; }
    var fig = document.querySelector('.dep-stage'); fig.classList.remove('swap'); void fig.offsetWidth; fig.classList.add('swap');
  }
  [].forEach.call(document.querySelectorAll('.dep-row'), function(b){
    b.addEventListener('click', function(){
      [].forEach.call(document.querySelectorAll('.dep-row'), function(x){ x.classList.remove('is-on'); x.setAttribute('aria-pressed','false'); });
      b.classList.add('is-on'); b.setAttribute('aria-pressed','true'); show(b.dataset.svc);
    });
  });

  /* guide */
  var STOPS = [
    ['Know where the water shuts off','Look for the cold-water pipe running into the top of the tank. It usually has a valve on it. Knowing where it is means you can use it in a hurry.'],
    ['Glance at the floor around the base','A dry, clear floor is what you want to see. Damp patches, rust marks or a pooled puddle near the bottom are worth noting.'],
    ['Read the label on the side','Most tanks have a label with the make, size and a date code. Photograph it so you have it handy when you call.'],
    ['Listen to the tank','Popping, rumbling or ticking noises while it heats are common. If a sound is new or getting louder, mention it when you call.'],
    ['Found water on the floor?','Turn off the water to the tank at the valve from stop 1, switch off its power at the breaker or gas control, and call a plumber.']
  ];
  var stops = [].slice.call(document.querySelectorAll('.stop')), tank = document.getElementById('tank'), line = document.getElementById('guideLine');
  function go(i){
    stops.forEach(function(s, k){ s.classList.toggle('is-on', k===i); s.classList.toggle('done', k<i); s.setAttribute('aria-pressed', k===i ? 'true':'false'); });
    document.getElementById('stopNo').textContent = 'Stop '+(i+1)+' of 5';
    document.getElementById('stopTitle').textContent = STOPS[i][0];
    document.getElementById('stopText').textContent = STOPS[i][1];
    tank.setAttribute('data-on', i); line.style.setProperty('--on', i);
  }
  stops.forEach(function(s, i){ s.addEventListener('click', function(){ go(i); }); });
  go(0);

  /* gallery filters */
  var chips = [].slice.call(document.querySelectorAll('.chip')), figs = [].slice.call(document.querySelectorAll('#gal .g'));
  chips.forEach(function(c){
    c.addEventListener('click', function(){
      chips.forEach(function(x){ x.classList.remove('is-on'); x.setAttribute('aria-pressed','false'); });
      c.classList.add('is-on'); c.setAttribute('aria-pressed','true');
      var f = c.dataset.f;
      figs.forEach(function(g){ g.hidden = !(f==='all' || g.dataset.c===f); });
    });
  });
})();
