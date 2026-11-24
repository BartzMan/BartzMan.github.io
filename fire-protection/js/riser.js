(function(){
var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var D=[["01","Fire department connection","An inlet on the outside of a building where responding crews can feed extra water into the sprinkler piping."],
["02","Main control valve","The valve that controls water to the whole system. It is normally left open, so it is for a professional to operate."],
["03","Alarm check valve","Lets water flow one way into the sprinkler pipes and can sound an alarm when water starts to move."],
["04","Pressure gauge","Shows the water pressure in the system. It is one of the things looked at during a routine inspection."],
["05","Flow switch","A sensor on the pipe that detects water moving, so an alarm can be triggered."],
["06","Sprinkler head","The outlet that opens in the heat of a fire and sprays water over the area below. Keep the space around it clear."]];
var h=$('.hot');
h.forEach(function(b){b.addEventListener('click',function(){var d=D[b.dataset.i];h.forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});document.getElementById('d-k').textContent=d[0];document.getElementById('d-h').textContent=d[1];document.getElementById('d-p').textContent=d[2]})});
var n=document.getElementById('walk-n');
$('#stamps button').forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');n.textContent=$('#stamps button[aria-pressed=true]').length})});
$('.chips button').forEach(function(c){c.addEventListener('click',function(){$('.chips button').forEach(function(x){x.setAttribute('aria-pressed',x===c)});var f=c.dataset.f;$('.gal figure').forEach(function(g){g.hidden=!(f==='all'||g.dataset.c===f)})})});
})();
