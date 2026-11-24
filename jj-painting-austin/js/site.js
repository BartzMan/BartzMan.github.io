(function(){
var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};var $1=function(s){return document.querySelector(s)};
/* swatch fan */
var chips=$('.chip'),dimgs=$('.detail .ph img'),det=$1('.detail'),dh=$1('#d-h'),dp=$1('#d-p'),dc=$1('#d-c');
function pick(i){chips.forEach(function(c,k){c.setAttribute('aria-selected',k===i)});dimgs.forEach(function(m,k){m.classList.toggle('on',k===i)});det.className='detail d'+(i+1);var c=chips[i];dh.textContent=c.dataset.h;dp.textContent=c.dataset.t;dc.textContent='J&J '+('0'+(i+1))}
chips.forEach(function(c,i){c.addEventListener('click',function(){pick(i)});c.addEventListener('mouseenter',function(){if(matchMedia('(hover:hover) and (min-width:1101px)').matches)pick(i)})});if(chips.length)pick(0);
/* prep checklist */
var ticks=$('.tick'),mi=$1('.meter i'),mt=$1('.meter-t');
function upd(){var n=ticks.filter(function(t){return t.getAttribute('aria-checked')==='true'}).length;mi.style.width=(n/ticks.length*100)+'%';mt.textContent=n+' of '+ticks.length+' done'}
ticks.forEach(function(t){t.addEventListener('click',function(){t.setAttribute('aria-checked',t.getAttribute('aria-checked')!=='true');upd()})});upd();
/* sheen */
var data={flat:['Flat',0,'#d8497e','Soaks up light and hides small wall flaws. Often used on ceilings and low-traffic walls. It marks easily, so it is not the usual pick for busy rooms.'],egg:['Eggshell',.18,'#e8457f','A soft, low glow that wipes cleaner than flat. A common choice for living rooms and bedrooms.'],satin:['Satin',.38,'#ff3e7f','A smooth, silky sheen that stands up to scrubbing. Often used in kitchens, hallways, kids’ rooms and bathrooms.'],gloss:['Semi-gloss',.7,'#ff3e7f','Shiny and tough, easy to wipe down. The usual choice for trim, doors and cabinets, because it shows every bump underneath.']};
var sh=$('.sh'),demo=$1('.sheen-demo'),lab=$1('.sheen-demo .lab'),sp=$1('#sheen-p');
sh.forEach(function(b){b.addEventListener('click',function(){sh.forEach(function(x){x.setAttribute('aria-selected',x===b)});var d=data[b.dataset.k];demo.style.setProperty('--g',d[1]);demo.style.background=d[2];lab.textContent=d[0];sp.textContent=d[3]})});
var f0=sh[0];if(f0)f0.click();
/* gallery */
var fc=$('.fchip'),shots=$('.shot');
fc.forEach(function(c){c.addEventListener('click',function(){fc.forEach(function(x){x.setAttribute('aria-pressed',x===c)});shots.forEach(function(s){s.hidden=!(c.dataset.f==='all'||s.dataset.t===c.dataset.f)})})});
})();
