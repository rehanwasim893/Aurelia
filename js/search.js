/* ============================================================
   AURELIA™ — Search Module
   ============================================================ */

const AureliaSearch = (() => {
  'use strict';

  let isOpen = false;

  function open() {
    const overlay = document.getElementById('search-overlay');
    const input   = document.getElementById('search-input');
    if (!overlay) return;

    overlay.classList.add('open');
    document.body.classList.add('modal-open');
    isOpen = true;

    setTimeout(() => { if (input) input.focus(); }, 200);
  }

  function close() {
    const overlay = document.getElementById('search-overlay');
    if (!overlay) return;
    overlay.classList.remove('open');
    document.body.classList.remove('modal-open');
    isOpen = false;
  }

  function search(query) {
    if (!query || query.length < 2) return [];
    const q = query.toLowerCase().trim();
    return AURELIA_PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.collection.toLowerCase().includes(q) ||
      p.tags.some(t => t.includes(q)) ||
      p.description.toLowerCase().includes(q)
    );
  }

  function renderResults(results, container) {
    if (!container) return;
    if (results.length === 0) {
      container.innerHTML = '<p style="color:var(--color-gray-light);font-size:0.875rem;padding-top:8px">No results found</p>';
      return;
    }
    container.innerHTML = results.slice(0, 5).map(p => `
      <a href="../pages/product.html?id=${p.id}" class="search-result-item" onclick="AureliaSearch.close()">
        <img src="${p.images[0]}" alt="${p.name}" width="48" height="64">
        <div>
          <div style="font-size:0.875rem;font-weight:500;color:var(--color-cream)">${p.name}</div>
          <div style="font-size:0.75rem;color:var(--color-gray-light);margin-top:2px">${formatPrice(p.price)}</div>
        </div>
      </a>`).join('');
  }

  function init() {
    const overlay   = document.getElementById('search-overlay');
    const input     = document.getElementById('search-input');
    const closeBtn  = document.getElementById('search-close-btn');
    const results   = document.getElementById('search-results');
    const openBtns  = document.querySelectorAll('[data-action="open-search"]');

    openBtns.forEach(btn => btn.addEventListener('click', open));

    if (closeBtn) closeBtn.addEventListener('click', close);

    if (overlay) {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) close();
      });
    }

    if (input && results) {
      let debounceTimer;
      input.addEventListener('input', () => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          const q = input.value.trim();
          if (q.length < 2) {
            results.innerHTML = '';
            return;
          }
          const found = search(q);
          renderResults(found, results);
        }, 250);
      });

      input.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') close();
        if (e.key === 'Enter') {
          const q = input.value.trim();
          if (q) {
            window.location.href = `../pages/shop.html?q=${encodeURIComponent(q)}`;
          }
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) close();
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        isOpen ? close() : open();
      }
    });

    // Style search results
    const style = document.createElement('style');
    style.textContent = `
      .search-result-item {
        display: flex;
        align-items: center;
        gap: var(--spacing-md);
        padding: var(--spacing-sm) 0;
        border-bottom: 1px solid rgba(250,248,245,0.08);
        transition: opacity var(--duration-fast);
      }
      .search-result-item:last-child { border-bottom: none; }
      .search-result-item:hover { opacity: 0.75; }
      .search-result-item img {
        object-fit: cover;
        border-radius: 2px;
        flex-shrink: 0;
      }
      #search-results { padding-top: var(--spacing-md); }
    `;
    document.head.appendChild(style);
  }

  return { init, open, close, search };
})();

window.AureliaSearch = AureliaSearch;
