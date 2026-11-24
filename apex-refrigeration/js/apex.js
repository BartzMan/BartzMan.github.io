(function(){var A=window.APEX,$=function(s){return document.querySelector(s)},$$=function(s){return[].slice.call(document.querySelectorAll(s))};
function svc(i){var s=A.S[i];$('#pbody').innerHTML='<figure><img src="images/'+s.n+'.jpg" srcset="images/'+s.n+'-720.jpg 720w, images/'+s.n+'.jpg '+s.w+'w" sizes="(max-width:900px) 100vw, 60vw" width="'+s.w+'" height="'+s.h+'" alt="'+s.a+'"><figcaption>'+s.c+'</figcaption></figure><div>'+A.I[i]+'<h3>'+s.t+'</h3><p>'+s.d+'</p></div>';
$$('.peak').forEach(function(b,j){b.setAttribute('aria-selected',j===i)});}
$$('.peak').forEach(function(b){b.addEventListener('click',function(){svc(+b.dataset.i)})});svc(0);
function ans(i){var q=A.Q[i],s=A.S[q.s];$('#ans').innerHTML='<h3>'+q.t+'</h3><p>'+q.d+'</p><p><strong>Likely service:</strong> '+s.t+'</p><a class="go" href="#services" data-go="'+q.s+'">See this on the ridge</a>';
$$('#q button').forEach(function(b,j){b.setAttribute('aria-pressed',j===i)});}
$$('#q button').forEach(function(b){b.addEventListener('click',function(){ans(+b.dataset.i)})});ans(0);
document.addEventListener('click',function(e){var g=e.target.closest('[data-go]');if(g)svc(+g.dataset.go)});})();