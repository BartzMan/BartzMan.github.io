(function(){
  /* stepping stones: each stone shows one general check */
  var st=[].slice.call(document.querySelectorAll('.stone')),bd=[].slice.call(document.querySelectorAll('.check-step')),rip=document.querySelector('.ripples');
  st.forEach(function(s,i){s.addEventListener('click',function(){st.forEach(function(x,k){x.setAttribute('aria-selected',k===i)});bd.forEach(function(b,k){b.hidden=k!==i});if(rip){rip.classList.remove('go');void rip.getBoundingClientRect();rip.classList.add('go')}})});
  /* gallery filter: shade outside / cool inside (dims the others, so the layout never gets holes) */
  var fb=[].slice.call(document.querySelectorAll('.gal-filter button')),figs=[].slice.call(document.querySelectorAll('.mosaic figure'));
  fb.forEach(function(b){b.addEventListener('click',function(){var f=b.getAttribute('data-f');fb.forEach(function(x){x.setAttribute('aria-pressed',x===b)});figs.forEach(function(g){g.classList.toggle('dim',f!=='all'&&g.getAttribute('data-cat')!==f)});var first=figs.filter(function(g){return !g.classList.contains('dim')})[0];var m=document.querySelector('.mosaic');if(first&&m&&m.scrollWidth>m.clientWidth){m.scrollTo({left:first.offsetLeft-16,behavior:'smooth'})}})});
})();
