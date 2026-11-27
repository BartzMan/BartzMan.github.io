(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var items=$$('.item'),ans=[];var C=2*Math.PI*40;
function upd(){var n=0,sp=0;ans.forEach(function(a){if(a){n++;if(a==='s')sp++}});var r=$('.verdict .ring');r.style.strokeDasharray=C;r.style.strokeDashoffset=C*(1-n/items.length);
 var t=$('#vtext'),b=$('#vbtn');b.hidden=true;
 if(n<items.length){t.innerHTML='<b>'+n+' of '+items.length+' checked.</b> Answer each one from the ground, then read the result.'}
 else if(sp===0){t.innerHTML='<b>All clear from the ground.</b> A look like this after each season is still worth doing.'}
 else{t.innerHTML='<b>You spotted '+sp+(sp>1?' things':' thing')+'.</b> Take photos from the ground and call a roofer. Please don’t climb up to look closer.';b.hidden=false}
 $('.verdict .tick').style.opacity=(n===items.length&&sp===0)?1:0}
items.forEach(function(it,i){ans[i]=null;$$('button',it).forEach(function(b){b.addEventListener('click',function(){var v=b.dataset.v;ans[i]=v;$$('button',it).forEach(function(x){x.setAttribute('aria-pressed',x===b)});upd()})})});
upd();
// plates filter
var ch=$$('.chips button'),fg=$$('.pl figure');
ch.forEach(function(b){b.addEventListener('click',function(){ch.forEach(function(x){x.setAttribute('aria-pressed',x===b)});var f=b.dataset.f;fg.forEach(function(g){g.hidden=!(f==='all'||g.dataset.t===f)})})});
})();
