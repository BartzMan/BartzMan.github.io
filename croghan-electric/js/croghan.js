(function(){
  var root=document.documentElement;
  // rooms tabs
  var ui=document.querySelector('[data-rooms]');
  if(ui){
    var tabs=[].slice.call(ui.querySelectorAll('[role=tab]')),panels=[].slice.call(ui.querySelectorAll('[role=tabpanel]'));
    function pick(i,focus){tabs.forEach(function(t,j){t.setAttribute('aria-selected',j==i);t.tabIndex=j==i?0:-1});panels.forEach(function(p,j){p.hidden=j!=i;p.classList.toggle('on',j==i)});if(focus)tabs[i].focus()}
    tabs.forEach(function(t,i){t.addEventListener('click',function(){pick(i)});t.addEventListener('keydown',function(e){var n=tabs.length;if(e.key=='ArrowRight'||e.key=='ArrowDown'){e.preventDefault();pick((i+1)%n,1)}if(e.key=='ArrowLeft'||e.key=='ArrowUp'){e.preventDefault();pick((i+n-1)%n,1)}})});
  }
  // lanterns
  document.querySelectorAll('[data-lanterns] li').forEach(function(li){var b=li.querySelector('button');b.addEventListener('click',function(){var on=li.classList.toggle('lit');b.setAttribute('aria-expanded',on)})});
  // gallery chips
  var chips=document.querySelector('[data-chips]');
  if(chips){chips.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;chips.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});var f=b.dataset.f;document.querySelectorAll('.gal-grid figure').forEach(function(fg){fg.hidden=!(f==='all'||fg.dataset.k===f)})})}
  // scroll progress
  var bar=document.querySelector('.pgbar i');
  function up(){if(bar)bar.style.transform='scaleX('+(getComputedStyle(root).getPropertyValue('--kit-scroll')||0)+')'}
  window.addEventListener('scroll',up,{passive:true});up();
})();
