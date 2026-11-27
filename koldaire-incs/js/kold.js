(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var S = {
    spring: { big: 'Spring', h: 'Before the heat', o: ['Check the air filter and swap it if it looks grey and clogged.', 'Clear leaves, trash and plants from around the outdoor unit so air can move through it.', 'Set the thermostat to Cool and run the AC for a few minutes to see that cool air arrives.', 'Look at the thermostat schedule so it matches how your household lives.'] },
    summer: { big: 'Summer', h: 'Storm season', o: ['After a storm, once it is safe, clear loose debris from around the outdoor unit.', 'If the unit has been under water or struck by lightning, leave it off and call a pro.', 'After a power cut, check the thermostat is still on and set the way you left it.', 'Watch for water around the indoor unit or drips from the ceiling, and switch off if you see it.'] },
    winter: { big: 'Winter', h: 'Cool snaps', o: ['Test the heat on the first cool day, not the coldest night.', 'Check the filter again. Heating and cooling share the same one.', 'Make sure furniture and rugs are not blocking the vents.', 'A light dusty smell for a few minutes is common. A strong burning or gas smell is not: switch off and call a pro.'] },
    any: { big: 'Any time', h: 'Easy habits', o: ['Change or clean the filter on the schedule printed on its label.', 'Keep supply and return vents clear so air can circulate.', 'Keep the thermostat on a steady setting rather than swinging it up and down.', 'Note any new noise, smell or ice and mention it when you call.'] }
  };
  var tabs = $$('#stabs button');
  function show(k) {
    var d = S[k];
    tabs.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-k') === k ? 'true' : 'false'); });
    $('#s-big').textContent = d.big;
    $('#s-h').textContent = d.h;
    var ol = $('#s-o');
    while (ol.firstChild) ol.removeChild(ol.firstChild);
    d.o.forEach(function (t) { var li = document.createElement('li'); li.textContent = t; ol.appendChild(li); });
  }
  tabs.forEach(function (b) { b.addEventListener('click', function () { show(b.getAttribute('data-k')); }); });
  show('spring');
})();
