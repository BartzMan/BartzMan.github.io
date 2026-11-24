(function(){
var xr=document.getElementById('xr');
if(xr){var inp=xr.querySelector('input'),drag=false;
 function set(v){v=Math.max(0,Math.min(100,v));xr.style.setProperty('--x',v+'%');inp.value=v}
 inp.addEventListener('input',function(){set(+inp.value)});
 function mv(e){var r=xr.getBoundingClientRect();set((e.clientX-r.left)/r.width*100)}
 xr.addEventListener('pointerdown',function(e){if(e.target===inp)return;drag=true;mv(e)});
 window.addEventListener('pointermove',function(e){if(drag)mv(e)});
 window.addEventListener('pointerup',function(){drag=false});
 xr.addEventListener('touchmove',function(e){if(drag)e.preventDefault()},{passive:false});
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches){var t=0,id=setInterval(function(){t+=1;set(50+Math.sin(t/12)*30);if(t>60)clearInterval(id)},40);xr.addEventListener('pointerdown',function(){clearInterval(id)},{once:true});inp.addEventListener('input',function(){clearInterval(id)},{once:true})}
}
var L=[['Supply duct','Carries conditioned air from the air handler out to each room. Dust that gets past the filter can settle on the inside walls of the duct.'],['Return duct','Pulls room air back to the system to be filtered and cooled or heated again. Blocked or dusty returns can make airflow weak.'],['Registers','The grilles you see in ceilings, walls or floors where air comes out or goes back in. The easiest part to look at yourself.'],['Equipment','The air handler and the outdoor unit. Keep the filter clean and the area around the equipment clear.']];
var bs=[].slice.call(document.querySelectorAll('.layers button')),ly=[].slice.call(document.querySelectorAll('.ly')),lh=document.getElementById('lh'),lp=document.getElementById('lp');
bs.forEach(function(b){b.addEventListener('click',function(){var n=+b.dataset.l;bs.forEach(function(x){x.setAttribute('aria-pressed',x===b)});ly.forEach(function(g,i){g.classList.toggle('on',i===n)});lh.textContent=L[n][0];lp.textContent=L[n][1]})});
var sb=[].slice.call(document.querySelectorAll('.sg-list button')),tn=document.getElementById('tn'),tv=document.getElementById('tv');
var M=['Tick what you notice.','One sign. Keep an eye on it.','Two signs. Worth a look.','Three signs. A good time to ask.','Four signs. A good time to ask.','All five. Ask about duct cleaning.'];
sb.forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');var n=sb.filter(function(x){return x.getAttribute('aria-pressed')==='true'}).length;tn.textContent=n;tv.textContent=M[n]})});
var ch=[].slice.call(document.querySelectorAll('.chips button')),fg=[].slice.call(document.querySelectorAll('.gal figure'));
ch.forEach(function(c){c.addEventListener('click',function(){ch.forEach(function(x){x.setAttribute('aria-pressed',x===c)});fg.forEach(function(f){f.hidden=!(c.dataset.f==='all'||f.dataset.g===c.dataset.f)})})});
})();
