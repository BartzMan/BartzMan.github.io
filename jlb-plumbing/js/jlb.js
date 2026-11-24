(function(){
  var P=[
    {t:'Leak repair',img:'images/stock-copper-pipes.jpg',alt:'Two copper pipes running down a wall (illustrative photo)',b:'A drip under the sink, a damp spot on a wall or a water bill that climbs for no reason: a leak repair finds where the water is escaping and fixes that fitting or pipe.'},
    {t:'Drain cleaning',img:'images/stock-sink-drain.jpg',alt:'Close-up of a metal sink drain (illustrative photo)',b:'For sinks, tubs and showers that drain slowly, gurgle or back up. The blockage is cleared so water runs away the way it should.'},
    {t:'Water heaters',img:'images/stock-boiler.jpg',alt:'Old iron boiler door with brass details (illustrative photo)',b:'When the water will not get hot, runs out fast or the tank looks wet underneath, the heater needs a look, a repair or a replacement.'},
    {t:'Faucets, toilets & fixtures',img:'images/stock-bath-sink.jpg',alt:'Old-fashioned sink with cross-handle taps (illustrative photo)',b:'Dripping taps, running toilets and worn fixtures can be repaired or swapped for new ones, from a single tap to a whole bathroom.'},
    {t:'Pipe repair',img:'images/stock-wrench-pipes.jpg',alt:'Hands tightening a fitting on a pipe with a wrench (illustrative photo)',b:'Cracked, corroded or leaking pipe sections are cut out and replaced, so the line is sound again.'}
  ];
  var numerals=['I','II','III','IV','V'];
  var tabs=[].slice.call(document.querySelectorAll('.jars button'));
  function pick(i){var p=P[i];
    tabs.forEach(function(b,k){b.setAttribute('aria-selected',k===i?'true':'false')});
    var im=document.getElementById('prImg');im.src=p.img;im.alt=p.alt;
    document.getElementById('prNo').textContent='Label No. '+numerals[i];
    document.getElementById('prTitle').textContent=p.t;
    document.getElementById('prBody').textContent=p.b;}
  tabs.forEach(function(b){b.addEventListener('click',function(){pick(+b.dataset.i)})});
  document.querySelectorAll('.tag').forEach(function(t){t.addEventListener('click',function(){
    t.setAttribute('aria-pressed',t.getAttribute('aria-pressed')==='true'?'false':'true')})});
  var chips=document.querySelectorAll('.chip');
  chips.forEach(function(c){c.addEventListener('click',function(){
    chips.forEach(function(x){x.classList.toggle('on',x===c)});
    document.querySelectorAll('.cu').forEach(function(f){f.classList.toggle('hide',c.dataset.f!=='all'&&f.dataset.k!==c.dataset.f)});
  })});
})();
