(function(){
  var q=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var hs=q('.hot'),tips=q('.tip');
  hs.forEach(function(h,i){h.addEventListener('click',function(){hs.forEach(function(x){x.setAttribute('aria-pressed',x===h)});tips.forEach(function(t,j){t.hidden=i!==j})})});
  var chips=q('.chip'),figs=q('.gal figure');
  chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});var f=c.dataset.f;figs.forEach(function(g){g.hidden=!(f==='all'||g.dataset.cat===f)})})});
})();
