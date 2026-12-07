/**
 * Central Link Configuration
 * Each link has: { id, label, route, live }
 * - live: true  -> active destination present in the repository
 * - live: false -> inert link (no navigation, no reload, no scroll jump)
 */
const KWALITY_LINKS = {
  // Primary Wireframe Navigation (Active)
  'site-home': { id: 'site-home', label: 'Home', route: '/', live: true },

  // About Us
  'about-about': { id: 'about-about', label: 'About', route: '/about/about', live: true },
  'about-our-company': { id: 'about-our-company', label: 'Our Company', route: '/about/our-company', live: true },
  'about-our-story': { id: 'about-our-story', label: 'Our Story', route: '/about/our-story', live: true },
  'about-leadership': { id: 'about-leadership', label: 'Leadership', route: '/about/leadership', live: true },

  // Existing Legacy About Subpages (Active on disk)
  'about-company-profile': { id: 'about-company-profile', label: 'Company Profile', route: '/about/company-profile', live: true },
  'about-mission-vision': { id: 'about-mission-vision', label: 'Mission & Vision', route: '/about/mission-vision', live: true },
  'about-training-development': { id: 'about-training-development', label: 'Training & Development', route: '/about/training-development', live: true },
  'about-awards-certifications': { id: 'about-awards-certifications', label: 'Awards & Certifications', route: '/about/awards-certifications', live: true },
  'about-news': { id: 'about-news', label: 'News & Media', route: '/about/news', live: true },
  'about-csr': { id: 'about-csr', label: 'CSR Initiatives', route: '/about/csr', live: true },
  'about-gallery': { id: 'about-gallery', label: 'Gallery', route: '/about/gallery', live: true },
  'about-graviss-group': { id: 'about-graviss-group', label: 'Graviss Group', route: '/about/graviss-group', live: true },

  // Facility (Provisional Top-Level Label — easy to update centrally)
  'facility-where-we-are-present': { id: 'facility-where-we-are-present', label: 'Where We Are Present', route: '/facility/where-we-are-present', live: true },
  'facility-new-factory': { id: 'facility-new-factory', label: 'New Factory', route: '/facility/new-factory', live: true },
  'facility-distribution-capability': { id: 'facility-distribution-capability', label: 'Distribution Capability', route: '/facility/distribution-capability', live: true },
  'facility-certifications': { id: 'facility-certifications', label: 'Certifications', route: '/about/awards-certifications', live: true },

  // Brands
  'site-brands': { id: 'site-brands', label: 'Brands', route: '/brands', live: true },
  'brand-kwality': { id: 'brand-kwality', label: 'Kwality', route: '/brands/kwality', live: true },
  'brand-hersheys-reeses': { id: 'brand-hersheys-reeses', label: "HERSHEY'S & REESE'S", route: '/brands/hersheys-reeses', live: true },
  'brand-del-monte': { id: 'brand-del-monte', label: 'Del Monte', route: '/brands/del-monte', live: true },
  'brand-baskin-robbins': { id: 'brand-baskin-robbins', label: 'Baskin Robbins', route: '/brands/baskin-robbins', live: true },
  'brand-private-labels': { id: 'brand-private-labels', label: 'Other Private Labels', route: '/brands/private-labels', live: true },

  // Careers (Single Page)
  'site-careers': { id: 'site-careers', label: 'Careers', route: '/careers', live: true },
  'careers-why-work-with-us': { id: 'careers-why-work-with-us', label: 'Why Work With Us', route: '/careers#why-work-with-us', live: true },
  'careers-explore-opportunities': { id: 'careers-explore-opportunities', label: 'Explore Opportunities', route: '/careers#explore-opportunities', live: true },

  // Contact Us
  'site-contact': { id: 'site-contact', label: 'Contact Us', route: '/contact', live: true },
  'contact-customer-feedback': { id: 'contact-customer-feedback', label: 'Customer Feedback', route: '/contact#customer-feedback', live: true },
  'contact-brand-collaboration': { id: 'contact-brand-collaboration', label: 'Consumer & Brand Collaboration', route: '/contact#brand-collaboration', live: true },
  'contact-supplier-vendor': { id: 'contact-supplier-vendor', label: 'Supplier & Vendor', route: '/contact#supplier-vendor', live: true },

  // Legacy Unbuilt Routes (Kept Inert Safely)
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
  'product-food-all': { id: 'product-food-all', label: 'All Food Products', route: '/products/food', live: false },
  'product-food-paneer': { id: 'product-food-paneer', label: 'Paneer', route: '/products/food/paneer', live: false },
  'product-food-vegetables': { id: 'product-food-vegetables', label: 'Vegetables', route: '/products/food/vegetables', live: false },
  'product-food-rice': { id: 'product-food-rice', label: 'Rice', route: '/products/food/rice', live: false },
  'product-food-drinks': { id: 'product-food-drinks', label: 'Drinks & Beverages', route: '/products/food/drinks', live: false },
  'product-private-label': { id: 'product-private-label', label: 'Private Label', route: '/products/private-label', live: false },
  'recipe-arabic-paneer': { id: 'recipe-arabic-paneer', label: 'Arabic Paneer', route: '/recipes/arabic-paneer', live: false },
  'recipe-malai-paneer': { id: 'recipe-malai-paneer', label: 'Malai Paneer', route: '/recipes/malai-paneer', live: false },
  'recipe-ice-cream-cake': { id: 'recipe-ice-cream-cake', label: 'Ice Cream Cake', route: '/recipes/ice-cream-cake', live: false },
  'reach-ecommerce': { id: 'reach-ecommerce', label: 'E-Commerce', route: '/reach/e-commerce', live: false },
  'reach-export': { id: 'reach-export', label: 'Export Reach', route: '/reach/export', live: false },
  'reach-uae': { id: 'reach-uae', label: 'UAE Reach', route: '/reach/uae', live: false },
  'play-game': { id: 'play-game', label: 'Play Game', route: '/play-game', live: false }
};

/**
 * Capture-phase click guard:
 * Only prevents navigation for routes explicitly configured with live: false or data-inert="true".
 */
document.addEventListener('click', (e) => {
  const linkEl = e.target.closest('a[data-link-id], a[data-inert="true"], a[href^="/products/"], a[href^="/recipes/"], a[href^="/reach/"], a[href="/play-game"]');

  if (!linkEl) return;

  const linkId = linkEl.getAttribute('data-link-id');
  const href = linkEl.getAttribute('href');

  let entry = null;
  if (linkId && KWALITY_LINKS[linkId]) {
    entry = KWALITY_LINKS[linkId];
  } else if (href) {
    entry = Object.values(KWALITY_LINKS).find((item) => item.route === href);
  }

  if ((entry && !entry.live) || linkEl.getAttribute('data-inert') === 'true') {
    e.preventDefault();
    e.stopPropagation();
    return false;
  }
}, true);

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { KWALITY_LINKS };
}
