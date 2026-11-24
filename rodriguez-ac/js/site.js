(function(){
 var q=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
 q('.lc').forEach(function(c){c.addEventListener('click',function(){c.setAttribute('aria-pressed',c.getAttribute('aria-pressed')!=='true')})});
 var cells=q('.cell'),tt=q('[data-tt]')[0],td=q('[data-td]')[0],cnt=q('[data-cnt]')[0];
 cells.forEach(function(b){b.addEventListener('click',function(){
  b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
  tt.textContent=b.dataset.t;td.textContent=b.dataset.d;
  var n=cells.filter(function(x){return x.getAttribute('aria-pressed')==='true'}).length;
  cnt.textContent=n+' of 9 marked'+(n===9?' · ¡Lotería!':'');
 })});
 var chips=q('.chips button'),figs=q('[data-gallery] figure');
 chips.forEach(function(b){b.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===b)});figs.forEach(function(f){f.classList.toggle('off',b.dataset.f!=='all'&&f.dataset.c!==b.dataset.f)})})});
})();
