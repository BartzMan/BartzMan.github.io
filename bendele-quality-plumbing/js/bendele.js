(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* What is it doing? */
  var D = {
    leak: { m: 'Leak repair', t: 'Dripping or leaking', s: 1, o: ['Find the shut-off valve under the sink or behind the toilet and turn it clockwise to stop the water.', 'Put a bucket under the drip and wipe the area dry so you can see where it starts.', 'If the water is coming from a wall or ceiling, turn off the main water valve and call a plumber.'] },
    drain: { m: 'Drain cleaning', t: 'Draining slowly', s: 2, o: ['Try a plunger first, then run hot water down the drain.', 'Skip harsh chemical drain cleaners. They can damage pipes and are unpleasant to handle.', 'If several drains are slow at once, the blockage is deeper in the line. Time to call.'] },
    hot: { m: 'Water heaters', t: 'No hot water', s: 3, o: ['Check that the water heater has power: look at the breaker panel for a tripped switch.', 'On a gas heater, look at the label for how the pilot light works. If you smell gas, leave the house and call the gas company.', 'If the tank is leaking, turn off the water supply to it and call a plumber.'] },
    fixture: { m: 'Fixtures', t: 'Faucet or toilet acting up', s: 4, o: ['A toilet that keeps running is often a worn flapper. A dripping faucet is often a worn washer or cartridge.', 'Use the shut-off valve on the fixture itself if it will not stop.', 'Tight or leaking connections underneath are worth a look with a flashlight. Hand-tighten only, and stop if anything cracks.'] }
  };
  var btns = $$('#pick-opts button');
  function show(k) {
    var d = D[k];
    btns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-k') === k ? 'true' : 'false'); });
    $('#pk-k').textContent = 'Match: ' + d.m;
    $('#pk-t').textContent = d.t;
    $('#pk-o').innerHTML = d.o.map(function (x) { return '<li>' + x + '</li>'; }).join('');
    $('#pk-a').setAttribute('href', '#svc-' + d.s);
  }
  btns.forEach(function (b) { b.addEventListener('click', function () { show(b.getAttribute('data-k')); }); });
  show('leak');
  $('#pk-a').addEventListener('click', function () {
    var j = $(this.getAttribute('href'));
    if (!j) return;
    $$('.job.hit').forEach(function (x) { x.classList.remove('hit'); });
    j.classList.add('hit');
    setTimeout(function () { j.classList.remove('hit'); }, 3200);
  });

  /* Gallery filter */
  var chips = $$('.chips button');
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      var f = c.getAttribute('data-f');
      chips.forEach(function (x) { x.setAttribute('aria-pressed', x === c ? 'true' : 'false'); });
      $$('#gal figure').forEach(function (fg) { fg.hidden = !(f === 'all' || fg.getAttribute('data-cat') === f); });
    });
  });
})();
