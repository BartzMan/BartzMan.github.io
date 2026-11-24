(function(){
 var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
 var sv=$$('.svc'),sp=$$('.sp');
 function pick(i){sv.forEach(function(b,k){b.classList.toggle('on',k===i);b.setAttribute('aria-selected',k===i)});sp.forEach(function(p,k){p.hidden=k!==i;if(k===i)p.classList.add('kit-in')})}
 sv.forEach(function(b,k){b.addEventListener('click',function(){pick(k)})});
 var sw=$$('.sw');sw.forEach(function(b){b.addEventListener('click',function(){sw.forEach(function(x){x.classList.toggle('on',x===b)});$('#wall').setAttribute('fill',b.dataset.c);$('#roomname').textContent=b.dataset.n})});
 var P='+json.dumps(P)+',ps=$$('.pstep');
 ps.forEach(function(b,i){b.addEventListener('click',function(){ps.forEach(function(x,k){x.classList.toggle('on',k===i);x.classList.toggle('done',k<i)});$('#pt').textContent=P[i][0];$('#pp').textContent=P[i][1]})});
 var ch=$$('.chip'),gs=$$('.g');
 ch.forEach(function(c){c.addEventListener('click',function(){ch.forEach(function(x){x.classList.toggle('on',x===c)});gs.forEach(function(g){g.hidden=!(c.dataset.f==='all'||g.dataset.c===c.dataset.f)})})});
})();
