(function(){
 var t=document.querySelector('[data-tabs]');
 if(t){var b=[].slice.call(t.querySelectorAll('[role=tab]')),p=[].slice.call(t.querySelectorAll('[role=tabpanel]'));
  function go(i,f){b.forEach(function(x,k){x.setAttribute('aria-selected',k===i?'true':'false');x.tabIndex=k===i?0:-1});p.forEach(function(x,k){x.hidden=k!==i});if(f)b[i].focus()}
  b.forEach(function(x,i){x.tabIndex=i===0?0:-1;x.addEventListener('click',function(){go(i)});x.addEventListener('keydown',function(e){var n=i;if(e.key==='ArrowRight'||e.key==='ArrowDown')n=(i+1)%b.length;else if(e.key==='ArrowLeft'||e.key==='ArrowUp')n=(i+b.length-1)%b.length;else return;e.preventDefault();go(n,true)})})}
 var f=document.querySelector('[data-filter]'),r=document.querySelector('[data-reel]');
 if(f&&r)f.addEventListener('click',function(e){var x=e.target.closest('button');if(!x)return;var k=x.getAttribute('data-f');[].forEach.call(f.querySelectorAll('button'),function(y){y.setAttribute('aria-pressed',y===x?'true':'false')});[].forEach.call(r.querySelectorAll('figure'),function(g){g.hidden=!(k==='all'||g.getAttribute('data-cat')===k)})});
})();
