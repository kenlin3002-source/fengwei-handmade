/* =========================================================
   鳳尾手作｜作品大圖燈箱元件 (Lightbox Component)
   支援點擊背景、關閉鈕、鍵盤 Esc / ← / → 瀏覽作品細節
   ========================================================= */

window.Fengwei = window.Fengwei || {};

window.Fengwei.lightbox = (function () {
  let currentList = [];
  let currentIndex = 0;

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

  function renderCurrent() {
    const item = currentList[currentIndex];
    if (!item) return;

    imgEl.src = item.image;
    imgEl.alt = item.title;
    catEl.textContent = item.categoryLabel;
    titleEl.textContent = item.title;
    descEl.textContent = item.detailDesc;
    counterEl.textContent = (currentIndex + 1) + ' / ' + currentList.length;

    tagsEl.innerHTML = '';
    (item.tags || []).forEach(function (tag) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lightbox-tag';
      btn.textContent = '#' + tag;
      btn.title = '查看所有 #' + tag + ' 作品';
      btn.addEventListener('click', function () {
        close();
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

  function open(list, index) {
    currentList = list || [];
    currentIndex = Math.max(0, Math.min(index || 0, currentList.length - 1));
    renderCurrent();
    rootEl.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    if (!rootEl) return;
    rootEl.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function step(delta) {
    if (currentList.length <= 1) return;
    currentIndex = (currentIndex + delta + currentList.length) % currentList.length;
    renderCurrent();
  }

  function init() {
    cacheDom();
    if (!rootEl) return;

    closeBtn.addEventListener('click', close);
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
      if (!rootEl.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'ArrowRight') step(1);
    });
  }

  return { init: init, open: open, close: close };
})();
