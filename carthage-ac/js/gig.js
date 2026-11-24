(function(){
  var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));};
  var tabs=$('.bill-list [role=tab]');
  function pick(i,f){tabs.forEach(function(t,j){var on=i===j;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!on;if(on&&f)t.focus();});}
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){pick(i);});
    t.addEventListener('mouseenter',function(){if(window.matchMedia('(hover:hover)').matches)pick(i);});
    t.addEventListener('keydown',function(e){
      if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();pick((i+1)%tabs.length,true);}
      if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();pick((i+tabs.length-1)%tabs.length,true);}
    });
  });
  var steps=[
    ['Thermostat','Set it to Cool, with the target a few degrees below the room temperature, and make sure the display is on.'],
    ['Air filter','Slide the filter out and look at it. If it is grey and clogged, replace it. A blocked filter chokes the airflow.'],
    ['Power','Check the breaker has not tripped and that any switch near the indoor unit is on.'],
    ['Outdoor unit','From a distance, check nothing is covering or crowding the outdoor unit, such as leaves, boxes or tall weeds.'],
    ['Vents','Walk the house and confirm the vents are open and not blocked by furniture or rugs.']
  ];
  var at=0,n=document.getElementById('dk-n'),h=document.getElementById('dk-h'),p=document.getElementById('dk-p'),dots=document.getElementById('dk-dots'),prev=document.getElementById('dk-prev'),next=document.getElementById('dk-next');
  steps.forEach(function(s,i){var d=document.createElement('button');d.type='button';d.setAttribute('aria-label','Track '+(i+1));d.addEventListener('click',function(){go(i);});dots.appendChild(d);});
  function go(i){at=Math.max(0,Math.min(steps.length-1,i));n.textContent='0'+(at+1);h.textContent=steps[at][0];p.textContent=steps[at][1];
    $('button',dots).forEach(function(d,j){d.setAttribute('aria-current',j===at?'true':'false');});
    prev.disabled=at===0;next.textContent=at===steps.length-1?'Start over':'Next track »';}
  prev.addEventListener('click',function(){go(at-1);});
  next.addEventListener('click',function(){go(at===steps.length-1?0:at+1);});
  go(0);
  var chips=$('.chips button'),figs=$('.sleeves figure');
  chips.forEach(function(c){c.addEventListener('click',function(){var f=c.getAttribute('data-f');chips.forEach(function(x){x.setAttribute('aria-pressed',x===c);});figs.forEach(function(g){g.hidden=!(f==='all'||g.getAttribute('data-t')===f);});});});
})();
