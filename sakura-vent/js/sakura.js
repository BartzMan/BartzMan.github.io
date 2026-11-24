(function(){
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
var host=document.querySelector('.petals');
if(host&&!reduce&&CSS.supports('offset-path','path("M0 0")')){
 var paths=['M-20 560C240 420 420 700 700 520S1160 330 1480 470','M-20 650C300 560 480 780 800 640S1200 520 1480 600','M-20 470C200 330 520 560 760 400S1160 220 1480 330'];
 for(var i=0;i<20;i++){var p=document.createElement('i');p.className='petal';
  p.style.offsetPath='path("'+paths[i%3]+'")';p.style.animationDuration=(12+Math.random()*10)+'s';p.style.animationDelay=(-Math.random()*20)+'s';
  p.style.width=(10+Math.random()*12)+'px';p.style.height=(7+Math.random()*6)+'px';host.appendChild(p);}
 host.style.transform='scale(1)';
}
var tabs=[].slice.call(document.querySelectorAll('[data-stop]')),stops=[].slice.call(document.querySelectorAll('.stop'));
tabs.forEach(function(t){t.addEventListener('click',function(){var n=+t.dataset.stop;tabs.forEach(function(x){x.setAttribute('aria-selected',x===t)});stops.forEach(function(s,i){s.classList.toggle('on',i===n)})})});
var btns=[].slice.call(document.querySelectorAll('.check-list button')),sc=document.getElementById('score'),vd=document.getElementById('verdict');
var msg=['','Tap the ones that sound like your home.','Worth keeping an eye on.','A few signs. A call could help.','Several signs: a good time to ask.','All five: ask about duct and dryer vent cleaning.'];
btns.forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');var n=btns.filter(function(x){return x.getAttribute('aria-pressed')==='true'}).length;sc.textContent=n;vd.textContent=n?msg[Math.max(n,1)]:''})});
var chips=[].slice.call(document.querySelectorAll('.chips button')),figs=[].slice.call(document.querySelectorAll('.gal figure'));
chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});figs.forEach(function(f){f.hidden=!(c.dataset.f==='all'||f.dataset.g===c.dataset.f)})})});
})();
