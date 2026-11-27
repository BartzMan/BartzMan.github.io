(function(){
  var st=[].slice.call(document.querySelectorAll('.st')),sp=[].slice.call(document.querySelectorAll('.sp')),sd=[].slice.call(document.querySelectorAll('.sd'));
  function pick(i){st.forEach(function(b,k){b.setAttribute('aria-selected',k===i)});sp.forEach(function(p,k){p.classList.toggle('on',k===i)});sd.forEach(function(p,k){p.classList.toggle('on',k===i)})}
  st.forEach(function(b,i){b.addEventListener('click',function(){pick(i)});b.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();var n=(i+(e.key==='ArrowDown'?1:-1)+st.length)%st.length;pick(n);st[n].focus()}})});
  if(st.length)pick(0);
  var chips=[].slice.call(document.querySelectorAll('.chip')),figs=[].slice.call(document.querySelectorAll('.tallgrid figure'));
  chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});figs.forEach(function(g){g.classList.toggle('off',c.dataset.f!=='all'&&g.dataset.t!==c.dataset.f)})})});
})();
