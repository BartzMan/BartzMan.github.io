(function(){var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var tabs=$('.sign'),panes=$('.pane');
function pick(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1});panes.forEach(function(p){p.hidden=p.id!==t.getAttribute('aria-controls')})}
tabs.forEach(function(t,i){t.addEventListener('click',function(){pick(t)});t.addEventListener('keydown',function(e){var n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(n){var x=tabs[(i+n+tabs.length)%tabs.length];x.focus();pick(x)}})});
var S=[['Check the thermostat','Make sure it is set to Cool, and set a few degrees below the room temperature. If the screen is blank or dim, try fresh batteries.'],
['Look at the air filter','A clogged filter chokes airflow and can make a home feel warm even when the system is running. Swap it if it looks grey and furry.'],
['Peek at the breaker panel','See whether a breaker for the system has flipped. Reset it once at most. If it trips again, stop and call a pro.'],
['Walk past the outdoor unit','Make sure leaves, grass clippings or toys are not crowding it, and that it is running. Never open the unit yourself.'],
['Open up the vents','Check that the vents in each room are open and not blocked by furniture or rugs.']];
var rd=$('.step-read')[0];
function step(i,b){$('.step-btn').forEach(function(x){x.setAttribute('aria-pressed',x===b)});rd.querySelector('.n').textContent=i+1;rd.querySelector('h3').textContent=S[i][0];rd.querySelector('.txt').textContent=S[i][1]}
$('.step-btn').forEach(function(b,i){b.addEventListener('click',function(){step(i,b)})});
var chips=$('.chip'),figs=$('.gal figure');
chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});var f=c.dataset.f;figs.forEach(function(g){g.hidden=!(f==='all'||g.dataset.g===f)})})});
})();
