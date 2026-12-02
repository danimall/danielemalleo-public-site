// Theme toggle and mobile menu for danielemalleo.com.
// The pages work without this file: the theme stays light and the
// navigation falls back to a sideways-scrolling row of links.
(function () {
  var root = document.documentElement;
  var themeColor = document.querySelector('meta[name="theme-color"]');

  function isDark() {
    return root.classList.contains('dark');
  }

  function syncThemeColor() {
    if (themeColor) themeColor.setAttribute('content', isDark() ? '#0E1013' : '#F9F8F5');
  }

  var themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(isDark()));
    themeToggle.addEventListener('click', function () {
      var dark = root.classList.toggle('dark');
      try {
        localStorage.setItem('dm-site-theme', dark ? 'dark' : 'light');
      } catch (e) {}
      themeToggle.setAttribute('aria-pressed', String(dark));
      syncThemeColor();
    });
  }
  syncThemeColor();

  var header = document.querySelector('.nav');
  var menuToggle = document.getElementById('menu-toggle');
  var links = document.getElementById('site-nav');
  if (!header || !menuToggle || !links) return;

  function setMenuOpen(open) {
    header.classList.toggle('menu-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  }

  menuToggle.addEventListener('click', function () {
    setMenuOpen(!header.classList.contains('menu-open'));
  });

  links.addEventListener('click', function (event) {
    if (event.target.closest('a')) setMenuOpen(false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && header.classList.contains('menu-open')) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  var wide = window.matchMedia('(min-width: 1024px)');
  var closeOnWide = function (event) {
    if (event.matches) setMenuOpen(false);
  };
  if (wide.addEventListener) wide.addEventListener('change', closeOnWide);
  else if (wide.addListener) wide.addListener(closeOnWide);
})();
