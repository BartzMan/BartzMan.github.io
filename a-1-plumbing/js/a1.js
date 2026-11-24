(function(){
// service tabs
var tabs=[].slice.call(document.querySelectorAll('.fit-tabs button')),cards=[].slice.call(document.querySelectorAll('.fit-card'));
tabs.forEach(function(b){b.addEventListener('click',function(){var i=b.dataset.t;tabs.forEach(function(x){x.setAttribute('aria-selected',x===b)});cards.forEach(function(c){c.hidden=c.dataset.p!==i})})});
// checklist
var S=[["Find the main shut-off","Know where the main water shut-off is before you ever need it. It is often near the water meter or where the line enters the house. Turn the handle clockwise to close it.","images/valves.jpg"],
["Check the meter","Turn off every tap and appliance, then look at the water meter. If the dial or leak indicator keeps moving, water is going somewhere it should not.","images/manifold.jpg"],
["Look under the sinks","Open the cabinets under kitchen and bathroom sinks. Feel the pipes and the cabinet floor for damp, drips or white mineral crust around the joints.","images/ksink.jpg"],
["Look at toilets and ceilings","A toilet that keeps running wastes water quietly. Also look for brown stains or bubbling paint on ceilings below a bathroom. If you see either, shut the water off and call a plumber.","images/bath.jpg"]];
var li=[].slice.call(document.querySelectorAll('#steps li')),h=document.getElementById('s-h'),p=document.getElementById('s-p'),t=document.getElementById('s-tag'),balls=[].slice.call(document.querySelectorAll('.iso .ball'));
li.forEach(function(l,i){l.querySelector('button').addEventListener('click',function(){li.forEach(function(x){x.classList.toggle('on',x===l)});h.textContent=S[i][0];p.textContent=S[i][1];t.textContent='Step '+(i+1)+' of 4';balls.forEach(function(b){b.classList.toggle('on',+b.dataset.s===i)})})});
balls.forEach(function(b){function go(){li[+b.dataset.s].querySelector('button').click()}b.addEventListener('click',go);b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})});
// gallery filter
var chips=[].slice.call(document.querySelectorAll('.chips button')),figs=[].slice.call(document.querySelectorAll('.gal-grid figure'));
chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});document.querySelector('.gal-grid').classList.toggle('filtered',c.dataset.f!=='all');figs.forEach(function(f){f.hidden=!(c.dataset.f==='all'||f.dataset.g===c.dataset.f)})})});
// isometric pipe rail
var rail=document.getElementById('rail');
function draw(){
 if(!rail||getComputedStyle(rail).display==='none')return;
 var H=document.documentElement.scrollHeight;rail.setAttribute('viewBox','0 0 90 '+H);rail.style.height=H+'px';
 var secs=[].slice.call(document.querySelectorAll('.hero,.sec')).map(function(s){return s.getBoundingClientRect().top+scrollY});
 var x=45,d='M45 0 V'+(secs[0]+60),y=secs[0]+60,tees=[];
 secs.slice(1).forEach(function(top,i){var j=top+40;d+=' V'+(j-30);y=j-30;var dir=i%2?-1:1;d+=' l'+(26*dir)+' 15 v0 l'+(-26*dir)+' 15';y+=30;tees.push([top+30,dir]);});
 d+=' V'+H;
 var ns='http://www.w3.org/2000/svg',html='';
 html+='<path d="'+d+'" stroke="#6f1f14" stroke-width="16" opacity=".25" transform="translate(5,5)"/>';
 html+='<path d="'+d+'" stroke="#8a4a25" stroke-width="14"/>';
 html+='<path id="rp" d="'+d+'" stroke="#e2a06b" stroke-width="6" stroke-dasharray="'+H*1.6+'" stroke-dashoffset="'+H*1.6+'"/>';
 tees.forEach(function(t){html+='<rect x="30" y="'+t[0]+'" width="30" height="12" rx="3" fill="#b8693a" stroke="#6f1f14" stroke-width="2"/>'});
 rail.innerHTML=html;upd();
}
function upd(){var rp=document.getElementById('rp');if(!rp)return;var H=document.documentElement.scrollHeight,len=parseFloat(rp.getAttribute('stroke-dasharray')),pr=(scrollY+innerHeight*.7)/H;rp.style.strokeDashoffset=len*(1-Math.min(1,pr*1.05));}
addEventListener('scroll',upd,{passive:true});addEventListener('resize',draw);addEventListener('load',function(){setTimeout(draw,200)});
})();
