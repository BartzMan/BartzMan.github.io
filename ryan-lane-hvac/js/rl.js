(function(){
var hs=[].slice.call(document.querySelectorAll('.rl-hot')),tp=[].slice.call(document.querySelectorAll('.rl-tipc'));
hs.forEach(function(h,i){h.addEventListener('click',function(){hs.forEach(function(o,j){o.setAttribute('aria-pressed',j===i);tp[j].hidden=j!==i})})});
})();
