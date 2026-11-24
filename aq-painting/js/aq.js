(function(){
var $=function(s,e){return Array.prototype.slice.call((e||document).querySelectorAll(s))};
var tabs=$('.floor-tabs [role=tab]');
function pick(t){tabs.forEach(function(b){var on=b===t;b.setAttribute('aria-selected',on);var p=document.getElementById(b.getAttribute('aria-controls'));p.hidden=!on;p.classList.toggle('on',on)})}
tabs.forEach(function(t,i){t.addEventListener('click',function(){pick(t)});t.addEventListener('keydown',function(e){var n=e.key==='ArrowDown'||e.key==='ArrowRight'?1:e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:0;if(n){var x=tabs[(i+n+tabs.length)%tabs.length];x.focus();pick(x);e.preventDefault()}})});
$('#rungs button').forEach(function(b){b.addEventListener('click',function(){var open=b.getAttribute('aria-expanded')==='true';$('#rungs button').forEach(function(o){o.setAttribute('aria-expanded','false');document.getElementById(o.getAttribute('aria-controls')).classList.remove('on')});if(!open){b.setAttribute('aria-expanded','true');document.getElementById(b.getAttribute('aria-controls')).classList.add('on')}})});
$('.chips button').forEach(function(b){b.addEventListener('click',function(){$('.chips button').forEach(function(o){o.setAttribute('aria-pressed',o===b)});var f=b.dataset.f;document.querySelector('.wall').classList.toggle('filtered',f!=='all');$('.wall figure').forEach(function(g){g.hidden=!(f==='all'||g.dataset.g===f)})})});
var door=document.getElementById('door'),cn=document.getElementById('cname');
$('.sw button').forEach(function(b){b.addEventListener('click',function(){$('.sw button').forEach(function(o){o.setAttribute('aria-pressed',o===b)});door.setAttribute('fill',getComputedStyle(b).backgroundColor);cn.textContent=b.dataset.n})});
})();