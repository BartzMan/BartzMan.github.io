(function(){
  var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  // service stars
  var stars=$$('.stars .star'),panels={roof:$('#p-roof'),solar:$('#p-solar'),advice:$('#p-advice')};
  function pick(k){stars.forEach(function(s){s.classList.toggle('on',s.dataset.star===k)});
    Object.keys(panels).forEach(function(n){var p=panels[n];if(n===k){p.hidden=false;p.classList.add('on','kit-in')}else{p.hidden=true;p.classList.remove('on')}})}
  stars.forEach(function(s){s.addEventListener('click',function(){pick(s.dataset.star)});s.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(s.dataset.star)}})});
  // roof check
  var steps=[
   ['Look along the ridge','Stand back and look at the top line of the roof. It should run straight. A dip or sag can mean trouble underneath.'],
   ['Scan the shingles','From the ground, look for shingles that are missing, curled up or a different colour from their neighbours.'],
   ['Check the gutters','Granules from the shingles collecting in the gutters or at the downspout can be a sign the roof surface is wearing.'],
   ['Look at the ceilings','Inside, check ceilings and the top of walls for brown rings or fresh paint bubbles after heavy rain.'],
   ['Watch vents and chimneys','Where something pokes through the roof, look for gaps, lifted metal or dark streaks running down from it.']];
  var s5=$$('.s5');
  function step(i){s5.forEach(function(g,k){g.classList.toggle('on',k===i)});$('.sky-n').textContent=i+1;$('#sky-t').textContent=steps[i][0];$('#sky-p').textContent=steps[i][1]}
  s5.forEach(function(g){var i=+g.dataset.i;g.addEventListener('click',function(){step(i)});g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();step(i)}})});
  // gallery filter
  var chips=$$('.chip'),figs=$$('.g');
  chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.classList.toggle('on',x===c)});var f=c.dataset.f;figs.forEach(function(g){g.hidden=!(f==='all'||g.dataset.c===f)})})});
  // progress star
  var bar=$('.sky-progress i');
})();
