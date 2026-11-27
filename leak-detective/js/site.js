(function(){
  var tabs=[].slice.call(document.querySelectorAll('.ftab')),ps=[].slice.call(document.querySelectorAll('.fp'));
  function pick(i){tabs.forEach(function(t,k){t.setAttribute('aria-selected',k===i);t.tabIndex=k===i?0:-1});ps.forEach(function(p,k){p.classList.toggle('on',k===i)})}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){pick(i)});t.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();var n=(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;pick(n);tabs[n].focus()}})});
  if(tabs.length)pick(0);
  var clues=[].slice.call(document.querySelectorAll('.clue'));
  function set(c,on){c.classList.toggle('open',on);var b=c.querySelector('button');b.setAttribute('aria-expanded',on);b.textContent=on?'Re-redact':'Lift redaction'}
  clues.forEach(function(c){c.querySelector('button').addEventListener('click',function(){set(c,!c.classList.contains('open'))})});
  var all=document.querySelector('.reveal-all');if(all)all.addEventListener('click',function(){var o=clues.every(function(c){return c.classList.contains('open')});clues.forEach(function(c){set(c,!o)});all.textContent=o?'Lift every redaction':'Re-redact everything'});
  var chips=[].slice.call(document.querySelectorAll('.chip')),pols=[].slice.call(document.querySelectorAll('.pol'));
  chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});pols.forEach(function(g){g.classList.toggle('off',c.dataset.f!=='all'&&g.dataset.t!==c.dataset.f)})})});
})();
