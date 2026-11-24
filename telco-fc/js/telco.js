(function(){
var tabs=[].slice.call(document.querySelectorAll('.ptab'));
function sel(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);var p=document.getElementById(x.getAttribute('aria-controls'));if(p)p.hidden=!on;});}
tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(t)});t.addEventListener('keydown',function(e){var n=e.key==='ArrowRight'||e.key==='ArrowDown'?1:e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:0;if(n){e.preventDefault();var k=tabs[(i+n+tabs.length)%tabs.length];k.focus();sel(k);}});});
var btns=[].slice.call(document.querySelectorAll('#tags button'));
function upd(){var n=btns.filter(function(b){return b.getAttribute('aria-pressed')==='true'}).length;document.getElementById('walk-fill').style.width=(n*25)+'%';document.getElementById('walk-count').textContent=n+' of 4 tags open';}
btns.forEach(function(b){b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);b.querySelector('.tag-state').textContent=on?'OPEN':'SHUT';upd();});});
})();
