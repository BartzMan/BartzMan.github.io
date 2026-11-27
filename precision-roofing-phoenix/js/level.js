(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* plumb line fills as you scroll through the services */
  var pl = $('.plumb');
  function plumb() {
    if (!pl) return;
    var r = pl.getBoundingClientRect(), h = window.innerHeight;
    var p = (h * 0.6 - r.top) / r.height;
    pl.style.setProperty('--p', Math.max(0, Math.min(1, p)).toFixed(3));
  }
  window.addEventListener('scroll', plumb, { passive: true });
  window.addEventListener('resize', plumb);
  plumb();

  /* level checks */
  var rows = $$('.vrow');
  function tally() {
    var n = rows.filter(function (r) { return r.getAttribute('aria-pressed') === 'true'; }).length;
    $('#lv-n').textContent = n;
    $('#lv-msg').textContent = n === 4 ? 'All four look level from the ground. A quick inspection can confirm what you cannot see.' : (n === 0 ? 'Tap each check once you have looked. The bubble settles when it looks fine.' : 'Keep going. Anything that looks off is worth a call.');
  }
  rows.forEach(function (r) {
    r.addEventListener('click', function () {
      r.setAttribute('aria-pressed', r.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
      tally();
    });
  });
  tally();

  /* gallery filter */
  var chips = $$('.chips button');
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      var f = c.getAttribute('data-f');
      chips.forEach(function (x) { x.setAttribute('aria-pressed', x === c ? 'true' : 'false'); });
      $$('#gal figure').forEach(function (fg) { fg.hidden = !(f === 'all' || fg.getAttribute('data-cat') === f); });
    });
  });
})();
