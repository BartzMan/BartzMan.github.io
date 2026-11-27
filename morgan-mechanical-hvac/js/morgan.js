(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* path lengths for the ink-in drawing animation */
  $$('.draw .part').forEach(function (g) {
    $$('path,ellipse,line,rect', g).forEach(function (el) {
      try { var l = el.getTotalLength ? Math.ceil(el.getTotalLength()) : 800; el.style.setProperty('--len', l + 2); } catch (e) {}
    });
  });

  /* Parts list: balloons, drawing parts and rows stay in sync */
  var rows = $$('#bom > li');
  function pick(i) {
    rows.forEach(function (li) {
      var b = $('button', li), on = b.getAttribute('data-i') === String(i);
      li.classList.toggle('open', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    $$('.parts-fig .part').forEach(function (p) { p.classList.toggle('on', p.getAttribute('data-part') === String(i)); });
    $$('.parts-fig .balloon').forEach(function (p) { p.classList.toggle('on', p.getAttribute('data-i') === String(i)); });
  }
  rows.forEach(function (li) {
    var b = $('button', li);
    b.addEventListener('click', function () { pick(b.getAttribute('data-i')); });
  });
  $$('.parts-fig .balloon').forEach(function (b) {
    var go = function () { pick(b.getAttribute('data-i')); };
    b.addEventListener('click', go);
    b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });
  $$('.parts-fig .part').forEach(function (p) {
    p.addEventListener('click', function () { pick(p.getAttribute('data-part')); });
  });
  pick(1);

  /* Before you call: checklist with gauge */
  var boxes = $$('#checks input');
  var msgs = [
    'Start at the top. Most no-cool calls begin with one of these.',
    'One down. Keep going down the list.',
    'Halfway. Two more to rule out.',
    'Nearly there. One check left.',
    'All four ruled out. Time to hand it to a pro: call or text and describe what you saw.'
  ];
  function checks() {
    var n = boxes.filter(function (b) { return b.checked; }).length;
    $('#check-n').textContent = n;
    $('#gauge-fill').style.setProperty('--p', (n / boxes.length * 100) + '%');
    $('#check-verdict').textContent = msgs[n];
  }
  boxes.forEach(function (b) { b.addEventListener('change', checks); });
  checks();
})();
