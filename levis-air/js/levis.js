(function(){
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  // hero weather vane points at the section in view (or at a hovered service card)
  var arrow=$('#arrow'),read=$('#vread'),secs=$$('[data-vane]'),turn=0,last=0,hold=false;
  function aim(a,name){
    var d=((a-last)%360+540)%360-180;turn+=d;last=a; // always take the short way round
    arrow.style.transform='rotate('+turn+'deg)';read.textContent='POINTING '+name;
  }
  function pick(){
    if(hold)return;
    var mid=innerHeight*.45,best=null;
    secs.forEach(function(s){var r=s.getBoundingClientRect();if(r.top<=mid&&r.bottom>mid)best=s});
    if(best)aim(+best.dataset.vane,best.dataset.name);else if(scrollY<200)aim(0,'000° · SERVICES');
  }
  addEventListener('scroll',pick,{passive:true});pick();
  // service cards: the card's bearing shows on the hero vane readout
  $$('.card').forEach(function(c){
    var b=c.querySelector('.mv'),t=c.querySelector('h3').textContent;
    function on(){var a=parseInt(b.style.getPropertyValue('--b'),10)||0;hold=true;aim(a,('00'+a).slice(-3)+'° · '+t.toUpperCase())}
    function off(){hold=false;pick()}
    c.addEventListener('mouseenter',on);c.addEventListener('mouseleave',off);
    c.addEventListener('touchstart',on,{passive:true});c.addEventListener('focusin',on);c.addEventListener('focusout',off);
  });
  // seasons dial
  var pics=[['images/horizon','1600','Green field under a clear spring sky','SPRING · ILLUSTRATIVE STOCK'],
            ['images/farm-road','1600','Dirt road through green summer fields','SUMMER · ILLUSTRATIVE STOCK'],
            ['images/autumn','1800','Neighbourhood with autumn trees seen from above','FALL · ILLUSTRATIVE STOCK'],
            ['images/night','1600','House with lit windows under a starry winter sky','WINTER · ILLUSTRATIVE STOCK']];
  var needle=$('#sneedle'),nturn=90,nlast=90;
  $$('.db').forEach(function(b){b.addEventListener('click',function(){
    var i=+b.dataset.s,a=+b.dataset.b;
    $$('.db').forEach(function(x){x.setAttribute('aria-selected',String(x===b))});
    $$('.st').forEach(function(p){p.classList.toggle('on',+p.dataset.s===i)});
    var d=((a-nlast)%360+540)%360-180;nturn+=d;nlast=a;needle.style.transform='rotate('+nturn+'deg)';
    var im=$('#spic');im.srcset=pics[i][0]+'-720.jpg 720w, '+pics[i][0]+'.jpg '+pics[i][1]+'w';im.src=pics[i][0]+'.jpg';im.alt=pics[i][2];$('#spcap').textContent=pics[i][3];
  })});
  // gallery filter
  var grid=$('.grid');
  $$('.chips button').forEach(function(b){b.addEventListener('click',function(){
    $$('.chips button').forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});
    grid.classList.toggle('filtered',b.dataset.f!=='all');
    $$('.grid figure').forEach(function(f){f.hidden=!(b.dataset.f==='all'||f.dataset.k===b.dataset.f)});
  })});
})();
