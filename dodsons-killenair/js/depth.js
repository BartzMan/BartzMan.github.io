(function(){
var chips=[].slice.call(document.querySelectorAll('.chip')),figs=[].slice.call(document.querySelectorAll('.gal .g'));
chips.forEach(function(c){c.addEventListener('click',function(){var f=c.getAttribute('data-f');chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});figs.forEach(function(g){g.classList.toggle('is-off',f!=='all'&&g.getAttribute('data-cat')!==f)});});});
var ss=[].slice.call(document.querySelectorAll('.sound')),cur=0;
function snd(i){cur=i;ss.forEach(function(b,k){b.setAttribute('aria-pressed',k==i);});[].forEach.call(document.querySelectorAll('.sound-panel'),function(p,k){p.hidden=k!=i;});document.querySelector('.gauge').style.setProperty('--fill',(i/(ss.length-1)));}
ss.forEach(function(b,i){b.addEventListener('click',function(){snd(i)});});
var nx=document.getElementById('snext');if(nx)nx.addEventListener('click',function(){snd((cur+1)%ss.length)});
snd(0);
})();
