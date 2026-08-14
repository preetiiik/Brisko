const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

const glow = document.querySelector('.cursor-glow');
if (glow && window.matchMedia('(pointer:fine)').matches) {
  window.addEventListener('pointermove', (e) => {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  }, { passive: true });
}

const heroVisual = document.querySelector('.hero-visual');
const heroShell = document.querySelector('.image-shell-main');
if (heroVisual && heroShell && window.matchMedia('(pointer:fine)').matches) {
  heroVisual.addEventListener('pointermove', (e) => {
    const r = heroVisual.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    heroShell.style.transform = `rotate(${2.2 + x * 2.8}deg) rotateX(${-y * 3.2}deg) rotateY(${x * 3.2}deg)`;
  });
  heroVisual.addEventListener('pointerleave', () => {
    heroShell.style.transform = '';
  });
}
