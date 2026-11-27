(function () {
  'use strict';
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  /* service rows: one open at a time */
  $$('[data-rows]').forEach(function (root) {
    var rows = $$('.vr-row', root);
    rows.forEach(function (row) {
      var b = row.querySelector('.vr-row-b');
      b.addEventListener('click', function () {
        var open = row.classList.contains('is-open');
        rows.forEach(function (r) { r.classList.remove('is-open'); r.querySelector('.vr-row-b').setAttribute('aria-expanded', 'false'); });
        if (!open) { row.classList.add('is-open'); b.setAttribute('aria-expanded', 'true'); }
      });
    });
  });

  /* storm prep tabs */
  $$('[data-prep]').forEach(function (root) {
    var ts = $$('[role=tab]', root), ps = $$('[role=tabpanel]', root);
    function show(i, focus) {
      ts.forEach(function (t, k) { var on = k === i; t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1; ps[k].hidden = !on; });
      if (focus) ts[i].focus();
    }
    ts.forEach(function (t, i) {
      t.addEventListener('click', function () { show(i); });
      t.addEventListener('keydown', function (e) {
        var n = ts.length, k = null;
        if (e.key === 'ArrowRight') k = (i + 1) % n;
        if (e.key === 'ArrowLeft') k = (i - 1 + n) % n;
        if (k !== null) { e.preventDefault(); show(k, true); }
      });
    });
  });

  /* gallery filter */
  var chips = $$('.vr-chips button'), figs = $$('.vr-mos figure');
  chips.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-f');
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); });
      figs.forEach(function (g) { g.classList.toggle('vr-off', !(f === 'all' || g.getAttribute('data-c') === f)); });
    });
  });
})();
