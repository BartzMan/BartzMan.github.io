(function(){
 [].forEach.call(document.querySelectorAll('.pn button'),function(b){b.addEventListener('click',function(){var c=b.parentNode,o=c.classList.contains('open');[].forEach.call(document.querySelectorAll('.pn'),function(x){x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded','false')});if(!o){c.classList.add('open');b.setAttribute('aria-expanded','true')}})});
 var chips=[].slice.call(document.querySelectorAll('.chip')),figs=[].slice.call(document.querySelectorAll('.mos figure'));
 chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});var f=c.dataset.f;figs.forEach(function(g){g.classList.toggle('hide',f!=='all'&&g.dataset.t.indexOf(f)<0)})})});
})();
