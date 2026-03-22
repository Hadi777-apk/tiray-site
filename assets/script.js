const header = document.querySelector('.site-header');
const nav = document.querySelector('.nav');
const toggle = document.querySelector('.menu-toggle');
const year = document.querySelector('[data-year]');
const reveals = document.querySelectorAll('.reveal');

if (year) year.textContent = new Date().getFullYear();

const onScroll = () => {
  if (!header) return;
  header.classList.toggle('scrolled', window.scrollY > 18);
};

onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', nav.classList.contains('open') ? 'true' : 'false');
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

reveals.forEach((item) => observer.observe(item));
