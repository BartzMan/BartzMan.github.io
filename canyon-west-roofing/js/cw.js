(function(){
  var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var tb=$('[data-cut]');
  tb.forEach(function(t){t.addEventListener('click',function(){tb.forEach(function(x){x.setAttribute('aria-selected',x===t)});$('[data-cp]').forEach(function(p){p.hidden=p.dataset.cp!==t.dataset.cut})})});
  var fb=$('[data-f]');
  fb.forEach(function(b){b.addEventListener('click',function(){fb.forEach(function(x){x.setAttribute('aria-pressed',x===b)});$('.slice figure').forEach(function(f){f.classList.toggle('hide',b.dataset.f!=='all'&&f.dataset.cat!==b.dataset.f)})})});
  var lab=document.querySelector('.ruler b');
  var secs=[['hero','SURFACE'],['sv','LAYER 01 · SERVICES'],['us','LAYER 02 · ROOF LAYERS'],['gl','LAYER 03 · CORE SAMPLES'],['ct','BEDROCK · CONTACT']];
  function r(){var y=innerHeight*.4,cur=secs[0][1];secs.forEach(function(s){var e=document.querySelector('.'+s[0]);if(e&&e.getBoundingClientRect().top<y)cur=s[1]});if(lab&&lab.textContent!==cur)lab.textContent=cur}
  r();addEventListener('scroll',r,{passive:true});
})();
