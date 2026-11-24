(function(){
  var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
  function show(i,scroll){$$('.blip').forEach(function(b){b.classList.toggle('on',+b.dataset.i===i)});
    $$('.cell-card').forEach(function(c){c.classList.toggle('on',+c.dataset.i===i)});
    if(scroll&&window.innerWidth<900){var c=$('#svc-'+(i+1));if(c)c.scrollIntoView({behavior:'smooth',block:'center'})}}
  $$('.cell-card').forEach(function(c){c.addEventListener('mouseenter',function(){show(+c.dataset.i)})});
  $$('.blip').forEach(function(b){b.addEventListener('click',function(){show(+b.dataset.i,1)});b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();show(+b.dataset.i,1)}})});
  var boxes=$$('#ticks input');
  boxes.forEach(function(b){b.addEventListener('change',function(){var n=boxes.filter(function(x){return x.checked}).length;$('#fillrect').setAttribute('y',230-230*n/boxes.length);$('#prog').textContent=n+' of '+boxes.length+' done'})});
  $$('.chips button').forEach(function(b){b.addEventListener('click',function(){$$('.chips button').forEach(function(x){x.classList.toggle('on',x===b)});$$('.strip figure').forEach(function(f){f.hidden=!(b.dataset.f==='all'||f.dataset.c===b.dataset.f)})})});
})();
