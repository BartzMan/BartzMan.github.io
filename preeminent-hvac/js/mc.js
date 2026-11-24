(function(){
  var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));};
  // clock (Houston time)
  var ck=document.getElementById('mc-clock');
  function tick(){try{ck.textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'America/Chicago',hour:'2-digit',minute:'2-digit'});}catch(e){}}
  if(ck){tick();setInterval(tick,20000);}
  // systems tabs
  var tabs=$('.sys-list [role=tab]');
  function pick(i,f){tabs.forEach(function(t,j){var on=i===j;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!on;if(on&&f)t.focus();});}
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){pick(i);});
    t.addEventListener('keydown',function(e){
      if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();pick((i+1)%tabs.length,true);}
      if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();pick((i+tabs.length-1)%tabs.length,true);}
    });
  });
  // rating gauge
  var r=$('.rating')[0];
  if(r){if('IntersectionObserver' in window){new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting){r.classList.add('on');o.disconnect();}});},{threshold:.3}).observe(r);}else r.classList.add('on');}
  // checklist
  var btns=$('#ck button'),n=document.getElementById('ck-n'),m=document.getElementById('ck-m'),msg=document.getElementById('ck-msg');
  function upd(){
    var c=btns.filter(function(b){return b.getAttribute('aria-pressed')==='true';}).length;
    n.textContent=c;m.style.width=(c*20)+'%';
    btns.forEach(function(b){b.querySelector('em').textContent=b.getAttribute('aria-pressed')==='true'?'GO':'NO-GO';});
    msg.textContent=c===5?'All five checks are GO. If the air is still warm, it is time to call a pro. Never open panels or climb onto a roof.':c?c+' of 5 cleared. Keep going.':'Clear each check above. Never open panels or climb onto a roof to chase a problem.';
  }
  btns.forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');upd();});});
  // filter
  var chips=$('.chips button'),figs=$('.grid figure');
  chips.forEach(function(c){c.addEventListener('click',function(){var f=c.getAttribute('data-f');chips.forEach(function(x){x.setAttribute('aria-pressed',x===c);});figs.forEach(function(g){g.hidden=!(f==='all'||g.getAttribute('data-t')===f);});});});
})();
