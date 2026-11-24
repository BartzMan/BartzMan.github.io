(function(){
var pins=[].slice.call(document.querySelectorAll('.camp-pins button')),arts=[].slice.call(document.querySelectorAll('.camp-stage article'));
pins.forEach(function(b){b.addEventListener('click',function(){pins.forEach(function(x){x.setAttribute('aria-selected',x===b)});arts.forEach(function(a){a.hidden=a.dataset.p!==b.dataset.c})})});
var cb=[].slice.call(document.querySelectorAll('#checks input')),tr=document.getElementById('trail'),mt=document.getElementById('mtext'),mn=document.getElementById('mnote');
cb.forEach(function(c){c.addEventListener('change',function(){var n=cb.filter(function(x){return x.checked}).length;tr.style.strokeDashoffset=520*(1-n/4);tr.style.transition='stroke-dashoffset .5s';mt.textContent=n+' of 4 checked';mn.textContent=n===4?'All four checked. If the system still isn’t right, call us and say what you found.':'Tick each one as you go. Still no luck? Call us and describe what you found.'})});
var chips=[].slice.call(document.querySelectorAll('.chips button')),figs=[].slice.call(document.querySelectorAll('.pgrid figure'));
chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});document.querySelector('.pgrid').classList.toggle('filtered',c.dataset.f!=='all');figs.forEach(function(f){f.hidden=!(c.dataset.f==='all'||f.dataset.g===c.dataset.f)})})});
var ar=document.getElementById('altread');function u(){var s=getComputedStyle(document.documentElement).getPropertyValue('--kit-scroll')||0;ar.textContent=Math.round(s*29032).toLocaleString('en-US')+' ft'}
addEventListener('scroll',u,{passive:true});u();
})();
