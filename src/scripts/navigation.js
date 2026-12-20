/* =========================================================
   鳳尾手作｜導覽列、手機選單與捲動浮現動畫 (Navigation)
   ========================================================= */

function initScrollEffects() {
  const header = document.getElementById('siteHeader');
  const bar = document.getElementById('scrollProgress');
  const hero = document.querySelector('.hero');
  const reduceMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (bar && reduceMotion) {
    bar.style.setProperty('--scroll-p', '0');
  }

  if (!header && !bar && !hero) return;

  let ticking = false;
  let heroRafId = null;
  let curMain = 0;
  let curFloat = 0;
  let targetMain = 0;
  let targetFloat = 0;
  let lastFocusBlurY = window.scrollY;
  const HERO_LERP = 0.16;

  function applyHeroParallax() {
    if (!hero) return;
    hero.style.setProperty('--hero-py-main', curMain.toFixed(2) + 'px');
    hero.style.setProperty('--hero-py-float', curFloat.toFixed(2) + 'px');
  }

  function tickHeroLerp() {
    const dMain = targetMain - curMain;
    const dFloat = targetFloat - curFloat;
    let moving = false;

    if (Math.abs(dMain) > 0.04) {
      curMain += dMain * HERO_LERP;
      moving = true;
    } else {
      curMain = targetMain;
    }

    if (Math.abs(dFloat) > 0.04) {
      curFloat += dFloat * HERO_LERP;
      moving = true;
    } else {
      curFloat = targetFloat;
    }

    applyHeroParallax();

    if (moving) {
      heroRafId = window.requestAnimationFrame(tickHeroLerp);
    } else {
      heroRafId = null;
    }
  }

  function startHeroLerp() {
    if (heroRafId === null) {
      heroRafId = window.requestAnimationFrame(tickHeroLerp);
    }
  }

  function update(snapHero) {
    ticking = false;
    const scrollY = window.scrollY;

    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 16);

      // 鍵盤 Esc 關閉下拉後若使用者累積捲動頁面超過 16px，自動釋放未展開按鈕的殘留焦點框
      const activeEl = document.activeElement;
      const isClosedTriggerFocused =
        activeEl instanceof HTMLElement &&
        header.contains(activeEl) &&
        activeEl.matches('[data-flyout-trigger]') &&
        activeEl.getAttribute('aria-expanded') !== 'true';

      if (isClosedTriggerFocused) {
        if (!snapHero && Math.abs(scrollY - lastFocusBlurY) > 16) {
          activeEl.blur();
          lastFocusBlurY = scrollY;
        }
      } else {
        lastFocusBlurY = scrollY;
      }
    }

    if (bar && !reduceMotion) {
      const doc = document.documentElement;
      const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
      const ratio = maxScroll > 0 ? Math.max(0, Math.min(1, scrollY / maxScroll)) : 0;
      bar.style.setProperty('--scroll-p', ratio.toFixed(4));
    }

    if (hero && !reduceMotion) {
      if (window.innerWidth <= 960) {
        targetMain = 0;
        targetFloat = 0;
        curMain = 0;
        curFloat = 0;
        applyHeroParallax();
      } else {
        const rect = hero.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        if (rect.bottom >= -80 && rect.top <= vh + 80) {
          const progress = Math.max(-0.5, Math.min(1, -rect.top / Math.max(1, rect.height)));
          targetMain = Math.max(-14, Math.min(14, progress * -16));
          targetFloat = Math.max(-22, Math.min(22, progress * 24));
          if (snapHero) {
            curMain = targetMain;
            curFloat = targetFloat;
            applyHeroParallax();
          } else {
            startHeroLerp();
          }
        }
      }
    }
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(function () {
        update(false);
      });
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update(true);
}

function initMobileMenu() {
  const header = document.getElementById('siteHeader');
  const toggleBtn = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const scrim = document.getElementById('navFlyoutScrim');
  if (!toggleBtn || !mobileMenu) return;

  function setMenuOpen(open) {
    mobileMenu.classList.toggle('is-open', open);
    toggleBtn.classList.toggle('is-open', open);
    toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggleBtn.setAttribute('aria-label', open ? '關閉導覽選單' : '開啟導覽選單');
    if (scrim && window.innerWidth <= 760) {
      scrim.classList.toggle('is-open', open);
    } else if (scrim && !open) {
      scrim.classList.remove('is-open');
    }
  }

  toggleBtn.addEventListener('click', function () {
    setMenuOpen(!mobileMenu.classList.contains('is-open'));
  });

  if (scrim) {
    scrim.addEventListener('click', function () {
      if (mobileMenu.classList.contains('is-open')) {
        setMenuOpen(false);
      }
    });
  }

  mobileMenu.querySelectorAll('a, [data-future-route]').forEach(function (item) {
    item.addEventListener('click', function () {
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

function initAnnouncementBar() {
  const bar = document.getElementById('siteAnnouncement');
  const textEl = document.getElementById('announcementText');
  const linkEl = document.getElementById('announcementLink');
  const linkLabelEl = document.getElementById('announcementLinkLabel');
  const closeBtn = document.getElementById('announcementClose');
  if (!bar || !textEl) return;

  const STORAGE_KEY = 'fw_dismissed_announcement';

  function getDismissed() {
    try {
      return window.sessionStorage.getItem(STORAGE_KEY) || '';
    } catch (_) {
      return '';
    }
  }

  function setDismissed(msg) {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, msg);
    } catch (_) {
      // 忽略私密瀏覽限制
    }
  }

  function applyAnnouncement(cfg) {
    const data = cfg || {};
    const enabled = Boolean(data.enabled && data.text);
    const text = String(data.text || '').trim();

    if (!enabled || (text && getDismissed() === text)) {
      bar.hidden = true;
      return;
    }

    textEl.textContent = text;

    if (linkEl && linkLabelEl) {
      const ctaLabel = String(data.ctaLabel || '').trim();
      const href = String(data.href || '').trim();
      if (ctaLabel && href) {
        linkLabelEl.textContent = ctaLabel;
        linkEl.setAttribute('href', href);
        if (data.external) {
          linkEl.setAttribute('target', '_blank');
          linkEl.setAttribute('rel', 'noopener noreferrer');
        } else {
          linkEl.removeAttribute('target');
          linkEl.removeAttribute('rel');
        }
        linkEl.hidden = false;
      } else {
        linkEl.hidden = true;
      }
    }

    bar.hidden = false;
  }

  // 若靜態設定啟用但本階段已被關閉，則維持隱藏
  if (!bar.hidden) {
    const initialText = (textEl.textContent || '').trim();
    if (initialText && getDismissed() === initialText) {
      bar.hidden = true;
    }
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', function () {
      const currentText = (textEl.textContent || '').trim();
      if (currentText) setDismissed(currentText);
      bar.hidden = true;
    });
  }

  // 預留管理後台動態設定介面（日後串接 API 直接呼叫 window.Fengwei.setAnnouncement）
  window.Fengwei = window.Fengwei || {};
  window.Fengwei.setAnnouncement = applyAnnouncement;
}

function initDesktopMegaMenu() {
  const header = document.getElementById('siteHeader');
  const flyout = document.getElementById('navFlyout');
  const scrim = document.getElementById('navFlyoutScrim');
  if (!header || !flyout) return;

  const triggers = Array.from(header.querySelectorAll('[data-flyout-trigger]'));
  const panels = Array.from(flyout.querySelectorAll('[data-flyout-panel]'));
  if (!triggers.length || !panels.length) return;

  let activeId = '';
  let openTimer = null;
  let closeTimer = null;
  let lastHoverOpenId = '';
  let lastHoverOpenAt = 0;

  function clearTimers() {
    if (openTimer !== null) {
      window.clearTimeout(openTimer);
      openTimer = null;
    }
    if (closeTimer !== null) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }
  }

  function setActive(id) {
    activeId = id || '';
    const isOpen = Boolean(activeId);
    if (!isOpen) {
      lastHoverOpenId = '';
      lastHoverOpenAt = 0;
    }

    triggers.forEach(function (btn) {
      const match = btn.getAttribute('data-flyout-trigger') === activeId;
      btn.setAttribute('aria-expanded', match ? 'true' : 'false');
      btn.classList.toggle('is-open', match);
    });

    panels.forEach(function (panel) {
      const match = panel.getAttribute('data-flyout-panel') === activeId;
      panel.hidden = !match;
      panel.classList.toggle('is-active', match);
    });

    flyout.classList.toggle('is-open', isOpen);
    flyout.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    if (scrim) {
      scrim.classList.toggle('is-open', isOpen);
    }
  }

  function scheduleOpen(id) {
    if (window.innerWidth <= 760) return;
    clearTimers();
    if (activeId) {
      if (activeId !== id) {
        lastHoverOpenId = id;
        lastHoverOpenAt = performance.now();
        setActive(id);
      }
      return;
    }
    openTimer = window.setTimeout(function () {
      openTimer = null;
      lastHoverOpenId = id;
      lastHoverOpenAt = performance.now();
      setActive(id);
    }, 110);
  }

  function scheduleClose() {
    clearTimers();
    closeTimer = window.setTimeout(function () {
      closeTimer = null;
      setActive('');
    }, 150);
  }

  triggers.forEach(function (btn) {
    const id = btn.getAttribute('data-flyout-trigger') || '';
    btn.addEventListener('pointerenter', function (e) {
      if (e.pointerType === 'mouse') scheduleOpen(id);
    });
    btn.addEventListener('click', function () {
      clearTimers();
      // 防止 hover 剛自動展開 110ms 後使用者順手點擊反而把面板關掉
      if (
        activeId === id &&
        lastHoverOpenId === id &&
        performance.now() - lastHoverOpenAt < 450
      ) {
        lastHoverOpenId = '';
        lastHoverOpenAt = 0;
        return;
      }
      lastHoverOpenId = '';
      lastHoverOpenAt = 0;
      setActive(activeId === id ? '' : id);
    });
  });

  header.addEventListener('focusout', function (e) {
    if (!activeId) return;
    // 點擊面板內非聚焦文字／空白處時 relatedTarget 為 null，交由 click / scrim 處理，避免誤關
    if (e.relatedTarget instanceof Node && !header.contains(e.relatedTarget)) {
      clearTimers();
      setActive('');
    }
  });

  const brandEl = header.querySelector('.nav-brand');
  const utilitiesEl = header.querySelector('.nav-utilities');
  [brandEl, utilitiesEl].forEach(function (el) {
    if (!el) return;
    el.addEventListener('pointerenter', function (e) {
      if (e.pointerType === 'mouse' && activeId) {
        scheduleClose();
      }
    });
  });

  flyout.addEventListener('pointerenter', function (e) {
    if (e.pointerType === 'mouse' && activeId) clearTimers();
  });

  header.addEventListener('pointerenter', function (e) {
    if (e.pointerType === 'mouse' && activeId) clearTimers();
  });

  header.addEventListener('pointerleave', function (e) {
    if (e.pointerType === 'mouse') scheduleClose();
  });

  flyout.querySelectorAll('a, [data-future-route]').forEach(function (el) {
    el.addEventListener('click', function () {
      clearTimers();
      setActive('');
    });
  });

  if (scrim) {
    scrim.addEventListener('click', function () {
      clearTimers();
      setActive('');
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && activeId) {
      const prevBtn = triggers.find(function (btn) {
        return btn.getAttribute('data-flyout-trigger') === activeId;
      });
      clearTimers();
      setActive('');
      if (prevBtn && typeof prevBtn.focus === 'function') {
        prevBtn.focus({ preventScroll: true });
      }
    }
  });

  document.addEventListener('click', function (e) {
    if (!activeId) return;
    if (e.target instanceof Node && !header.contains(e.target)) {
      clearTimers();
      setActive('');
    }
  });

  window.addEventListener(
    'resize',
    function () {
      if (window.innerWidth <= 760 && activeId) {
        clearTimers();
        setActive('');
      }
    },
    { passive: true }
  );
}

function initSoonPortals() {
  const toastEl = document.getElementById('fwSoonToast');
  if (!toastEl) return;

  let hideTimer = null;

  document.addEventListener('click', function (e) {
    const trigger = e.target instanceof Element ? e.target.closest('[data-future-route]') : null;
    if (!trigger) return;

    e.preventDefault();
    const route = trigger.getAttribute('data-future-route') || '';
    const label = trigger.getAttribute('data-soon-label') || trigger.textContent.replace(/[›↗]/g, '').trim();
    if (route === '/bag') {
      toastEl.textContent = '「我的訂製袋」將隨產品與選布工坊同步上線，敬請期待';
    } else {
      toastEl.textContent = label
        ? '「' + label + '」獨立分頁籌備中，即將上線'
        : '此獨立分頁籌備中，即將上線';
    }
    toastEl.classList.add('is-visible');

    if (hideTimer !== null) {
      window.clearTimeout(hideTimer);
    }
    hideTimer = window.setTimeout(function () {
      toastEl.classList.remove('is-visible');
      hideTimer = null;
    }, 2400);
  });
}

export function initNavigation() {
  initScrollEffects();
  initDesktopMegaMenu();
  initMobileMenu();
  initScrollReveal();
  initAnnouncementBar();
  initSoonPortals();

  const yearEl = document.getElementById('copyrightYear');
  if (yearEl) {
    yearEl.textContent = String(Math.max(2027, new Date().getFullYear()));
  }
}
