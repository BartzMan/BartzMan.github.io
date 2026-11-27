(function(){
var sec=document.querySelector('.aa-seasons'),tabs=[].slice.call(document.querySelectorAll('.aa-stabs button')),lists=[].slice.call(document.querySelectorAll('.aa-slist'));
function sel(i){tabs.forEach(function(t,j){t.setAttribute('aria-selected',j===i);lists[j].classList.toggle('on',j===i)});sec.setAttribute('data-s',i)}
tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(i)})});
})();
