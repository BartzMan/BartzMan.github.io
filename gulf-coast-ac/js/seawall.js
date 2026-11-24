(function(){
 var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
 var st=$$('.step'),pn=$$('.spanel');
 function pick(i){st.forEach(function(b,k){b.classList.toggle('on',k===i);b.setAttribute('aria-selected',k===i)});pn.forEach(function(p,k){p.hidden=k!==i;if(k===i)p.classList.add('kit-in')})}
 st.forEach(function(b,k){b.addEventListener('click',function(){pick(k)})});
 var ck=$$('.chk'),ci=0;
 function cs(i){ci=Math.max(0,Math.min(ck.length-1,i));ck.forEach(function(c,k){c.classList.toggle('on',k===ci);c.classList.toggle('done',k<ci)});$('#ckprev').disabled=ci===0;$('#cknext').textContent=ci===ck.length-1?'Start over':'Next step'}
 $('#ckprev').addEventListener('click',function(){cs(ci-1)});
 $('#cknext').addEventListener('click',function(){cs(ci===ck.length-1?0:ci+1)});
 ck.forEach(function(c,k){c.addEventListener('click',function(){cs(k)})});cs(0);
 var ch=$$('.chip'),gs=$$('.g');
 ch.forEach(function(c){c.addEventListener('click',function(){ch.forEach(function(x){x.classList.toggle('on',x===c)});gs.forEach(function(g){g.hidden=!(c.dataset.f==='all'||g.dataset.c===c.dataset.f)})})});
})();
