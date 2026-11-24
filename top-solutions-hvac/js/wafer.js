(function(){
var S=window.CR,n=document.getElementById('d-n'),t=document.getElementById('d-t'),p=document.getElementById('d-p');
var ctl=document.querySelectorAll('.cr-die,.cr-pick button');
function sel(i){n.textContent='Die '+(i+1)+' of '+S.length;t.textContent=S[i][0];p.textContent=S[i][1];
ctl.forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-i')==i?'true':'false')});
for(var k=0;k<S.length;k++){var m=document.getElementById('m'+k);if(k===i)m.removeAttribute('hidden');else m.setAttribute('hidden','')}}
ctl.forEach(function(b){b.addEventListener('click',function(){sel(+b.getAttribute('data-i'))})});
var tabs=document.querySelectorAll('.cr-seasons button'),ol=document.getElementById('s-l'),st=document.getElementById('s-t');
function season(k){st.textContent=k+' checks';ol.innerHTML='';window.CRS[k].forEach(function(x){var li=document.createElement('li');li.textContent=x;ol.appendChild(li)});
tabs.forEach(function(b){b.setAttribute('aria-selected',b.getAttribute('data-s')===k?'true':'false')})}
tabs.forEach(function(b){b.addEventListener('click',function(){season(b.getAttribute('data-s'))})});season('Spring');
var ch=document.querySelectorAll('.cr-chips button'),fg=document.querySelectorAll('.cr-gal figure');
ch.forEach(function(c){c.addEventListener('click',function(){ch.forEach(function(o){o.setAttribute('aria-pressed',o===c?'true':'false')});var f=c.getAttribute('data-f');fg.forEach(function(g){g.classList.toggle('hide',f!=='all'&&g.getAttribute('data-k')!==f)})})});
})();
/* polish: season photo swaps with the season tab */
(function(){var ph=document.getElementById('s-ph'),cap=document.getElementById('s-cap');if(!ph)return;
var m={Spring:['stock-livingroom','A bright living room with large windows'],Summer:['stock-condenser','An outdoor air conditioner unit beside ferns'],Fall:['stock-kitchen','An open kitchen with pendant lights'],Winter:['stock-fireplace-room','A living room with a lit fireplace']};
document.querySelectorAll('.cr-seasons button').forEach(function(b){b.addEventListener('click',function(){var k=b.getAttribute('data-s'),v=m[k];if(!v)return;ph.src='images/'+v[0]+'.jpg';ph.srcset='images/'+v[0]+'-720.jpg 720w, images/'+v[0]+'.jpg 1600w';ph.alt=v[1];cap.textContent=k+' · illustrative stock photo'})})})();
