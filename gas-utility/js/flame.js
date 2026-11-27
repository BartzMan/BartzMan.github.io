(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var strips=$$('.strip'),pk=$$('.picker button'),mq=window.matchMedia('(max-width:900px)');
function on(i,scroll){strips.forEach(function(s,k){s.classList.toggle('on',k===i);s.setAttribute('aria-expanded',k===i)});
 if(scroll){var s=strips[i];s.classList.remove('hit');void s.offsetWidth;s.classList.add('hit');var r=$('.strips').getBoundingClientRect();if(r.top<70||r.bottom>innerHeight){window.scrollTo({top:scrollY+r.top-100,behavior:'smooth'})}}}
strips.forEach(function(s,i){s.addEventListener('click',function(){on(i)});s.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();on(i)}});});
pk.forEach(function(b){b.addEventListener('click',function(){pk.forEach(function(x){x.setAttribute('aria-pressed',x===b)});on(+b.dataset.s,true)})});
on(0);
// meter steps
var D=window.GAS,st=$$('.steps button'),cur=0,od=$('#odo');
function step(i){cur=(i+st.length)%st.length;st.forEach(function(b,k){b.setAttribute('aria-selected',k===cur)});var d=D[cur];
 $('#sp').innerHTML='<h3>'+d.h+'</h3>'+d.p.map(function(t){return '<p>'+t+'</p>'}).join('');
 od.innerHTML=d.o.split('').map(function(c,k){var cl='';if(k>=5)cl='fr';if(d.chg&&k===d.chg)cl+=' chg';return '<span class="'+cl+'">'+c+'</span>'}).join('')}
st.forEach(function(b,i){b.addEventListener('click',function(){step(i)})});
$('#snext').addEventListener('click',function(){step(cur+1)});$('#sprev').addEventListener('click',function(){step(cur-1)});step(0);
})();
