(function(){
var S=window.GP,n=document.getElementById('d-n'),t=document.getElementById('d-t'),p=document.getElementById('d-p');
var ctl=document.querySelectorAll('.gp-node,.gp-pick button');
function sel(i){n.textContent='Service '+(i+1)+' of '+S.length;t.textContent=S[i][0];p.textContent=S[i][1];
ctl.forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-i')==i?'true':'false')});
for(var k=0;k<S.length;k++){var m=document.getElementById('m'+k);if(m){if(k===i)m.removeAttribute('hidden');else m.setAttribute('hidden','')}}}
ctl.forEach(function(b){b.addEventListener('click',function(){sel(+b.getAttribute('data-i'))})});
var items=document.querySelectorAll('.gp-list li'),cnt=document.getElementById('cnt'),msg=document.getElementById('msg'),r=document.getElementById('lcr');
var M=['Start with the first check.','A good start.','Two done. Keep going.','Over halfway up the leaf.','One to go.','All five checked. A greener home.'];
function upd(){var c=document.querySelectorAll('.gp-list li.on').length;cnt.textContent=c+' / 5';msg.textContent=M[c];r.setAttribute('y',330-c*66)}
items.forEach(function(li){var b=li.querySelector('button');b.addEventListener('click',function(){li.classList.toggle('on');b.setAttribute('aria-pressed',li.classList.contains('on')?'true':'false');upd()})});
var ch=document.querySelectorAll('.gp-chips button'),fg=document.querySelectorAll('.gp-gal figure');
ch.forEach(function(c){c.addEventListener('click',function(){ch.forEach(function(o){o.setAttribute('aria-pressed',o===c?'true':'false')});var f=c.getAttribute('data-f');fg.forEach(function(g){g.classList.toggle('hide',f!=='all'&&g.getAttribute('data-k')!==f)})})});
})();
