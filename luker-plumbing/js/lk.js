(function(){
var $$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var rows=$$('.row');
rows.forEach(function(r){var b=r.querySelector('button');b.addEventListener('click',function(){var o=r.hasAttribute('data-open');rows.forEach(function(x){x.removeAttribute('data-open');x.querySelector('button').setAttribute('aria-expanded','false')});if(!o){r.setAttribute('data-open','');b.setAttribute('aria-expanded','true')}})});
var A=[['Leak repair','A small drip under a sink usually comes from a joint or a worn seal. Look at the pipes and the shut-off valve; if water keeps escaping, close the valve and call a plumber.'],
['Drain cleaning','A slow or gurgling drain means something is partly blocking the line. A single slow sink is often local; several drains acting up at once can point deeper in the house.'],
['Water heaters','If hot water runs cold or runs out fast, check whether other taps behave the same. If they do, the water heater is the place a plumber will look first.'],
['Faucets, toilets and fixtures','A dripping faucet or a toilet that runs on is almost always a worn part inside the fixture, and a very common repair.'],
['Pipe repair','A wet patch you cannot trace to a fixture can mean a weeping pipe. Note where it is, turn the water off at the main if it is spreading, and call a plumber.']];
var btns=$$('.sym button'),ans=document.getElementById('answer');
btns.forEach(function(b){b.addEventListener('click',function(){var k=+b.getAttribute('data-k');btns.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
ans.innerHTML='<span class="kk">You probably need</span><h3></h3><p></p><a href="#services">See this service</a>';ans.querySelector('h3').textContent=A[k][0];ans.querySelector('p').textContent=A[k][1];
ans.querySelector('a').addEventListener('click',function(){rows.forEach(function(x,i){x.removeAttribute('data-open');x.querySelector('button').setAttribute('aria-expanded','false');if(i===k){x.setAttribute('data-open','');x.querySelector('button').setAttribute('aria-expanded','true')}})})})});
var chips=$$('.chip'),figs=$$('.gal figure');
chips.forEach(function(c){c.addEventListener('click',function(){var f=c.getAttribute('data-f');chips.forEach(function(x){x.setAttribute('aria-pressed',x===c?'true':'false')});figs.forEach(function(g){g.classList.toggle('hide',f!=='all'&&g.getAttribute('data-c')!==f&&!(f==='fix'&&g.getAttribute('data-c')==='repair'))})})});
})();