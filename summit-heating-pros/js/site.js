(function(){
var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};var $1=function(s){return document.querySelector(s)};
/* service rows */
var rows=$('.row');
rows.forEach(function(r){var b=r.querySelector('.rbtn');b.addEventListener('click',function(){var open=r.classList.contains('on');rows.forEach(function(x){x.classList.remove('on');x.querySelector('.rbtn').setAttribute('aria-expanded','false');x.querySelector('.pm').textContent='+'});if(!open){r.classList.add('on');b.setAttribute('aria-expanded','true');b.querySelector('.pm').textContent='−'}})});
if(rows.length)rows[0].querySelector('.rbtn').click();
/* setpoint guide */
var M={cool:{min:68,max:84,val:78,txt:function(v){if(v<=72)return 'A cool setting. Every degree lower generally means the system runs more, so it is usually the most energy-hungry end of the dial.';if(v<=77)return 'A comfortable range for many homes. Fans and closed blinds can help you feel cooler at the same number.';if(v===78)return 'About 78°F is a commonly suggested summer setting when someone is home, as a balance between comfort and energy use.';return 'A warmer setting. It is often used when nobody is home, or with ceiling fans running, to keep the system from working hard.'}},
heat:{min:60,max:76,val:68,txt:function(v){if(v<=63)return 'A low setting. Many people use something like this overnight or when the house is empty, with extra blankets or layers.';if(v<=67)return 'A cooler comfort setting. Handy for bedrooms and sleeping hours.';if(v===68)return 'About 68°F is a commonly suggested winter setting when someone is home and awake.';return 'A warmer setting. Comfortable, but each extra degree generally adds to the heating bill.'}}};
var mode='cool',rg=$1('#set'),bn=$1('#bigset'),dp=$1('#dial-p'),seg=$('.seg button');
function render(){bn.textContent=rg.value+'°';dp.textContent=M[mode].txt(+rg.value);rg.setAttribute('aria-valuetext',rg.value+' degrees Fahrenheit')}
function setMode(m){mode=m;rg.min=M[m].min;rg.max=M[m].max;rg.value=M[m].val;$1('#sc-a').textContent=M[m].min+'°';$1('#sc-b').textContent=M[m].max+'°';seg.forEach(function(b){b.setAttribute('aria-selected',b.dataset.m===m)});render();tabs(m)}
seg.forEach(function(b){b.addEventListener('click',function(){setMode(b.dataset.m)})});
if(rg){rg.addEventListener('input',render)}
/* seasonal checklist */
var L={cool:['Replace or clean the air filter if it looks grey and clogged.','Clear leaves, weeds and clutter from around the outdoor unit.','Check that supply and return vents are open and not blocked by furniture.','Check the thermostat is set to Cool and its batteries are fresh.','Listen for new rattles, squeals or a unit that will not start.'],heat:['Replace or clean the air filter if it looks grey and clogged.','Keep vents and registers clear of rugs and furniture.','Check the thermostat is set to Heat and its batteries are fresh.','Keep items stored near the furnace at a safe distance.','Notice any unusual smells or noises when the heat first runs.']};
function tabs(m){var u=$1('#chk-l');u.innerHTML='';L[m].forEach(function(t,i){var li=document.createElement('li');li.setAttribute('data-n','0'+(i+1));li.textContent=t;u.appendChild(li)});$1('#chk-h').textContent=m==='cool'?'Before cooling season':'Before heating season'}
if(rg)setMode('cool');
/* gallery */
var fc=$('.fchip'),shots=$('.shot');
fc.forEach(function(c){c.addEventListener('click',function(){fc.forEach(function(x){x.setAttribute('aria-pressed',x===c)});shots.forEach(function(s){s.hidden=!(c.dataset.f==='all'||s.dataset.t===c.dataset.f)})})});
})();
