(function(){
  function tabs(root,btnSel,panSel,attr){
    var b=[].slice.call(root.querySelectorAll(btnSel)),p=[].slice.call(root.querySelectorAll(panSel));
    function sel(i){b.forEach(function(x,j){x.setAttribute('aria-selected',j===i?'true':'false');x.tabIndex=j===i?0:-1});p.forEach(function(x,j){x.classList.toggle('on',j===i)})}
    b.forEach(function(x,i){x.addEventListener('click',function(){sel(i)});x.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();var n=(i+1)%b.length;sel(n);b[n].focus()}if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();var n=(i-1+b.length)%b.length;sel(n);b[n].focus()}})});
    sel(0);
  }
  document.querySelectorAll('[data-tabs]').forEach(function(r){tabs(r,'[role=tab]','[role=tabpanel]')});
  var g=document.querySelector('.gal');
  document.querySelectorAll('.chip').forEach(function(c){c.addEventListener('click',function(){
    document.querySelectorAll('.chip').forEach(function(x){x.setAttribute('aria-pressed',x===c?'true':'false')});
    var f=c.getAttribute('data-f');
    g.querySelectorAll('figure').forEach(function(fi){fi.classList.toggle('off',f!=='all'&&fi.getAttribute('data-k')!==f)});
  })});
})();
