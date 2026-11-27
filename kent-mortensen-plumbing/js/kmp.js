(function () {
  'use strict';
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  /* tab sets: rooms + checks */
  function tabs(root) {
    var ts = $$('[role=tab]', root), ps = $$('[role=tabpanel]', root);
    function show(i, focus) {
      ts.forEach(function (t, k) {
        var on = k === i;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        if (ps[k]) ps[k].hidden = !on;
      });
      if (focus) ts[i].focus();
    }
    ts.forEach(function (t, i) {
      t.addEventListener('click', function () { show(i); });
      t.addEventListener('keydown', function (e) {
        var n = ts.length, k = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') k = (i + 1) % n;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') k = (i - 1 + n) % n;
        if (k !== null) { e.preventDefault(); show(k, true); }
      });
    });
  }
  $$('[data-tabs],[data-steps]').forEach(tabs);

  /* gallery filter */
  var chips = $$('.kmp-chips button'), figs = $$('.kmp-mosaic figure');
  chips.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-f');
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); });
      figs.forEach(function (g) {
        g.classList.toggle('kmp-off', !(f === 'all' || g.getAttribute('data-c') === f));
      });
    });
  });
})();
