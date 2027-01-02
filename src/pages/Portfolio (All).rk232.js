$w.onReady(function () {
  const cases = $w('#byCaseStudies1');
  cases.setAttribute('eyebrow', 'PORTFOLIO · CASE STUDIES');
  cases.setAttribute('heading', 'Selected Engineering Work');
  cases.setAttribute(
    'subtext',
    'A closer look at how I replace fragile workarounds with clean, maintainable architectures.'
  );
  cases.setAttribute('cta-label', 'Discuss a Project');
  cases.setAttribute('cta-url', '/bookings');
});