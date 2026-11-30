// Shared Site Navigation & Interactive Components
document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Accordions
  const accTriggers = document.querySelectorAll('.mobile-accordion-trigger');
  accTriggers.forEach(btn => {
    btn.addEventListener('click', () => {
      const parent = btn.closest('.mobile-accordion-item');
      if (parent) {
        parent.classList.toggle('active');
      }
    });
  });

  // 2. Mobile Menu Toggle
  const burger = document.getElementById('cinema-burger');
  const overlay = document.getElementById('mobile-overlay-menu');
  const closeBtn = document.getElementById('mobile-close-btn');

  if (burger && overlay) {
    burger.addEventListener('click', () => {
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      burger.setAttribute('aria-expanded', 'true');
    });
  }

  if (closeBtn && overlay) {
    closeBtn.addEventListener('click', () => {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
      if (burger) burger.setAttribute('aria-expanded', 'false');
    });
  }

  // 3. Header Scroll Behavior (Hide on scroll down, show on scroll up)
  const header = document.getElementById('main-header');
  let lastScrollY = window.scrollY;

  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    if (header) {
      if (currentScrollY > 80) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }

      if (currentScrollY > lastScrollY && currentScrollY > 200) {
        header.classList.add('nav-hidden');
      } else {
        header.classList.remove('nav-hidden');
      }
    }
    lastScrollY = currentScrollY;
  }, { passive: true });
});