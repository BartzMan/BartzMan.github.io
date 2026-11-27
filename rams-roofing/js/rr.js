(function(){
 var b=[].slice.call(document.querySelectorAll('.svc-btn')),p=[].slice.call(document.querySelectorAll('.svc-pan'));
 function sel(i){b.forEach(function(x,j){x.setAttribute('aria-selected',j===i?'true':'false')});p.forEach(function(x,j){x.classList.toggle('on',j===i)})}
 b.forEach(function(x,i){x.addEventListener('click',function(){sel(i)});x.addEventListener('mouseenter',function(){if(matchMedia('(hover:hover) and (min-width:1101px)').matches)sel(i)})});sel(0);
 var cs=[].slice.call(document.querySelectorAll('.chk-items input')),fg=document.querySelector('.ring .fg'),cn=document.querySelector('.cnt');
 function upd(){var n=cs.filter(function(c){return c.checked}).length;cn.textContent=n+' / '+cs.length;fg.style.strokeDashoffset=502-502*n/cs.length}
 cs.forEach(function(c){c.addEventListener('change',upd)});upd();
 var g=document.querySelector('.gal');
 document.querySelectorAll('.chip').forEach(function(c){c.addEventListener('click',function(){
  document.querySelectorAll('.chip').forEach(function(x){x.setAttribute('aria-pressed',x===c?'true':'false')});
  var f=c.getAttribute('data-f');g.querySelectorAll('figure').forEach(function(fi){fi.classList.toggle('off',f!=='all'&&fi.getAttribute('data-k')!==f)})})});
})();
