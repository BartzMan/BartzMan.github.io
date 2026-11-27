(function(){
  var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  /* pre-flight tabs + checklist */
  var tabs=$('[data-tab]');
  function count(){var p=$('[data-panel]:not([hidden])')[0];if(!p)return;var li=$('li',p),d=li.filter(function(x){return x.dataset.done==='true'}).length;document.getElementById('clearcount').textContent=d+' / '+li.length;var bar=document.querySelector('.clear .bar');bar.style.setProperty('--p',(d/li.length*100)+'%');}
  tabs.forEach(function(t){t.addEventListener('click',function(){tabs.forEach(function(x){x.setAttribute('aria-selected',x===t)});$('[data-panel]').forEach(function(p){p.hidden=p.dataset.panel!==t.dataset.tab});count();})});
  $('.check li button').forEach(function(b){b.addEventListener('click',function(){var li=b.parentNode,on=li.dataset.done!=='true';li.dataset.done=on;b.setAttribute('aria-pressed',on);count();})});
  count();
  /* gallery filter */
  var fb=$('[data-f]');
  fb.forEach(function(b){b.addEventListener('click',function(){fb.forEach(function(x){x.setAttribute('aria-pressed',x===b)});$('.gal figure').forEach(function(f){f.classList.toggle('hide',b.dataset.f!=='all'&&f.dataset.cat!==b.dataset.f)})})});
  /* cabin shade lifts with scroll */
  var sh=document.querySelector('.shade');
  if(sh){var up=function(){var y=Math.min(window.scrollY/300,1);sh.style.setProperty('--shade',(16-14*y)+'%')};up();window.addEventListener('scroll',up,{passive:true});}
})();
