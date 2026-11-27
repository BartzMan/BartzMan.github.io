(function(){
  var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var tabs=$('[data-tab]');
  tabs.forEach(function(t){t.addEventListener('click',function(){tabs.forEach(function(x){x.setAttribute('aria-selected',x===t)});$('[data-panel]').forEach(function(p){p.hidden=p.dataset.panel!==t.dataset.tab})})});
  var pq=$('[data-pick]');
  pq.forEach(function(b){b.addEventListener('click',function(){pq.forEach(function(x){x.setAttribute('aria-pressed',x===b)});$('[data-ans]').forEach(function(a){a.hidden=a.dataset.ans!==b.dataset.pick})})});
  var rv=$('.rivers path'),m=document.querySelector('main');
  function d(){var r=m.getBoundingClientRect(),h=m.offsetHeight,p=Math.min(1,Math.max(0,(innerHeight*.75-r.top)/h));rv.forEach(function(x){x.style.setProperty('--rv',p)})}
  d();addEventListener('scroll',d,{passive:true});addEventListener('resize',d);
})();
