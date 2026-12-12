// Dark mode toggle and the All / Current / Previous switch. Everything shows without JavaScript.
(function () {
  var root = document.documentElement;

  // ---- Theme ----
  var themeBtn = document.querySelector('.theme');
  function paintTheme() {
    var dark = root.getAttribute('data-theme') === 'dark';
    if (!themeBtn) return;
    themeBtn.textContent = dark ? 'Light mode' : 'Dark mode';
  }
  if (themeBtn) {
    paintTheme();
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      paintTheme();
    });
  }

  // ---- Roles filter ----
  var group = document.querySelector('.filter');
  var list = document.querySelector('.list');
  var status = document.getElementById('filter-status');
  if (!group || !list) return;
  group.hidden = false;

  var labels = {
    all: 'Showing all 10 roles',
    current: 'Showing 4 current roles',
    previous: 'Showing 6 previous roles'
  };
  group.addEventListener('click', function (event) {
    var button = event.target.closest('button[data-filter]');
    if (!button) return;
    var value = button.getAttribute('data-filter');
    list.setAttribute('data-filter', value);
    group.querySelectorAll('button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b === button));
    });
    if (status) status.textContent = labels[value];
  });
})();
