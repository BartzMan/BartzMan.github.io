(function(){var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var S=window.AF_STOPS||[],hs=$('.af-hot');
function show(i){hs.forEach(function(h,k){h.setAttribute('aria-pressed',k===i)});var s=S[i];if(!s)return;$('#af-r0')[0].textContent='Stop '+(i+1)+' of '+S.length;$('#af-r1')[0].textContent=s[0];$('#af-r2')[0].innerHTML='<b>'+s[1]+'.</b>';$('#af-r3')[0].textContent=s[2]}
hs.forEach(function(h,i){h.addEventListener('click',function(){show(i)})});show(0);
var sg=$('.af-sign');function tally(){var n=sg.filter(function(b){return b.getAttribute('aria-pressed')==='true'}).length;$('#af-vt')[0].textContent=n===0?'Tick what you notice':n+' of '+sg.length+' noticed';$('#af-vp')[0].textContent=n>=2?'That is a good reason to have the ducts looked at. Call or text and ask.':'Two or more is a good reason to have the ducts looked at.'}
sg.forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');tally()})});
var ch=$('.af-chip'),fg=$('.af-grid figure');ch.forEach(function(c){c.addEventListener('click',function(){ch.forEach(function(x){x.setAttribute('aria-pressed',x===c)});fg.forEach(function(g){g.hidden=!(c.dataset.f==='all'||g.dataset.k===c.dataset.f)})})});
})();
