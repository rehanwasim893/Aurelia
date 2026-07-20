/* ============================================================
   AURELIA™ — Filters Module (Shop Page)
   ============================================================ */

const AureliaFilters = (() => {
  'use strict';

  let currentFilters = {
    gender:     'all',
    category:   'all',
    sizes:      [],
    colors:     [],
    priceMin:   0,
    priceMax:   2000,
    availability: 'all',
    collection: 'all',
    query:      '',
    sort:       'newest'
  };

  let filteredProducts = [...AURELIA_PRODUCTS];

  function apply() {
    filteredProducts = AURELIA_PRODUCTS.filter(p => {
      if (currentFilters.gender !== 'all' && p.gender !== currentFilters.gender) return false;
      if (currentFilters.category !== 'all' && p.category !== currentFilters.category) return false;
      if (currentFilters.availability !== 'all') {
        if (currentFilters.availability === 'in-stock' && p.stock === 'sold-out') return false;
        if (currentFilters.availability === 'sale' && !p.sale) return false;
      }
      if (currentFilters.collection !== 'all' && p.collection !== currentFilters.collection) return false;
      if (p.price < currentFilters.priceMin || p.price > currentFilters.priceMax) return false;
      if (currentFilters.sizes.length > 0) {
        const available = p.sizes.filter(s => !p.soldOutSizes.includes(s));
        if (!currentFilters.sizes.some(s => available.includes(s))) return false;
      }
      if (currentFilters.colors.length > 0) {
        if (!currentFilters.colors.some(c => p.colors.some(pc => pc.name.toLowerCase() === c.toLowerCase()))) return false;
      }
      if (currentFilters.query) {
        const q = currentFilters.query.toLowerCase();
        if (!p.name.toLowerCase().includes(q) && !p.category.includes(q) && !p.tags.some(t => t.includes(q))) return false;
      }
      return true;
    });

    sort();
    return filteredProducts;
  }

  function sort() {
    switch (currentFilters.sort) {
      case 'newest':
        filteredProducts.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case 'popular':
        filteredProducts.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case 'price-asc':
        filteredProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filteredProducts.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filteredProducts.sort((a, b) => b.rating - a.rating);
        break;
    }
  }

  function setFilter(key, value) {
    currentFilters[key] = value;
    return apply();
  }

  function toggleArrayFilter(key, value) {
    const arr = currentFilters[key];
    const idx = arr.indexOf(value);
    if (idx > -1) {
      arr.splice(idx, 1);
    } else {
      arr.push(value);
    }
    return apply();
  }

  function reset() {
    currentFilters = {
      gender: 'all', category: 'all',
      sizes: [], colors: [],
      priceMin: 0, priceMax: 2000,
      availability: 'all', collection: 'all',
      query: '', sort: 'newest'
    };
    return apply();
  }

  function getFilters() { return { ...currentFilters }; }

  function renderShopGrid(products, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const countEl = document.getElementById('product-count');
    if (countEl) countEl.textContent = `${products.length} product${products.length !== 1 ? 's' : ''}`;

    if (products.length === 0) {
      container.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:var(--spacing-5xl) 0">
          <p style="font-family:var(--font-serif);font-size:1.5rem;font-weight:300;color:var(--color-gray)">No products match your filters</p>
          <button onclick="AureliaFilters.reset(); AureliaFilters.renderAll()" 
                  class="btn btn--outline" style="margin-top:var(--spacing-xl)">Clear Filters</button>
        </div>`;
      return;
    }

    container.innerHTML = products.map((p, i) => renderProductCard(p, i * 60)).join('');

    // Trigger scroll reveal
    setTimeout(() => {
      container.querySelectorAll('.reveal').forEach(el => {
        setTimeout(() => el.classList.add('visible'), 50);
      });
    }, 50);
  }

  function renderAll() {
    const products = apply();
    renderShopGrid(products, 'shop-grid');
    updateActiveFilters();
  }

  function updateActiveFilters() {
    // Update filter UI active states
    document.querySelectorAll('[data-filter-gender]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filterGender === currentFilters.gender);
    });
    document.querySelectorAll('[data-filter-category]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filterCategory === currentFilters.category);
    });
    document.querySelectorAll('[data-filter-sort]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filterSort === currentFilters.sort);
    });

    // Active filter tags
    const tagsContainer = document.getElementById('active-filter-tags');
    if (!tagsContainer) return;
    const tags = [];

    if (currentFilters.gender !== 'all') tags.push({ label: currentFilters.gender, action: () => setFilter('gender', 'all') });
    if (currentFilters.category !== 'all') tags.push({ label: currentFilters.category, action: () => setFilter('category', 'all') });
    if (currentFilters.availability !== 'all') tags.push({ label: currentFilters.availability, action: () => setFilter('availability', 'all') });
    currentFilters.sizes.forEach(s => tags.push({ label: `Size: ${s}`, action: () => toggleArrayFilter('sizes', s) }));

    tagsContainer.innerHTML = tags.map((t, i) => `
      <button class="filter-tag" onclick="(${t.action.toString()})(); AureliaFilters.renderAll()">
        ${t.label} ×
      </button>`).join('');
  }

  function initURLParams() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('q')) currentFilters.query = params.get('q');
    if (params.get('gender')) currentFilters.gender = params.get('gender');
    if (params.get('category')) currentFilters.category = params.get('category');
  }

  function init() {
    initURLParams();

    // Gender filter buttons
    document.querySelectorAll('[data-filter-gender]').forEach(btn => {
      btn.addEventListener('click', () => {
        setFilter('gender', btn.dataset.filterGender);
        renderAll();
      });
    });

    // Category filter buttons
    document.querySelectorAll('[data-filter-category]').forEach(btn => {
      btn.addEventListener('click', () => {
        setFilter('category', btn.dataset.filterCategory);
        renderAll();
      });
    });

    // Sort buttons
    document.querySelectorAll('[data-filter-sort]').forEach(btn => {
      btn.addEventListener('click', () => {
        setFilter('sort', btn.dataset.filterSort);
        renderAll();
      });
    });

    // Size checkboxes
    document.querySelectorAll('[data-filter-size]').forEach(cb => {
      cb.addEventListener('change', () => {
        toggleArrayFilter('sizes', cb.dataset.filterSize);
        renderAll();
      });
    });

    // Price range
    const priceMin = document.getElementById('price-min');
    const priceMax = document.getElementById('price-max');
    if (priceMin) {
      priceMin.addEventListener('input', () => {
        setFilter('priceMin', parseInt(priceMin.value) || 0);
        renderAll();
        const label = document.getElementById('price-min-label');
        if (label) label.textContent = formatPrice(priceMin.value);
      });
    }
    if (priceMax) {
      priceMax.addEventListener('input', () => {
        setFilter('priceMax', parseInt(priceMax.value) || 2000);
        renderAll();
        const label = document.getElementById('price-max-label');
        if (label) label.textContent = formatPrice(priceMax.value);
      });
    }

    // Availability filter
    document.querySelectorAll('[data-filter-availability]').forEach(btn => {
      btn.addEventListener('click', () => {
        setFilter('availability', btn.dataset.filterAvailability);
        renderAll();
      });
    });

    // Live search within shop
    const shopSearch = document.getElementById('shop-search-input');
    if (shopSearch) {
      let timer;
      shopSearch.addEventListener('input', () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          setFilter('query', shopSearch.value);
          renderAll();
        }, 300);
      });
    }

    // Grid / List toggle
    const gridBtn = document.getElementById('view-grid');
    const listBtn = document.getElementById('view-list');
    const grid = document.getElementById('shop-grid');

    if (gridBtn && listBtn && grid) {
      gridBtn.addEventListener('click', () => {
        grid.classList.remove('products-grid--list');
        gridBtn.classList.add('active');
        listBtn.classList.remove('active');
      });
      listBtn.addEventListener('click', () => {
        grid.classList.add('products-grid--list');
        listBtn.classList.add('active');
        gridBtn.classList.remove('active');
      });
    }

    // Mobile filter toggle
    const filterToggle = document.getElementById('filter-toggle');
    const filterPanel  = document.getElementById('filter-panel');
    if (filterToggle && filterPanel) {
      filterToggle.addEventListener('click', () => {
        filterPanel.classList.toggle('open');
        filterToggle.setAttribute('aria-expanded', filterPanel.classList.contains('open'));
      });
    }

    renderAll();
  }

  return { init, apply, setFilter, toggleArrayFilter, reset, renderAll, getFilters };
})();

window.AureliaFilters = AureliaFilters;
