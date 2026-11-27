(function(){
var L=[["Shingles or tile","The visible surface. It sheds water and takes the sun and weather first. Cracks, curling, bare patches or loose pieces are the signs to look for from the ground.","images/shingle-720.jpg"],
["Underlayment","A water-resistant layer under the surface. If water slips past the shingles or tiles, this is the backup. You cannot see it, but it is why a small surface problem does not always leak at once.","images/tearoff-720.jpg"],
["Roof deck","The flat base the roof is fastened to, usually sheets of wood. Soft or stained spots on ceilings below can mean moisture has reached this layer.","images/roof-deck-720.jpg"],
["Rafters and trusses","The framing that carries the whole roof. It is built to hold weight and shape. A visible sag in the roofline is worth a professional look.","images/gable-720.jpg"]];
var b=[].slice.call(document.querySelectorAll('.cut-btn')),h=document.getElementById('cut-h'),p=document.getElementById('cut-p'),im=document.getElementById('cut-img');
function s(i){b.forEach(function(x,k){x.setAttribute('aria-selected',k===i)});h.textContent=L[i][0];p.textContent=L[i][1];im.style.opacity=0;setTimeout(function(){im.src=L[i][2];im.style.opacity=.55},170)}
b.forEach(function(x,i){x.addEventListener('click',function(){s(i)});x.addEventListener('keydown',function(e){var n=null;if(e.key==='ArrowDown')n=(i+1)%4;if(e.key==='ArrowUp')n=(i+3)%4;if(n!==null){e.preventDefault();b[n].focus();s(n)}})});
var c=[].slice.call(document.querySelectorAll('.chip')),f=[].slice.call(document.querySelectorAll('.cores figure'));
c.forEach(function(x){x.addEventListener('click',function(){c.forEach(function(y){y.setAttribute('aria-pressed',y===x)});var k=x.dataset.f;f.forEach(function(g){g.hidden=!(k==='all'||g.dataset.t===k)})})});
})();
