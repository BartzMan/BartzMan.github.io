(function(){
 var bt=[].slice.call(document.querySelectorAll('.bin-bar button')),bins=[].slice.call(document.querySelectorAll('.bin'));
 bt.forEach(function(b){b.addEventListener('click',function(){bt.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});var f=b.getAttribute('data-f');bins.forEach(function(n){n.classList.toggle('off',f!=='all'&&n.getAttribute('data-k')!==f)})})});
 var lb=[].slice.call(document.querySelectorAll('.lk-btn')),sp=[].slice.call(document.querySelectorAll('.slip'));
 function sel(i){lb.forEach(function(x,j){x.setAttribute('aria-selected',j===i?'true':'false')});sp.forEach(function(x,j){x.classList.toggle('on',j===i)})}
 lb.forEach(function(x,i){x.addEventListener('click',function(){sel(i)})});sel(0);
 var g=document.querySelector('.gal');
 document.querySelectorAll('.gal-bar button').forEach(function(c){c.addEventListener('click',function(){
  document.querySelectorAll('.gal-bar button').forEach(function(x){x.setAttribute('aria-pressed',x===c?'true':'false')});
  var f=c.getAttribute('data-f');g.querySelectorAll('figure').forEach(function(fi){fi.classList.toggle('off',f!=='all'&&fi.getAttribute('data-k')!==f)})})});
})();
