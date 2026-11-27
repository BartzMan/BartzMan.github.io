(function(){var D=window.EJ,$=function(s){return document.querySelector(s)};
var tabs=[].slice.call(document.querySelectorAll('.tool')),imgs=[].slice.call(document.querySelectorAll('.det img'));
tabs.forEach(function(t,i){t.addEventListener('click',function(){tabs.forEach(function(x,j){x.setAttribute('aria-selected',j===i)});imgs.forEach(function(m,j){m.classList.toggle('on',j===i)});$('#tt').textContent=D.tools[i].t;$('#tp').textContent=D.tools[i].p;$('#cap').textContent=D.tools[i].c})});
var ds=[].slice.call(document.querySelectorAll('.dots button'));
function step(i){ds.forEach(function(d,j){d.setAttribute('aria-pressed',j===i)});$('#sn').textContent=i+1;$('#sh').textContent=D.steps[i].h;$('#sp').textContent=D.steps[i].p}
ds.forEach(function(d,i){d.addEventListener('click',function(){step(i)})});step(0);
})();