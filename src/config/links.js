/**
 * Central Link Configuration
 * Each link has: { id, label, route, live: false }
 * When live is false, clicking the link does nothing (no navigation, no new tab, no scroll jump).
 * When live is true, it navigates normally to its route.
 */
const KWALITY_LINKS = {
  // Navigation & About Pages
  'about-company-profile': { id: 'about-company-profile', label: 'Company Profile', route: '/about/company-profile', live: false },
  'about-mission-vision': { id: 'about-mission-vision', label: 'Mission & Vision', route: '/about/mission-vision', live: false },
  'about-training-development': { id: 'about-training-development', label: 'Training & Development', route: '/about/training-development', live: false },
  'about-awards-certifications': { id: 'about-awards-certifications', label: 'Awards & Certifications', route: '/about/awards-certifications', live: false },
  'about-news': { id: 'about-news', label: 'News & Media', route: '/about/news', live: false },
  'about-csr': { id: 'about-csr', label: 'CSR Initiatives', route: '/about/csr', live: false },
  'about-gallery': { id: 'about-gallery', label: 'Gallery', route: '/about/gallery', live: false },
  'about-graviss-group': { id: 'about-graviss-group', label: 'Graviss Group', route: '/about/graviss-group', live: false },

  // Ice Cream Portfolio
  'product-ice-cream-on-the-go': { id: 'product-ice-cream-on-the-go', label: 'On the Go', route: '/products/ice-cream/on-the-go', live: false },
  'product-ice-cream-take-home': { id: 'product-ice-cream-take-home', label: 'Take Home', route: '/products/ice-cream/take-home', live: false },
  'product-ice-cream-bulk-pack': { id: 'product-ice-cream-bulk-pack', label: 'Bulk Pack', route: '/products/ice-cream/bulk-pack', live: false },
  'product-ice-cream-horeca': { id: 'product-ice-cream-horeca', label: 'HoReCa', route: '/products/ice-cream/horeca', live: false },
  'product-ice-cream-chocolate-koated': { id: 'product-ice-cream-chocolate-koated', label: 'Chocolate Koated', route: '/products/ice-cream/chocolate-koated', live: false },
  'product-ice-cream-cones': { id: 'product-ice-cream-cones', label: 'Cones', route: '/products/ice-cream/cones', live: false },
  'product-ice-cream-fun-cups': { id: 'product-ice-cream-fun-cups', label: 'Fun Cups', route: '/products/ice-cream/fun-cups', live: false },
  'product-ice-cream-water-ice': { id: 'product-ice-cream-water-ice', label: 'Water Ice', route: '/products/ice-cream/water-ice', live: false },
  'product-ice-cream-kulfi': { id: 'product-ice-cream-kulfi', label: 'Kulfi', route: '/products/ice-cream/kulfi', live: false },
  'product-ice-cream-sundae': { id: 'product-ice-cream-sundae', label: 'Sundaes', route: '/products/ice-cream/sundae', live: false },

  // Food Products
  'product-food-all': { id: 'product-food-all', label: 'All Food Products', route: '/products/food', live: false },
  'product-food-paneer': { id: 'product-food-paneer', label: 'Paneer', route: '/products/food/paneer', live: false },
  'product-food-vegetables': { id: 'product-food-vegetables', label: 'Vegetables', route: '/products/food/vegetables', live: false },
  'product-food-rice': { id: 'product-food-rice', label: 'Rice', route: '/products/food/rice', live: false },
  'product-food-drinks': { id: 'product-food-drinks', label: 'Drinks & Beverages', route: '/products/food/drinks', live: false },
  'product-private-label': { id: 'product-private-label', label: 'Private Label', route: '/products/private-label', live: false },

  // Exclusive Recipes
  'recipe-arabic-paneer': { id: 'recipe-arabic-paneer', label: 'Arabic Paneer', route: '/recipes/arabic-paneer', live: false },
  'recipe-malai-paneer': { id: 'recipe-malai-paneer', label: 'Malai Paneer', route: '/recipes/malai-paneer', live: false },
  'recipe-ice-cream-cake': { id: 'recipe-ice-cream-cake', label: 'Ice Cream Cake', route: '/recipes/ice-cream-cake', live: false },

  // Our Reach
  'reach-ecommerce': { id: 'reach-ecommerce', label: 'E-Commerce', route: '/reach/e-commerce', live: false },
  'reach-export': { id: 'reach-export', label: 'Export Reach', route: '/reach/export', live: false },
  'reach-uae': { id: 'reach-uae', label: 'UAE Reach', route: '/reach/uae', live: false },

  // Careers, Contact, and Game
  'site-careers': { id: 'site-careers', label: 'Careers', route: '/careers', live: false },
  'site-contact': { id: 'site-contact', label: 'Contact Us', route: '/contact', live: false },
  'play-game': { id: 'play-game', label: 'Play Game', route: '/play-game', live: false },
  'official-site': { id: 'official-site', label: 'Official Site', route: '/', live: false }
};

/**
 * Handle clicks globally:
 * If an element has data-link-id or points to an internal route that is not live,
 * prevent default action and prevent propagation (no page reload, no scroll jump, no URL change).
 */
document.addEventListener('click', (e) => {
  const linkEl = e.target.closest('a[data-link-id], a[data-inert="true"], a[href^="/about/"], a[href^="/products/"], a[href^="/recipes/"], a[href^="/reach/"], a[href="/careers"], a[href="/contact"], a[href="/play-game"]');
  
  if (!linkEl) return;

  const linkId = linkEl.getAttribute('data-link-id');
  const href = linkEl.getAttribute('href');

  let entry = null;
  if (linkId && KWALITY_LINKS[linkId]) {
    entry = KWALITY_LINKS[linkId];
  } else {
    // Find by route
    entry = Object.values(KWALITY_LINKS).find(item => item.route === href);
  }

  // If entry exists and live is false (or link has data-inert), make it inert
  if ((entry && !entry.live) || linkEl.getAttribute('data-inert') === 'true') {
    e.preventDefault();
    e.stopPropagation();
    // Do nothing: no navigation, no new tab, no scroll jump, no URL change.
    return false;
  }
}, true); // Capture phase to intercept reliably

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { KWALITY_LINKS };
}