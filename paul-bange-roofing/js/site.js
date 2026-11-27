(function(){
var H={roof:['Spot 1','Tin roof','Metal sheets run from ridge to eave so rain slides straight off. Where the sheets overlap and where they are fastened are the places to look first.','slate','Workers on a steep dark roof beside a window'],
porch:['Spot 2','Porch roof','A lower roof over the porch keeps sun and rain off the walkway. It meets the main wall at a joint that is worth checking for gaps.','porch','Covered porch with white columns overlooking a street'],
eave:['Spot 3','Eaves and gutter','The lower edge of the roof sends water into the gutter and away from the walls. Gutters packed with leaves can overflow and soak the edge.','gutter','Gutter and white downpipe under a blue sky'],
vent:['Spot 4','Vent','Vents and pipes pass through the roof, and the metal collar around each one is a common place for water to find a way in.','vent','Roof vent against a grey sky']};
var hs=document.querySelectorAll('.elev .hot');
function show(h){var d=H[h.getAttribute('data-h')];hs.forEach(function(x){x.setAttribute('aria-pressed',x===h)});
document.getElementById('h-m').textContent=d[0];document.getElementById('h-h').textContent=d[1];document.getElementById('h-p').textContent=d[2];
var i=document.getElementById('h-img');i.src='images/'+d[3]+'-720.jpg';i.alt=d[4];}
hs.forEach(function(h){h.addEventListener('click',function(){show(h)});h.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();show(h)}})});
var cb=document.querySelectorAll('[data-chk] input');
function upd(){var n=0;cb.forEach(function(c){if(c.checked)n++;c.closest('li').classList.toggle('done',c.checked)});
document.getElementById('c-n').textContent=n+' of '+cb.length+' looked at';document.getElementById('c-b').style.width=(n/cb.length*100)+'%';}
cb.forEach(function(c){c.addEventListener('change',upd)});
})();
