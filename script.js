// small script to set the footer year and mark active nav (keeps previous behaviour)
(function () {
    try {
      const yearEl = document.getElementById('year-experiences');
      if (yearEl) yearEl.textContent = new Date().getFullYear();
  
      // mark active nav link
      const path = (location.pathname || 'index.html').replace(/\/+$/, '') || 'index.html';
      document.querySelectorAll('.menu a').forEach(a => {
        const nav = a.getAttribute('data-nav') || new URL(a.href, location.origin).pathname;
        const navNormalized = (nav || '').replace(/\/+$/, '') || 'index.html';
        if (navNormalized === path || (path === '/' && navNormalized === 'index.html')) {
          a.classList.add('active');
          a.setAttribute('aria-current', 'page');
        } else {
          a.classList.remove('active');
          a.removeAttribute('aria-current');
        }
      });
    } catch (e) {
      // ignore
    }
  })();