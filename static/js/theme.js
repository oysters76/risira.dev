(function () {
  var KEY = 'theme';
  var btn = document.getElementById('theme-toggle');
  if (!btn) return;

  function currentDark() {
    var saved = localStorage.getItem(KEY);
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function apply(dark) {
    document.body.classList.toggle('latex-dark', dark);
    btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }

  apply(currentDark());

  btn.addEventListener('click', function () {
    var dark = !currentDark();
    localStorage.setItem(KEY, dark ? 'dark' : 'light');
    apply(dark);
  });
})();
