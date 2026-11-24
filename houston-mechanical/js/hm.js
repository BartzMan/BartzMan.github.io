(function(){
  var $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  /* services schedule: row highlights its card, click jumps to it; scrolling updates the row */
  var rows=$$('.sstrip a'),cards=$$('.scard');
  function mark(id){
    rows.forEach(function(r){r.classList.toggle('on',r.dataset.i===id)});
    cards.forEach(function(c){c.classList.toggle('on',c.id===id)});
  }
  rows.forEach(function(r){r.addEventListener('click',function(){mark(r.dataset.i)})});
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)mark(e.target.id)})},{rootMargin:'-45% 0px -45% 0px'});
    cards.forEach(function(c){io.observe(c)});
  }
  /* equipment key: drawing tags and tag buttons show the matching photo + tip */
  function key(k){
    $$('.hot').forEach(function(g){g.classList.toggle('sel',g.dataset.k===k)});
    $$('.ktabs button').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.k===k))});
    $$('.ki').forEach(function(p){p.classList.toggle('on',p.dataset.k===k)});
  }
  $$('.hot').forEach(function(g){
    g.setAttribute('tabindex','0');g.setAttribute('role','button');g.setAttribute('aria-label','Equipment '+g.textContent.trim());
    g.addEventListener('click',function(){key(g.dataset.k)});
    g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();key(g.dataset.k)}});
  });
  $$('.ktabs button').forEach(function(b){b.addEventListener('click',function(){key(b.dataset.k)})});
  key('0');
  /* photo index: chips highlight a set, others fade (no holes in the grid) */
  $$('.chips button').forEach(function(b){b.addEventListener('click',function(){
    $$('.chips button').forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});
    $$('.grid figure').forEach(function(f){f.classList.toggle('dim',!(b.dataset.f==='all'||f.dataset.k===b.dataset.f))});
  })});
})();
