(function(){
var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var picks=$('.pick'),t=document.querySelector('.ans-t'),p=document.querySelector('.ans-p'),a=document.querySelector('.ans-a');
var txt={ac:'Your cooling needs a look. A repair finds what has failed and puts it right.',install:'An older system that keeps failing may be ready for replacement. A new one is sized to the home.',heat:'Cold rooms usually point to the heating equipment, valves or controls. A repair finds which.',furnace:'A furnace or heat pump that behaves oddly should be checked before it stops altogether.',tune:'A seasonal tune-up cleans, checks and adjusts the system so it starts the season ready.',thermo:'If the temperature wanders, the control on the wall may be the problem. A new thermostat can fix it.'};
picks.forEach(function(b){b.addEventListener('click',function(){picks.forEach(function(x){x.setAttribute('aria-pressed',x===b)});var k=b.dataset.go;t.textContent=window.TY_NAMES[k];p.textContent=txt[k];a.hidden=false;a.setAttribute('href','#s-'+k);$('.tile').forEach(function(x){x.classList.toggle('glow',x.id==='s-'+k)})})});
picks[0]&&picks[0].click();
var chips=$('.chips button'),figs=$('.masonry figure');
chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});figs.forEach(function(f){f.hidden=!(c.dataset.f==='all'||f.dataset.cat===c.dataset.f)})})});
})();
