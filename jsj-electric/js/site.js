(function(){
var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};var $1=function(s){return document.querySelector(s)};
var NS='http://www.w3.org/2000/svg';
/* skyline: windows light up one by one */
var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
var wins=[];
function skyline(el,W,H,cols,lit){
 var svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('aria-hidden','true');
 var x=0;
 while(x<W){var bw=70+Math.floor(rnd()*110),bh=H*(.35+rnd()*.6);if(x+bw>W)bw=W-x;
  var r=document.createElementNS(NS,'rect');r.setAttribute('x',x);r.setAttribute('y',H-bh);r.setAttribute('width',bw-4);r.setAttribute('height',bh);r.setAttribute('fill','#10183a');svg.appendChild(r);
  if(rnd()>.6){var a=document.createElementNS(NS,'rect');a.setAttribute('x',x+bw/2-8);a.setAttribute('y',H-bh-22);a.setAttribute('width',4);a.setAttribute('height',22);a.setAttribute('fill','#10183a');svg.appendChild(a)}
  for(var wx=x+8;wx<x+bw-18;wx+=16)for(var wy=H-bh+10;wy<H-8;wy+=20){var w=document.createElementNS(NS,'rect');w.setAttribute('x',wx);w.setAttribute('y',wy);w.setAttribute('width',8);w.setAttribute('height',11);w.setAttribute('class','win');w._t=rnd();w._c=rnd()>.8?'on2':'on';if(lit)wins.push(w);else if(w._t<.5)w.setAttribute('class','win '+w._c);svg.appendChild(w)}
  x+=bw}
 el.appendChild(svg)}
var sk=$1('#sky');if(sk)skyline(sk,1440,260,0,true);
var sf=$1('#sky-foot');if(sf)skyline(sf,1440,70,0,false);
var boost=0,start=null;
function paint(){var s=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--kit-scroll'))||0;var f=Math.min(1,Math.max(boost,.12+s*1.4));wins.forEach(function(w){var on=w._t<f;var cl='win'+(on?' '+w._c:'');if(w.getAttribute('class')!==cl)w.setAttribute('class',cl)})}
function tick(ts){if(!start)start=ts;boost=Math.min(.55,(ts-start)/2600*.55);paint();if(boost<.55)requestAnimationFrame(tick)}
if(wins.length){if(matchMedia('(prefers-reduced-motion:reduce)').matches){boost=.55;paint()}else requestAnimationFrame(tick);window.addEventListener('scroll',function(){requestAnimationFrame(paint)},{passive:true})}
/* towers */
var bl=$('.bld'),pi=$('.tenant .ph>*'),th=$1('#t-h'),tp=$1('#t-p'),tf=$1('#t-f');
function pick(i){bl.forEach(function(b,k){b.setAttribute('aria-selected',k===i)});pi.forEach(function(m,k){m.classList.toggle('on',k===i)});var b=bl[i];th.textContent=b.dataset.h;tp.textContent=b.dataset.t;tf.textContent='Floor 0'+(i+1)}
bl.forEach(function(b,i){b.addEventListener('click',function(){pick(i)});b.addEventListener('mouseenter',function(){if(matchMedia('(hover:hover) and (min-width:1101px)').matches)pick(i)})});if(bl.length)pick(0);
/* triage */
var T={outlet:['One outlet or room has no power',['Plug a different device in to be sure the device itself is not the problem.','Check whether the outlet is controlled by a wall switch.','Look for a GFCI outlet (with TEST and RESET buttons) in a nearby bathroom, kitchen or garage and press RESET once.','Check your breaker panel for a tripped breaker.'],'If it is still dead, stop using it and call an electrician.'],flick:['Lights flicker or dim',['With the switch off and the bulb cool, make sure the bulb is screwed in firmly, or swap in a new one.','Note whether it is one fixture or the whole house.','Note whether dimming happens when a big appliance starts.'],'If many lights flicker, or it keeps happening, call an electrician.'],trip:['Breaker keeps tripping',['Unplug or switch off everything on that circuit.','Switch the breaker fully off, then back on, once.','Plug devices back in one at a time to see which one trips it.'],'If it trips again straight away, leave it off and call an electrician. Do not keep resetting it.'],warm:['Warm plate, buzzing or burning smell',['Stop using that outlet, switch or fixture.','If it is safe to reach your panel, switch that breaker off.','Do not touch anything that looks scorched or melted.'],'Call an electrician. If you see smoke or flames, leave the building and call 911.']};
var sb=$('.symb'),ch=$1('#chk-h'),cl=$1('#chk-l'),cw=$1('#chk-w');
function sym(b){sb.forEach(function(x){x.setAttribute('aria-selected',x===b)});var d=T[b.dataset.k];ch.textContent=d[0];cl.innerHTML='';d[1].forEach(function(t){var li=document.createElement('li');li.textContent=t;cl.appendChild(li)});cw.textContent=d[2]}
sb.forEach(function(b){b.addEventListener('click',function(){sym(b)})});if(sb.length)sym(sb[0]);
/* gallery */
var fc=$('.fchip'),shots=$('.shot');
fc.forEach(function(c){c.addEventListener('click',function(){fc.forEach(function(x){x.setAttribute('aria-pressed',x===c)});shots.forEach(function(s){s.hidden=!(c.dataset.f==='all'||s.dataset.t===c.dataset.f)})})});
})();
