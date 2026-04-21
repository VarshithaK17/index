// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== SPA-style navigation =====
const links = document.querySelectorAll('[data-link]');
const pages = document.querySelectorAll('.page');
const navLinks = document.getElementById('navLinks');

function navigate(target) {
  pages.forEach(p => p.classList.toggle('active', p.id === 'page-' + target));
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.dataset.link === target);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
  navLinks.classList.remove('open');
  runReveal();
}

links.forEach(l => l.addEventListener('click', e => {
  e.preventDefault();
  navigate(l.dataset.link);
}));

// ===== Mobile menu toggle =====
document.getElementById('menuToggle').addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// ===== Reveal-on-load animations =====
function runReveal() {
  const items = document.querySelectorAll('.page.active .reveal');
  items.forEach(el => {
    el.classList.remove('in');
    void el.offsetWidth; // restart animation
    el.classList.add('in');
  });
}

runReveal();
