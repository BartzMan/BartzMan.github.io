(function(){
  var D=[['Ceiling stain','A brown ring on a ceiling usually means water is coming from above. Put a bucket under any drip, move belongings away, and note whether the mark grows after rain. Then ask a roofer to look.'],
  ['Shingle pieces in the yard','Loose pieces on the ground after wind can mean shingles have lifted or gone. Look from the ground only, with binoculars if you have them, and never climb up. Photograph what you see and call a roofer.'],
  ['Water at the gutter edge','Water spilling over the gutter edge or running down the wall can point to a blocked gutter or downspout. Notice where it happens in rain, and have the roof edge checked if it keeps happening.'],
  ['Musty smell upstairs','A damp, musty smell under the roof can be a slow leak or poor airflow. Look for stains or soft spots on the ceiling and note when the smell is strongest. A leak inspection helps find the cause.']];
  var b=[].slice.call(document.querySelectorAll('.picks button'));
  b.forEach(function(x){x.addEventListener('click',function(){b.forEach(function(y){y.setAttribute('aria-pressed',y===x)});var k=+x.getAttribute('data-k');document.getElementById('lk-h').textContent=D[k][0];document.getElementById('lk-p').textContent=D[k][1];document.getElementById('lk-tag').textContent='STOP '+(k+1)+' OF 4';[].forEach.call(document.querySelectorAll('.lk-ph'),function(f){f.hidden=+f.getAttribute('data-lk')!==k;});});});
  var chips=[].slice.call(document.querySelectorAll('.chips button')),figs=[].slice.call(document.querySelectorAll('.gal figure'));
  chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});var f=c.getAttribute('data-f');figs.forEach(function(g){g.hidden=!(f==='all'||g.getAttribute('data-c')===f);});});});
})();
