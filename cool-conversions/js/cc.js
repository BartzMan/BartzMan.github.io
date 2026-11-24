(function(){
  var rows=[].slice.call(document.querySelectorAll('.ton-table tbody tr')),note=document.querySelector('.ton-note');
  function sel(r){rows.forEach(function(x){x.classList.toggle('on',x===r)});var t=parseFloat(r.dataset.t);
    note.textContent=t+' tons × 12,000 = '+(t*12000).toLocaleString('en-US')+' BTU per hour, about '+(Math.round(t*35.17)/10)+' kW of cooling.'}
  rows.forEach(function(r){r.addEventListener('click',function(){sel(r)});r.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();sel(r)}})});
  var f=document.getElementById('f'),c=document.getElementById('c'),dn=document.querySelector('.deg-note');
  function r1(x){return Math.round(x*10)/10}
  f.addEventListener('input',function(){var v=parseFloat(f.value);if(isNaN(v))return;c.value=r1((v-32)*5/9);dn.textContent=v+' °F = '+c.value+' °C   ( °C = (°F − 32) × 5/9 )'});
  c.addEventListener('input',function(){var v=parseFloat(c.value);if(isNaN(v))return;f.value=r1(v*9/5+32);dn.textContent=v+' °C = '+f.value+' °F   ( °F = °C × 9/5 + 32 )'});
  var cb=[].slice.call(document.querySelectorAll('.check-list button')),out=document.querySelector('.check-out');
  cb.forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
    var n=cb.filter(function(x){return x.getAttribute('aria-pressed')==='true'}).length;
    out.textContent=n+' of 4 checked'+(n===4?' — still not right? Time to call.':'')})});
})();
