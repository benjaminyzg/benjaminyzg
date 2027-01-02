$w.onReady(function () {
  const services = $w('#byServicesPage1');

  services.setAttribute('eyebrow', 'SERVICES & ADVISORY');
  services.setAttribute(
    'heading',
    'Scoped engineering work—built cleanly, documented properly, and handed over ready to run.'
  );
  services.setAttribute(
    'subtext',
    'Direct technical execution for Wix Velo migrations, rapid full-stack/ML prototyping, and domain advisory across healthcare, capital markets, government, and sustainability.'
  );
  services.setAttribute('cta-label', 'Book a Discovery Call');
  services.setAttribute('cta-url', '/bookings');

  services.setAttribute(
    'items',
    JSON.stringify([
      {
        badge: 'Migration',
        title: 'Wix Velo & Shadow DOM Migration',
        price: 'Fixed Scope',
        description:
          'Audit of legacy HTML/CSS embeds, conversion to isolated single-file .js Shadow DOM Web Components, compact mobile UX (edge-bleeding borders, horizontal snap-scroll), GitHub repo wiring, and clean terminal verification handoff.',
        linkLabel: 'Book Call',
        linkUrl: '/bookings'
      },
      {
        badge: 'Engineering',
        title: 'ML & Full-Stack Prototyping',
        price: 'Fixed Sprint',
        description:
          'Low-latency web app or API build, domain-specific or time-series ML workflow, or local CPU LLM tooling (WSL + open-weight models) with clean deployment documentation.',
        linkLabel: 'Book Call',
        linkUrl: '/bookings'
      },
      {
        badge: 'Advisory',
        title: 'Advisory & Conference Speaking',
        price: 'Nominal Fee',
        description:
          'Technical architecture reviews, AI/digital strategy advisory across government, capital markets, healthcare, and sustainability, plus talks and workshops at international forums.',
        linkLabel: 'Inquire',
        linkUrl: '/bookings'
      }
    ])
  );
});