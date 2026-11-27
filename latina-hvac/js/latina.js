(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // services tabs
  var tabs = $$('#svc-tabs [role=tab]');
  function showSvc(i, focus) {
    tabs.forEach(function (t, k) {
      var on = k === i;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      var p = document.getElementById(t.getAttribute('aria-controls'));
      if (p) p.hidden = !on;
    });
    if (focus) tabs[i].focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { showSvc(i); });
    t.addEventListener('keydown', function (e) {
      var n = tabs.length;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); showSvc((i + 1) % n, true); }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); showSvc((i + n - 1) % n, true); }
    });
  });

  // four checks
  var checks = [
    ['Check the thermostat', 'Set it to Cool and a few degrees below the room temperature, with the fan on Auto. A blank screen often just means the batteries need changing.'],
    ['Look at the air filter', 'A clogged filter chokes airflow. Slide it out and hold it to the light: if you cannot see through it, it is time for a fresh one of the same size.'],
    ['Peek at the breaker', 'Look for a tripped switch on the breaker panel. Reset it once. If it trips again, leave it off and call a professional.'],
    ['Look at the outdoor unit', 'Clear leaves and clutter around it and make sure it is running. If you see ice on the pipes, switch the system off and let it thaw. Never open the panels.']
  ];
  var wins = $$('.lt-win');
  function showChk(i, focus) {
    wins.forEach(function (w, k) {
      w.setAttribute('aria-selected', k === i ? 'true' : 'false');
      w.tabIndex = k === i ? 0 : -1;
    });
    $('#chk-h').textContent = checks[i][0];
    $('#chk-t').textContent = checks[i][1];
    $('#chk-p').setAttribute('aria-labelledby', 'chk-' + i);
    if (focus) wins[i].focus();
  }
  wins.forEach(function (w, i) {
    w.addEventListener('click', function () { showChk(i); });
    w.addEventListener('keydown', function (e) {
      var n = wins.length;
      if (e.key === 'ArrowRight') { e.preventDefault(); showChk((i + 1) % n, true); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); showChk((i + n - 1) % n, true); }
    });
  });
})();
