(function(){
 var q=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
 var drs=q('.dr'),big=q('[data-big]')[0];
 function open(d){drs.forEach(function(x){var o=x===d;x.dataset.open=o;x.querySelector('button').setAttribute('aria-expanded',o)});big.src=d.dataset.img;big.alt=d.dataset.alt;big.style.objectPosition=d.dataset.img.indexOf('thermostat')>-1?'75% 50%':''}
 drs.forEach(function(d){d.querySelector('button').addEventListener('click',function(){open(d)})});
 var cs=q('.chk'),rt=q('[data-rt]')[0],rd=q('[data-rd]')[0],cnt=q('[data-cnt]')[0];
 cs.forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');rt.textContent=b.dataset.t;rd.textContent=b.dataset.d;var n=cs.filter(function(x){return x.getAttribute('aria-pressed')==='true'}).length;cnt.textContent=n+' OF 5 CHECKED'+(n===5?' · ALL DONE. STILL NOT RIGHT? CALL A PRO.':'')})});
 var chips=q('.chips button'),figs=q('[data-gallery] figure');
 chips.forEach(function(b){b.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===b)});figs.forEach(function(f){f.classList.toggle('off',b.dataset.f!=='all'&&f.dataset.c!==b.dataset.f)})})});
})();
