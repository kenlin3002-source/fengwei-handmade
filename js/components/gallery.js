/* =========================================================
   鳳尾手作｜作品集篩選與卡片渲染元件 (Gallery Component)
   支援「品項分類」與「#標籤」雙向篩選、URL Deep Linking、安全 DOM 渲染
   ========================================================= */

window.Fengwei = window.Fengwei || {};

window.Fengwei.gallery = (function () {
  let activeCategory = 'featured';
  let activeTag = '';
  let worksData = null;
  let filterBarEl, tagBarEl, gridEl;

  /**
   * 資料讀取層（Data Accessor）：
   * 目前讀取 window.Fengwei.works 靜態資料；
   * 未來若切換為外部 API (fetch)，只需替換此層並呼叫 setWorks() 即可。
   */
  function getAllWorks() {
    if (Array.isArray(worksData)) return worksData;
    return (window.Fengwei && window.Fengwei.works) || [];
  }

  function setWorks(list) {
    worksData = Array.isArray(list) ? list : [];
    renderAll();
  }

  function getCategoryLabel(categoryId) {
    const cfg = window.Fengwei && window.Fengwei.siteConfig;
    if (cfg && typeof cfg.getCategoryLabel === 'function') {
      return cfg.getCategoryLabel(categoryId);
    }
    return '';
  }

  function getWorkImages(item) {
    if (item && Array.isArray(item.images) && item.images.length > 0) {
      return item.images;
    }
    return item && item.image ? [item.image] : [];
  }

  function getFeaturedLimit() {
    const cfg = window.Fengwei && window.Fengwei.siteConfig;
    return (cfg && typeof cfg.featuredLimit === 'number' && cfg.featuredLimit > 0)
      ? cfg.featuredLimit
      : 9;
  }

  function getFeaturedWorks() {
    const all = getAllWorks();
    const limit = getFeaturedLimit();
    const featured = all.filter(function (w) {
      return Boolean(w.featured);
    });
    return (featured.length > 0 ? featured : all).slice(0, limit);
  }

  function isValidCategory(categoryId) {
    const categories = (window.Fengwei.siteConfig && window.Fengwei.siteConfig.categories) || [];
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
    return all.filter(function (w) {
      return w.category === activeCategory;
    });
  }

  function countByCategory(catId) {
    const all = getAllWorks();
    if (catId === 'featured') return getFeaturedWorks().length;
    return all.filter(function (w) {
      return w.category === catId;
    }).length;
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

  function createZoomIcon() {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', '16');
    svg.setAttribute('height', '16');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2.2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');

    const circle = document.createElementNS(svgNS, 'circle');
    circle.setAttribute('cx', '11');
    circle.setAttribute('cy', '11');
    circle.setAttribute('r', '8');
    svg.appendChild(circle);

    [
      ['21', '21', '16.65', '16.65'],
      ['11', '8', '11', '14'],
      ['8', '11', '14', '11'],
    ].forEach(function (coords) {
      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', coords[0]);
      line.setAttribute('y1', coords[1]);
      line.setAttribute('x2', coords[2]);
      line.setAttribute('y2', coords[3]);
      svg.appendChild(line);
    });

    return svg;
  }

  function renderFilters() {
    const categories = (window.Fengwei.siteConfig && window.Fengwei.siteConfig.categories) || [];
    filterBarEl.textContent = '';

    categories.forEach(function (cat) {
      const count = countByCategory(cat.id);
      const isSelected = !activeTag && cat.id === activeCategory;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-btn' + (isSelected ? ' is-active' : '');
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');

      const labelSpan = document.createElement('span');
      labelSpan.textContent = cat.label;
      const countSpan = document.createElement('span');
      countSpan.className = 'filter-count';
      countSpan.textContent = String(count);

      btn.appendChild(labelSpan);
      btn.appendChild(countSpan);

      btn.addEventListener('click', function () {
        activeCategory = cat.id;
        activeTag = '';
        renderAll();
        syncFilterUrl('push');
      });

      filterBarEl.appendChild(btn);
    });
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
      renderAll();
      syncFilterUrl('push');
    });

    chip.appendChild(labelSpan);
    chip.appendChild(clearBtn);
    tagBarEl.appendChild(chip);
  }

  function renderGrid() {
    const list = getFilteredWorks();
    renderActiveTagBar(list.length);
    gridEl.textContent = '';

    list.forEach(function (item, idx) {
      const card = document.createElement('article');
      card.className = 'work-card';

      // 縮圖區
      const images = getWorkImages(item);
      const thumb = document.createElement('div');
      thumb.className = 'work-thumb';

      const img = document.createElement('img');
      img.src = images[0] || '';
      img.alt = item.title;
      img.loading = 'lazy';

      const catBadge = document.createElement('span');
      catBadge.className = 'work-cat-badge';
      catBadge.textContent = getCategoryLabel(item.category);

      const zoomHint = document.createElement('span');
      zoomHint.className = 'work-zoom-hint';
      zoomHint.setAttribute('aria-hidden', 'true');
      zoomHint.appendChild(createZoomIcon());

      thumb.appendChild(img);
      thumb.appendChild(catBadge);
      if (images.length > 1) {
        const multiBadge = document.createElement('span');
        multiBadge.className = 'work-multi-badge';
        multiBadge.textContent = images.length + ' 張照片';
        thumb.appendChild(multiBadge);
      }
      thumb.appendChild(zoomHint);

      // 內容區（將開燈箱的 button 放在標題內，配合 CSS stretched-link，避免巢狀互動元件）
      const body = document.createElement('div');
      body.className = 'work-body';

      const titleEl = document.createElement('h3');
      titleEl.className = 'work-title';

      const triggerBtn = document.createElement('button');
      triggerBtn.type = 'button';
      triggerBtn.className = 'work-card-trigger';
      triggerBtn.setAttribute('aria-label', '查看作品：' + item.title);
      triggerBtn.textContent = item.title;
      triggerBtn.addEventListener('click', function () {
        if (window.Fengwei.lightbox && window.Fengwei.lightbox.open) {
          window.Fengwei.lightbox.open(list, idx);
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

  function renderAll() {
    renderFilters();
    renderGrid();
  }

  function filterByTag(tag) {
    activeTag = tag || '';
    if (!activeTag) activeCategory = 'featured';
    renderAll();
    syncFilterUrl('push');

    const worksSection = document.getElementById('works');
    if (worksSection && activeTag) {
      worksSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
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

    if (urlTag) {
      activeTag = urlTag;
      activeCategory = 'featured';
    } else {
      activeTag = '';
      activeCategory = isValidCategory(urlCat) ? urlCat : 'featured';
    }

    renderAll();

    const lb = window.Fengwei && window.Fengwei.lightbox;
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

  function init() {
    filterBarEl = document.getElementById('galleryFilters');
    tagBarEl = document.getElementById('activeTagBar');
    gridEl = document.getElementById('galleryGrid');
    if (!filterBarEl || !gridEl) return;

    applyStateFromUrl();
    window.addEventListener('popstate', applyStateFromUrl);
  }

  return { init: init, filterByTag: filterByTag, setWorks: setWorks };
})();
