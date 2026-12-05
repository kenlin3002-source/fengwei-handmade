/* =========================================================
   鳳尾手作｜導覽列、手機選單與捲動浮現動畫 (Navigation)
   ========================================================= */

window.Fengwei = window.Fengwei || {};

window.Fengwei.navigation = (function () {
  function initStickyHeader() {
    const header = document.getElementById('siteHeader');
    if (!header) return;

    function onScroll() {
      header.classList.toggle('is-scrolled', window.scrollY > 16);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initMobileMenu() {
    const toggleBtn = document.getElementById('navToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    if (!toggleBtn || !mobileMenu) return;

    toggleBtn.addEventListener('click', function () {
      const open = mobileMenu.classList.toggle('is-open');
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('is-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function initScrollReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;

    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    els.forEach(function (el) {
      observer.observe(el);
    });
  }

  function init() {
    initStickyHeader();
    initMobileMenu();
    initScrollReveal();
  }

  return { init: init };
})();
