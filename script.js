// Scroll reveal + active nav link. Content stays visible without JS.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;

  // Active section highlight in the top nav
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-links a'));
  var map = {};
  links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });

  if (!('IntersectionObserver' in window)) return;

  var navObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting && map[e.target.id]) {
        links.forEach(function (a) { a.classList.remove('is-active'); a.removeAttribute('aria-current'); });
        map[e.target.id].classList.add('is-active');
        map[e.target.id].setAttribute('aria-current', 'true');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  Object.keys(map).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) navObs.observe(el);
  });

  if (reduce) return;

  // Reveal on scroll
  var selector = [
    '.section-head', '.prose', '.card', '.research', '.col', '.tl-item',
    '.edu', '.award-list li', '.skills > div', '.lang-list li',
    '.closing', '.contact-list li', '.fact'
  ].join(',');
  var items = Array.prototype.slice.call(document.querySelectorAll(selector));
  root.classList.add('js-reveal');

  // Stagger siblings slightly
  items.forEach(function (el) {
    var i = Array.prototype.indexOf.call(el.parentNode.children, el);
    el.style.setProperty('--d', Math.min(i, 6) * 70 + 'ms');
  });

  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('is-in');
        obs.unobserve(e.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach(function (el) { obs.observe(el); });
})();
