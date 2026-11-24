(function(){
var D=[['How big is it?','Is it one outlet, one room or the whole house? Check whether the neighbours have power too. A single dead spot is usually a tripped breaker or a tired outlet.'],
['Check the panel','Open the panel door, not the inner cover. A tripped breaker sits between on and off. Push it fully off, then back on once.'],
['Unplug the load','If it trips again, unplug everything on that circuit and try once more. A faulty appliance or an overloaded outlet strip is a common cause.'],
['Know when to stop','If it keeps tripping, you smell burning, see scorch marks or hear buzzing, leave that circuit off and call a pro. Do not open walls or the panel cover yourself.']];
var b=[].slice.call(document.querySelectorAll('.bead')),art=document.getElementById('tv-art');
function step(i){b.forEach(function(y,k){y.setAttribute('aria-selected',k===i)});document.getElementById('tv-h').textContent=D[i][0];document.getElementById('tv-p').textContent=D[i][1];if(art)art.setAttribute('data-step',i)}
b.forEach(function(x,i){x.addEventListener('click',function(){step(i)});x.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){var j=(i+d+b.length)%b.length;step(j);b[j].focus();e.preventDefault()}})});
var fb=[].slice.call(document.querySelectorAll('.filters button')),f=[].slice.call(document.querySelectorAll('.hang figure'));
fb.forEach(function(x){x.addEventListener('click',function(){fb.forEach(function(y){y.setAttribute('aria-pressed',y===x)});f.forEach(function(g){g.hidden=!(x.dataset.f==='all'||g.dataset.k===x.dataset.f)})})});
})();
