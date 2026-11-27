(function(){
 var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
 var w=$('[data-which]');
 if(w){var bs=$$('.kd-picks button',w),t=$('[data-which-t]',w),x=$('[data-which-x]',w),a=$('[data-which-a]',w);
  bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(o){o.setAttribute('aria-pressed',o===b?'true':'false')});t.textContent=b.dataset.t;x.textContent=b.dataset.x;a.setAttribute('href','#svc-'+b.dataset.s);
   $$('.kd-card').forEach(function(c){c.classList.toggle('is-hot',c.id==='svc-'+b.dataset.s)})})});
  $$('.kd-card').forEach(function(c,i){c.classList.toggle('is-hot',i===0&&false)})}
 var ch=$$('.kd-chips button'),fg=$$('.kd-grid figure');
 ch.forEach(function(c){c.addEventListener('click',function(){ch.forEach(function(o){o.setAttribute('aria-pressed',o===c?'true':'false')});fg.forEach(function(g){g.hidden=!(c.dataset.f==='all'||g.dataset.cat===c.dataset.f)})})});
})();
