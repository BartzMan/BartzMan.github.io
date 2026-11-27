(function(){
 var tabs=[].slice.call(document.querySelectorAll('.tab')),panels=[].slice.call(document.querySelectorAll('.panel'));
 function pick(i){tabs.forEach(function(t,k){t.setAttribute('aria-selected',k===i);t.tabIndex=k===i?0:-1});panels.forEach(function(p,k){p.classList.toggle('on',k===i)})}
 tabs.forEach(function(t,i){t.addEventListener('click',function(){pick(i)});t.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key==='ArrowRight'){pick((i+1)%tabs.length);tabs[(i+1)%tabs.length].focus()}if(e.key==='ArrowUp'||e.key==='ArrowLeft'){var j=(i+tabs.length-1)%tabs.length;pick(j);tabs[j].focus()}})});
 [].slice.call(document.querySelectorAll('.step button')).forEach(function(b){b.addEventListener('click',function(){var s=b.parentNode,o=s.classList.contains('open');[].forEach.call(document.querySelectorAll('.step'),function(x){x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded','false')});if(!o){s.classList.add('open');b.setAttribute('aria-expanded','true')}})});
 var chips=[].slice.call(document.querySelectorAll('.chip')),figs=[].slice.call(document.querySelectorAll('.mosaic figure'));
 chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});var f=c.dataset.f;figs.forEach(function(g){g.classList.toggle('hide',f!=='all'&&g.dataset.t.indexOf(f)<0)})})});
})();
