(function(){
 var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
 var idx=$$('.idx'),sp=$$('.spec');
 function pick(i){idx.forEach(function(b,k){b.classList.toggle('on',k===i);b.setAttribute('aria-selected',k===i)});sp.forEach(function(c,k){c.hidden=k!==i;if(k===i)c.classList.add('kit-in')})}
 idx.forEach(function(b,k){b.addEventListener('click',function(){pick(k)})});
 var sz=$$('.szn'),sc=$$('.szn-card');
 sz.forEach(function(b){b.addEventListener('click',function(){sz.forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-selected',x===b)});sc.forEach(function(c){c.hidden=c.dataset.s!==b.dataset.s})})});
 var ch=$$('.chip'),gs=$$('.g');
 ch.forEach(function(c){c.addEventListener('click',function(){ch.forEach(function(x){x.classList.toggle('on',x===c)});gs.forEach(function(g){g.hidden=!(c.dataset.f==='all'||g.dataset.c===c.dataset.f)})})});
})();
