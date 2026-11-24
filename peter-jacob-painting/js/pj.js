(function(){
  var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  /* collection tabs */
  var tabs=$('.pj-tab'),panels=$('.pj-panel');
  function pick(i,focus){tabs.forEach(function(t,k){t.setAttribute('aria-selected',k===i);t.tabIndex=k===i?0:-1});panels.forEach(function(p,k){p.hidden=k!==i});if(focus)tabs[i].focus()}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){pick(i)});t.addEventListener('keydown',function(e){var n=tabs.length;if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();pick((i+1)%n,1)}if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();pick((i+n-1)%n,1)}})});
  /* checklist */
  var steps=$('.pj-step'),meter=$('.pj-meter')[0],count=$('.pj-count')[0];
  function tally(){var n=steps.filter(function(s){return s.classList.contains('on')}).length;if(meter)meter.style.setProperty('--p',n/steps.length);if(count)count.textContent=n+' of '+steps.length+' hung'}
  steps.forEach(function(s){var b=$('button',s)[0];b.addEventListener('click',function(){var on=!s.classList.contains('on');s.classList.toggle('on',on);b.setAttribute('aria-pressed',on);tally()})});tally();
  /* colour picker */
  var names={},state={body:'Parchment',trim:'Ivory',door:'Barn red'};
  function out(){var r=$('#pj-readout')[0];if(r)r.textContent='Body: '+state.body+'. Trim: '+state.trim+'. Door: '+state.door+'.'}
  $('.pj-sw').forEach(function(g){var part=g.dataset.part;$('button',g).forEach(function(b){b.addEventListener('click',function(){$('button',g).forEach(function(x){x.setAttribute('aria-pressed',x===b)});$$part(part,b.dataset.c);state[part]=b.getAttribute('aria-label');out()})})});
  function $$part(part,c){$('[data-tint="'+part+'"]').forEach(function(e){e.style.fill=c})}
  /* gallery filter */
  var chips=$('.pj-chip'),figs=$('.pj-salon figure');
  chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});var f=c.dataset.f;figs.forEach(function(g){g.hidden=!(f==='all'||g.dataset.k===f)})})});
})();
