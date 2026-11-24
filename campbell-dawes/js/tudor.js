(function(){
var S=window.TW_SERVICES,t=document.getElementById('d-t'),p=document.getElementById('d-p');
var ctl=document.querySelectorAll('.tw-spot,.tw-pick button');
function sel(i){t.textContent=S[i][0];p.textContent=S[i][1];ctl.forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-i')==i?'true':'false')})}
ctl.forEach(function(b){b.addEventListener('click',function(){sel(+b.getAttribute('data-i'))})});
var st=document.querySelectorAll('.tw-step');
st.forEach(function(s){var b=s.querySelector('button');b.addEventListener('click',function(){var o=s.classList.contains('open');
st.forEach(function(x){x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded','false')});
if(!o){s.classList.add('open');b.setAttribute('aria-expanded','true')}})});
var ch=document.querySelectorAll('.tw-chips button'),fg=document.querySelectorAll('.tw-gal figure');
ch.forEach(function(c){c.addEventListener('click',function(){ch.forEach(function(o){o.setAttribute('aria-pressed',o===c?'true':'false')});
var f=c.getAttribute('data-f');fg.forEach(function(g){g.classList.toggle('hide',f!=='all'&&g.getAttribute('data-k')!==f)})})});
})();
