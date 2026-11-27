(function(){
  var tabs=[].slice.call(document.querySelectorAll('.tab'));
  tabs.forEach(function(t){t.addEventListener('click',function(){
    tabs.forEach(function(x){var on=x===t;x.classList.toggle('is-on',on);x.setAttribute('aria-selected',on);document.getElementById(x.getAttribute('aria-controls')).hidden=!on;});
    var p=document.getElementById(t.getAttribute('aria-controls'));[].forEach.call(p.querySelectorAll('[data-reveal]'),function(e){e.classList.add('kit-in');});
  });
  t.addEventListener('keydown',function(e){var i=tabs.indexOf(t);if(e.key==='ArrowRight'||e.key==='ArrowLeft'){var n=tabs[(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length];n.focus();n.click();}});});
  var chk=[].slice.call(document.querySelectorAll('.chk')),N=document.getElementById('chkN'),B=document.getElementById('chkBar'),M=document.getElementById('chkMsg');
  var MSG=['Tick the checks as you go.','Good start. Keep going.','Two down.','Over halfway.','One to go.','All five done. Still warm? Time to call a pro.'];
  chk.forEach(function(c){c.addEventListener('click',function(){
    c.setAttribute('aria-pressed',c.getAttribute('aria-pressed')==='true'?'false':'true');
    var n=chk.filter(function(x){return x.getAttribute('aria-pressed')==='true';}).length;
    N.textContent=n;B.style.width=(n*20)+'%';M.textContent=MSG[n];
  });});
})();
