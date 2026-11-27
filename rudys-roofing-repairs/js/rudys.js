(function () {
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  // symptom picker
  var msgs = {
    0: 'Missing or curled shingles point to Roof repair: work order No. 01 below.',
    1: 'A stain or drip inside points to Leak inspections: work order No. 02 below.',
    2: 'A worn-out roof points to Roof replacement: work order No. 03 below.',
    3: 'Storm trouble points to Storm damage repair: work order No. 04 below.'
  };
  var chips = $$('.rr-chip');
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      var j = c.getAttribute('data-job');
      chips.forEach(function (x) { x.setAttribute('aria-pressed', x === c ? 'true' : 'false'); });
      $$('.rr-order').forEach(function (o) { o.classList.remove('rr-hit'); });
      var t = document.getElementById('job' + j);
      if (t) { t.classList.add('rr-hit'); t.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      $('#rr-pick').textContent = msgs[j];
    });
  });
  // walk-around
  var boxes = $$('.rr-checks input');
  function upd() {
    var n = boxes.filter(function (b) { return b.checked; }).length;
    $('#rr-cnt').textContent = n;
    $('#rr-res').textContent = n === 0
      ? 'Nothing ticked yet. Walk the house and tick what you see.'
      : (n + (n === 1 ? ' thing spotted' : ' things spotted') + ': worth a closer look by a roofer. Stay on the ground and send us a message or give us a call.');
  }
  boxes.forEach(function (b) { b.addEventListener('change', upd); });
  // gallery filter
  var fs = $$('.rr-f');
  fs.forEach(function (f) {
    f.addEventListener('click', function () {
      var k = f.getAttribute('data-f');
      fs.forEach(function (x) { x.setAttribute('aria-pressed', x === f ? 'true' : 'false'); });
      $$('.rr-g').forEach(function (g) { g.hidden = !(k === 'all' || g.getAttribute('data-k') === k); });
    });
  });
})();
