(function(){
  var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var fs=$('[data-f]');
  function pick(f){fs.forEach(function(x){x.setAttribute('aria-selected',x===f)});$('[data-p]').forEach(function(p){p.hidden=p.dataset.p!==f.dataset.f})}
  fs.forEach(function(f){f.addEventListener('click',function(){pick(f)});f.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(f)}})});
  var gb=$('[data-g]');
  gb.forEach(function(b){b.addEventListener('click',function(){gb.forEach(function(x){x.setAttribute('aria-pressed',x===b)});$('.facets figure').forEach(function(f){f.classList.toggle('hide',b.dataset.g!=='all'&&f.dataset.cat!==b.dataset.g)})})});
})();
