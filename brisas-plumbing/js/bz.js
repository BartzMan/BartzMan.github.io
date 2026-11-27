(function(){
var cs=[].slice.call(document.querySelectorAll('.bz-chip2')),as=[].slice.call(document.querySelectorAll('.bz-a'));
cs.forEach(function(c,i){c.addEventListener('click',function(){cs.forEach(function(o,j){o.setAttribute('aria-pressed',j===i);as[j].hidden=j!==i})})});
})();
