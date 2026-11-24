(function(){
var slats=[].slice.call(document.querySelectorAll('.slat'));
function open(i){slats.forEach(function(s,k){s.setAttribute('aria-selected',k===i)})}
slats.forEach(function(s,i){s.addEventListener('click',function(){open(i)});s.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowDown'){var n=(i+1)%slats.length;open(n);slats[n].focus();e.preventDefault()}if(e.key==='ArrowLeft'||e.key==='ArrowUp'){var n=(i+slats.length-1)%slats.length;open(n);slats[n].focus();e.preventDefault()}})});
var R=[
['Storm damage repair','Missing or lifted shingles after wind are easy to spot from the ground. They let water under the roof, so it is worth getting them looked at soon.','damaged','Dark shingles with a patch of missing granules',3],
['Leak inspections','A brown ring on a ceiling usually means water is getting in somewhere above it. The wet spot is often not directly under the entry point, so a careful look helps.','gutter','White gutter and downpipe under a blue sky',2],
['Roof repair','Lots of loose granules in gutters or at the downspout are a sign shingles are wearing. A repair may be enough if the wear is in one area.','hammer','Hand with a hammer on an old roof edge',0],
['Roof replacement','When the whole roof looks curled, cracked or faded, repairs may only buy a little time. A replacement starts the roof fresh.','courses','Roofers laying a new tile roof',1]];
var b=[].slice.call(document.querySelectorAll('.sym button'));
b.forEach(function(x,i){x.addEventListener('click',function(){b.forEach(function(y){y.setAttribute('aria-pressed',y===x)});var r=R[i];document.getElementById('r-h').textContent=r[0];document.getElementById('r-p').textContent=r[1];var im=document.getElementById('r-img');im.src='images/'+r[2]+'-720.jpg';im.alt=r[3];document.getElementById('r-a').dataset.pick=r[4]})});
document.getElementById('r-a').addEventListener('click',function(){open(+this.dataset.pick)});
var fb=[].slice.call(document.querySelectorAll('.filters button')),figs=[].slice.call(document.querySelectorAll('.cols figure'));
fb.forEach(function(x){x.addEventListener('click',function(){fb.forEach(function(y){y.setAttribute('aria-pressed',y===x)});figs.forEach(function(g){g.hidden=!(x.dataset.f==='all'||g.dataset.k===x.dataset.f)})})});
})();
