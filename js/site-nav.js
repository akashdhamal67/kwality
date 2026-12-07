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

/* 2. Accessible Desktop Dropdowns (Single Active Dropdown State: Hover + Click + Keyboard) */
function initDesktopDropdowns() {
  const navContainer = document.querySelector('.cinema-nav-links');
  const dropdownItems = Array.from(document.querySelectorAll('.nav-dropdown-item'));
  const plainNavItems = Array.from(document.querySelectorAll('.cinema-nav-links > li:not(.nav-dropdown-item)'));
  if (!dropdownItems.length) return;

  let activeItem = null;
  let openMode = null; // 'hover' | 'click' | 'keyboard' | null

  const setActiveDropdown = (nextItem, mode = null) => {
    dropdownItems.forEach((item) => {
      if (item !== nextItem) {
        item.classList.remove('is-open', 'is-pinned');
        item.querySelector('.dropdown-trigger')?.setAttribute('aria-expanded', 'false');
      }
    });

    if (nextItem) {
      nextItem.classList.add('is-open');
      nextItem.classList.toggle('is-pinned', mode === 'click' || mode === 'keyboard');
      nextItem.querySelector('.dropdown-trigger')?.setAttribute('aria-expanded', 'true');
      activeItem = nextItem;
      openMode = mode;
    } else {
      activeItem = null;
      openMode = null;
    }
  };

  // Hovering plain top-level items (Home, Careers) immediately closes any open dropdown
  plainNavItems.forEach((li) => {
    li.addEventListener('mouseenter', () => {
      setActiveDropdown(null);
    });
  });

  // Leaving the entire navigation links area closes all open dropdowns
  if (navContainer) {
    navContainer.addEventListener('mouseleave', () => {
      setActiveDropdown(null);
    });
  }

  dropdownItems.forEach((item) => {
    const trigger = item.querySelector('.dropdown-trigger');
    const menu = item.querySelector('.nav-dropdown-menu');
    if (!trigger || !menu) return;

    const menuLinks = Array.from(menu.querySelectorAll('a'));

    // Hover switches strictly to this item (closing any previous dropdown immediately)
    item.addEventListener('mouseenter', () => {
      setActiveDropdown(item, 'hover');
    });

    item.addEventListener('mouseleave', () => {
      if (activeItem === item && openMode === 'hover') {
        setActiveDropdown(null);
      }
    });

    // Clicking a dropdown trigger: promotes hover-open to click-open, toggles closed on second click,
    // or switches immediately from another open dropdown to this one.
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      if (activeItem === item && openMode === 'click') {
        setActiveDropdown(null);
      } else {
        setActiveDropdown(item, 'click');
      }
    });

    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveDropdown(item, 'keyboard');
        menuLinks[0]?.focus();
      } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        if (activeItem === item && (openMode === 'click' || openMode === 'keyboard')) {
          setActiveDropdown(null);
        } else {
          setActiveDropdown(item, 'keyboard');
        }
      } else if (e.key === 'Escape') {
        setActiveDropdown(null);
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
          setActiveDropdown(null);
          trigger.focus();
        }
      });

      link.addEventListener('click', () => {
        setActiveDropdown(null);
      });
    });

    item.addEventListener('focusout', (e) => {
      if (activeItem === item && !item.contains(e.relatedTarget)) {
        setActiveDropdown(null);
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-dropdown-item')) {
      setActiveDropdown(null);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setActiveDropdown(null);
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

  // Automatically reset drawer and body scroll lock when resizing up to desktop nav
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1140 && menu.classList.contains('is-open')) {
      closeMenu();
    }
  });
}

/* 4. Mobile Accordion Submenus (Single Active Accordion at a Time) */
function initMobileAccordions() {
  const accordionItems = Array.from(document.querySelectorAll('.mobile-accordion-item'));
  accordionItems.forEach((item) => {
    const btn = item.querySelector('.mobile-accordion-trigger');
    if (!btn) return;

    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', () => {
      const willOpen = !item.classList.contains('active');

      // Close all other expanded accordions first
      accordionItems.forEach((other) => {
        if (other !== item) {
          other.classList.remove('active');
          other.querySelector('.mobile-accordion-trigger')?.setAttribute('aria-expanded', 'false');
        }
      });

      item.classList.toggle('active', willOpen);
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
    } else if (
      currentPath.startsWith('/about/') &&
      currentPath !== '/about/awards-certifications' &&
      href.startsWith('/about/')
    ) {
      anchor.classList.add('active');
    } else if (
      (currentPath.startsWith('/facility/') || currentPath === '/about/awards-certifications') &&
      href.startsWith('/facility/')
    ) {
      anchor.classList.add('active');
    } else if (
      (currentPath === '/brands' || currentPath.startsWith('/brands/')) &&
      (linkPath === '/brands' || linkPath.startsWith('/brands/'))
    ) {
      anchor.classList.add('active');
    } else if (currentPath === '/careers' && linkPath === '/careers') {
      anchor.classList.add('active');
    } else if (currentPath === '/contact' && linkPath === '/contact') {
      anchor.classList.add('active');
    }
  });

  // Highlight matching dropdown child links & active mobile menu links
  document.querySelectorAll('.nav-dropdown-menu .dropdown-link').forEach((dLink) => {
    const dPath = normalizePath(dLink.getAttribute('href') || '');
    if (dPath === currentPath) {
      dLink.classList.add('active-sub');
    }
  });

  document.querySelectorAll('#mobile-overlay-menu .mobile-nav-anchor, #mobile-overlay-menu .mobile-accordion-panel a').forEach((mLink) => {
    const rawHref = mLink.getAttribute('href') || '';
    if (rawHref.startsWith('#') || rawHref.startsWith('tel:') || rawHref.startsWith('mailto:')) return;
    const mPath = normalizePath(rawHref);
    if (mPath === currentPath) {
      mLink.classList.add('active-sub');
      if (mLink.classList.contains('mobile-nav-anchor')) {
        mLink.classList.add('active');
      }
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
