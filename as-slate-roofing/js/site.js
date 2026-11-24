(function(){
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var bar=$('.progress i');
  function prog(){var h=document.documentElement;var p=h.scrollTop/(h.scrollHeight-h.clientHeight||1);if(bar)bar.style.transform='scaleX('+Math.min(1,Math.max(0,p))+')';}
  addEventListener('scroll',prog,{passive:true});prog();
  var notes={green:'Green slate reads cool and calm, from soft sage to deep forest. It sits well with white trim and brick.',purple:'Purple slate runs from dusty mauve to near black-violet and shifts with the light. It pairs well with stone and cream walls.',grey:'Grey slate is the classic: quiet, even and strong beside any siding colour, from charcoal to pale blue-grey.'};
  var roof=$('#slateRoof'),note=$('#swNote');
  $$('.sw').forEach(function(b){b.addEventListener('click',function(){
    $$('.sw').forEach(function(x){x.setAttribute('aria-selected',x===b)});
    roof.setAttribute('data-tone',b.dataset.sw);note.textContent=notes[b.dataset.sw];
  });});
  var L=[['Roof covering','The visible top layer: tiles or shingles laid in overlapping courses so water runs down and off, never in.'],['Underlayment and flashing','A water-resistant sheet under the covering, with metal flashing at edges, vents, valleys and chimneys where leaks like to start.'],['Roof deck','The boards or sheets that give the roof a flat, solid surface for everything above to be fastened to.'],['Rafters','The sloped framing that carries the deck and the weight of the roof, including snow load, down into the walls.']];
  function layer(i){
    $$('.ly').forEach(function(g){g.classList.toggle('on',g.dataset.layer==i)});
    $$('.lb').forEach(function(b){b.setAttribute('aria-selected',b.dataset.layer==i)});
    $('#layerTitle').textContent=L[i][0];$('#layerText').textContent=L[i][1];
  }
  $$('.ly').forEach(function(g){g.addEventListener('click',function(){layer(g.dataset.layer)});g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();layer(g.dataset.layer)}})});
  $$('.lb').forEach(function(b){b.addEventListener('click',function(){layer(b.dataset.layer)})});
  layer(0);
  var res=$('#checkResult');
  $$('#checkList button').forEach(function(b){b.addEventListener('click',function(){
    b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
    var n=$$('#checkList button[aria-pressed=true]').length;
    res.textContent=n===5?'All 5 looks done. If anything seemed off, a roofer can take a closer look. Stay off the roof yourself.':n+' of 5 looks done.';
  });});
  $$('.fl-btn').forEach(function(b){b.addEventListener('click',function(){
    $$('.fl-btn').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    $$('.wall figure').forEach(function(f){f.hidden=!(b.dataset.f==='all'||f.dataset.c===b.dataset.f)});
    $('.wall').classList.toggle('is-filtered',b.dataset.f!=='all');
  });});
})();
