(function(){
var tabs=[].slice.call(document.querySelectorAll('.vh-tabs [role=tab]')),panels=[].slice.call(document.querySelectorAll('.vh-panel'));
function sel(i){tabs.forEach(function(t,j){t.setAttribute('aria-selected',j===i);panels[j].classList.toggle('on',j===i)})}
tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(i)});t.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key==='ArrowRight'){sel((i+1)%tabs.length);tabs[(i+1)%tabs.length].focus()}if(e.key==='ArrowUp'||e.key==='ArrowLeft'){var k=(i+tabs.length-1)%tabs.length;sel(k);tabs[k].focus()}})});
var st=[].slice.call(document.querySelectorAll('.vh-step'));
st.forEach(function(s){s.addEventListener('click',function(){st.forEach(function(o){o.setAttribute('aria-expanded',o===s)})})});
})();
