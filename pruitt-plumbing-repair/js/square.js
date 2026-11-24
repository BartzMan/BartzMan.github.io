(function(){
var t=[].slice.call(document.querySelectorAll('.tablist [role=tab]'));
function show(i){t.forEach(function(b,k){b.setAttribute('aria-selected',k==i);document.getElementById('sp'+k).hidden=k!=i;});}
t.forEach(function(b,i){b.addEventListener('click',function(){show(i)});b.addEventListener('keydown',function(e){var n=/Right|Down/.test(e.key)?1:/Left|Up/.test(e.key)?-1:0;if(n){e.preventDefault();var j=(i+n+t.length)%t.length;show(j);t[j].focus();}});});
var c=[].slice.call(document.querySelectorAll('.chk')),tw=document.querySelector('.tower'),dn=document.getElementById('done');
function clock(){var n=c.filter(function(x){return x.checked}).length;dn.textContent=n;tw.querySelector('.mh').style.transform='rotate('+(n*72)+'deg)';tw.querySelector('.hh').style.transform='rotate('+(n*6)+'deg)';}
c.forEach(function(x){x.addEventListener('change',clock)});
var f=[].slice.call(document.querySelectorAll('.chips button')),g=[].slice.call(document.querySelectorAll('.gi'));
f.forEach(function(b){b.addEventListener('click',function(){f.forEach(function(o){o.setAttribute('aria-pressed',o===b)});g.forEach(function(x){x.hidden=!(b.dataset.f=='all'||x.dataset.cat==b.dataset.f)});});});
})();
