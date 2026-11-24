(function(){'use strict';
var list=document.querySelector('[data-ride] [role=tablist]');
if(list){var tabs=[].slice.call(list.querySelectorAll('[role=tab]'));
function pick(t,f){tabs.forEach(function(b){var on=b===t;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;document.getElementById(b.getAttribute('aria-controls')).hidden=!on;});list.style.setProperty('--rcc',getComputedStyle(t).getPropertyValue('--rc'));if(f)t.focus()}
tabs.forEach(function(t,i){t.addEventListener('click',function(){pick(t)});t.addEventListener('keydown',function(e){var n=null;if(e.key==='ArrowRight'||e.key==='ArrowDown')n=tabs[(i+1)%tabs.length];if(e.key==='ArrowLeft'||e.key==='ArrowUp')n=tabs[(i-1+tabs.length)%tabs.length];if(n){e.preventDefault();pick(n,true)}})});}
document.querySelectorAll('.ex-hot').forEach(function(a){a.addEventListener('click',function(){var t=document.querySelector(a.getAttribute('href'));if(t){t.classList.add('ping');setTimeout(function(){t.classList.remove('ping')},1800)}})});
var chips=document.querySelectorAll('.ex-chips button'),figs=document.querySelectorAll('.ex-mosaic figure'),m=document.querySelector('.ex-mosaic');
chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){var on=x===c;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});var f=c.getAttribute('data-f');m.classList.toggle('flt',f!=='all');figs.forEach(function(g){g.hidden=!(f==='all'||g.getAttribute('data-c')===f)})})});
})();