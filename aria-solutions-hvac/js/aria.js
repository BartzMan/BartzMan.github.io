(function(){
var A=window.ARIA,$=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var rn=["I","II","III","IV","V","VI"];
// services
var tabs=$$('.plist button'),imgs=$$('.pview img');
function svc(i){tabs.forEach(function(b,k){b.setAttribute('aria-selected',k===i)});imgs.forEach(function(m,k){m.classList.toggle('off',k!==i)});$('#pv-k').textContent='Movement '+rn[i]+' · '+A.svc[i].t;$('#pv-d').textContent=A.svc[i].d}
tabs.forEach(function(b,i){b.setAttribute('aria-controls','pview');b.addEventListener('click',function(){svc(i)});b.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();var n=(i+1)%tabs.length;tabs[n].focus();svc(n)}if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();var p=(i+tabs.length-1)%tabs.length;tabs[p].focus();svc(p)}})});
svc(0);
// bars
var bs=$$('.stave-steps button'),cur=0;
function bar(i){cur=(i+bs.length)%bs.length;bs.forEach(function(b,k){b.setAttribute('aria-selected',k===cur)});var d=A.bars[cur];$('#barpanel').innerHTML='<h3>'+d.h+'</h3>'+d.p.map(function(t){return '<p>'+t+'</p>'}).join('')+(cur===3?'<p class="final"><a class="btn" href="#contact">Still not right? Get in touch</a></p>':'')}
bs.forEach(function(b,i){b.addEventListener('click',function(){bar(i)})});
$('#bnext').addEventListener('click',function(){bar(cur+1)});$('#bprev').addEventListener('click',function(){bar(cur-1)});bar(0);
// seasons
var st=$$('.tabs button');var ic=document.createElement('div');
function sea(i){st.forEach(function(b,k){b.setAttribute('aria-selected',k===i)});var s=A.seasons[i];var w=s.h.split(' ');var last=w.pop();$('#sv-h').innerHTML=w.join(' ')+' <em>'+last+'</em>';
 $('#sv-l').innerHTML=s.l.map(function(t){return '<li><svg viewBox="0 0 34 24" aria-hidden="true"><path d="M0 6h34M0 12h34M0 18h34" stroke="#f4efe3" opacity=".5"/><ellipse cx="14" cy="16" rx="6" ry="4.6" transform="rotate(-20 14 16)" fill="#8fbdf0"/><path d="M19.5 14V3" stroke="#8fbdf0" stroke-width="2"/></svg><span>'+t+'</span></li>'}).join('')}
st.forEach(function(b,i){b.addEventListener('click',function(){sea(i)})});sea(0);
})();
