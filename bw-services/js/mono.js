(function(){
var $=function(s,e){return Array.prototype.slice.call((e||document).querySelectorAll(s))};
var fr=$('.bw-frame'),im=document.getElementById('loupeImg');
function pick(b){fr.forEach(function(x){x.setAttribute('aria-selected',x===b);x.tabIndex=x===b?0:-1});
 im.style.opacity=0;setTimeout(function(){im.src=b.dataset.img;im.alt=b.dataset.alt;im.style.opacity=1},150);
 document.getElementById('loupeCap').textContent=b.dataset.cap;document.getElementById('loupeT').textContent=b.dataset.t;document.getElementById('loupeD').textContent=b.dataset.d}
fr.forEach(function(b,i){b.tabIndex=i?-1:0;b.addEventListener('click',function(){pick(b)});
 b.addEventListener('keydown',function(e){var n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(n){e.preventDefault();var t=fr[(i+n+fr.length)%fr.length];t.focus();pick(t)}})});
var st=$('.bw-step'),k=0,cur=document.getElementById('cur');
function go(n){k=(n+st.length)%st.length;st.forEach(function(s,i){s.hidden=i!==k});cur.textContent=('0'+(k+1)).slice(-2)}
document.getElementById('next').addEventListener('click',function(){go(k+1)});document.getElementById('prev').addEventListener('click',function(){go(k-1)});
$('[data-f]').forEach(function(c){c.addEventListener('click',function(){
 $('[data-f]').forEach(function(x){x.classList.toggle('is-on',x===c);x.setAttribute('aria-pressed',x===c)});
 $('.bw-cell').forEach(function(w){w.classList.toggle('gone',c.dataset.f!=='all'&&!w.classList.contains(c.dataset.f))})})});
})();
