(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
// service toggles
$$('.sv .tog').forEach(function(b){b.addEventListener('click',function(){var m=b.parentNode.querySelector('.more');var o=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',!o);m.style.maxHeight=o?0:m.scrollHeight+'px'})});
// anatomy
var hs=$$('.hot'),im=$$('.readout img'),D=window.ROOF;
function pick(i){hs.forEach(function(h,k){h.setAttribute('aria-pressed',k===i)});im.forEach(function(m,k){m.classList.toggle('off',k!==i)});var d=D[i];$('#an-k').textContent='0'+(i+1)+' / 04 · '+d.k;$('#an-h').textContent=d.h;$('#an-p').innerHTML=d.p.map(function(t){return '<p>'+t+'</p>'}).join('')}
hs.forEach(function(h,i){h.addEventListener('click',function(){pick(i)})});pick(0);
// filters
var ch=$$('.chips button'),fg=$$('.mos figure');
ch.forEach(function(b){b.addEventListener('click',function(){ch.forEach(function(x){x.setAttribute('aria-pressed',x===b)});var f=b.dataset.f;fg.forEach(function(g){g.hidden=!(f==='all'||g.dataset.t===f)})})});
})();
