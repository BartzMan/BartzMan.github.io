(function(){
var tabs=[].slice.call(document.querySelectorAll('.tab')),figs=[].slice.call(document.querySelectorAll('.panel figure'));
tabs.forEach(function(t){t.addEventListener('click',function(){var i=+t.dataset.i;tabs.forEach(function(x,j){x.setAttribute('aria-selected',j===i)});figs.forEach(function(f,j){f.classList.toggle('on',j===i)})})});
var chips=[].slice.call(document.querySelectorAll('.chip'));
chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});var f=c.dataset.f;document.querySelector('.slabs').classList.toggle('filtered',f!=='all');document.querySelectorAll('.slab').forEach(function(s){s.classList.toggle('hide',f!=='all'&&s.dataset.g!==f)})})});
var steps=[].slice.call(document.querySelectorAll('.step'));
steps.forEach(function(s){s.querySelector('button').addEventListener('click',function(){steps.forEach(function(x){var o=x===s;x.classList.toggle('open',o);x.querySelector('button').setAttribute('aria-expanded',o)})})});
})();