/* =========================================================
   鳳尾手作｜作品集篩選與卡片渲染元件 (Gallery Component)
   支援「品項分類」與「#標籤」雙向篩選
   ========================================================= */

window.Fengwei = window.Fengwei || {};

window.Fengwei.gallery = (function () {
  let activeCategory = 'all';
  let activeTag = '';
  let filterBarEl, tagBarEl, gridEl;

  function getFilteredWorks() {
    const all = window.Fengwei.works || [];
    if (activeTag) {
      return all.filter(function (w) {
        return Array.isArray(w.tags) && w.tags.indexOf(activeTag) !== -1;
      });
    }
    if (activeCategory === 'all') return all;
    return all.filter(function (w) {
      return w.category === activeCategory;
    });
  }

  function countByCategory(catId) {
    const all = window.Fengwei.works || [];
    if (catId === 'all') return all.length;
    return all.filter(function (w) {
      return w.category === catId;
    }).length;
  }

  function renderFilters() {
    const categories = (window.Fengwei.siteConfig && window.Fengwei.siteConfig.categories) || [];
    filterBarEl.innerHTML = '';

    categories.forEach(function (cat) {
      const count = countByCategory(cat.id);
      const isSelected = !activeTag && cat.id === activeCategory;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-btn' + (isSelected ? ' is-active' : '');
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
      btn.innerHTML =
        '<span>' + cat.label + '</span>' +
        '<span class="filter-count">' + count + '</span>';

      btn.addEventListener('click', function () {
        activeCategory = cat.id;
        activeTag = '';
        renderAll();
      });

      filterBarEl.appendChild(btn);
    });
  }

  function renderActiveTagBar(count) {
    if (!tagBarEl) return;
    if (!activeTag) {
      tagBarEl.classList.remove('is-visible');
      tagBarEl.innerHTML = '';
      return;
    }

    tagBarEl.classList.add('is-visible');
    tagBarEl.innerHTML =
      '<div class="active-tag-chip">' +
        '<span>篩選標籤：#' + activeTag + '（' + count + ' 件）</span>' +
        '<button type="button" class="active-tag-clear" id="clearTagFilter">查看全部 ✕</button>' +
      '</div>';

    const clearBtn = document.getElementById('clearTagFilter');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        activeTag = '';
        activeCategory = 'all';
        renderAll();
      });
    }
  }

  function renderGrid() {
    const list = getFilteredWorks();
    renderActiveTagBar(list.length);
    gridEl.innerHTML = '';

    list.forEach(function (item, idx) {
      const card = document.createElement('article');
      card.className = 'work-card';
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', '查看作品：' + item.title);

      const tagsHtml = (item.tags || [])
        .map(function (t) {
          const activeClass = t === activeTag ? ' is-active' : '';
          return '<button type="button" class="work-card-tag' + activeClass + '" data-tag="' + t + '">#' + t + '</button>';
        })
        .join('');

      card.innerHTML =
        '<div class="work-thumb">' +
          '<img src="' + item.image + '" alt="' + item.title + '" loading="lazy">' +
          '<span class="work-cat-badge">' + item.categoryLabel + '</span>' +
          '<span class="work-zoom-hint" aria-hidden="true">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
              '<circle cx="11" cy="11" r="8"></circle>' +
              '<line x1="21" y1="21" x2="16.65" y2="16.65"></line>' +
              '<line x1="11" y1="8" x2="11" y2="14"></line>' +
              '<line x1="8" y1="11" x2="14" y2="11"></line>' +
            '</svg>' +
          '</span>' +
        '</div>' +
        '<div class="work-body">' +
          '<h3 class="work-title">' + item.title + '</h3>' +
          '<p class="work-desc">' + item.shortDesc + '</p>' +
          '<div class="work-card-tags">' + tagsHtml + '</div>' +
        '</div>';

      // 點擊卡片上的 #標籤 直接篩選，不開啟燈箱
      card.querySelectorAll('.work-card-tag').forEach(function (tagBtn) {
        tagBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          const chosen = tagBtn.getAttribute('data-tag') || '';
          filterByTag(chosen === activeTag ? '' : chosen);
        });
      });

      function handleOpen() {
        window.Fengwei.lightbox.open(list, idx);
      }

      card.addEventListener('click', handleOpen);
      card.addEventListener('keydown', function (e) {
        if (e.target !== card) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleOpen();
        }
      });

      gridEl.appendChild(card);
    });
  }

  function renderAll() {
    renderFilters();
    renderGrid();
  }

  function filterByTag(tag) {
    activeTag = tag || '';
    if (!activeTag) activeCategory = 'all';
    renderAll();

    const worksSection = document.getElementById('works');
    if (worksSection && activeTag) {
      worksSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function init() {
    filterBarEl = document.getElementById('galleryFilters');
    tagBarEl = document.getElementById('activeTagBar');
    gridEl = document.getElementById('galleryGrid');
    if (!filterBarEl || !gridEl) return;

    renderAll();
  }

  return { init: init, filterByTag: filterByTag };
})();
