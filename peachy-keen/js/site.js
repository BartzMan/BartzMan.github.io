(function(){
var chips=[].slice.call(document.querySelectorAll('.chips button')),cards=[].slice.call(document.querySelectorAll('.svc'));
chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});var f=c.dataset.f;cards.forEach(function(s){s.hidden=!(f==='all'||s.dataset.g===f)})})});
var inp=[].slice.call(document.querySelectorAll('.checks input')),fg=document.querySelector('.scoop .fg'),num=document.getElementById('num'),msg=document.getElementById('msg');
var M=["Tick what you have done.","A good start. Keep going.","Halfway there.","One left.","All four done. Nice and easy."];
function upd(){var n=inp.filter(function(i){return i.checked}).length;fg.style.strokeDashoffset=314-314*n/inp.length;num.textContent=n+'/'+inp.length;msg.textContent=M[n]}
inp.forEach(function(i){i.addEventListener('change',upd)});upd();
})();
