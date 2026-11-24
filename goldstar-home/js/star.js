(function(){
var t=[].slice.call(document.querySelectorAll('.tablist [role=tab]'));
function show(i){t.forEach(function(b,k){b.setAttribute('aria-selected',k==i);document.getElementById('bp'+k).hidden=k!=i;});}
t.forEach(function(b,i){b.addEventListener('click',function(){show(i)});b.addEventListener('keydown',function(e){var n=/Right|Down/.test(e.key)?1:/Left|Up/.test(e.key)?-1:0;if(n){e.preventDefault();var j=(i+n+t.length)%t.length;show(j);t[j].focus();}});});
var n=[].slice.call(document.querySelectorAll('.node')),p=document.querySelector('.path');
function node(i){n.forEach(function(b,k){b.setAttribute('aria-pressed',k==i);b.parentNode.classList.toggle('on',k<=i);});[].forEach.call(document.querySelectorAll('.ncard'),function(c,k){c.hidden=k!=i;});p.style.setProperty('--fill',((i+1)/n.length*100)+'%');}
n.forEach(function(b,i){b.addEventListener('click',function(){node(i)});});node(0);
var f=[].slice.call(document.querySelectorAll('.chips button')),g=[].slice.call(document.querySelectorAll('.gi'));
f.forEach(function(b){b.addEventListener('click',function(){f.forEach(function(o){o.setAttribute('aria-pressed',o===b)});g.forEach(function(x){x.hidden=!(b.dataset.f=='all'||x.dataset.cat==b.dataset.f)});});});
})();
