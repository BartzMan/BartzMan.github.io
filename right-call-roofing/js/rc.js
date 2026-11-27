(function(){
 var A={
  repair:{t:'Roof repair',n:'01',m:'A few shingles or tiles are lifted, cracked or missing, or one spot keeps showing a stain.'},
  replace:{t:'Roof replacement',n:'02',m:'The roof is worn across the board, or repairs keep coming back.'},
  leak:{t:'Leak inspections',n:'03',m:'You see a ceiling stain, drip or damp smell and do not know where the water gets in.'},
  storm:{t:'Storm damage repair',n:'04',m:'Wind, rain or debris hit the roof and you can see or suspect damage.'}};
 var qs=[].slice.call(document.querySelectorAll('.q')),ans=document.querySelector('.ans'),board=document.querySelector('.board'),tk=[].slice.call(document.querySelectorAll('.ticket'));
 qs.forEach(function(q){q.addEventListener('click',function(){
  qs.forEach(function(x){x.setAttribute('aria-pressed',x===q?'true':'false')});
  var k=q.getAttribute('data-k'),a=A[k];
  tk.forEach(function(t){t.classList.toggle('hit',t.getAttribute('data-k')===k)});board.classList.add('dim');
  ans.innerHTML='<b>'+a.t+'</b><span>'+a.m+'</span> <span class="go">Your ticket is pinned below.</span><span class="safe">Stay off the roof yourself. If water is coming in, put a bucket under it, move belongings away and call a roofer.</span>';
  ans.classList.add('on');})});
 var g=document.querySelector('.gal');
 document.querySelectorAll('.chip').forEach(function(c){c.addEventListener('click',function(){
  document.querySelectorAll('.chip').forEach(function(x){x.setAttribute('aria-pressed',x===c?'true':'false')});
  var f=c.getAttribute('data-f');g.querySelectorAll('figure').forEach(function(fi){fi.classList.toggle('off',f!=='all'&&fi.getAttribute('data-k')!==f)})})});
})();
