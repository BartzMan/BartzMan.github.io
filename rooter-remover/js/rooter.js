(function(){
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function leaf(x,y,rot,sz){return '<path d="M0 0C'+sz*.5+' '+-sz*.7+' '+sz*1.3+' '+-sz*.5+' '+sz*1.6+' 0C'+sz*1.2+' '+sz*.6+' '+sz*.4+' '+sz*.6+' 0 0Z" fill="#4fc27d" stroke="#3d7122" stroke-width="1.2" transform="translate('+x+' '+y+') rotate('+rot+')"/>'}
function scene(svg,W,H,mode,seed,bg,anim){
 var r=rng(seed),s='',cy=H*.64,ph=H*.09,j=[W*.3,W*.7];
 svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.setAttribute('preserveAspectRatio',(window.innerWidth<700&&anim)?'xMinYMax slice':'xMidYMax slice');
 if(bg)s+='<rect width="'+W+'" height="'+H+'" fill="#1d130d"/>';
 for(var i=0;i<140;i++)s+='<ellipse cx="'+(r()*W).toFixed(0)+'" cy="'+(r()*H).toFixed(0)+'" rx="'+(2+r()*5).toFixed(1)+'" ry="'+(1+r()*3).toFixed(1)+'" fill="#4a2f1d" opacity="'+(.25+r()*.4).toFixed(2)+'"/>';
 s+='<rect x="-10" y="'+(cy-ph)+'" width="'+(W+20)+'" height="'+(2*ph)+'" fill="#0e1a1c"/>';
 if(mode==='clear'){for(var k=0;k<4;k++){var yy=cy-ph*.55+k*ph*.37;s+='<path d="M0 '+yy+' C'+W*.2+' '+(yy-8)+' '+W*.4+' '+(yy+8)+' '+W*.6+' '+yy+' S'+W*.9+' '+(yy-6)+' '+W+' '+yy+'" fill="none" stroke="#4fc27d" stroke-width="3" opacity=".75" stroke-linecap="round" stroke-dasharray="40 24"/>'}}
 var G=anim?' class="g" pathLength="1"':'';
 j.forEach(function(jx,n){
  var tx=jx+(n?-90:-110);
  if(mode==='root'){
   var main='M'+tx+' -10 C'+(tx+60)+' '+H*.2+' '+(jx-80)+' '+H*.3+' '+(jx-10)+' '+(cy-ph-8);
   s+='<path'+G+' d="'+main+'" fill="none" stroke="#4a2f1d" stroke-width="'+(anim?30:16)+'" stroke-linecap="round"/><path'+G+' d="'+main+'" fill="none" stroke="#7a4e2c" stroke-width="'+(anim?13:7)+'" stroke-linecap="round"/>';
   for(var b=0;b<7;b++){var bx=tx+r()*80-20,by=H*(.05+r()*.3),ex=bx+(r()-.5)*260,ey=by+60+r()*120;
    s+='<path'+G+' d="M'+bx+' '+by+' Q'+(bx+(r()-.5)*120)+' '+(by+40)+' '+ex+' '+ey+'" fill="none" stroke="#5e3a22" stroke-width="'+((2+r()*3)*(anim?2:1)).toFixed(1)+'" stroke-linecap="round"/>';
    if(b%2==0)s+=leaf(bx,by,-30-r()*60,10+r()*8)}
   for(var f=0;f<46;f++){var fy=cy-ph+10+r()*(2*ph-20),len=60+r()*H*.5,dir=n?(r()<.5?1:-1):1,x2=jx+dir*len;
    s+='<path'+G+' d="M'+jx+' '+fy+' Q'+(jx+dir*len*.5)+' '+(fy+(r()-.5)*70)+' '+x2+' '+(fy+(r()-.5)*40)+'" fill="none" stroke="#8a5a33" stroke-width="'+(.8+r()*1.6).toFixed(1)+'" opacity=".9" stroke-linecap="round"/>'}
   s+='<ellipse cx="'+jx+'" cy="'+cy+'" rx="34" ry="'+(ph-6)+'" fill="#5a3820"/>';
  }else{
   var stub='M'+(jx-70)+' -10 C'+(jx-40)+' '+H*.12+' '+(jx-60)+' '+H*.2+' '+(jx-52)+' '+H*.3;
   s+='<path d="'+stub+'" fill="none" stroke="#4a2f1d" stroke-width="16" stroke-linecap="round"/><path d="'+stub+'" fill="none" stroke="#7a4e2c" stroke-width="7" stroke-linecap="round"/><circle cx="'+(jx-52)+'" cy="'+H*.3+'" r="9" fill="#e6d3a8" stroke="#4a2f1d" stroke-width="3"/>';
   s+='<path d="M'+(jx-10)+' '+(cy-ph-8)+' q4 -26 -2 -44" fill="none" stroke="#3d7122" stroke-width="4" stroke-linecap="round"/>'+leaf(jx-12,cy-ph-52,-120,16)+leaf(jx-10,cy-ph-34,-20,13);
  }
  s+='<rect x="'+(jx-20)+'" y="'+(cy-ph-14)+'" width="40" height="'+(2*ph+28)+'" rx="5" fill="#aab3b8" stroke="#6f787d" stroke-width="3"/><rect x="'+(jx-12)+'" y="'+(cy-ph-14)+'" width="6" height="'+(2*ph+28)+'" fill="#d4dade" opacity=".55"/>';
 });
 s+='<g fill="none" stroke="#9aa3a8" stroke-width="12"><path d="M-10 '+(cy-ph-6)+'H'+(W+10)+'M-10 '+(cy+ph+6)+'H'+(W+10)+'"/></g>';
 svg.innerHTML=s;
}
var hero=document.getElementById('hero-scene');if(hero)scene(hero,1600,520,'root',7,false,true);
var a=document.getElementById('wipe-root'),b=document.getElementById('wipe-clear');if(a&&b){scene(a,1000,420,'root',11,true,false);scene(b,1000,420,'clear',11,true,false);
 var w=document.querySelector('.wipe'),inp=document.getElementById('wipe-in');
 function set(){w.style.setProperty('--w',inp.value+'%')}inp.addEventListener('input',set);set()}
var c=[].slice.call(document.querySelectorAll('.chip')),f=[].slice.call(document.querySelectorAll('.gal figure'));
c.forEach(function(x){x.addEventListener('click',function(){c.forEach(function(y){y.setAttribute('aria-pressed',y===x)});var k=x.dataset.f;f.forEach(function(g){g.hidden=!(k==='all'||g.dataset.t===k)})})});
})();
