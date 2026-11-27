(function(){
  function tabs(root, tabSel, panelSel, onChange){
    var t=[].slice.call(root.querySelectorAll(tabSel)), p=[].slice.call(root.querySelectorAll(panelSel));
    function go(i,focus){
      t.forEach(function(b,k){b.setAttribute('aria-selected',k===i?'true':'false');b.tabIndex=k===i?0:-1;});
      p.forEach(function(x,k){if(k===i)x.setAttribute('data-on','');else x.removeAttribute('data-on');});
      if(focus)t[i].focus(); if(onChange)onChange(i);
      if(focus&&window.innerWidth<=1000)t[i].scrollIntoView({block:'nearest',inline:'center'});
    }
    t.forEach(function(b,i){
      b.addEventListener('click',function(){go(i,false)});
      b.addEventListener('keydown',function(e){
        var n=i; if(e.key==='ArrowRight'||e.key==='ArrowDown')n=(i+1)%t.length; else if(e.key==='ArrowLeft'||e.key==='ArrowUp')n=(i+t.length-1)%t.length; else return;
        e.preventDefault(); go(n,true);
      });
    });
  }
  var a=document.querySelector('[data-tabs]'); if(a)tabs(a,'[role=tab]','[role=tabpanel]');
  var s=document.querySelector('[data-steps]'); if(s)tabs(s,'[role=tab]','[role=tabpanel]',function(i){var c=document.getElementById('stepcount');if(c)c.textContent=(i+1)+'/4';});
  var f=document.querySelector('[data-filter]'), reel=document.querySelector('[data-reel]');
  if(f&&reel){
    f.addEventListener('click',function(e){
      var b=e.target.closest('button'); if(!b)return; var k=b.getAttribute('data-f');
      [].forEach.call(f.querySelectorAll('button'),function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
      [].forEach.call(reel.querySelectorAll('figure'),function(fig){fig.hidden=!(k==='all'||fig.getAttribute('data-cat')===k)});
    });
  }
})();
