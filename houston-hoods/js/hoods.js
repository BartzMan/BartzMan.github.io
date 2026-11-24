(function(){
var tk=[].slice.call(document.querySelectorAll('.tk'));
function sel(t){tk.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);document.getElementById(x.getAttribute('aria-controls')).hidden=!on;});}
tk.forEach(function(t,i){t.addEventListener('click',function(){sel(t)});t.addEventListener('keydown',function(e){var n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(n){e.preventDefault();var k=tk[(i+n+4)%4];k.focus();sel(k)}})});
var st=[].slice.call(document.querySelectorAll('#stops button')),dg=document.getElementById('diagram');
st.forEach(function(b){function go(){st.forEach(function(x){x.setAttribute('aria-pressed',x===b)});dg.setAttribute('data-step',b.dataset.s)}b.addEventListener('click',go);b.addEventListener('mouseenter',go);b.addEventListener('focus',go)});
var ls=[].slice.call(document.querySelectorAll('#lines button'));
ls.forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');document.getElementById('tally').textContent=ls.filter(function(x){return x.getAttribute('aria-pressed')==='true'}).length+' of 4 ticked'})});
})();
