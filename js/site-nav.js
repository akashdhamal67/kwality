/**
 * Shared Site Navigation Controller
 * Unified across Homepage & Subpages:
 * - Smart header scroll transition (.is-scrolled, .header--hidden)
 * - Accessible desktop dropdowns (hover, keyboard, outside click, Escape)
 * - Full-screen mobile menu drawer (.is-open) with focus trap
 * - Mobile accordion submenus
 * - Active route indicator & EN/AR language state toggle
 */

document.addEventListener('DOMContentLoaded', () => {
  initSmartHeader();
  initDesktopDropdowns();
  initFullScreenMobileMenu();
  initMobileAccordions();
  initActiveNavState();
  initLanguageToggle();
});

/* 1. Smart Header: Scroll hide/show & 80px frosted transition */
function initSmartHeader() {
  const header = document.getElementById('main-header') || document.querySelector('.cinema-header');
  if (!header) return;

  let lastScrollY = window.pageYOffset || document.documentElement.scrollTop;
  let isTicking = false;

  const updateHeader = () => {
    const currentScrollY = window.pageYOffset || document.documentElement.scrollTop;

    if (currentScrollY > 80) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }

    const mobileMenu = document.getElementById('mobile-overlay-menu');
    const isMobileMenuOpen = mobileMenu ? mobileMenu.classList.contains('is-open') : false;

    if (!isMobileMenuOpen) {
      if (currentScrollY > lastScrollY && currentScrollY > 120) {
        header.classList.add('header--hidden');
      } else {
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
}

/* 2. Accessible Desktop Dropdowns (Hover + Click + Keyboard) */
function initDesktopDropdowns() {
  const dropdownItems = Array.from(document.querySelectorAll('.nav-dropdown-item'));
  if (!dropdownItems.length) return;

  const closeAll = (exceptItem = null) => {
    dropdownItems.forEach((item) => {
      if (item !== exceptItem) {
        item.classList.remove('is-open', 'is-pinned');
        const trigger = item.querySelector('.dropdown-trigger');
        trigger?.setAttribute('aria-expanded', 'false');
      }
    });
  };

  dropdownItems.forEach((item) => {
    const trigger = item.querySelector('.dropdown-trigger');
    const menu = item.querySelector('.nav-dropdown-menu');
    if (!trigger || !menu) return;

    const menuLinks = Array.from(menu.querySelectorAll('a'));

    item.addEventListener('mouseenter', () => {
      closeAll(item);
      item.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
    });

    item.addEventListener('mouseleave', () => {
      if (!item.classList.contains('is-pinned')) {
        item.classList.remove('is-open');
        trigger.setAttribute('aria-expanded', 'false');
      }
    });

    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const willPin = !item.classList.contains('is-pinned');
      closeAll(willPin ? item : null);
      if (willPin) {
        item.classList.add('is-open', 'is-pinned');
        trigger.setAttribute('aria-expanded', 'true');
      } else {
        item.classList.remove('is-open', 'is-pinned');
        trigger.setAttribute('aria-expanded', 'false');
      }
    });

    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        closeAll(item);
        item.classList.add('is-open', 'is-pinned');
        trigger.setAttribute('aria-expanded', 'true');
        menuLinks[0]?.focus();
      } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        const willPin = !item.classList.contains('is-pinned');
        closeAll(willPin ? item : null);
        item.classList.toggle('is-open', willPin);
        item.classList.toggle('is-pinned', willPin);
        trigger.setAttribute('aria-expanded', willPin ? 'true' : 'false');
      } else if (e.key === 'Escape') {
        closeAll();
        trigger.focus();
      }
    });

    menuLinks.forEach((link, idx) => {
      link.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          const next = menuLinks[(idx + 1) % menuLinks.length];
          next?.focus();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          if (idx === 0) {
            trigger.focus();
          } else {
            menuLinks[idx - 1]?.focus();
          }
        } else if (e.key === 'Escape') {
          e.preventDefault();
          closeAll();
          trigger.focus();
        }
      });

      link.addEventListener('click', () => {
        closeAll();
      });
    });

    item.addEventListener('focusout', (e) => {
      if (!item.contains(e.relatedTarget)) {
        item.classList.remove('is-open', 'is-pinned');
        trigger.setAttribute('aria-expanded', 'false');
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-dropdown-item')) {
      closeAll();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAll();
    }
  });
}

/* 3. Full-Screen Mobile Menu Drawer */
function initFullScreenMobileMenu() {
  const burger = document.getElementById('cinema-burger');
  const menu = document.getElementById('mobile-overlay-menu');
  const closeBtn = document.getElementById('mobile-close-btn');
  const header = document.getElementById('main-header') || document.querySelector('.cinema-header');

  if (!burger || !menu) return;

  const mobileLinks = menu.querySelectorAll('.mobile-nav-anchor, .mobile-accordion-panel a, .mobile-actions-stack a');
  const focusableSelectors = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

  const openMenu = () => {
    burger.classList.add('open');
    burger.setAttribute('aria-expanded', 'true');
    menu.classList.add('is-open');
    menu.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    header?.classList.remove('header--hidden');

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
    document.removeEventListener('keydown', handleKeyDown);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      closeMenu();
      burger.focus();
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
      burger.focus();
    } else {
      openMenu();
    }
  });

  closeBtn?.addEventListener('click', () => {
    closeMenu();
    burger.focus();
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });
}

/* 4. Mobile Accordion Submenus */
function initMobileAccordions() {
  const accTriggers = document.querySelectorAll('.mobile-accordion-trigger');
  accTriggers.forEach((btn) => {
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', () => {
      const parent = btn.closest('.mobile-accordion-item');
      if (!parent) return;

      const willOpen = !parent.classList.contains('active');
      parent.classList.toggle('active', willOpen);
      btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });
  });
}

/* 5. Active Navigation State */
function initActiveNavState() {
  const normalizePath = (path) => {
    if (!path) return '/';
    let clean = path.split('#')[0].split('?')[0].replace(/\.html$/, '').replace(/\/+$/, '');
    if (clean === '' || clean === '/index') return '/';
    return clean;
  };

  const currentPath = normalizePath(window.location.pathname);

  document.querySelectorAll('.cinema-nav .nav-anchor').forEach((anchor) => {
    const href = anchor.getAttribute('href') || '';
    if (href.startsWith('#')) return;
    const linkPath = normalizePath(href);

    if (currentPath === '/' && linkPath === '/') {
      anchor.classList.add('active');
    } else if (currentPath.startsWith('/about/') && href.startsWith('/about/')) {
      anchor.classList.add('active');
    } else if (
      (currentPath.startsWith('/facility/') || currentPath === '/about/awards-certifications') &&
      href.startsWith('/facility/')
    ) {
      if (currentPath === '/about/awards-certifications') {
        if (href.startsWith('/facility/')) anchor.classList.add('active');
      } else {
        anchor.classList.add('active');
      }
    } else if (currentPath.startsWith('/brands/') && href.startsWith('/brands/')) {
      anchor.classList.add('active');
    } else if (currentPath === '/careers' && linkPath === '/careers') {
      anchor.classList.add('active');
    } else if (currentPath === '/contact' && linkPath === '/contact') {
      anchor.classList.add('active');
    }
  });

  // Highlight matching dropdown child links
  document.querySelectorAll('.nav-dropdown-menu .dropdown-link').forEach((dLink) => {
    const dPath = normalizePath(dLink.getAttribute('href') || '');
    if (dPath === currentPath) {
      dLink.classList.add('active-sub');
    }
  });
}

/* 6. Interactive Language Toggle (UI State) */
function initLanguageToggle() {
  const langButtons = document.querySelectorAll('.lang-btn');
  if (!langButtons.length) return;

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosenLang = btn.getAttribute('data-lang');
      langButtons.forEach((b) => {
        const matches = b.getAttribute('data-lang') === chosenLang;
        b.classList.toggle('active', matches);
        b.setAttribute('aria-pressed', matches ? 'true' : 'false');
      });
    });
  });
}
