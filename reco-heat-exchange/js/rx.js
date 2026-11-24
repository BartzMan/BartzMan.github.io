(function(){var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var tabs=$('.rx-tab'),pans=$('.rx-pan');
function pick(i,f){tabs.forEach(function(t,k){t.setAttribute('aria-selected',k===i);t.tabIndex=k===i?0:-1});pans.forEach(function(p,k){p.hidden=k!==i});if(f)tabs[i].focus()}
tabs.forEach(function(t,i){t.addEventListener('click',function(){pick(i)});t.addEventListener('keydown',function(e){var n=tabs.length;if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();pick((i+1)%n,1)}if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();pick((i+n-1)%n,1)}})});
var sw=$('.rx-sw'),sc=$('#rx-scene')[0],ts=$('#tips-summer')[0],tw=$('#tips-winter')[0];
sw.forEach(function(b){b.addEventListener('click',function(){var s=b.dataset.s;sw.forEach(function(x){x.setAttribute('aria-pressed',x===b)});sc.dataset.s=s;ts.hidden=s!=='summer';tw.hidden=s!=='winter'})});
var ch=$('.rx-chip'),fg=$('.rx-gal figure');ch.forEach(function(c){c.addEventListener('click',function(){ch.forEach(function(x){x.setAttribute('aria-pressed',x===c)});fg.forEach(function(g){g.hidden=!(c.dataset.f==='all'||g.dataset.k===c.dataset.f)})})});
})();
