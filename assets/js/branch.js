document.getElementById('menuBtn')?.addEventListener('click', () => {
  document.getElementById('mainNav')?.classList.toggle('open');
});

document.querySelectorAll('.main-nav-link, .dropdown-link').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('mainNav')?.classList.remove('open');
  });
});

document.addEventListener('DOMContentLoaded', function () {
  const path = window.location.pathname.toLowerCase();

  function addActiveLine(link) {
    if (!link) return;
    link.classList.add('active');
    link.style.color = '#de0909';
    link.style.fontWeight = '600';
    if (link.querySelector('.nav-active-line')) return;
    const line = document.createElement('span');
    line.className = 'nav-active-line';
    line.style.cssText = 'position:absolute;left:20px;right:20px;bottom:0;height:3px;background:#de0909;border-radius:3px 3px 0 0;';
    link.appendChild(line);
  }

  document.querySelectorAll('.main-nav-link').forEach(function (link) {
    const page = (link.getAttribute('data-page') || '').toLowerCase();
    const href = (link.getAttribute('href') || '').toLowerCase();

    const isHome = path === '/' || path.endsWith('/index.html');
    if ((page === 'home' || page === 'index.html' || href === '/' || href.endsWith('index.html')) &&
        isHome && !path.includes('/solutions') && !path.includes('/modules') && !path.includes('/about')) {
      addActiveLine(link);
    }
    if ((page === 'solutions' || page === 'solutions.html' || href.includes('solutions')) && path.includes('/solutions')) {
      addActiveLine(link);
    }
    if ((page === 'about' || page === 'about.html' || href.includes('about')) && path.includes('/about')) {
      addActiveLine(link);
    }
  });

  if (path.includes('/modules')) {
    addActiveLine(document.querySelector('.modules-link'));
  }
});