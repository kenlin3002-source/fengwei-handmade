/* =========================================================
   鳳尾手作｜作品集篩選與卡片渲染元件 (Gallery Component)
   支援「品項分類」與「#標籤」雙向篩選、URL Deep Linking、安全 DOM 渲染
   ========================================================= */

import { siteConfig } from '../data/siteConfig.js';
import { works as defaultWorks } from '../data/works.js';
import { withBase } from '../utils/url.js';

export const gallery = (function () {
  let activeCategory = 'featured';
  let activeTag = '';
  let worksData = null;
  let currentFeaturedSample = null;
  let lightboxRef = null;
  let filterBarEl, filterTrackEl, filterIndicatorEl, featuredToolbarEl, tagBarEl, gridEl, portalBtnEl;
  let indicatorReady = false;

  /**
   * 資料讀取層（Data Accessor）：
   * 目前讀取 src/data/works.js 靜態資料；
   * 未來若切換為外部 API (fetch)，只需替換此層並呼叫 setWorks() 即可。
   */
  function getAllWorks() {
    if (Array.isArray(worksData)) return worksData;
    return defaultWorks || [];
  }

  function setWorks(list) {
    worksData = Array.isArray(list) ? list : [];
    currentFeaturedSample = null;
    renderAll();
  }

  function getCategoryLabel(categoryId) {
    if (siteConfig && typeof siteConfig.getCategoryLabel === 'function') {
      return siteConfig.getCategoryLabel(categoryId);
    }
    return '';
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

  function getFeaturedLimit() {
    return siteConfig && typeof siteConfig.featuredLimit === 'number' && siteConfig.featuredLimit > 0
      ? siteConfig.featuredLimit
      : 12;
  }

  function getCategoryLimit() {
    return siteConfig && typeof siteConfig.categoryLimit === 'number' && siteConfig.categoryLimit > 0
      ? siteConfig.categoryLimit
      : 18;
  }

  function shuffleArray(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function getFeaturedPool() {
    const all = getAllWorks();
    const featured = all.filter(function (w) {
      return Boolean(w.featured);
    });
    return featured.length > 0 ? featured : all;
  }

  /**
   * 依各分類均衡配額從精選池隨機抽樣，確保四大分類皆有露面且不超過 featuredLimit；
   * 若傳入 prevIds（換一批時），各分類優先抽出上一輪未出現的作品以提升新鮮感。
   */
  function sampleFeaturedWorks(prevIds) {
    const pool = getFeaturedPool();
    const limit = getFeaturedLimit();
    const prevSet = prevIds instanceof Set ? prevIds : null;

    if (pool.length <= limit) {
      return shuffleArray(pool);
    }

    const categories = (siteConfig && siteConfig.categories) || [];
    const catOrder = categories
      .map(function (c) {
        return c.id;
      })
      .filter(function (id) {
        return id !== 'featured';
      });

    const buckets = new Map();
    pool.forEach(function (item) {
      const key = item.category || '_other';
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key).push(item);
    });

    const bucketKeys = shuffleArray(
      catOrder.filter(function (id) {
        return buckets.has(id);
      })
    );
    buckets.forEach(function (_, key) {
      if (bucketKeys.indexOf(key) === -1) bucketKeys.push(key);
    });
    bucketKeys.forEach(function (key) {
      const items = buckets.get(key);
      if (prevSet && prevSet.size > 0) {
        const fresh = shuffleArray(
          items.filter(function (w) {
            return !prevSet.has(w.id);
          })
        );
        const repeated = shuffleArray(
          items.filter(function (w) {
            return prevSet.has(w.id);
          })
        );
        // pop() 會從陣列尾端取出，因此把 fresh 放尾端讓它最先被抽中
        buckets.set(key, repeated.concat(fresh));
      } else {
        buckets.set(key, shuffleArray(items));
      }
    });

    const picked = [];
    let progress = true;
    while (picked.length < limit && progress) {
      progress = false;
      for (let i = 0; i < bucketKeys.length && picked.length < limit; i++) {
        const list = buckets.get(bucketKeys[i]);
        if (list && list.length > 0) {
          picked.push(list.pop());
          progress = true;
        }
      }
    }

    return shuffleArray(picked);
  }

  function getFeaturedWorks(forceReshuffle) {
    if (forceReshuffle || !Array.isArray(currentFeaturedSample)) {
      currentFeaturedSample = sampleFeaturedWorks();
    }
    return currentFeaturedSample;
  }

  function reshuffleFeatured(focusTarget) {
    const prevIds = new Set(
      (currentFeaturedSample || []).map(function (w) {
        return w.id;
      })
    );
    currentFeaturedSample = sampleFeaturedWorks(prevIds);
    renderAll(focusTarget);
  }

  function isValidCategory(categoryId) {
    const categories = (siteConfig && siteConfig.categories) || [];
    return categories.some(function (cat) {
      return cat.id === categoryId;
    });
  }

  function getFilteredWorks() {
    const all = getAllWorks();
    if (activeTag) {
      return all.filter(function (w) {
        return Array.isArray(w.tags) && w.tags.indexOf(activeTag) !== -1;
      });
    }
    if (activeCategory === 'featured') return getFeaturedWorks();
    return all
      .filter(function (w) {
        return w.category === activeCategory;
      })
      .slice(0, getCategoryLimit());
  }

  function countByCategory(catId) {
    const all = getAllWorks();
    if (catId === 'featured') return getFeaturedWorks().length;
    const total = all.filter(function (w) {
      return w.category === catId;
    }).length;
    return Math.min(total, getCategoryLimit());
  }

  function syncFilterUrl(mode) {
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('work');
      if (activeTag) {
        url.searchParams.set('tag', activeTag);
        url.searchParams.delete('cat');
      } else {
        url.searchParams.delete('tag');
        if (activeCategory && activeCategory !== 'featured') {
          url.searchParams.set('cat', activeCategory);
        } else {
          url.searchParams.delete('cat');
        }
      }
      const nextUrl = url.pathname + url.search + url.hash;
      if (mode === 'replace') {
        window.history.replaceState({ cat: activeCategory, tag: activeTag }, '', nextUrl);
      } else {
        window.history.pushState({ cat: activeCategory, tag: activeTag }, '', nextUrl);
      }
    } catch (_) {
      // 忽略受限環境的 history API 錯誤
    }
  }

  function positionFilterIndicator(instant) {
    if (!filterTrackEl || !filterIndicatorEl) return;
    const activeBtn = filterTrackEl.querySelector('.filter-btn.is-active');
    if (!activeBtn) {
      filterIndicatorEl.style.opacity = '0';
      return;
    }

    const left = activeBtn.offsetLeft;
    const top = activeBtn.offsetTop;
    const width = activeBtn.offsetWidth;
    const height = activeBtn.offsetHeight;
    if (!width || !height) return;

    if (instant) {
      filterIndicatorEl.classList.add('is-instant');
    }
    filterIndicatorEl.style.width = width + 'px';
    filterIndicatorEl.style.height = height + 'px';
    filterIndicatorEl.style.transform = 'translate3d(' + left + 'px, ' + top + 'px, 0)';
    filterIndicatorEl.style.opacity = '1';

    if (instant) {
      window.requestAnimationFrame(function () {
        filterIndicatorEl.classList.remove('is-instant');
      });
    }
  }

  function renderFilters(fromUserClick) {
    const categories = (siteConfig && siteConfig.categories) || [];

    if (!filterTrackEl || !filterBarEl.contains(filterTrackEl)) {
      filterBarEl.textContent = '';
      filterTrackEl = document.createElement('div');
      filterTrackEl.className = 'filter-track';

      filterIndicatorEl = document.createElement('span');
      filterIndicatorEl.className = 'filter-indicator';
      filterIndicatorEl.setAttribute('aria-hidden', 'true');
      filterTrackEl.appendChild(filterIndicatorEl);

      categories.forEach(function (cat) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'filter-btn';
        btn.dataset.category = cat.id;

        const labelSpan = document.createElement('span');
        labelSpan.className = 'filter-label';
        labelSpan.textContent = cat.label;

        const countSpan = document.createElement('span');
        countSpan.className = 'filter-count';

        btn.appendChild(labelSpan);
        btn.appendChild(countSpan);

        btn.addEventListener('click', function () {
          activeCategory = cat.id;
          activeTag = '';
          renderAll({ type: 'category', id: cat.id }, true);
          syncFilterUrl('push');
        });

        filterTrackEl.appendChild(btn);
      });

      filterBarEl.appendChild(filterTrackEl);
    }

    const btns = filterTrackEl.querySelectorAll('.filter-btn');
    let activeBtnEl = null;
    btns.forEach(function (btn) {
      const catId = btn.dataset.category;
      const count = countByCategory(catId);
      const isSelected = !activeTag && catId === activeCategory;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
      const countEl = btn.querySelector('.filter-count');
      if (countEl) countEl.textContent = String(count);
      if (isSelected) activeBtnEl = btn;
    });

    positionFilterIndicator(!indicatorReady);
    indicatorReady = true;

    if (fromUserClick && activeBtnEl && filterBarEl.scrollWidth > filterBarEl.clientWidth) {
      const reduceMotion =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      activeBtnEl.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }

  function createShuffleIcon() {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', '14');
    svg.setAttribute('height', '14');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2.2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');

    const p1 = document.createElementNS(svgNS, 'polyline');
    p1.setAttribute('points', '23 4 23 10 17 10');
    svg.appendChild(p1);

    const p2 = document.createElementNS(svgNS, 'path');
    p2.setAttribute('d', 'M20.49 15a9 9 0 1 1-2.12-9.36L23 10');
    svg.appendChild(p2);

    return svg;
  }

  function renderFeaturedToolbar() {
    if (!featuredToolbarEl) return;
    featuredToolbarEl.textContent = '';

    const poolSize = getFeaturedPool().length;
    const shownCount = getFeaturedWorks().length;
    const shouldShow = !activeTag && activeCategory === 'featured' && poolSize > 1;

    if (!shouldShow) {
      featuredToolbarEl.classList.remove('is-visible');
      return;
    }

    featuredToolbarEl.classList.add('is-visible');

    const hint = document.createElement('span');
    hint.textContent =
      poolSize > shownCount
        ? '從 ' + poolSize + ' 件精選作品中隨機策展 ' + shownCount + ' 件'
        : '精選 ' + shownCount + ' 件代表作品';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'shuffleFeaturedBtn';
    btn.className = 'featured-shuffle-btn';
    btn.appendChild(createShuffleIcon());

    const btnLabel = document.createElement('span');
    btnLabel.textContent = '換一批精選';
    btn.appendChild(btnLabel);

    btn.addEventListener('click', function () {
      reshuffleFeatured({ type: 'shuffle' });
    });

    featuredToolbarEl.appendChild(hint);
    featuredToolbarEl.appendChild(btn);
  }

  function renderActiveTagBar(count) {
    if (!tagBarEl) return;
    tagBarEl.textContent = '';

    if (!activeTag) {
      tagBarEl.classList.remove('is-visible');
      return;
    }

    tagBarEl.classList.add('is-visible');

    const chip = document.createElement('div');
    chip.className = 'active-tag-chip';

    const labelSpan = document.createElement('span');
    labelSpan.textContent = '篩選標籤：#' + activeTag + '（' + count + ' 件）';

    const clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'active-tag-clear';
    clearBtn.id = 'clearTagFilter';
    clearBtn.textContent = '回到精選 ✕';
    clearBtn.addEventListener('click', function () {
      activeTag = '';
      activeCategory = 'featured';
      renderAll({ type: 'category', id: 'featured' });
      syncFilterUrl('push');
    });

    chip.appendChild(labelSpan);
    chip.appendChild(clearBtn);
    tagBarEl.appendChild(chip);
  }

  function renderEmptyState() {
    const empty = document.createElement('div');
    empty.className = 'works-empty';
    empty.setAttribute('role', 'status');

    const title = document.createElement('p');
    title.className = 'works-empty-title';
    title.textContent = activeTag
      ? '找不到標記「#' + activeTag + '」的作品'
      : '這個分類目前尚無作品';

    const desc = document.createElement('p');
    desc.className = 'works-empty-desc';
    desc.textContent = activeTag
      ? '這個標籤可能已重新整理或暫無對應作品，歡迎回到精選作品慢慢逛。'
      : '作品正在陸續整理上架中，歡迎先看看其他分類或精選作品。';

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'btn btn-outline works-empty-btn';
    backBtn.textContent = '回到精選作品';
    backBtn.addEventListener('click', function () {
      activeTag = '';
      activeCategory = 'featured';
      renderAll({ type: 'category', id: 'featured' });
      syncFilterUrl('push');
    });

    empty.appendChild(title);
    empty.appendChild(desc);
    empty.appendChild(backBtn);
    gridEl.appendChild(empty);
  }

  function renderGrid() {
    const list = getFilteredWorks();
    renderActiveTagBar(list.length);
    gridEl.textContent = '';

    if (!list.length) {
      renderEmptyState();
      return;
    }

    list.forEach(function (item, idx) {
      const card = document.createElement('article');
      card.className = 'work-card';
      card.style.setProperty('--card-delay', Math.min(idx * 26, 220) + 'ms');

      // 縮圖區
      const images = getWorkImages(item);
      const thumb = document.createElement('div');
      thumb.className = 'work-thumb';

      const img = document.createElement('img');
      img.className = 'work-thumb-primary';
      img.src = images[0] || '';
      img.alt = item.title;
      img.loading = 'lazy';
      if (item.thumbPosition) {
        img.style.objectPosition = item.thumbPosition;
      }

      thumb.appendChild(img);
      if (images.length > 1) {
        card.classList.add('has-multi');
        const secondaryImg = document.createElement('img');
        secondaryImg.className = 'work-thumb-secondary';
        secondaryImg.src = images[1];
        secondaryImg.alt = '';
        secondaryImg.setAttribute('aria-hidden', 'true');
        secondaryImg.loading = 'lazy';
        if (item.thumbPosition) {
          secondaryImg.style.objectPosition = item.thumbPosition;
        }
        thumb.appendChild(secondaryImg);

        const multiBadge = document.createElement('span');
        multiBadge.className = 'work-multi-badge';
        multiBadge.setAttribute('aria-label', '共 ' + images.length + ' 張照片');
        multiBadge.textContent = '1 / ' + images.length;
        thumb.appendChild(multiBadge);
      }

      // 內容區（將開燈箱的 button 放在標題內，配合 CSS stretched-link，避免巢狀互動元件）
      const body = document.createElement('div');
      body.className = 'work-body';

      const titleEl = document.createElement('h3');
      titleEl.className = 'work-title';

      const triggerBtn = document.createElement('button');
      triggerBtn.type = 'button';
      triggerBtn.className = 'work-card-trigger';
      triggerBtn.dataset.workId = item.id;
      triggerBtn.setAttribute('aria-label', '查看作品：' + item.title);
      triggerBtn.textContent = item.title;
      triggerBtn.addEventListener('click', function () {
        if (lightboxRef && lightboxRef.open) {
          lightboxRef.open(list, idx);
        }
      });
      titleEl.appendChild(triggerBtn);

      const descEl = document.createElement('p');
      descEl.className = 'work-desc';
      descEl.textContent = item.shortDesc;

      const tagsWrap = document.createElement('div');
      tagsWrap.className = 'work-card-tags';

      (item.tags || []).forEach(function (t) {
        const tagBtn = document.createElement('button');
        tagBtn.type = 'button';
        tagBtn.className = 'work-card-tag' + (t === activeTag ? ' is-active' : '');
        tagBtn.textContent = '#' + t;
        tagBtn.addEventListener('click', function () {
          filterByTag(t === activeTag ? '' : t);
        });
        tagsWrap.appendChild(tagBtn);
      });

      body.appendChild(titleEl);
      body.appendChild(descEl);
      body.appendChild(tagsWrap);

      card.appendChild(thumb);
      card.appendChild(body);
      gridEl.appendChild(card);
    });
  }

  function restoreFocus(focusTarget) {
    if (!focusTarget) return;
    let targetEl = null;
    if (focusTarget.type === 'category' && filterBarEl) {
      targetEl = filterBarEl.querySelector('button[data-category="' + focusTarget.id + '"]');
    } else if (focusTarget.type === 'shuffle') {
      targetEl = document.getElementById('shuffleFeaturedBtn');
    } else if (focusTarget.type === 'clearTag') {
      targetEl = document.getElementById('clearTagFilter');
    }
    if (targetEl && typeof targetEl.focus === 'function') {
      targetEl.focus({ preventScroll: true });
    }
  }

  function syncPortalRoute() {
    if (!portalBtnEl) return;
    if (!activeTag && activeCategory && activeCategory !== 'featured') {
      portalBtnEl.setAttribute('data-future-route', '/products?cat=' + activeCategory);
    } else {
      portalBtnEl.setAttribute('data-future-route', '/products');
    }
  }

  function renderAll(focusTarget, fromUserClick) {
    renderFilters(Boolean(fromUserClick));
    renderFeaturedToolbar();
    renderGrid();
    syncPortalRoute();
    restoreFocus(focusTarget);
  }

  function filterByTag(tag) {
    activeTag = tag || '';
    if (!activeTag) activeCategory = 'featured';
    renderAll(activeTag ? { type: 'clearTag' } : { type: 'category', id: 'featured' });
    syncFilterUrl('push');

    const worksSection = document.getElementById('works');
    if (worksSection && activeTag) {
      const reduceMotion =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      worksSection.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  }

  function applyStateFromUrl() {
    let params;
    try {
      params = new URLSearchParams(window.location.search);
    } catch (_) {
      renderAll();
      return;
    }

    const urlTag = params.get('tag') || '';
    const rawCat = params.get('cat') || 'featured';
    const urlCat = rawCat === 'all' ? 'featured' : rawCat;
    const urlWorkId = params.get('work') || '';

    let nextTag = '';
    let nextCat = 'featured';
    if (urlTag) {
      nextTag = urlTag;
      nextCat = 'featured';
    } else {
      nextTag = '';
      nextCat = isValidCategory(urlCat) ? urlCat : 'featured';
    }

    const filterChanged = nextTag !== activeTag || nextCat !== activeCategory;
    const isInitialRender = gridEl && gridEl.children.length === 0;
    activeTag = nextTag;
    activeCategory = nextCat;

    if (filterChanged || isInitialRender) {
      renderAll();
    }

    const lb = lightboxRef;
    if (!lb) return;

    if (urlWorkId) {
      let targetList = getFilteredWorks();
      let idx = targetList.findIndex(function (w) {
        return w.id === urlWorkId;
      });
      if (idx === -1) {
        targetList = getAllWorks();
        idx = targetList.findIndex(function (w) {
          return w.id === urlWorkId;
        });
      }
      if (idx !== -1) {
        lb.open(targetList, idx, { skipHistory: true });
      }
    } else if (typeof lb.isOpen === 'function' && lb.isOpen()) {
      lb.close({ fromPopstate: true });
    }
  }

  function init(options) {
    const opts = options || {};
    lightboxRef = opts.lightbox || null;
    filterBarEl = document.getElementById('galleryFilters');
    featuredToolbarEl = document.getElementById('featuredToolbar');
    tagBarEl = document.getElementById('activeTagBar');
    gridEl = document.getElementById('galleryGrid');
    portalBtnEl = document.getElementById('worksPortalBtn');
    if (!filterBarEl || !gridEl) return;

    applyStateFromUrl();
    window.addEventListener('popstate', applyStateFromUrl);

    let resizeTick = false;
    window.addEventListener(
      'resize',
      function () {
        if (!resizeTick) {
          resizeTick = true;
          window.requestAnimationFrame(function () {
            resizeTick = false;
            positionFilterIndicator(true);
          });
        }
      },
      { passive: true }
    );

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        positionFilterIndicator(true);
      });
    }
  }

  return {
    init: init,
    filterByTag: filterByTag,
    setWorks: setWorks,
    reshuffleFeatured: reshuffleFeatured,
  };
})();
