/* =========================================================
   鳳尾手作｜作品大圖燈箱元件 (Lightbox Component)
   支援點擊背景、關閉鈕、鍵盤 Esc / ← / → 與 URL Deep Linking
   ========================================================= */

window.Fengwei = window.Fengwei || {};

window.Fengwei.lightbox = (function () {
  const TRANSPARENT_IMG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'/%3E";

  let currentList = [];
  let currentIndex = 0;
  let pushedHistory = false;

  let rootEl, imgEl, catEl, titleEl, descEl, tagsEl, counterEl, igLinkEl, prevBtn, nextBtn, closeBtn;

  function cacheDom() {
    rootEl = document.getElementById('workLightbox');
    imgEl = document.getElementById('lbImage');
    catEl = document.getElementById('lbCategory');
    titleEl = document.getElementById('lbTitle');
    descEl = document.getElementById('lbDesc');
    tagsEl = document.getElementById('lbTags');
    counterEl = document.getElementById('lbCounter');
    igLinkEl = document.getElementById('lbIgLink');
    prevBtn = document.getElementById('lbPrev');
    nextBtn = document.getElementById('lbNext');
    closeBtn = document.getElementById('lbClose');
  }

  function getCategoryLabel(categoryId) {
    const cfg = window.Fengwei && window.Fengwei.siteConfig;
    if (cfg && typeof cfg.getCategoryLabel === 'function') {
      return cfg.getCategoryLabel(categoryId);
    }
    return '';
  }

  function updateWorkUrl(workId, mode) {
    try {
      const url = new URL(window.location.href);
      if (workId) {
        url.searchParams.set('work', workId);
      } else {
        url.searchParams.delete('work');
      }
      const nextUrl = url.pathname + url.search + url.hash;
      if (mode === 'push') {
        window.history.pushState({ fwLightbox: true, work: workId }, '', nextUrl);
      } else {
        window.history.replaceState({ fwLightbox: Boolean(workId), work: workId || '' }, '', nextUrl);
      }
    } catch (_) {
      // 忽略部分受限環境（如特殊 file:// 設定）的 history API 錯誤
    }
  }

  function renderCurrent() {
    const item = currentList[currentIndex];
    if (!item) return;

    imgEl.src = item.image;
    imgEl.alt = item.title;
    catEl.textContent = getCategoryLabel(item.category);
    titleEl.textContent = item.title;
    descEl.textContent = item.detailDesc;
    counterEl.textContent = (currentIndex + 1) + ' / ' + currentList.length;

    tagsEl.textContent = '';
    (item.tags || []).forEach(function (tag) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lightbox-tag';
      btn.textContent = '#' + tag;
      btn.title = '查看所有 #' + tag + ' 作品';
      btn.addEventListener('click', function () {
        close({ skipHistoryBack: true });
        if (window.Fengwei && window.Fengwei.gallery && window.Fengwei.gallery.filterByTag) {
          window.Fengwei.gallery.filterByTag(tag);
        }
      });
      tagsEl.appendChild(btn);
    });

    if (igLinkEl && window.Fengwei.siteConfig) {
      igLinkEl.href = window.Fengwei.siteConfig.links.instagram;
    }

    const showNav = currentList.length > 1;
    prevBtn.style.display = showNav ? 'flex' : 'none';
    nextBtn.style.display = showNav ? 'flex' : 'none';
  }

  function isOpen() {
    return Boolean(rootEl && rootEl.classList.contains('is-open'));
  }

  function open(list, index, options) {
    const opts = options || {};
    currentList = list || [];
    currentIndex = Math.max(0, Math.min(index || 0, currentList.length - 1));
    if (!currentList.length) return;

    renderCurrent();
    rootEl.classList.add('is-open');
    document.body.style.overflow = 'hidden';

    const currentItem = currentList[currentIndex];
    if (!opts.skipHistory && currentItem) {
      updateWorkUrl(currentItem.id, 'push');
      pushedHistory = true;
    } else {
      pushedHistory = false;
    }
  }

  function close(options) {
    if (!rootEl || !isOpen()) return;
    const opts = options || {};

    rootEl.classList.remove('is-open');
    document.body.style.overflow = '';
    imgEl.src = TRANSPARENT_IMG;
    imgEl.alt = '';

    if (opts.fromPopstate) {
      pushedHistory = false;
      return;
    }

    if (opts.skipHistoryBack) {
      pushedHistory = false;
      updateWorkUrl('', 'replace');
      return;
    }

    if (pushedHistory) {
      pushedHistory = false;
      try {
        window.history.back();
      } catch (_) {
        updateWorkUrl('', 'replace');
      }
    } else {
      updateWorkUrl('', 'replace');
    }
  }

  function step(delta) {
    if (currentList.length <= 1) return;
    currentIndex = (currentIndex + delta + currentList.length) % currentList.length;
    renderCurrent();
    const currentItem = currentList[currentIndex];
    if (currentItem) {
      updateWorkUrl(currentItem.id, 'replace');
    }
  }

  function init() {
    cacheDom();
    if (!rootEl) return;

    closeBtn.addEventListener('click', function () {
      close();
    });
    prevBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      step(-1);
    });
    nextBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      step(1);
    });

    rootEl.addEventListener('click', function (e) {
      if (e.target === rootEl) close();
    });

    document.addEventListener('keydown', function (e) {
      if (!isOpen()) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'ArrowRight') step(1);
    });
  }

  return { init: init, open: open, close: close, isOpen: isOpen };
})();
