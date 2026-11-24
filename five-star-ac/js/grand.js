(function(){
  var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));};
  var tabs=$('.keys [role=tab]');
  function pick(i,f){tabs.forEach(function(t,j){var on=i===j;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!on;if(on&&f)t.focus();});}
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){pick(i);});
    t.addEventListener('keydown',function(e){
      if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();pick((i+1)%tabs.length,true);}
      if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();pick((i+tabs.length-1)%tabs.length,true);}
    });
  });
  var seasons={
    summer:{head:'Before the hot season',items:['Replace or check the air filter and write the date on its frame.','Walk around the outdoor unit and clear leaves, weeds and clutter from its sides.','Switch the thermostat to Cool and make sure the system starts and blows cold.','Check that supply vents are open and not covered by furniture.','Look for water around the indoor unit or ceiling stains, and note them.']},
    winter:{head:'Before the cold season',items:['Replace or check the air filter, as dirty filters strain a heater.','Switch the thermostat to Heat and let the system run for a few minutes.','Notice any odd smell or noise at start-up and make a note of it.','Keep furniture, curtains and boxes clear of vents and heaters.','Check that the thermostat batteries and display are working.']}
  };
  var head=document.getElementById('hk-head'),list=document.getElementById('hk-list'),btns=$('.hk-toggle button');
  function season(k){var d=seasons[k];head.textContent=d.head;list.textContent='';d.items.forEach(function(t){var li=document.createElement('li');li.textContent=t;list.appendChild(li);});btns.forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-s')===k);});}
  btns.forEach(function(b){b.addEventListener('click',function(){season(b.getAttribute('data-s'));});});
  season('summer');
  var chips=$('.chips button'),figs=$('.frames figure');
  chips.forEach(function(c){c.addEventListener('click',function(){var f=c.getAttribute('data-f');chips.forEach(function(x){x.setAttribute('aria-pressed',x===c);});figs.forEach(function(g){g.hidden=!(f==='all'||g.getAttribute('data-t')===f);});});});
})();
