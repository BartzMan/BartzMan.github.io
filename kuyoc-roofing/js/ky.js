(function(){
 var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
 var tw=$('[data-tower]');
 if(tw){var tb=$$('.ky-tabs button',tw),pn=$$('.ky-pane',tw);tb.forEach(function(b){b.addEventListener('click',function(){var i=+b.dataset.i;tb.forEach(function(o){o.setAttribute('aria-selected',o===b?'true':'false')});pn.forEach(function(p,k){p.hidden=k!==i})})})}
 var st=$('[data-storm]');
 if(st){var fb=$$('.ky-line button',st),ar=$$('[data-step]',st);fb.forEach(function(b){b.addEventListener('click',function(){var i=+b.dataset.n;fb.forEach(function(o){o.setAttribute('aria-selected',o===b?'true':'false')});ar.forEach(function(a,k){a.hidden=k!==i})})})}
 var ch=$$('.ky-chips button'),fg=$$('.ky-grid figure');
 ch.forEach(function(c){c.addEventListener('click',function(){ch.forEach(function(o){o.setAttribute('aria-pressed',o===c?'true':'false')});fg.forEach(function(g){g.hidden=!(c.dataset.f==='all'||g.dataset.cat===c.dataset.f)})})});
})();
