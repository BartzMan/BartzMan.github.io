(function(){
var wx=document.getElementById('wx'),r=document.getElementById('wxr'),bs=[].slice.call(wx.querySelectorAll('.wx-stops button')),cs=[].slice.call(wx.querySelectorAll('.svc')),note=wx.querySelector('.wx-note');
var notes=['<b>Hot afternoons.</b> Cooling comes first: repairs and new systems.','<b>Mild weeks.</b> The best time for a tune-up, before the next swing.','<b>Chilly nights.</b> Check the heat and the thermostat before it turns cold.','<b>Frozen mornings.</b> Heating repair and furnace or heat pump service.'];
function go(z){z=String(z);wx.setAttribute('data-z',z);r.value=z;bs.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.z===z)});cs.forEach(function(c){c.classList.toggle('is-dim',c.dataset.zones.split(' ').indexOf(z)<0)});note.innerHTML=notes[+z]}
r.addEventListener('input',function(){go(r.value)});bs.forEach(function(b){b.addEventListener('click',function(){go(b.dataset.z)})});go(0);
})();
