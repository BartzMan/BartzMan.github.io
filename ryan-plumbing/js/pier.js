(function(){
var $=function(s){return document.querySelector(s)},$$=function(s){return document.querySelectorAll(s)};
var w=$('.rp-walk i');function t(){var s=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--kit-scroll'))||0;w.style.width=(s*100)+'%'}
addEventListener('scroll',t,{passive:true});t();
$$('.rp-row button').forEach(function(b){b.addEventListener('click',function(){
  $$('.rp-row').forEach(function(r){var bt=r.querySelector('button'),pn=r.querySelector('.rp-panel'),me=bt===b;bt.setAttribute('aria-expanded',me);pn.hidden=!me;r.dataset.open=me});
})});
var V=[
{t:'The main shut-off',p:'This valve stops water to the whole house. It is often near where the water line enters, by an outside wall, in a utility area or at a meter box. Turn it clockwise to close. Find it now, and check it turns, before you ever need it.'},
{t:'The water heater valve',p:'On the cold pipe going into the water heater is a valve that shuts off its supply. If the heater leaks, closing this valve limits the water coming in. If the heater is electric, switch its breaker off as well.'},
{t:'Valves under the sinks',p:'Look under bathroom and kitchen sinks for two small oval or round handles on the pipes, one for hot and one for cold. Turn them clockwise to stop the water to that faucet while you wait for a plumber.'},
{t:'The toilet valve',p:'Behind the toilet, low on the wall, is a small valve on the thin supply pipe. Turn it clockwise to stop the tank filling. It is the quick fix when a toilet keeps running or is about to overflow.'}];
var tabs=$$('.rp-pier-line button');
function show(i){tabs.forEach(function(b,n){b.setAttribute('aria-selected',n===i)});$('#v-n').textContent=i+1;$('#v-t').textContent=V[i].t;$('#v-p').textContent=V[i].p}
tabs.forEach(function(b,i){b.addEventListener('click',function(){show(i)})});show(0);
})();