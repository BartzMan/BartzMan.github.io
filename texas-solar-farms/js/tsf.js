(function(){
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // the hero sun travels its arc as the page scrolls (sunrise at the top, sunset at the contact form)
  var arc=$('#arc'),sun=$('#sun');
  function place(){
    if(!arc||!sun)return;
    var h=document.documentElement,p=Math.min(1,h.scrollTop/((h.scrollHeight-h.clientHeight)||1));
    var t=0.535+0.39*p,L=arc.getTotalLength(),pt=arc.getPointAtLength(L*t);
    sun.setAttribute('transform','translate('+pt.x+' '+pt.y+')');
  }
  addEventListener('scroll',place,{passive:true});place();
  // sun-path index: tap a position, the matching service card lights up and comes into view
  var nodes=$$('.nodes button'),cards=$$('.card');
  function pick(i,scroll){
    nodes.forEach(function(b){b.setAttribute('aria-pressed',String(+b.dataset.i===i))});
    cards.forEach(function(c){c.classList.toggle('on',+c.dataset.i===i)});
    if(scroll){var c=$('#svc-'+i);if(c)c.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});}
  }
  nodes.forEach(function(b){b.addEventListener('click',function(){pick(+b.dataset.i,true)})});
  cards.forEach(function(c){c.addEventListener('mouseenter',function(){pick(+c.dataset.i,false)})});
  // roof check: each tick moves the sun along the meter arc
  var boxes=$$('.checks input'),marc=$('#marc'),msun=$('#msun');
  var ML=marc?marc.getTotalLength():0;
  if(marc){marc.style.strokeDasharray=ML;marc.style.strokeDashoffset=ML;marc.style.transition='stroke-dashoffset .5s';}
  var notes=['Tick what you have looked at. Then call or text with questions.','Sunrise. Keep looking from the ground.','Morning sun: halfway there.','Afternoon: one check to go.','Full arc. Call or text and talk it through.'];
  boxes.forEach(function(b){b.addEventListener('change',function(){
    var n=boxes.filter(function(x){return x.checked}).length;
    $('#cnt').textContent=n;$('#fitnote').textContent=notes[n];
    if(marc){var pt=marc.getPointAtLength(ML*n/4);msun.setAttribute('cx',pt.x);msun.setAttribute('cy',pt.y);marc.style.strokeDashoffset=ML*(1-n/4);}
  })});
})();
