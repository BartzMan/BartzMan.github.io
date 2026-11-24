(function(){
  function tabs(sel,panels,key,onPick){
    var b=[].slice.call(document.querySelectorAll(sel)),p=[].slice.call(document.querySelectorAll(panels));
    function pick(i){b.forEach(function(x,k){x.setAttribute('aria-selected',k===i)});p.forEach(function(x,k){x.hidden=k!==i});if(onPick)onPick(i,b);}
    b.forEach(function(x,i){x.addEventListener('click',function(){pick(i)})});
    if(b.length)pick(0);
  }
  tabs('.nodes [role=tab]','.flow-card [data-n]');
  var bat=document.querySelector('.battery'),pct=document.querySelector('.bat-pct'),lv=[25,50,75,100];
  tabs('.levels [role=tab]','.lv',null,function(i,b){
    b.forEach(function(x,k){x.classList.toggle('on',k<=i)});
    if(bat){bat.style.setProperty('--lvl',lv[i]);pct.textContent=lv[i]+'%';}
  });
})();
