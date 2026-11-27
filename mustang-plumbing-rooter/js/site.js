(function(){
var D=window.MP,$=function(s){return document.querySelector(s)};
var tabs=[].slice.call(document.querySelectorAll('.stop')),imgs=[].slice.call(document.querySelectorAll('.show img'));
function stop(i){tabs.forEach(function(t,j){t.setAttribute('aria-selected',j===i)});imgs.forEach(function(m,j){m.classList.toggle('on',j===i)});
$('#num').textContent='0'+(i+1);$('#stt').textContent=D.stops[i].t;$('#stp').textContent=D.stops[i].p;$('#cap').textContent=D.stops[i].c}
tabs.forEach(function(t,i){t.addEventListener('click',function(){stop(i)})});
var chips=[].slice.call(document.querySelectorAll('.chip')),cur=0;
function pick(i){cur=i;chips.forEach(function(c,j){c.setAttribute('aria-pressed',j===i)});var p=D.picks[i];$('#ah').textContent=p.h;$('#al').innerHTML=p.l;$('#an').textContent=p.n}
chips.forEach(function(c,i){c.addEventListener('click',function(){pick(i)})});pick(0);
$('#ago').addEventListener('click',function(){stop(D.picks[cur].s);$('#services').scrollIntoView({behavior:'smooth'})});
/* galloping trail */
var tr=$('.trail'),svg=tr.querySelector('svg'),pT=svg.querySelector('.tr'),pD=svg.querySelector('.dr'),hs=tr.querySelector('.horse'),len=1,hw=76;
function build(){var H=document.documentElement.scrollHeight,W=window.innerWidth,lane=W>900?[8,Math.min(60,W*.045)]:[2,Math.max(14,W*.04)];
tr.style.height=H+'px';svg.setAttribute('width',W);svg.setAttribute('height',H);hw=hs.offsetWidth;
var d='M'+lane[1]+' 0',y=0,left=false,step=Math.max(260,H/14);
while(y<H){var ny=y+step,x=left?lane[1]:lane[0];d+=' C'+(left?lane[0]:lane[1])+' '+(y+step*.5)+' '+x+' '+(y+step*.5)+' '+x+' '+ny;y=ny;left=!left}
pT.setAttribute('d',d);pD.setAttribute('d',d);len=pD.getTotalLength();pD.style.strokeDasharray=len;upd()}
function upd(){var H=document.documentElement.scrollHeight,vh=window.innerHeight,p=Math.min(1,Math.max(0,window.scrollY/Math.max(1,H-vh))),L=p*len,a=pD.getPointAtLength(L),b=pD.getPointAtLength(Math.min(len,L+6)),dir=(b.x>=a.x)?1:-1;
pD.style.strokeDashoffset=len-L;var x=Math.max(0,Math.min(window.innerWidth-hw,a.x-hw/2));hs.style.transform='translate('+x+'px,'+(a.y-hs.offsetHeight*.7)+'px) scaleX('+dir+')'}
window.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',build);window.addEventListener('load',build);build();
})();