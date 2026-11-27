(function(){
var rows=[].slice.call(document.querySelectorAll('.row'));
rows.forEach(function(r){r.querySelector('button').addEventListener('click',function(){var o=!r.classList.contains('open');rows.forEach(function(x){x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded','false')});if(o){r.classList.add('open');r.querySelector('button').setAttribute('aria-expanded','true')}})});
var ins=[].slice.call(document.querySelectorAll('.checks input')),v=document.getElementById('verdict');
function upd(){var n=ins.filter(function(i){return i.checked}).length;
v.innerHTML=n===0?'<b>Tick what you notice.</b>Two or more signs usually mean it\u2019s time to have a plumber take a look. Turn the water off at the main valve and call if you see water you can\u2019t stop.':n===1?'<b>One sign so far.</b>Keep an eye on it over the next few days, and check under sinks and around the water heater.':'<b>Worth a call.</b>Several signs together point to a leak somewhere. Shut off the water at the main valve if needed and call a plumber.'}
ins.forEach(function(i){i.addEventListener('change',upd)});
})();