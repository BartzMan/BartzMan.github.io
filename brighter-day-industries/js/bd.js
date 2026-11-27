(function(){
 var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
 var w=document.querySelector('[data-wipe]');
 if(w){var r=w.querySelector('input');r.addEventListener('input',function(){w.style.setProperty('--p',r.value+'%')})}
 var c=document.querySelector('[data-checklist]');
 if(c){var bs=$('button',c),n=document.getElementById('bd-n');bs.forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');var k=bs.filter(function(x){return x.getAttribute('aria-pressed')==='true'}).length;n.textContent=k;c.style.setProperty('--lit',k/5)})})}
 var ch=$('.bd-chips button'),fg=$('.bd-grid figure');
 ch.forEach(function(b){b.addEventListener('click',function(){ch.forEach(function(x){x.setAttribute('aria-pressed',x===b)});fg.forEach(function(f){f.hidden=b.dataset.f!=='all'&&f.dataset.g!==b.dataset.f})})});
})();
