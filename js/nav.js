(async function () {
  const sidebar = document.getElementById('docs-sidebar');
  let prefix = '';

  if (sidebar) {
    const paths = [
      { path: 'partials/sidebar.html', pfx: '' },
      { path: '../partials/sidebar.html', pfx: '../' },
      { path: '../../partials/sidebar.html', pfx: '../../' },
      { path: '../../../partials/sidebar.html', pfx: '../../../' }
    ];

    for (const item of paths) {
      try {
        const res = await fetch(item.path, { cache: 'no-cache' });
        if (res.ok) {
          sidebar.innerHTML = await res.text();
          prefix = item.pfx;
          fixLinks(prefix);
          initNav();
          break;
        }
      } catch (e) {}
    }
  }

  const themeBtn = document.getElementById('theme-toggle');
  const saved = localStorage.getItem('theme');
  if (saved) document.documentElement.dataset.theme = saved;

  themeBtn?.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('theme', next);
  });

  const menuBtn = document.getElementById('menu-toggle');
  menuBtn?.addEventListener('click', () => sidebar?.classList.toggle('open'));
  sidebar?.addEventListener('click', (e) => {
    if (e.target.tagName === 'A' && window.innerWidth <= 900) {
      sidebar.classList.remove('open');
    }
  });
})();

function fixLinks(prefix) {
  if (!prefix) return;

  document.querySelectorAll('.docs-nav a').forEach((a) => {
    let href = a.getAttribute('href');
    
    if (href && !href.startsWith('http') && !href.startsWith('#')) {
      a.setAttribute('href', prefix + href);
    }
  });
}

function initNav() {
  let page = window.location.pathname.split('/').pop();
  if (!page || page === '') page = 'index.html';
  
  document.querySelectorAll('.docs-nav a').forEach((a) => {
    let href = a.getAttribute('href');
    if (!href) return;
    
    const linkFile = href.split('/').pop().split('#')[0];

    if (linkFile === page) {
      a.setAttribute('aria-current', 'page');
    }
  });

  const active = document.querySelector('.docs-nav a[aria-current="page"]');
  let parent = active?.closest('details');
  while (parent) {
    parent.open = true;
    parent = parent.parentElement?.closest('details');
  }
}