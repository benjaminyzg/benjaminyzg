$w.onReady(function () {
  const hero = $w('#byHero1');
  hero.setAttribute('primary-url', '/store');
  hero.setAttribute('secondary-url', '/services');

  const services = $w('#byServices1');
  services.setAttribute('eyebrow', 'SERVICES & ADVISORY');
  services.setAttribute('heading', 'Scoped Services & Commercial Collaboration');
  services.setAttribute(
    'subtext',
    'Direct engineering support and advisory across government, capital markets, healthcare, and sustainability.'
  );
  services.setAttribute('cta-label', 'Book a Discovery Call');
  services.setAttribute('cta-url', '/bookings');
  services.setAttribute(
    'items',
    JSON.stringify([
      {
        badge: 'Migration',
        title: 'Wix Velo & Custom Element Migration',
        price: 'Scoped',
        description:
          'Turn slow, iframe-heavy Wix sites into clean, GitHub-managed Shadow DOM components built for mobile.',
        linkLabel: 'Inquire',
        linkUrl: '/bookings'
      },
      {
        badge: 'Engineering',
        title: 'ML & Full-Stack Prototyping',
        price: 'Scoped',
        description:
          'Rapid concept-to-market builds for time-sensitive web apps, APIs, and domain-specific machine learning models.',
        linkLabel: 'Inquire',
        linkUrl: '/bookings'
      },
      {
        badge: 'Advisory',
        title: 'Advisory & Conference Speaking',
        price: 'Nominal Fee',
        description:
          'Available for consultancy and public speaking across government, capital markets, healthcare, and sustainability.',
        linkLabel: 'Book Call',
        linkUrl: '/bookings'
      }
    ])
  );
});