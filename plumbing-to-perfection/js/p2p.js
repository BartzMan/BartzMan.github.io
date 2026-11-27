(function(){
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  /* services ring selector */
  var svc=$('[data-svc]');
  if(svc){
    var img=$('[data-svc-img]',svc),svg=$('[data-svc-svg]',svc),ttl=$('[data-svc-title]',svc),txt=$('[data-svc-text]',svc),ring=$('.p2p-svc-ring',svc);
    $$('.p2p-svc-tabs button',svc).forEach(function(b){
      b.addEventListener('click',function(){
        $$('.p2p-svc-tabs button',svc).forEach(function(o){o.setAttribute('aria-selected',o===b?'true':'false')});
        ttl.textContent=b.dataset.title;txt.textContent=b.dataset.text;
        var n=b.dataset.img;
        if(n){img.hidden=false;svg.hidden=true;img.src='images/'+n+'-720.jpg';img.srcset='images/'+n+'-720.jpg 720w, images/'+n+'.jpg 1600w';img.width=+b.dataset.w;img.height=+b.dataset.h;img.alt=b.dataset.alt}
        else{img.hidden=true;svg.hidden=false}
        ring.classList.remove('is-draw');void ring.getBoundingClientRect();ring.classList.add('is-draw');
      });
    });
    if('IntersectionObserver' in window){new IntersectionObserver(function(e,o){if(e[0].isIntersecting){ring.classList.add('is-draw');o.disconnect()}},{threshold:.3}).observe(ring)}else ring.classList.add('is-draw');
  }
  /* checks */
  var ck=$('[data-checks]');
  if(ck){
    var bs=$$('.p2p-ring-steps button',ck),st=$$('[data-step]',ck);
    bs.forEach(function(b){b.addEventListener('click',function(){
      var n=+b.dataset.n;
      bs.forEach(function(o){o.setAttribute('aria-selected',o===b?'true':'false')});
      st.forEach(function(s,i){s.hidden=i!==n});
    })});
  }
  /* gallery filter */
  var chips=$$('.p2p-chips button'),figs=$$('.p2p-grid figure');
  chips.forEach(function(c){c.addEventListener('click',function(){
    chips.forEach(function(o){o.setAttribute('aria-pressed',o===c?'true':'false')});
    var f=c.dataset.f;figs.forEach(function(g){g.hidden=!(f==='all'||g.dataset.cat===f)});
  })});
})();
