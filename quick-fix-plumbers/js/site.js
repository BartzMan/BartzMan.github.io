(function(){
  var root=document.documentElement;
  /* service tabs: choose a service, the wrench turns to that stop and the photo changes */
  var tabs=[].slice.call(document.querySelectorAll('.svc-tab')),panels=[].slice.call(document.querySelectorAll('.svc-panel')),w=document.querySelector('.svc-stage .wrench');
  function pick(i){tabs.forEach(function(t,k){t.setAttribute('aria-selected',k===i)});panels.forEach(function(p,k){p.classList.toggle('on',k===i)});if(w)w.style.setProperty('--a',(i*72-30)+'deg')}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){pick(i)});t.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();var n=(i+(e.key==='ArrowDown'?1:-1)+tabs.length)%tabs.length;pick(n);tabs[n].focus()}})});
  if(tabs.length)pick(0);
  /* four quarter-turns */
  var stops=[].slice.call(document.querySelectorAll('.dial .stop')),steps=[].slice.call(document.querySelectorAll('.step')),dw=document.querySelector('.dial .face .wrench'),cur=0;
  function turn(i){cur=(i+steps.length)%steps.length;stops.forEach(function(s,k){s.setAttribute('aria-selected',k===cur)});steps.forEach(function(s,k){s.classList.toggle('on',k===cur)});if(dw)dw.style.setProperty('--a',(cur*90)+'deg')}
  stops.forEach(function(s,i){s.addEventListener('click',function(){turn(i)})});
  document.querySelectorAll('[data-turn]').forEach(function(b){b.addEventListener('click',function(){turn(cur+(+b.dataset.turn))})});
  if(steps.length)turn(0);
  /* gallery filter */
  var chips=[].slice.call(document.querySelectorAll('.chip')),figs=[].slice.call(document.querySelectorAll('.mosaic figure'));
  chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});var f=c.dataset.f;figs.forEach(function(g){g.classList.toggle('off',f!=='all'&&g.dataset.t!==f)})})});
})();
