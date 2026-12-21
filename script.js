const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const heroImage = document.querySelector('.hero-image');
const heroArt = document.querySelector('.hero-art');
let scrollTicking = false;

function updateScrollScene() {
  if (!heroArt || reducedMotion) return;
  const scrollY = window.scrollY;
  const heroHeight = document.querySelector('.hero').offsetHeight;
  const progress = Math.min(scrollY / heroHeight, 1.4);
  heroImage.style.transform = `translate3d(0, ${progress * 42}px, 0) rotate(${-8 + progress * 9}deg) scale(${1.05 - progress * .05})`;
  heroArt.style.transform = `translate3d(0, ${progress * 22}px, 0) rotateY(${-progress * 6}deg)`;
  scrollTicking = false;
}
window.addEventListener('scroll', () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateScrollScene);
    scrollTicking = true;
  }
}, { passive: true });
updateScrollScene();

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });
document.querySelectorAll('.reveal').forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 3, 2) * 90}ms`;
  revealObserver.observe(element);
});

const toggle = document.querySelector('.menu-toggle');
const header = document.querySelector('.site-header');
toggle?.addEventListener('click', () => {
  const open = header.classList.toggle('nav-open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
document.querySelectorAll('.desktop-nav a').forEach((link) => link.addEventListener('click', () => {
  header.classList.remove('nav-open');
  toggle?.setAttribute('aria-expanded', 'false');
}));

let bagCount = 0;
const toast = document.querySelector('.toast');
let toastTimer;
document.querySelectorAll('.add-button').forEach((button) => button.addEventListener('click', () => {
  bagCount += 1;
  const name = button.dataset.item;
  toast.textContent = `${name} added to your bag · ${bagCount} ${bagCount === 1 ? 'item' : 'items'}`;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  button.textContent = '✓';
  setTimeout(() => { button.textContent = '+'; }, 1000);
}));

if (!reducedMotion && window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('.food-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      const image = card.querySelector('.food-image img');
      image.style.transform = `scale(1.055) rotateX(${-y * 3}deg) rotateY(${x * 4}deg)`;
    });
    card.addEventListener('pointerleave', () => {
      card.querySelector('.food-image img').style.transform = '';
    });
  });
}
