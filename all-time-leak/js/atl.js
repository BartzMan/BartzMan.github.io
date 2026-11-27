(function () {
  'use strict';
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  /* house clue map */
  $$('[data-clues]').forEach(function (root) {
    var hots = $$('.atl-hot', root), clues = $$('.atl-clue', root), cn = root.querySelector('[data-cn]'), cur = 0;
    function show(i) {
      cur = (i + clues.length) % clues.length;
      clues.forEach(function (c, k) { c.hidden = k !== cur; });
      hots.forEach(function (h, k) { h.setAttribute('aria-pressed', k === cur ? 'true' : 'false'); });
      cn.textContent = cur + 1;
    }
    hots.forEach(function (h, i) { h.addEventListener('click', function () { show(i); }); });
    root.querySelector('[data-prev]').addEventListener('click', function () { show(cur - 1); });
    root.querySelector('[data-next]').addEventListener('click', function () { show(cur + 1); });
    show(0);
  });

  /* gallery filter */
  var chips = $$('.atl-chips button'), figs = $$('.atl-mos figure');
  chips.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-f');
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); });
      figs.forEach(function (g) { g.classList.toggle('atl-off', !(f === 'all' || g.getAttribute('data-c') === f)); });
    });
  });
})();
