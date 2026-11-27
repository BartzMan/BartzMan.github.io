(function(){
 var bays=document.querySelector('[data-bays]');
 if(bays)bays.addEventListener('click',function(e){var b=e.target.closest('.ms-lab button');if(!b)return;var bay=b.closest('[data-bay]');var open=bay.classList.toggle('open');b.setAttribute('aria-expanded',open?'true':'false');b.textContent=open?'Close':'Look inside'});
 var o=document.querySelector('[data-order]');
 if(o){var t=document.getElementById('ticket'),c=document.getElementById('cnt');o.addEventListener('change',function(){var n=o.querySelectorAll('input:checked').length;c.textContent=n+' of 5';o.style.setProperty('--done',n);t.classList.toggle('done',n===5)})}
 var f=document.querySelector('[data-filter]'),r=document.querySelector('[data-reel]');
 if(f&&r)f.addEventListener('click',function(e){var x=e.target.closest('button');if(!x)return;var k=x.getAttribute('data-f');[].forEach.call(f.querySelectorAll('button'),function(y){y.setAttribute('aria-pressed',y===x?'true':'false')});[].forEach.call(r.querySelectorAll('figure'),function(g){g.hidden=!(k==='all'||g.getAttribute('data-cat')===k)})});
})();
