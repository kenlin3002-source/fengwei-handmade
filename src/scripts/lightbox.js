/* =========================================================
   鳳尾手作｜作品大圖燈箱元件 (Lightbox Component)
   支援點擊背景、關閉鈕、鍵盤 Esc / ← / → / Tab Focus Trap 與 URL Deep Linking
   ========================================================= */

import { siteConfig } from '../data/siteConfig.js';
import { withBase } from '../utils/url.js';

export const lightbox = (function () {
  const TRANSPARENT_IMG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'/%3E";

  let currentList = [];
  let currentIndex = 0;
  let currentImageIndex = 0;
  let pushedHistory = false;
  let touchStartX = 0;
  let touchStartY = 0;
  let isSwipingHorizontal = false;
  let isZoomed = false;
  let lastFocusedEl = null;
  let onTagClickHandler = null;
  let copyFeedbackTimer = null;
  const preloadedUrls = new Set();

  let rootEl,
    dialogEl,
    mediaEl,
    stageEl,
    infoEl,
    imgEl,
    zoomBtn,
    photoCounterEl,
    dotsEl,
    catEl,
    titleEl,
    descEl,
    tagsEl,
    counterEl,
    igLinkEl,
    copyBtn,
    copyLabelEl,
    prevBtn,
    nextBtn,
    closeBtn;

  function cacheDom() {
    rootEl = document.getElementById('workLightbox');
    dialogEl = rootEl ? rootEl.querySelector('.lightbox-dialog') : null;
    mediaEl = document.getElementById('lbMedia');
    stageEl = mediaEl ? mediaEl.querySelector('.lightbox-stage') : null;
    infoEl = rootEl ? rootEl.querySelector('.lightbox-info') : null;
    imgEl = document.getElementById('lbImage');
    zoomBtn = document.getElementById('lbZoom');
    photoCounterEl = document.getElementById('lbPhotoCounter');
    dotsEl = document.getElementById('lbDots');
    catEl = document.getElementById('lbCategory');
    titleEl = document.getElementById('lbTitle');
    descEl = document.getElementById('lbDesc');
    tagsEl = document.getElementById('lbTags');
    counterEl = document.getElementById('lbCounter');
    igLinkEl = document.getElementById('lbIgLink');
    copyBtn = document.getElementById('lbCopyBtn');
    copyLabelEl = document.getElementById('lbCopyLabel');
    prevBtn = document.getElementById('lbPrev');
    nextBtn = document.getElementById('lbNext');
    closeBtn = document.getElementById('lbClose');
  }

  function resolveImageUrl(path) {
    if (!path) return '';
    if (/^(https?:|data:|\/)/i.test(path)) return path;
    return withBase(path);
  }

  function getWorkImages(item) {
    const raw =
      item && Array.isArray(item.images) && item.images.length > 0
        ? item.images
        : item && item.image
          ? [item.image]
          : [];
    return raw.map(resolveImageUrl);
  }

  function getCategoryLabel(categoryId) {
    if (siteConfig && typeof siteConfig.getCategoryLabel === 'function') {
      return siteConfig.getCategoryLabel(categoryId);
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

  function preloadUrl(url) {
    if (!url || preloadedUrls.has(url)) return;
    preloadedUrls.add(url);
    const img = new Image();
    img.src = url;
  }

  function preloadAdjacentImages() {
    if (!currentList.length) return;
    const curItem = currentList[currentIndex];
    const curImgs = getWorkImages(curItem);
    if (curImgs[currentImageIndex + 1]) preloadUrl(curImgs[currentImageIndex + 1]);
    if (curImgs[currentImageIndex - 1]) preloadUrl(curImgs[currentImageIndex - 1]);

    if (currentList.length > 1) {
      const nextWork = currentList[(currentIndex + 1) % currentList.length];
      const prevWork = currentList[(currentIndex - 1 + currentList.length) % currentList.length];
      const nextImgs = getWorkImages(nextWork);
      const prevImgs = getWorkImages(prevWork);
      if (nextImgs.length) preloadUrl(nextImgs[0]);
      if (prevImgs.length) preloadUrl(prevImgs[prevImgs.length - 1]);
    }
  }

  function setMainImage(src, alt) {
    const nextSrc = src || '';
    imgEl.alt = alt || '';
    if (imgEl.getAttribute('src') === nextSrc) {
      imgEl.classList.remove('is-switching');
      return;
    }

    imgEl.classList.add('is-switching');
    const clearSwitch = function () {
      imgEl.classList.remove('is-switching');
    };
    imgEl.onload = clearSwitch;
    imgEl.onerror = clearSwitch;
    imgEl.src = nextSrc;
    if (imgEl.complete) {
      window.requestAnimationFrame(clearSwitch);
    }
  }

  function resetZoom() {
    isZoomed = false;
    if (stageEl) stageEl.classList.remove('is-zoomed');
    if (imgEl) {
      imgEl.style.transformOrigin = 'center center';
      imgEl.style.transform = '';
      imgEl.style.opacity = '';
      imgEl.classList.remove('is-dragging');
    }
    if (zoomBtn) {
      zoomBtn.classList.remove('is-active');
      zoomBtn.setAttribute('aria-pressed', 'false');
      zoomBtn.setAttribute('aria-label', '放大檢視細節');
    }
  }

  function toggleZoom(clientX, clientY) {
    if (!stageEl || !imgEl) return;
    if (isZoomed) {
      resetZoom();
      return;
    }
    isZoomed = true;
    stageEl.classList.add('is-zoomed');
    if (zoomBtn) {
      zoomBtn.classList.add('is-active');
      zoomBtn.setAttribute('aria-pressed', 'true');
      zoomBtn.setAttribute('aria-label', '還原圖片大小');
    }
    if (typeof clientX === 'number' && typeof clientY === 'number') {
      updateZoomOrigin(clientX, clientY);
    }
  }

  function updateZoomOrigin(clientX, clientY) {
    if (!isZoomed || !stageEl || !imgEl) return;
    const rect = stageEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const xPct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
    imgEl.style.transformOrigin = xPct.toFixed(1) + '% ' + yPct.toFixed(1) + '%';
  }

  function resetCopyState() {
    if (copyFeedbackTimer !== null) {
      window.clearTimeout(copyFeedbackTimer);
      copyFeedbackTimer = null;
    }
    if (copyBtn) copyBtn.classList.remove('is-copied');
    if (copyLabelEl) copyLabelEl.textContent = '一鍵複製詢價句';
  }

  function buildInquiryText(item) {
    const catLabel = getCategoryLabel(item.category);
    const titlePart = item && item.title ? '「' + item.title + '」' : '這款作品';
    const catPart = catLabel ? '（' + catLabel + '）' : '';
    return '您好！我在鳳尾手作官網看到' + titlePart + catPart + '，想詢問是否有現貨或可客製選布？';
  }

  function copyInquiryPhrase() {
    const item = currentList[currentIndex];
    if (!item) return;
    const text = buildInquiryText(item);

    function showSuccess() {
      resetCopyState();
      if (copyBtn) copyBtn.classList.add('is-copied');
      if (copyLabelEl) copyLabelEl.textContent = '已複製詢價句 ✓';
      copyFeedbackTimer = window.setTimeout(resetCopyState, 2200);
    }

    function fallbackCopy() {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showSuccess();
      } catch (_) {
        if (copyLabelEl) copyLabelEl.textContent = '請手動截圖私訊 IG';
      }
    }

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(showSuccess).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  function renderCurrent() {
    const item = currentList[currentIndex];
    if (!item) return;

    resetZoom();
    resetCopyState();

    const images = getWorkImages(item);
    if (currentImageIndex >= images.length) currentImageIndex = 0;

    setMainImage(
      images[currentImageIndex] || '',
      item.title + (images.length > 1 ? '（第 ' + (currentImageIndex + 1) + ' 張）' : '')
    );
    catEl.textContent = getCategoryLabel(item.category);
    titleEl.textContent = item.title;
    descEl.textContent = item.detailDesc;
    counterEl.textContent = (currentIndex + 1) + ' / ' + currentList.length;

    if (photoCounterEl) {
      if (images.length > 1) {
        photoCounterEl.textContent = '照片 ' + (currentImageIndex + 1) + ' / ' + images.length;
        photoCounterEl.style.display = 'inline-flex';
      } else {
        photoCounterEl.style.display = 'none';
      }
    }

    if (dotsEl) {
      dotsEl.textContent = '';
      if (images.length > 1) {
        dotsEl.style.display = 'flex';
        images.forEach(function (src, idx) {
          const thumbBtn = document.createElement('button');
          thumbBtn.type = 'button';
          thumbBtn.className = 'lightbox-thumb' + (idx === currentImageIndex ? ' is-active' : '');
          thumbBtn.setAttribute('aria-label', '切換至第 ' + (idx + 1) + ' 張照片');
          thumbBtn.setAttribute('aria-pressed', idx === currentImageIndex ? 'true' : 'false');

          const thumbImg = document.createElement('img');
          thumbImg.src = src;
          thumbImg.alt = '';
          thumbImg.loading = 'lazy';
          thumbBtn.appendChild(thumbImg);

          thumbBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            currentImageIndex = idx;
            renderCurrent();
            const activeThumb = dotsEl ? dotsEl.querySelectorAll('.lightbox-thumb')[idx] : null;
            if (activeThumb && typeof activeThumb.focus === 'function') {
              activeThumb.focus({ preventScroll: true });
            }
          });
          dotsEl.appendChild(thumbBtn);
        });
      } else {
        dotsEl.style.display = 'none';
      }
    }

    preloadAdjacentImages();

    tagsEl.textContent = '';
    (item.tags || []).forEach(function (tag) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lightbox-tag';
      btn.textContent = '#' + tag;
      btn.title = '查看所有 #' + tag + ' 作品';
      btn.addEventListener('click', function () {
        close({ skipHistoryBack: true, skipRestoreFocus: true });
        if (typeof onTagClickHandler === 'function') {
          onTagClickHandler(tag);
        }
      });
      tagsEl.appendChild(btn);
    });

    if (igLinkEl && siteConfig) {
      igLinkEl.href = siteConfig.links.instagram;
    }

    const showMediaNav = images.length > 1 || currentList.length > 1;
    prevBtn.style.display = showMediaNav ? 'flex' : 'none';
    nextBtn.style.display = showMediaNav ? 'flex' : 'none';
  }

  function resetScroll() {
    if (infoEl) infoEl.scrollTop = 0;
    if (rootEl) rootEl.scrollTop = 0;
  }

  function isOpen() {
    return Boolean(rootEl && rootEl.classList.contains('is-open'));
  }

  function getFocusableElements() {
    if (!dialogEl) return [];
    const selector = 'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    return Array.prototype.slice.call(dialogEl.querySelectorAll(selector)).filter(function (el) {
      return el.offsetParent !== null && window.getComputedStyle(el).visibility !== 'hidden';
    });
  }

  function handleFocusTrap(e) {
    const focusables = getFocusableElements();
    if (!focusables.length) {
      e.preventDefault();
      return;
    }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;

    if (e.shiftKey) {
      if (active === first || !dialogEl.contains(active)) {
        e.preventDefault();
        last.focus();
      }
    } else if (active === last || !dialogEl.contains(active)) {
      e.preventDefault();
      first.focus();
    }
  }

  function open(list, index, options) {
    const opts = options || {};
    currentList = list || [];
    currentIndex = Math.max(0, Math.min(index || 0, currentList.length - 1));
    currentImageIndex = 0;
    if (!currentList.length) return;

    if (!isOpen() && document.activeElement instanceof HTMLElement) {
      lastFocusedEl = document.activeElement;
    }

    renderCurrent();
    rootEl.classList.add('is-open');
    rootEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    resetScroll();

    if (closeBtn && typeof closeBtn.focus === 'function') {
      closeBtn.focus({ preventScroll: true });
    }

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
    rootEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    resetZoom();
    resetCopyState();
    imgEl.src = TRANSPARENT_IMG;
    imgEl.alt = '';

    const returnFocusEl = lastFocusedEl;
    lastFocusedEl = null;
    if (!opts.skipRestoreFocus && returnFocusEl && document.contains(returnFocusEl)) {
      returnFocusEl.focus({ preventScroll: true });
    }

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

  function stepWork(delta, startAtLastImage) {
    if (currentList.length <= 1) return;
    currentIndex = (currentIndex + delta + currentList.length) % currentList.length;
    const nextItem = currentList[currentIndex];
    const nextImages = getWorkImages(nextItem);
    currentImageIndex = startAtLastImage && nextImages.length > 0 ? nextImages.length - 1 : 0;
    renderCurrent();
    resetScroll();
    if (nextItem) {
      updateWorkUrl(nextItem.id, 'replace');
    }
  }

  function stepMedia(delta) {
    const item = currentList[currentIndex];
    const images = getWorkImages(item);

    // 若目前清單僅有單一作品，則在該作品的多張照片間循環
    if (currentList.length <= 1) {
      if (images.length > 1) {
        currentImageIndex = (currentImageIndex + delta + images.length) % images.length;
        renderCurrent();
      }
      return;
    }

    const nextImageIndex = currentImageIndex + delta;
    if (nextImageIndex >= 0 && nextImageIndex < images.length) {
      currentImageIndex = nextImageIndex;
      renderCurrent();
      return;
    }

    // 超出目前作品的照片範圍時，順暢切換至上一個／下一個作品
    stepWork(delta, delta < 0);
  }

  function init(options) {
    const opts = options || {};
    onTagClickHandler = typeof opts.onTagClick === 'function' ? opts.onTagClick : null;
    cacheDom();
    if (!rootEl) return;

    closeBtn.addEventListener('click', function () {
      close();
    });
    prevBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      stepMedia(-1);
    });
    nextBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      stepMedia(1);
    });

    if (zoomBtn) {
      zoomBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleZoom();
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        copyInquiryPhrase();
      });
    }

    if (imgEl) {
      imgEl.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleZoom(e.clientX, e.clientY);
      });
    }

    if (stageEl) {
      stageEl.addEventListener('mousemove', function (e) {
        if (isZoomed) updateZoomOrigin(e.clientX, e.clientY);
      });
    }

    if (mediaEl) {
      mediaEl.addEventListener(
        'touchstart',
        function (e) {
          if (!e.touches || !e.touches.length || isZoomed) return;
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
          isSwipingHorizontal = false;
        },
        { passive: true }
      );
      mediaEl.addEventListener(
        'touchmove',
        function (e) {
          if (!e.touches || !e.touches.length || isZoomed || !imgEl) return;
          const dx = e.touches[0].clientX - touchStartX;
          const dy = e.touches[0].clientY - touchStartY;
          if (!isSwipingHorizontal && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
            isSwipingHorizontal = true;
            imgEl.classList.add('is-dragging');
          }
          if (isSwipingHorizontal) {
            const clamped = Math.max(-72, Math.min(72, dx * 0.38));
            imgEl.style.transform = 'translateX(' + clamped.toFixed(1) + 'px)';
            imgEl.style.opacity = String(Math.max(0.65, 1 - Math.abs(clamped) / 220));
          }
        },
        { passive: true }
      );
      mediaEl.addEventListener(
        'touchend',
        function (e) {
          if (!e.changedTouches || !e.changedTouches.length || isZoomed) return;
          const dx = e.changedTouches[0].clientX - touchStartX;
          const dy = e.changedTouches[0].clientY - touchStartY;
          if (imgEl) {
            imgEl.classList.remove('is-dragging');
            imgEl.style.transform = '';
            imgEl.style.opacity = '';
          }
          isSwipingHorizontal = false;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
            stepMedia(dx < 0 ? 1 : -1);
          }
        },
        { passive: true }
      );
    }

    rootEl.addEventListener('click', function (e) {
      if (e.target === rootEl) close();
    });

    document.addEventListener('keydown', function (e) {
      if (!isOpen()) return;
      if (e.key === 'Tab') {
        handleFocusTrap(e);
      } else if (e.key === 'Escape') {
        close();
      } else if (e.key === 'ArrowLeft') {
        stepMedia(-1);
      } else if (e.key === 'ArrowRight') {
        stepMedia(1);
      }
    });
  }

  return { init: init, open: open, close: close, isOpen: isOpen };
})();
