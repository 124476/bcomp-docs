(async function () {
  const sidebar = document.getElementById('docs-sidebar');

  if (sidebar) {
    try {
      const res = await fetch('partials/sidebar.html', { cache: 'no-cache' });
      if (res.ok) {
        sidebar.innerHTML = await res.text();
        initNav();
      }
    } catch (e) {
      console.warn('Не удалось загрузить сайдбар:', e);
    }
  }

  const themeBtn = document.getElementById('theme-toggle');
  const saved = localStorage.getItem('theme');
  if (saved) document.documentElement.dataset.theme = saved;
  if (themeBtn) themeBtn.textContent = document.documentElement.dataset.theme === 'dark' ? '☀️' : '🌙';
  themeBtn?.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('theme', next);
    themeBtn.textContent = next === 'dark' ? '☀️' : '🌙';
  });

  const menuBtn = document.getElementById('menu-toggle');
  menuBtn?.addEventListener('click', () => sidebar?.classList.toggle('open'));
  sidebar?.addEventListener('click', (e) => {
    if (e.target.tagName === 'A' && window.innerWidth <= 900) {
      sidebar.classList.remove('open');
    }
  });
})();

function initNav() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.docs-nav a').forEach((a) => {
    if (a.getAttribute('href') === page) a.setAttribute('aria-current', 'page');
  });

  const active = document.querySelector('.docs-nav a[aria-current="page"]');
  let parent = active?.closest('details');
  while (parent) {
    parent.open = true;
    parent = parent.parentElement?.closest('details');
  }
}