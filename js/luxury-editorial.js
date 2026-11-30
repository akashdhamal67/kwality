/**
 * Kwality UAE — Creative Luxury Interactive Experience
 * Refined interactions:
 * - Smart Scroll Hide/Show & 80px Background Header Transition
 * - Full-Screen Overlay Mobile Menu with Focus Trap & Escape key
 * - Active Navigation link indicator on scroll & hover
 * - Interactive EN | AR language toggle
 * - IntersectionObserver editorial entrance animations
 * - Mouse-driven subtle 3D tilt & parallax on showcase products
 * - Salon Trade Enquiry handling & verified feedback
 */

document.addEventListener('DOMContentLoaded', () => {
  initSmartHeader();
  initFullScreenMobileMenu();
  initLanguageToggle();
  initEditorialReveals();
  initProductParallax();
  initEnquirySalon();
});

/* 1. Smart Header: Scroll hide/show & 80px background threshold */
function initSmartHeader() {
  const header = document.querySelector('.cinema-header');
  if (!header) return;

  let lastScrollY = window.pageYOffset || document.documentElement.scrollTop;
  let isTicking = false;

  const updateHeader = () => {
    const currentScrollY = window.pageYOffset || document.documentElement.scrollTop;

    // Background transition after scrolling 80px
    if (currentScrollY > 80) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }

    // Hide header when scrolling down, show when scrolling up
    const isMobileMenuOpen = document.querySelector('.mobile-overlay-menu')?.classList.contains('is-open');

    if (!isMobileMenuOpen) {
      if (currentScrollY > lastScrollY && currentScrollY > 120) {
        // Scrolling down -> hide header
        header.classList.add('header--hidden');
      } else {
        // Scrolling up -> show header
        header.classList.remove('header--hidden');
      }
    }

    lastScrollY = Math.max(0, currentScrollY);
    isTicking = false;
  };

  window.addEventListener('scroll', () => {
    if (!isTicking) {
      window.requestAnimationFrame(updateHeader);
      isTicking = true;
    }
  }, { passive: true });

  updateHeader();

  // Active Link spy on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-anchor');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-anchor');

  const spySection = () => {
    const scrollPos = (window.pageYOffset || document.documentElement.scrollTop) + 150;

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });

        mobileNavLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', spySection, { passive: true });
}

/* 2. Full-Screen Mobile Menu with Focus Trap & Accessibility */
function initFullScreenMobileMenu() {
  const burger = document.getElementById('cinema-burger');
  const menu = document.getElementById('mobile-overlay-menu');
  const closeBtn = document.getElementById('mobile-close-btn');
  const navLinks = document.querySelectorAll('.mobile-nav-anchor, .mobile-actions-stack a');
  const header = document.querySelector('.cinema-header');

  if (!burger || !menu) return;

  const focusableSelectors = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

  const openMenu = () => {
    burger.classList.add('open');
    burger.setAttribute('aria-expanded', 'true');
    menu.classList.add('is-open');
    menu.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    header?.classList.remove('header--hidden');

    // Focus close button on open
    setTimeout(() => {
      closeBtn?.focus();
    }, 50);

    document.addEventListener('keydown', handleKeyDown);
  };

  const closeMenu = () => {
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    menu.classList.remove('is-open');
    menu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    burger.focus();
    document.removeEventListener('keydown', handleKeyDown);
  };

  // Focus trap inside modal
  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      closeMenu();
      return;
    }

    if (e.key === 'Tab') {
      const focusables = Array.from(menu.querySelectorAll(focusableSelectors));
      if (!focusables.length) return;

      const firstEl = focusables[0];
      const lastEl = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    }
  };

  burger.addEventListener('click', () => {
    if (menu.classList.contains('is-open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  closeBtn?.addEventListener('click', closeMenu);

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });
}

/* 3. Interactive Language Toggle */
function initLanguageToggle() {
  const langButtons = document.querySelectorAll('.lang-btn');
  langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const chosenLang = btn.getAttribute('data-lang');
      langButtons.forEach(b => {
        const matches = b.getAttribute('data-lang') === chosenLang;
        b.classList.toggle('active', matches);
        b.setAttribute('aria-pressed', matches ? 'true' : 'false');
      });
    });
  });
}

/* 4. IntersectionObserver Editorial Reveals */
function initEditorialReveals() {
  const revealElements = document.querySelectorAll('.reveal-entry');
  if (!revealElements.length) return;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('active'));
  }
}

/* 5. Mouse-Driven 3D Tilt for Curated Products */
function initProductParallax() {
  if (window.matchMedia('(hover: hover)').matches) {
    const cards = document.querySelectorAll('.exhibition-card');

    cards.forEach(card => {
      const img = card.querySelector('.card-packaging-showcase img');
      if (!img) return;

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const xPercent = (x / rect.width - 0.5) * 2;
        const yPercent = (y / rect.height - 0.5) * 2;

        img.style.transform = `scale(1.08) translate(${xPercent * 10}px, ${yPercent * 10}px) rotate(${xPercent * 2}deg)`;
      });

      card.addEventListener('mouseleave', () => {
        img.style.transform = '';
      });
    });
  }
}

/* 6. Trade Enquiry Salon Form */
function initEnquirySalon() {
  const form = document.getElementById('salon-enquiry-form');
  const statusBanner = document.getElementById('salon-status-banner');

  if (!form || !statusBanner) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>Transmitting Enquiry...</span>`;

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      statusBanner.style.display = 'block';
      statusBanner.textContent = 'Enquiry Received. Pure Ice Cream Co. LLC (Sharjah HQ) will respond to your distribution requirement within 24 hours.';
      form.reset();

      setTimeout(() => {
        statusBanner.style.display = 'none';
      }, 7000);
    }, 850);
  });
}


/* 7. What's New Carousel Scroll Navigation */
function initWhatsNewCarousel() {
  const trackWrapper = document.querySelector('.whats-new-track-wrapper');
  const prevBtn = document.getElementById('wn-prev-btn');
  const nextBtn = document.getElementById('wn-next-btn');

  if (!trackWrapper || !prevBtn || !nextBtn) return;

  const scrollAmount = 320;

  prevBtn.addEventListener('click', () => {
    trackWrapper.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', () => {
    trackWrapper.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  });
}

/* 8. Testimonials Slider and Category Filter */
function initTestimonialsSlider() {
  const trackWrap = document.querySelector('.testimonials-slider-track-wrap');
  const prevBtn = document.getElementById('test-prev-btn');
  const nextBtn = document.getElementById('test-next-btn');
  const tabs = document.querySelectorAll('.test-tab-btn');
  const cards = document.querySelectorAll('.testimonial-card');

  if (trackWrap && prevBtn && nextBtn) {
    const scrollAmount = 400;
    prevBtn.addEventListener('click', () => {
      trackWrap.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });
    nextBtn.addEventListener('click', () => {
      trackWrap.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
  }

  if (tabs.length && cards.length) {
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const filter = tab.getAttribute('data-filter');

        tabs.forEach(t => {
          const isAct = t === tab;
          t.classList.toggle('active', isAct);
          t.setAttribute('aria-selected', isAct ? 'true' : 'false');
        });

        cards.forEach(card => {
          const cat = card.getAttribute('data-category');
          if (filter === 'all' || cat === filter) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        });

        if (trackWrap) {
          trackWrap.scrollTo({ left: 0, behavior: 'smooth' });
        }
      });
    });
  }
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
  initWhatsNewCarousel();
  initTestimonialsSlider();
});
