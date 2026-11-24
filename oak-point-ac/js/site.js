(function(){
 var q=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
 // service flag tabs
 q('[data-tabs]').forEach(function(w){
  var tabs=q('[role=tab]',w),panels=q('[role=tabpanel]',w);
  function sel(i){tabs.forEach(function(t,k){t.setAttribute('aria-selected',k===i)});panels.forEach(function(p,k){p.hidden=k!==i})}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(i)});t.addEventListener('keydown',function(e){var n=e.key==='ArrowDown'||e.key==='ArrowRight'?1:e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:0;if(n){e.preventDefault();var j=(i+n+tabs.length)%tabs.length;sel(j);tabs[j].focus()}})});
 });
 // course marks
 q('[data-steps]').forEach(function(w){
  var s=q('.step',w),i=0,marks=q('.mk'),c=q('[data-count]',w);
  function go(n){i=Math.max(0,Math.min(s.length-1,n));s.forEach(function(e,k){e.classList.toggle('on',k===i)});marks.forEach(function(m,k){if(k===i)m.setAttribute('aria-current','step');else m.removeAttribute('aria-current')});c.textContent='Mark '+(i+1)+' of '+s.length}
  q('[data-next]',w)[0].onclick=function(){go(i+1>=s.length?0:i+1)};
  q('[data-prev]',w)[0].onclick=function(){go(i-1)};
  marks.forEach(function(m,k){m.addEventListener('click',function(){go(k)})});
 });
 // gallery filter
 var chips=q('.chips button'),figs=q('[data-gallery] figure');
 chips.forEach(function(b){b.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===b)});figs.forEach(function(f){f.classList.toggle('off',b.dataset.f!=='all'&&f.dataset.c!==b.dataset.f)})})});
})();
