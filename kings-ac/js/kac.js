(function(){
 var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
 var ps=$$('.kac-panel');
 function pick(p){ps.forEach(function(o){o.setAttribute('aria-selected',o===p?'true':'false')})}
 ps.forEach(function(p){p.addEventListener('click',function(){pick(p)});p.addEventListener('mouseenter',function(){if(matchMedia('(hover:hover) and (min-width:901px)').matches)pick(p)});p.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(p)}})});
 var cool=$('[data-cool]');
 if(cool){var boxes=$$('input',cool),n=$('[data-cool-n]',cool),m=$('.kac-meter-fill',cool);
  boxes.forEach(function(b){b.addEventListener('change',function(){var c=boxes.filter(function(x){return x.checked}).length;n.textContent=c;m.style.setProperty('--lit',c/5);m.classList.toggle('is-lit',c>0)})})}
 var chips=$$('.kac-chips button'),figs=$$('.kac-grid figure');
 chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(o){o.setAttribute('aria-pressed',o===c?'true':'false')});figs.forEach(function(g){g.hidden=!(c.dataset.f==='all'||g.dataset.cat===c.dataset.f)})})});
})();
