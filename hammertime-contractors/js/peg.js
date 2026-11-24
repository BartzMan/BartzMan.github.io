(function(){
var tabs=[].slice.call(document.querySelectorAll('.rack button')),js=[].slice.call(document.querySelectorAll('.j'));
tabs.forEach(function(t){t.addEventListener('click',function(){var n=+t.dataset.t;tabs.forEach(function(x){x.setAttribute('aria-selected',x===t)});js.forEach(function(j,i){j.classList.toggle('on',i===n)})})});
var P=[['Shingles','The overlapping surface layer that sheds water. From the ground, look for patches that look different, curling edges or pieces missing.'],['Flashing and vents','Metal and pipe collars around chimneys, vents and wall joins. Water finds gaps here first. From the ground, look for metal that has pulled away or looks bent.'],['Gutters','They carry water off the roof edge. Overflowing, sagging or pulled-away gutters are worth a look, as is grit from the shingles collecting at the downspout.'],['Deck and underlayment','The wood layer under the shingles and the water barrier on top of it. You cannot see it from outside. A sag in the roofline or a stain on the ceiling can be a hint.']];
var hs=[].slice.call(document.querySelectorAll('.hs')),pt=document.getElementById('pt'),pd=document.getElementById('pd');
function pick(h){var n=+h.dataset.p;hs.forEach(function(x){x.classList.toggle('on',x===h)});pt.textContent=P[n][0];pd.textContent=P[n][1]}
hs.forEach(function(h){h.addEventListener('click',function(){pick(h)});h.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(h)}})});
var bs=[].slice.call(document.querySelectorAll('.steps button')),tn=document.getElementById('tn'),tv=document.getElementById('tv');
var M=['Tap what you can see from the ground.','One sign. Keep an eye on it.','Two signs. Worth a closer look.','Several signs. A good time to ask someone to look.','Four signs. A good time to call.','All five. Ask for a roof inspection.'];
bs.forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');var n=bs.filter(function(x){return x.getAttribute('aria-pressed')==='true'}).length;tn.textContent=n;tv.textContent=M[n]})});
var ch=[].slice.call(document.querySelectorAll('.chips button')),fg=[].slice.call(document.querySelectorAll('.gal figure'));
ch.forEach(function(c){c.addEventListener('click',function(){ch.forEach(function(x){x.setAttribute('aria-pressed',x===c)});fg.forEach(function(f){f.hidden=!(c.dataset.f==='all'||f.dataset.g===c.dataset.f)})})});
})();
