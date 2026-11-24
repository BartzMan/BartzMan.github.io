(function(){
  var R=[
    {t:'Roof repair',img:'images/stock-damaged-shingles.jpg',alt:'Asphalt shingle roof with a patch of missing shingles (illustrative photo)',b:'Fixing the part that is broken: missing or curled shingles, lifted flashing or a small damaged section, so a small problem does not become a big one.'},
    {t:'Roof replacement',img:'images/own-aerial-a.jpg',alt:'Aerial view of a gray shingle roof over a brick house with a pergola',b:'A whole new roof for when the old one is worn out or damaged beyond patching. It starts from the deck up.'},
    {t:'Standing-seam metal roofs',img:'images/own-metal-crew.jpg',alt:'Crew installing a dark standing-seam metal roof beside a lake',b:'Long metal panels that run from ridge to eave, joined with raised seams. A different look and a different material from shingles.'},
    {t:'Leak inspections',img:'images/stock-gutter.jpg',alt:'Copper-colored gutter and white downspout under a blue sky (illustrative photo)',b:'When you see a stain, a drip or damp, an inspection traces where the water gets in, which is often not where it shows.'},
    {t:'Storm damage repair',img:'images/stock-storm-roofline.jpg',alt:'Black and white view along a roofline toward trees after rain (illustrative photo)',b:'After wind, hail or fallen branches, a closer look at what the weather did and what needs fixing.'}
  ];
  var tabs=[].slice.call(document.querySelectorAll('.plates button'));
  function pick(i){var r=R[i];
    tabs.forEach(function(b,k){b.setAttribute('aria-selected',k===i?'true':'false')});
    var im=document.getElementById('roomImg');im.src=r.img;im.alt=r.alt;
    document.getElementById('roomNo').textContent='Room No. '+(i+1);
    document.getElementById('roomTitle').textContent=r.t;
    document.getElementById('roomBody').textContent=r.b;}
  tabs.forEach(function(b){b.addEventListener('click',function(){pick(+b.dataset.i)})});

  var boxes=document.querySelectorAll('#notes input'),out=document.getElementById('outText');
  function upd(){var a=[];boxes.forEach(function(b){if(b.checked)a.push(b.value)});
    out.textContent=a.length?'"I noticed '+a.join('; ')+'."':'Nothing noted yet. Tap what you see.'}
  boxes.forEach(function(b){b.addEventListener('change',upd)});

  var chips=document.querySelectorAll('.chip');
  chips.forEach(function(c){c.addEventListener('click',function(){
    chips.forEach(function(x){x.classList.toggle('on',x===c)});
    document.querySelectorAll('.pc').forEach(function(f){f.classList.toggle('hide',c.dataset.f!=='all'&&f.dataset.k!==c.dataset.f)});
  })});
})();
