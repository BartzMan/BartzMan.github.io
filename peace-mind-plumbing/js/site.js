(function(){
function tabs(listSel,tabSel,panelSel){
  var list=document.querySelector(listSel);if(!list)return;
  var t=[].slice.call(list.querySelectorAll(tabSel));
  function pick(i,focus){t.forEach(function(b,j){var on=i===j;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;
    var p=document.getElementById(b.getAttribute('aria-controls'));if(p)p.classList.toggle('on',on)});if(focus)t[i].focus()}
  t.forEach(function(b,i){b.addEventListener('click',function(){pick(i)});
    b.addEventListener('keydown',function(e){var k=e.key;if(k==='ArrowDown'||k==='ArrowRight'){e.preventDefault();pick((i+1)%t.length,1)}if(k==='ArrowUp'||k==='ArrowLeft'){e.preventDefault();pick((i+t.length-1)%t.length,1)}})});
  pick(0);
  list._pick=pick;
}
tabs('.stones','button');tabs('.steps','button');
var nx=document.querySelectorAll('[data-next]');
[].forEach.call(nx,function(a){a.addEventListener('click',function(){var s=document.querySelector('.steps');var b=s.querySelectorAll('button');var cur=[].findIndex.call(b,function(x){return x.getAttribute('aria-selected')==='true'});s._pick((cur+1)%b.length)})});
})();
