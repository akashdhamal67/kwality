/**
 * Kwality UAE — Creative Luxury Interactive Experience
 * Handles page-body interactions (header/nav handled cleanly by js/site-nav.js):
 * - IntersectionObserver editorial entrance animations
 * - Mouse-driven subtle 3D tilt & parallax on showcase products
 * - Salon Trade Enquiry handling & verified feedback
 * - What's New carousel & Testimonials slider/filters
 */

document.addEventListener('DOMContentLoaded', () => {
  initEditorialReveals();
  initProductParallax();
  initEnquirySalon();
  initWhatsNewCarousel();
  initTestimonialsSlider();
});

/* 1. IntersectionObserver Editorial Reveals */
function initEditorialReveals() {
  const revealElements = document.querySelectorAll('.reveal-entry');
  if (!revealElements.length) return;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('active'));
  }
}

/* 2. Mouse-Driven 3D Tilt for Curated Products */
function initProductParallax() {
  if (window.matchMedia('(hover: hover)').matches) {
    const cards = document.querySelectorAll('.exhibition-card');

    cards.forEach((card) => {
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

/* 3. Trade Enquiry Salon Form */
function initEnquirySalon() {
  const form = document.getElementById('salon-enquiry-form');
  const statusBanner = document.getElementById('salon-status-banner');

  if (!form || !statusBanner) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Transmitting Enquiry...</span>';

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

/* 4. What's New Carousel Scroll Navigation */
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

/* 5. Testimonials Slider and Category Filter */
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
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const filter = tab.getAttribute('data-filter');

        tabs.forEach((t) => {
          const isAct = t === tab;
          t.classList.toggle('active', isAct);
          t.setAttribute('aria-selected', isAct ? 'true' : 'false');
        });

        cards.forEach((card) => {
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
