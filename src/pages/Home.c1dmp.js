$w.onReady(function () {
  const hero = $w('#byHero1'); // match your element's ID
  hero.setAttribute('primary-url', '/store');
  hero.setAttribute('secondary-url', '/services');
});