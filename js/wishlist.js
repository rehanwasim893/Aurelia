/* ============================================================
   AURELIA™ — Wishlist Module
   ============================================================ */

const AureliaWishlist = (() => {
  'use strict';

  let wishlist = new Set();

  /* ── Persistence ── */
  function save() {
    try {
      localStorage.setItem('aurelia_wishlist', JSON.stringify([...wishlist]));
    } catch(e) { /* ignore */ }
  }

  function load() {
    try {
      const stored = localStorage.getItem('aurelia_wishlist');
      if (stored) wishlist = new Set(JSON.parse(stored));
    } catch(e) { wishlist = new Set(); }
  }

  /* ── Operations ── */
  function toggle(productId) {
    const id = parseInt(productId);
    if (wishlist.has(id)) {
      wishlist.delete(id);
      showToast('Removed from wishlist', 'info');
    } else {
      wishlist.add(id);
      const product = getProductById(id);
      showToast(`${product ? product.name : 'Item'} added to wishlist`, 'success');
    }
    save();
    updateUI();
    updateButtons(id);
  }

  function has(productId) {
    return wishlist.has(parseInt(productId));
  }

  function getAll() {
    return [...wishlist].map(id => getProductById(id)).filter(Boolean);
  }

  function getCount() {
    return wishlist.size;
  }

  function remove(productId) {
    wishlist.delete(parseInt(productId));
    save();
    updateUI();
  }

  function clear() {
    wishlist.clear();
    save();
    updateUI();
  }

  /* ── UI ── */
  function updateUI() {
    const count = getCount();
    document.querySelectorAll('.wishlist-count').forEach(el => {
      el.textContent = count > 0 ? count : '';
      el.style.display = count > 0 ? 'flex' : 'none';
    });
  }

  function updateButtons(productId) {
    document.querySelectorAll(`[data-product-id="${productId}"] .product-card-wishlist`).forEach(btn => {
      if (has(productId)) {
        btn.classList.add('wishlisted');
        btn.setAttribute('aria-label', 'Remove from wishlist');
      } else {
        btn.classList.remove('wishlisted');
        btn.setAttribute('aria-label', 'Add to wishlist');
      }
    });
  }

  /* ── Render Wishlist Page ── */
  function renderWishlistPage(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const products = getAll();
    if (products.length === 0) {
      container.innerHTML = `
        <div style="text-align:center;padding:var(--spacing-5xl) var(--spacing-xl)">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--color-gray-light)" stroke-width="1">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
          <p style="font-family:var(--font-serif);font-size:1.5rem;font-weight:300;color:var(--color-gray);margin-top:var(--spacing-xl)">Your wishlist is empty</p>
          <p style="font-size:0.875rem;color:var(--color-gray-light);margin-top:var(--spacing-sm)">Save your favourite pieces to revisit later</p>
          <a href="shop.html" class="btn btn--primary" style="margin-top:var(--spacing-2xl);display:inline-flex">Explore the Collection</a>
        </div>`;
      return;
    }

    container.innerHTML = `
      <div class="products-grid" id="wishlist-grid">
        ${products.map((p, i) => renderProductCard(p, i * 80)).join('')}
      </div>`;

    // Trigger reveals
    setTimeout(() => {
      container.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    }, 100);
  }

  /* ── Init ── */
  function init() {
    load();
    updateUI();
  }

  return {
    init, toggle, has, remove, clear,
    getAll, getCount, renderWishlistPage,
    /* Allow Set.has() calls from product card renderer */
    has: (id) => wishlist.has(parseInt(id))
  };
})();

window.AureliaWishlist = AureliaWishlist;
