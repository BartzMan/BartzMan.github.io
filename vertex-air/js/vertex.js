(function(){
 var t=document.querySelector('[data-tabs]');
 if(t){var b=[].slice.call(t.querySelectorAll('[role=tab]')),p=[].slice.call(t.querySelectorAll('[role=tabpanel]'));
  function go(i,f){b.forEach(function(x,k){x.setAttribute('aria-selected',k===i?'true':'false');x.tabIndex=k===i?0:-1});p.forEach(function(x,k){x.hidden=k!==i});if(f)b[i].focus()}
  b.forEach(function(x,i){x.addEventListener('click',function(){go(i)});x.addEventListener('keydown',function(e){var n=i;if(e.key==='ArrowRight')n=(i+1)%b.length;else if(e.key==='ArrowLeft')n=(i+b.length-1)%b.length;else return;e.preventDefault();go(n,true)})})}
 var c=document.querySelector('[data-check]');
 if(c){var q=[].slice.call(c.querySelectorAll('[data-k]')),a=[].slice.call(c.querySelectorAll('[data-a]'));
  q.forEach(function(x){x.addEventListener('click',function(){var k=x.getAttribute('data-k');q.forEach(function(y){y.setAttribute('aria-pressed',y===x?'true':'false')});a.forEach(function(y){if(y.getAttribute('data-a')===k)y.setAttribute('data-on','');else y.removeAttribute('data-on')})})})}
 var f=document.querySelector('[data-filter]'),r=document.querySelector('[data-reel]');
 if(f&&r)f.addEventListener('click',function(e){var x=e.target.closest('button');if(!x)return;var k=x.getAttribute('data-f');[].forEach.call(f.querySelectorAll('button'),function(y){y.setAttribute('aria-pressed',y===x?'true':'false')});[].forEach.call(r.querySelectorAll('figure'),function(g){g.hidden=!(k==='all'||g.getAttribute('data-cat')===k)})});
})();
