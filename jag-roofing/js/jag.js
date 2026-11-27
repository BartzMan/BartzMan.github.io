(function(){
  var q=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var tabs=q('.tab'),panels=q('.panel');
  tabs.forEach(function(t,i){t.addEventListener('click',function(){
    tabs.forEach(function(x){x.setAttribute('aria-selected',x===t)});
    panels.forEach(function(p,j){p.classList.toggle('on',i===j)});
  });
  t.addEventListener('keydown',function(e){var n=e.key==='ArrowDown'||e.key==='ArrowRight'?1:e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:0;if(n){e.preventDefault();var k=tabs[(i+n+tabs.length)%tabs.length];k.focus();k.click()}})});
  var cs=q('.check'),m=document.querySelector('.meter'),n=document.querySelector('.tally-n');
  function upd(){var c=cs.filter(function(x){return x.getAttribute('aria-pressed')==='true'}).length;m.style.setProperty('--p',c/cs.length);n.textContent=c+' of '+cs.length+' noted'}
  cs.forEach(function(c){c.addEventListener('click',function(){c.setAttribute('aria-pressed',c.getAttribute('aria-pressed')!=='true');upd()})});
  var chips=q('.chip'),figs=q('.gal figure');
  chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});var f=c.dataset.f;figs.forEach(function(g){g.hidden=!(f==='all'||g.dataset.cat===f)})})});
})();
