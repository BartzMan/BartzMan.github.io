(function(){
  var chips=[].slice.call(document.querySelectorAll('.chip')),blocks=[].slice.call(document.querySelectorAll('.block'));
  chips.forEach(function(c){c.addEventListener('click',function(){
    chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});
    var f=c.dataset.f;blocks.forEach(function(b){b.hidden=!(f==='all'||b.dataset.g===f)});
  })});
  /* hero cubes: make sure the block is visible when jumped to */
  [].slice.call(document.querySelectorAll('.cube-row a')).forEach(function(a){a.addEventListener('click',function(){
    var t=document.querySelector(a.getAttribute('href'));if(t&&t.hidden){chips[0]&&chips[0].click()}
  })});
  var boxes=[].slice.call(document.querySelectorAll('.checklist input')),fill=document.querySelector('.freeze-fill'),t=document.querySelector('.mt'),fr=document.querySelector('.freeze');
  function up(){var n=boxes.filter(function(b){return b.checked}).length;
    if(fill)fill.style.setProperty('--p',n/boxes.length);if(t)t.textContent=n;if(fr)fr.classList.toggle('frozen',n===boxes.length)}
  boxes.forEach(function(b){b.addEventListener('change',up)});
})();
