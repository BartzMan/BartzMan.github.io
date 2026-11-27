(function(){
  var C=window.CLK||{svc:[],steps:[]};
  /* hero clock: set hands to the visitor's time */
  var d=new Date(),m=d.getMinutes(),s=d.getSeconds(),h=(d.getHours()%12)+m/60;
  var set=function(sel,deg){var e=document.querySelector(sel);if(e)e.style.transform='rotate('+deg+'deg)';};
  set('.hand-h',h*30);set('.hand-m',m*6+s/10);
  var hs=document.querySelector('.hand-s');if(hs)hs.style.animationDelay='-'+s+'s';
  /* service dial */
  var btn=[].slice.call(document.querySelectorAll('.hr')),hand=document.getElementById('dialHand'),card=document.getElementById('hourCard'),img=document.getElementById('hourImg'),sv=document.getElementById('hourSvg');
  function show(i){var s=C.svc[i];btn.forEach(function(b,k){b.classList.toggle('is-on',k===i);b.setAttribute('aria-pressed',k===i?'true':'false');});
    hand.style.setProperty('--a',(i*72)+'deg');
    document.getElementById('hourR').textContent='Hour '+s.r;document.getElementById('hourN').textContent=s.n;document.getElementById('hourD').textContent=s.d;
    if(s.img){img.hidden=false;sv.hidden=true;img.src='images/'+s.img+'.jpg';img.srcset='images/'+s.img+'-720.jpg 720w, images/'+s.img+'.jpg 1600w';img.alt=s.alt;}else{img.hidden=true;sv.hidden=false;}
    card.classList.remove('swap');void card.offsetWidth;card.classList.add('swap');}
  btn.forEach(function(b,i){b.addEventListener('click',function(){show(i);});});
  /* leak guide */
  var at=0,arcs=[].slice.call(document.querySelectorAll('.arc'));
  function step(i){at=Math.max(0,Math.min(C.steps.length-1,i));
    arcs.forEach(function(a,k){a.classList.toggle('on',k<at);a.classList.toggle('now',k===at);});
    document.getElementById('ringN').textContent=at+1;document.getElementById('leakNo').textContent='Step '+(at+1)+' of 5';
    document.getElementById('leakT').textContent=C.steps[at][0];document.getElementById('leakD').textContent=C.steps[at][1];
    document.getElementById('leakNext').textContent=at===C.steps.length-1?'Start again':'Next step →';}
  document.getElementById('leakNext').addEventListener('click',function(){step(at===C.steps.length-1?0:at+1);});
  document.getElementById('leakPrev').addEventListener('click',function(){step(at-1);});
  arcs.forEach(function(a,i){a.style.cursor='pointer';a.addEventListener('click',function(){step(i);});});
  step(0);
})();
