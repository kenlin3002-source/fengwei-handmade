/* =========================================================
   鳳尾手作｜作品集篩選與卡片渲染元件 (Gallery Component)
   ========================================================= */

window.Fengwei = window.Fengwei || {};

window.Fengwei.gallery = (function () {
  let activeCategory = 'all';
  let filterBarEl, gridEl;

  function getFilteredWorks(catId) {
    const all = window.Fengwei.works || [];
    if (catId === 'all') return all;
    return all.filter(function (w) {
      return w.category === catId;
    });
  }

  function renderFilters() {
    const categories = (window.Fengwei.siteConfig && window.Fengwei.siteConfig.categories) || [];
    filterBarEl.innerHTML = '';

    categories.forEach(function (cat) {
      const count = getFilteredWorks(cat.id).length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-btn' + (cat.id === activeCategory ? ' is-active' : '');
      btn.setAttribute('aria-pressed', cat.id === activeCategory ? 'true' : 'false');
      btn.innerHTML =
        '<span>' + cat.label + '</span>' +
        '<span class="filter-count">' + count + '</span>';

      btn.addEventListener('click', function () {
        if (activeCategory === cat.id) return;
        activeCategory = cat.id;
        renderFilters();
        renderGrid();
      });

      filterBarEl.appendChild(btn);
    });
  }

  function renderGrid() {
    const list = getFilteredWorks(activeCategory);
    gridEl.innerHTML = '';

    list.forEach(function (item, idx) {
      const card = document.createElement('article');
      card.className = 'work-card';
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', '查看作品：' + item.title);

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
        '</div>';

      function handleOpen() {
        window.Fengwei.lightbox.open(list, idx);
      }

      card.addEventListener('click', handleOpen);
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleOpen();
        }
      });

      gridEl.appendChild(card);
    });
  }

  function init() {
    filterBarEl = document.getElementById('galleryFilters');
    gridEl = document.getElementById('galleryGrid');
    if (!filterBarEl || !gridEl) return;

    renderFilters();
    renderGrid();
  }

  return { init: init };
})();
