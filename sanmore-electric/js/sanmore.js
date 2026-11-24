(function(){
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var bar=$('.busbar i');
  function prog(){var h=document.documentElement;var p=h.scrollTop/(h.scrollHeight-h.clientHeight||1);bar.style.width=(p*100)+'%'}
  addEventListener('scroll',prog,{passive:true});prog();
  function svc(i){
    $$('.breakers button').forEach(function(b){b.setAttribute('aria-selected',String(+b.dataset.i===i));});
    $$('.svc-card').forEach(function(c){c.classList.toggle('is-on',+c.dataset.i===i)});
  }
  $$('.breakers button').forEach(function(b){b.addEventListener('click',function(){svc(+b.dataset.i)})});
  $$('[data-svc]').forEach(function(a){a.addEventListener('click',function(){svc(+a.dataset.svc)})});
  $$('.steps button').forEach(function(b){b.addEventListener('click',function(){
    var s=b.dataset.s;
    $$('.steps button').forEach(function(x){x.setAttribute('aria-expanded',String(x===b))});
    $$('.step-view p').forEach(function(p){p.classList.toggle('on',p.dataset.s===s)});
  })});
  $$('.chips button').forEach(function(b){b.addEventListener('click',function(){
    $$('.chips button').forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});
    $$('.gal-grid figure').forEach(function(f){f.hidden=!(b.dataset.f==='all'||f.dataset.k===b.dataset.f)});
    var g=document.querySelector('.gal-grid');g.classList.toggle('filtered',b.dataset.f!=='all');g.dataset.f=b.dataset.f;
  })});
})();
