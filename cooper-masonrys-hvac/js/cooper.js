(function () {
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var st = $$('#cm-stones .cm-stone');
  function show(i) {
    st.forEach(function (t, k) {
      t.setAttribute('aria-selected', k === i ? 'true' : 'false'); t.tabIndex = k === i ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = k !== i;
    });
  }
  st.forEach(function (b, i) {
    b.addEventListener('click', function () { show(i); });
    b.addEventListener('keydown', function (e) {
      var d = 0, n = st.length;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') d = 1; else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') d = -1;
      if (d) { e.preventDefault(); var j = (i + d + n) % n; show(j); st[j].focus(); }
    });
  });
  var laid = {};
  $$('.cm-cbtn').forEach(function (b, i) {
    b.addEventListener('click', function () {
      var open = b.getAttribute('aria-expanded') === 'true';
      b.setAttribute('aria-expanded', open ? 'false' : 'true');
      document.getElementById(b.getAttribute('aria-controls')).hidden = open;
      if (!open) { laid[i] = true; b.parentNode.classList.add('cm-laid'); }
      $('#cm-n').textContent = Object.keys(laid).length;
    });
  });
})();
