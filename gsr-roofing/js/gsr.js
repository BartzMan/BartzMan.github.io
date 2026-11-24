(function(){
var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
// service tabs
var tabs=$('[data-tab]');
tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(t)});t.addEventListener('keydown',function(e){var n=e.key==='ArrowDown'||e.key==='ArrowRight'?1:e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:0;if(n){e.preventDefault();var x=tabs[(i+n+tabs.length)%tabs.length];x.focus();sel(x)}})});
function sel(t){tabs.forEach(function(b){var on=b===t;b.setAttribute('aria-selected',on);document.getElementById('p-'+b.dataset.tab).hidden=!on})}
// anatomy hotspots
var hots=$('[data-hot]'),infos=$('[data-info]');
hots.forEach(function(h){h.addEventListener('click',function(){hots.forEach(function(x){x.setAttribute('aria-pressed',x===h)});infos.forEach(function(i){i.hidden=i.dataset.info!==h.dataset.hot})})});
if(hots[0])hots[0].setAttribute('aria-pressed','true');
// checklist meter
var cs=$('[data-chk]'),r=document.querySelector('.gm-rect'),n=document.querySelector('.gm-n');
cs.forEach(function(c){c.addEventListener('change',function(){var k=cs.filter(function(x){return x.checked}).length;r.setAttribute('y',110-110*(k/5)*1.0);n.textContent=k+' of 5'})});
// gallery filter
var chips=$('.chips button'),figs=$('.g-grid figure');
chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});figs.forEach(function(f){f.hidden=!(c.dataset.f==='all'||f.dataset.cat===c.dataset.f)})})});
})();
