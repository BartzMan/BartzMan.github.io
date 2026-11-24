(function(){
function chips(sel,attr,items,key,after){
  var bs=[].slice.call(document.querySelectorAll(sel+' button'));
  bs.forEach(function(b){b.addEventListener('click',function(){
    var f=b.getAttribute(attr);
    bs.forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    [].forEach.call(document.querySelectorAll(items),function(el){el.classList.toggle('is-off',f!=='all'&&el.getAttribute(key)!==f)});
    if(after)after(f);
  })});
}
chips('.feed .chips','data-f','.sack','data-season');
chips('.yard .chips','data-g','.crate','data-kind',function(f){document.querySelector('.crates').classList.toggle('filtered',f!=='all')});
[].forEach.call(document.querySelectorAll('.flip'),function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')})});
})();
