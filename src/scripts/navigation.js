/* =========================================================
   鳳尾手作｜導覽列、手機選單與捲動浮現動畫 (Navigation)
   ========================================================= */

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
  const header = document.getElementById('siteHeader');
  const toggleBtn = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  if (!toggleBtn || !mobileMenu) return;

  function setMenuOpen(open) {
    mobileMenu.classList.toggle('is-open', open);
    toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggleBtn.setAttribute('aria-label', open ? '關閉導覽選單' : '開啟導覽選單');
  }

  toggleBtn.addEventListener('click', function () {
    setMenuOpen(!mobileMenu.classList.contains('is-open'));
  });

  mobileMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      setMenuOpen(false);
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
      setMenuOpen(false);
      toggleBtn.focus({ preventScroll: true });
    }
  });

  document.addEventListener('click', function (e) {
    if (!mobileMenu.classList.contains('is-open')) return;
    if (header && e.target instanceof Node && !header.contains(e.target)) {
      setMenuOpen(false);
    }
  });

  window.addEventListener(
    'resize',
    function () {
      if (window.innerWidth > 760 && mobileMenu.classList.contains('is-open')) {
        setMenuOpen(false);
      }
    },
    { passive: true }
  );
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
    { threshold: 0, rootMargin: '0px 0px -10px 0px' }
  );

  els.forEach(function (el) {
    observer.observe(el);
  });
}

function initHeroParallax() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let ticking = false;

  function update() {
    ticking = false;
    if (window.innerWidth <= 960) {
      hero.style.setProperty('--hero-py-main', '0px');
      hero.style.setProperty('--hero-py-float', '0px');
      return;
    }

    const rect = hero.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    if (rect.bottom < -80 || rect.top > vh + 80) return;

    const progress = Math.max(-0.5, Math.min(1, -rect.top / Math.max(1, rect.height)));
    const mainShift = Math.max(-14, Math.min(14, progress * -16));
    const floatShift = Math.max(-22, Math.min(22, progress * 24));
    hero.style.setProperty('--hero-py-main', mainShift.toFixed(1) + 'px');
    hero.style.setProperty('--hero-py-float', floatShift.toFixed(1) + 'px');
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
}

function initSoonPortals() {
  const toastEl = document.getElementById('fwSoonToast');
  if (!toastEl) return;

  let hideTimer = null;

  document.addEventListener('click', function (e) {
    const trigger = e.target instanceof Element ? e.target.closest('[data-future-route]') : null;
    if (!trigger) return;

    e.preventDefault();
    const label = trigger.getAttribute('data-soon-label') || trigger.textContent.replace(/[›↗]/g, '').trim();
    toastEl.textContent = label
      ? '「' + label + '」獨立分頁籌備中，即將上線'
      : '此獨立分頁籌備中，即將上線';
    toastEl.classList.add('is-visible');

    if (hideTimer !== null) {
      window.clearTimeout(hideTimer);
    }
    hideTimer = window.setTimeout(function () {
      toastEl.classList.remove('is-visible');
      hideTimer = null;
    }, 2300);
  });
}

export function initNavigation() {
  initStickyHeader();
  initMobileMenu();
  initScrollReveal();
  initHeroParallax();
  initSoonPortals();

  const yearEl = document.getElementById('copyrightYear');
  if (yearEl) {
    yearEl.textContent = String(Math.max(2027, new Date().getFullYear()));
  }
}
