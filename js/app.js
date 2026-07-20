/* ============================================================
   AURELIA™ — Main App Entry Point
   ============================================================ */

'use strict';

/* ── Global Toast Utility ── */
function showToast(message, type = 'info', duration = 3500) {
  const container = document.getElementById('toast-container') ||
    (() => {
      const c = document.createElement('div');
      c.id = 'toast-container';
      c.className = 'toast-container';
      document.body.appendChild(c);
      return c;
    })();

  const icons = {
    success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>',
    error:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
    info:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
  };

  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.innerHTML = `${icons[type] || icons.info} <span>${message}</span>`;
  container.appendChild(toast);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => { toast.classList.add('show'); });
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, duration);
}

/* ── Quick View Module ── */
const AureliaQuickView = (() => {
  let selectedSize = null;
  let currentProductId = null;

  function open(productId) {
    const product = getProductById(productId);
    if (!product) return;

    currentProductId = productId;
    selectedSize = null;

    const overlay = document.getElementById('quickview-overlay');
    if (!overlay) return;

    const priceHTML = product.sale
      ? `${formatPrice(product.price)} <span style="font-size:0.9em;color:var(--color-gray-light);text-decoration:line-through">${formatPrice(product.originalPrice)}</span>`
      : formatPrice(product.price);

    overlay.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true" aria-label="${product.name}">
        <div class="modal-gallery">
          <img src="${product.images[0]}" alt="${product.name}" loading="lazy">
          <button class="modal-close" onclick="AureliaQuickView.close()" aria-label="Close quick view">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
        <div class="modal-info">
          <span class="modal-brand">${product.collection}</span>
          <h2 class="modal-name">${product.name}</h2>
          <div class="modal-price">${priceHTML}</div>
          <div class="modal-divider"></div>
          <p style="font-size:0.875rem;line-height:1.7;color:var(--color-charcoal-mid)">${product.description}</p>
          <div class="modal-divider"></div>
          <div>
            <span class="modal-size-label">Select Size</span>
            <div class="sizes-grid">
              ${product.sizes.map(s => `
                <button class="size-btn ${product.soldOutSizes.includes(s) ? 'sold-out' : ''}"
                        data-size="${s}"
                        ${product.soldOutSizes.includes(s) ? 'disabled' : ''}
                        onclick="AureliaQuickView.selectSize('${s}', this)">
                  ${s}
                </button>`).join('')}
            </div>
          </div>
          <div class="modal-actions">
            <button class="modal-add-cart" onclick="AureliaQuickView.addToCart()">
              Add to Cart
            </button>
            <a href="../pages/product.html?id=${product.id}" class="modal-view-details">
              View Full Details
            </a>
          </div>
        </div>
      </div>`;

    overlay.classList.add('open');
    document.body.classList.add('modal-open');
  }

  function close() {
    const overlay = document.getElementById('quickview-overlay');
    if (!overlay) return;
    overlay.classList.remove('open');
    document.body.classList.remove('modal-open');
    setTimeout(() => { overlay.innerHTML = ''; }, 400);
  }

  function selectSize(size, btn) {
    selectedSize = size;
    document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }

  function addToCart() {
    if (!currentProductId) return;
    const product = getProductById(currentProductId);
    if (!product) return;

    const size = selectedSize || product.sizes[0];
    AureliaCart.addItem(currentProductId, size, 1);
    close();
  }

  function init() {
    const overlay = document.getElementById('quickview-overlay');
    if (overlay) {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) close();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });
  }

  return { open, close, selectSize, addToCart, init };
})();

/* ── Home Page Swiper Init ── */
function initHomeSwipers() {
  if (typeof Swiper === 'undefined') return;

  // Lookbook Swiper
  if (document.querySelector('.lookbook-swiper-el')) {
    new Swiper('.lookbook-swiper-el', {
      slidesPerView: 'auto',
      spaceBetween: 24,
      freeMode: true,
      grabCursor: true,
      pagination: {
        el: '.lookbook-pagination',
        clickable: true
      },
      breakpoints: {
        0:    { slidesPerView: 1.3 },
        480:  { slidesPerView: 1.8 },
        768:  { slidesPerView: 2.5 },
        1024: { slidesPerView: 3.5 }
      }
    });
  }
}

/* ── Newsletter Form ── */
function initNewsletter() {
  const forms = document.querySelectorAll('.newsletter-form');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (!input || !input.value) {
        showToast('Please enter a valid email address', 'error');
        return;
      }
      showToast('Thank you for subscribing to AURELIA.', 'success');
      input.value = '';
    });
  });
}

/* ── Home Page Specific ── */
function initHomePage() {
  // Render featured products
  const featuredGrid = document.getElementById('featured-grid');
  if (featuredGrid) {
    const featured = AURELIA_PRODUCTS.filter(p => p.isBestSeller || p.isNew).slice(0, 4);
    featuredGrid.innerHTML = featured.map((p, i) => renderProductCard(p, i * 100)).join('');
  }

  // Render new arrivals
  const newGrid = document.getElementById('new-arrivals-grid');
  if (newGrid) {
    const newArrivals = getNewArrivals().slice(0, 4);
    newGrid.innerHTML = newArrivals.map((p, i) => renderProductCard(p, i * 100)).join('');
  }

  // Render best sellers
  const bestGrid = document.getElementById('best-sellers-grid');
  if (bestGrid) {
    const bestSellers = getBestSellers().slice(0, 4);
    bestGrid.innerHTML = bestSellers.map((p, i) => renderProductCard(p, i * 100)).join('');
  }

  initHomeSwipers();
}

/* ── Contact Form ── */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = form.querySelector('[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Sending...';
    btn.disabled = true;

    setTimeout(() => {
      btn.textContent = originalText;
      btn.disabled = false;
      showToast('Message sent. We\'ll be in touch within 24 hours.', 'success');
      form.reset();
    }, 1500);
  });
}

/* ── App Init ── */
document.addEventListener('DOMContentLoaded', () => {
  // Core modules
  AureliaWishlist.init();
  AureliaCart.init();
  AureliaSearch.init();
  AureliaAnimations.init();
  AureliaQuickView.init();

  // Page-specific
  initNewsletter();
  initContactForm();

  // Determine current page and init accordingly
  const page = document.body.dataset.page;
  switch (page) {
    case 'home':
      initHomePage();
      break;
    case 'shop':
      if (typeof AureliaFilters !== 'undefined') AureliaFilters.init();
      break;
    case 'product':
      if (typeof AureliaProductPage !== 'undefined') AureliaProductPage.init();
      break;
    case 'wishlist':
      AureliaWishlist.renderWishlistPage('wishlist-grid-container');
      break;
    case 'checkout':
      if (typeof AureliaCheckout !== 'undefined') AureliaCheckout.init();
      break;
  }

  // Trigger scroll reveals for pre-rendered content
  setTimeout(() => {
    AureliaAnimations.initScrollReveal();
  }, 100);
});

window.showToast = showToast;
window.AureliaQuickView = AureliaQuickView;
