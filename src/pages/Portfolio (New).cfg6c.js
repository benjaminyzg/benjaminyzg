$w.onReady(function () {
  const cases = $w('#byCaseStudies1');

  cases.setAttribute('eyebrow', 'PORTFOLIO · CASE STUDIES');
  cases.setAttribute('heading', 'Selected Engineering Work');
  cases.setAttribute(
    'subtext',
    'Real-world B2B architecture and automation built on Wix Velo, Shadow DOM Web Components, and GitHub-backed workflows.'
  );
  cases.setAttribute('cta-label', 'Discuss a Project');
  cases.setAttribute('cta-url', '/bookings');

  cases.setAttribute(
    'items',
    JSON.stringify([
      {
        tag: 'Wix Velo · Shadow DOM',
        title: 'Focus Machinery: Migrating Legacy Iframes to GitHub-Backed Web Components',
        context:
          'Industrial B2B storefront (focusmachinery.com.sg) spanning multiple Kleentek product lines (TP, KF, DH, EDH) plus Sustainability, About, and industry-vertical pages.',
        problem:
          'Legacy HTML/CSS iframe embeds created inconsistent styling, awkward mobile heights, excessive vertical scrolling, and error-prone manual edits inside the Wix Editor.',
        approach: [
          'Connected the site to a GitHub repository (src/public/custom-elements/) for terminal-based validation (node --check) and version-controlled deployments.',
          'Refactored sections into isolated single-file Shadow DOM Web Components (attachShadow({ mode: "open" })), including fm-header.js, fm-product-hero.js, fm-product-series.js, fm-sustainability-section.js, and kleentekProductsData.js.',
          'Standardized compact mobile UX with edge-bleeding section borders and horizontal snap-scroll strips across cards and resources.'
        ],
        outcome:
          'Consistent mobile-first rendering, full CSS isolation across every section, and a repeatable Git-to-Wix deployment pipeline without manual iframe juggling.'
      },
      {
        tag: 'B2B eCommerce · Backend Automation',
        title: 'Focus Machinery: Custom B2B Trade Portal & Automated Shipment Tracking',
        context:
          'Building a dedicated B2B trade portal (store-lab) inside focusmachinery.com.sg to let trade customers browse industrial equipment, sign in, and track orders.',
        problem:
          'Standard out-of-the-box storefront views lacked tailored B2B account workflows, member-specific shipment visibility, and automated post-order CMS record creation.',
        approach: [
          'Built fm-store-prototype.js wired to live Wix Stores products, member login/logout flows (logoutBtn), and B2BTradeProfiles account support.',
          'Implemented secure backend CMS queries (getMyB2BShipments in src/backend/store-prototype.web.js) scoped to the authenticated member.',
          'Automated shipment row creation on new orders via Wix backend event hooks (src/backend/events.js).'
        ],
        outcome:
          'A streamlined B2B self-service portal backed by live Wix Stores data and automated order-to-shipment tracking inside Wix CMS.'
      }
    ])
  );
});