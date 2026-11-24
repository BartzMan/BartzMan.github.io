(function(){var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var cats=$('.jc-cat'),lists=$('[role=tabpanel]'),pics=$('#jc-pic img'),cap=$('#jc-cap')[0],C=window.JC_CAPS||[];
function pick(i,f){cats.forEach(function(c,k){c.setAttribute('aria-selected',k===i);c.tabIndex=k===i?0:-1});lists.forEach(function(l,k){l.hidden=k!==i});pics.forEach(function(p,k){p.classList.toggle('on',k===i)});if(cap)cap.textContent=C[i]||'';if(f)cats[i].focus()}
cats.forEach(function(c,i){c.addEventListener('click',function(){pick(i)});c.addEventListener('keydown',function(e){var n=cats.length;if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();pick((i+1)%n,1)}if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();pick((i+n-1)%n,1)}})});pick(0);
var sl=$('#jc-slip'),bs=$('#jc-slip li button');
bs.forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');sl.classList.toggle('done',bs.every(function(x){return x.getAttribute('aria-pressed')==='true'}))})});
var ch=$('.jc-chip'),fg=$('.jc-gal figure');ch.forEach(function(c){c.addEventListener('click',function(){ch.forEach(function(x){x.setAttribute('aria-pressed',x===c)});fg.forEach(function(g){g.hidden=!(c.dataset.f==='all'||g.dataset.k===c.dataset.f)})})});
})();
