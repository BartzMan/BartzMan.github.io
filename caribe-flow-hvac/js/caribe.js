(function () {
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  function tabset(btns, show, keys) {
    btns.forEach(function (b, i) {
      b.addEventListener('click', function () { show(i); });
      b.addEventListener('keydown', function (e) {
        var n = btns.length, d = 0;
        if (keys.next.indexOf(e.key) > -1) d = 1; else if (keys.prev.indexOf(e.key) > -1) d = -1;
        if (d) { e.preventDefault(); var j = (i + d + n) % n; show(j); btns[j].focus(); }
      });
    });
  }
  var stops = $$('#cf-stops .cf-stop');
  tabset(stops, function (i) {
    stops.forEach(function (t, k) {
      t.setAttribute('aria-selected', k === i ? 'true' : 'false'); t.tabIndex = k === i ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = k !== i;
    });
  }, { next: ['ArrowRight', 'ArrowDown'], prev: ['ArrowLeft', 'ArrowUp'] });
  var tips = [
    ['Thermostat', 'Set it to Cool and a few degrees below the room temperature, with the fan on Auto. A blank screen often just means the batteries need changing.'],
    ['Air filter', 'A clogged filter chokes airflow. Slide it out and hold it to the light: if you cannot see through it, swap in a fresh one of the same size.'],
    ['Breaker', 'Look for a tripped switch on the breaker panel and reset it once. If it trips again, leave it off and call a professional.'],
    ['Outdoor unit', 'Clear leaves and clutter around it and check that it is running. If you see ice on the pipes, switch the system off and let it thaw. Never open the panels.']
  ];
  var ds = $$('.cf-d');
  tabset(ds, function (i) {
    ds.forEach(function (t, k) { t.setAttribute('aria-selected', k === i ? 'true' : 'false'); t.tabIndex = k === i ? 0 : -1; });
    $('#wp-h').textContent = tips[i][0]; $('#wp-t').textContent = tips[i][1];
    $('#wp').setAttribute('aria-labelledby', 'w' + i);
  }, { next: ['ArrowRight', 'ArrowDown'], prev: ['ArrowLeft', 'ArrowUp'] });
})();
