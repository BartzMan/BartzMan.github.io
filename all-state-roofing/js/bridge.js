(function(){
var ar=[].slice.call(document.querySelectorAll('.ar'));
ar.forEach(function(a){a.addEventListener('click',function(){var o=a.getAttribute('aria-expanded')==='true';ar.forEach(function(x){x.setAttribute('aria-expanded','false')});a.setAttribute('aria-expanded',o?'false':'true')})});
var L=[['Look at the top-floor ceilings for stains or peeling paint','Check that rooftop drains and gutters are clear of leaves','Note any shingles that look lifted or missing from the street','Check windows and doors on the top floor for drafts'],
['Look at ceilings and upper walls for new stains','Check the street and yard for fallen shingles or flashing','Check gutters and downspouts for debris or damage','Take photos of anything unusual from a safe spot'],
['Look for staining or soft spots on top-floor ceilings','See whether moss or algae is growing on the roof edge','Check that gutters drain freely after rain','Notice any rust marks near vents or flashing']];
var sb=[].slice.call(document.querySelectorAll('.seasons button')),ul=document.getElementById('cl'),tn=document.getElementById('tn'),tc=document.getElementById('tc');
function upd(){var n=ul.querySelectorAll('[aria-pressed=true]').length;tn.style.width=(n*25)+'%';tc.textContent=n+' of 4'}
function build(i){ul.innerHTML='';L[i].forEach(function(t){var li=document.createElement('li'),b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed','false');b.innerHTML='<i>✓</i><span></span>';b.lastChild.textContent=t;b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');upd()});li.appendChild(b);ul.appendChild(li)});upd()}
sb.forEach(function(b,i){b.addEventListener('click',function(){sb.forEach(function(x){x.setAttribute('aria-selected',x===b)});build(i)})});build(0);
var fb=[].slice.call(document.querySelectorAll('.filters button')),f=[].slice.call(document.querySelectorAll('.mos figure')),mos=document.querySelector('.mos');
fb.forEach(function(x){x.addEventListener('click',function(){fb.forEach(function(y){y.setAttribute('aria-pressed',y===x)});f.forEach(function(g){g.hidden=!(x.dataset.f==='all'||g.dataset.k===x.dataset.f)});mos.classList.toggle('flt',x.dataset.f!=='all')})});
})();
