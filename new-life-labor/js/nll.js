(function(){
  var $$=function(s,el){return Array.prototype.slice.call((el||document).querySelectorAll(s))};
  // service tabs
  var tabs=$$('.svc-tab'),views=$$('.svc-view');
  function pick(i){
    tabs.forEach(function(t,k){t.setAttribute('aria-selected',k===i?'true':'false')});
    views.forEach(function(v,k){v.classList.toggle('on',k===i);if(k===i)v.removeAttribute('hidden');else v.setAttribute('hidden','')});
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){pick(i)});
    t.addEventListener('keydown',function(e){
      if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();var n=(i+1)%tabs.length;pick(n);tabs[n].focus()}
      if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();var p=(i+tabs.length-1)%tabs.length;pick(p);tabs[p].focus()}
    });
  });
  // useful checklist grows the shoot
  var steps=$$('.step'),lf=$$('#plant .lf'),stem=document.querySelector('#plant .stem'),bloom=document.querySelector('#plant .bloom'),cnt=document.getElementById('plant-n');
  function grow(){
    var n=steps.filter(function(s){return s.hasAttribute('data-done')}).length;
    cnt.textContent=n;
    stem.style.strokeDashoffset=300-(300*n/5);
    lf.forEach(function(l,i){l.style.transform=i<n?'scale(1)':'scale(0)'});
    bloom.style.transform=n===5?'scale(1)':'scale(0)';
  }
  steps.forEach(function(s){
    var b=s.querySelector('button');
    b.addEventListener('click',function(){
      var open=s.hasAttribute('data-open');
      steps.forEach(function(x){x.removeAttribute('data-open');x.querySelector('button').setAttribute('aria-expanded','false')});
      if(!open){s.setAttribute('data-open','');b.setAttribute('aria-expanded','true')}
      if(s.hasAttribute('data-done')&&open)s.removeAttribute('data-done');else s.setAttribute('data-done','');
      grow();
    });
  });
  grow();
  // gallery filter
  var chips=$$('.chip'),figs=$$('.gal figure');
  chips.forEach(function(c){c.addEventListener('click',function(){
    var f=c.getAttribute('data-f');
    chips.forEach(function(x){x.setAttribute('aria-pressed',x===c?'true':'false')});
    figs.forEach(function(g){g.classList.toggle('hide',f!=='all'&&g.getAttribute('data-c')!==f)});
  })});
})();
