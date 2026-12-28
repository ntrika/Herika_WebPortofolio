/* MAIN.JS — shared behavior for all pages. Keep page-wide interactions here. */

// FOOTER: insert the current year wherever an element has data-year.
document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = new Date().getFullYear();
});

// MOBILE NAVIGATION: open and close the compact menu on small screens.
const menuButton = document.querySelector('.menu-toggle');
const mainNavigation = document.querySelector('.main-nav');
if (menuButton && mainNavigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    mainNavigation.classList.toggle('is-open', !isOpen);
  });
  mainNavigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
      mainNavigation.classList.remove('is-open');
    });
  });
}

// READING TIME: calculate from the actual article body, using 200 words per minute.
function calculateReadingTime(articleElement) {
  const words = articleElement.innerText.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}
document.querySelectorAll('[data-article-body]').forEach((article) => {
  const minutes = calculateReadingTime(article);
  document.querySelectorAll('[data-reading-time="self"]').forEach((label) => {
    label.textContent = `${minutes} min read`;
  });
});

// PINDAH HALAMAN: pudar krem sebentar.
const root = document.documentElement;
root.addEventListener('animationend', () => root.classList.remove('fade-in'));
window.addEventListener('pageshow', (event) => { if (event.persisted) root.classList.remove('fade-in', 'fade-out'); });
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href]');
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || link.target) return;
  const href = link.getAttribute('href');
  if (href.startsWith('#') || /^(https?:|mailto:|tel:)/.test(href)) return;
  if (link.href === location.href || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  event.preventDefault();
  root.classList.add('fade-out');
  try { sessionStorage.setItem('fade', '1'); } catch (e) { }
  setTimeout(() => { location.href = link.href; }, 220);
});


// RELOAD: selalu mulai dari atas.
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.addEventListener('load', () => {
  window.scrollTo({ top: 0, behavior: 'instant' });
});