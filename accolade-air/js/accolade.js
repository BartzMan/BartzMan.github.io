(function(){
  'use strict';
  // tabs (services plaques, before-you-call ribbons)
  document.querySelectorAll('[data-tabs]').forEach(function(g){
    var list=g.matches('[role=tablist]')?g:g.querySelector('[role=tablist]');
    var tabs=[].slice.call(list.querySelectorAll('[role=tab]'));
    function pick(t,focus){
      tabs.forEach(function(b){
        var on=b===t;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;
        var p=document.getElementById(b.getAttribute('aria-controls'));if(p)p.hidden=!on;
      });
      if(focus)t.focus();
    }
    tabs.forEach(function(t,i){
      t.addEventListener('click',function(){pick(t)});
      t.addEventListener('keydown',function(e){
        var n=null;
        if(e.key==='ArrowRight'||e.key==='ArrowDown')n=tabs[(i+1)%tabs.length];
        if(e.key==='ArrowLeft'||e.key==='ArrowUp')n=tabs[(i-1+tabs.length)%tabs.length];
        if(n){e.preventDefault();pick(n,true)}
      });
    });
  });
  // gallery filter
  var chips=document.querySelectorAll('.ac-chips button'),figs=document.querySelectorAll('.ac-mosaic figure');
  chips.forEach(function(c){c.addEventListener('click',function(){
    chips.forEach(function(x){var on=x===c;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});
    var f=c.getAttribute('data-f');
    document.querySelector('.ac-mosaic').classList.toggle('flt',f!=='all');
    figs.forEach(function(g){g.hidden=!(f==='all'||g.getAttribute('data-c')===f)});
  })});
})();
