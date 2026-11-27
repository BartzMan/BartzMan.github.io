(function () {
  'use strict';
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* hero dial sweeps from Stormy to Fair */
  var hn = document.querySelector('#fwd-hero .fw-needle');
  if (hn) { if (reduce) hn.style.setProperty('--deg', '45deg'); else setTimeout(function () { hn.style.setProperty('--deg', '45deg'); }, 500); }
  var sn = document.querySelector('#fwd-sheet .fw-needle'); if (sn) sn.style.setProperty('--deg', '45deg');

  /* barometer service picker */
  $$('[data-baro]').forEach(function (root) {
    var ts = $$('[role=tab]', root), ps = $$('[role=tabpanel]', root), needle = root.querySelector('.fw-needle');
    function show(i, focus) {
      ts.forEach(function (t, k) {
        var on = k === i; t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1; ps[k].hidden = !on;
      });
      if (needle) needle.style.setProperty('--deg', ts[i].getAttribute('data-deg') + 'deg');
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
  });

  /* after-storm checklist drives a mini gauge */
  $$('[data-check]').forEach(function (root) {
    var boxes = $$('input', root), n = root.querySelector('[data-count]'), needle = root.querySelector('.fw-mini-n');
    function upd() {
      var c = boxes.filter(function (b) { return b.checked; }).length;
      n.textContent = c;
      needle.style.setProperty('--deg', (-90 + c * (180 / boxes.length)) + 'deg');
    }
    boxes.forEach(function (b) { b.addEventListener('change', upd); });
  });

  /* gallery filter */
  var chips = $$('.fw-chips button'), figs = $$('.fw-mos figure');
  chips.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-f');
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); });
      figs.forEach(function (g) { g.classList.toggle('fw-off', !(f === 'all' || g.getAttribute('data-c') === f)); });
    });
  });
})();
