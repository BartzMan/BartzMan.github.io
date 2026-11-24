(function(){
var ds=document.querySelectorAll('.drawer');
ds.forEach(function(d){var b=d.querySelector('button');b.addEventListener('click',function(){
var open=d.classList.contains('open');
ds.forEach(function(x){x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded','false')});
if(!open){d.classList.add('open');b.setAttribute('aria-expanded','true')}
})});
var tabs=document.querySelectorAll('.tabs [role=tab]');
tabs.forEach(function(t){t.addEventListener('click',function(){
tabs.forEach(function(o){o.setAttribute('aria-selected',o===t?'true':'false');document.getElementById(o.getAttribute('aria-controls')).hidden=o!==t})
})});
var chips=document.querySelectorAll('.chips button'),figs=document.querySelectorAll('.gal figure');
chips.forEach(function(c){c.addEventListener('click',function(){
chips.forEach(function(o){o.setAttribute('aria-pressed',o===c?'true':'false')});
var f=c.getAttribute('data-f');figs.forEach(function(g){g.classList.toggle('hide',f!=='all'&&g.getAttribute('data-k')!==f)})
})});
})();
