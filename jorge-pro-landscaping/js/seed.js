(function(){
  var ui=document.querySelector('[data-packets]');
  if(ui){var t=[].slice.call(ui.querySelectorAll('[role=tab]')),p=[].slice.call(ui.querySelectorAll('[role=tabpanel]'));
    function pick(i,f){t.forEach(function(x,j){x.setAttribute('aria-selected',j==i);x.tabIndex=j==i?0:-1});p.forEach(function(x,j){x.hidden=j!=i;x.classList.toggle('on',j==i)});if(f)t[i].focus()}
    t.forEach(function(x,i){x.addEventListener('click',function(){pick(i)});x.addEventListener('keydown',function(e){var n=t.length;if(e.key=='ArrowRight'||e.key=='ArrowDown'){e.preventDefault();pick((i+1)%n,1)}if(e.key=='ArrowLeft'||e.key=='ArrowUp'){e.preventDefault();pick((i+n-1)%n,1)}})})}
  document.querySelectorAll('[data-instr] li').forEach(function(li){var b=li.querySelector('button');b.addEventListener('click',function(){var o=li.classList.toggle('open');b.setAttribute('aria-expanded',o)})});
  var c=document.querySelector('[data-chips]');
  if(c)c.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;c.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});document.querySelectorAll('.gal-grid figure').forEach(function(f){f.hidden=!(b.dataset.f==='all'||f.dataset.k===b.dataset.f)})});
})();
