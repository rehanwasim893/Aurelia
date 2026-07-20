/* ============================================================
   AURELIA™ — Cart Module
   ============================================================ */

const AureliaCart = (() => {
  'use strict';

  let items = [];
  let couponDiscount = 0;
  let couponCode = '';
  const TAX_RATE = 0.2;
  const FREE_SHIPPING_THRESHOLD = 250;
  const SHIPPING_COST = 15;

  const VALID_COUPONS = {
    'AURELIA10': 0.10,
    'WELCOME20': 0.20,
    'LUXURY15':  0.15,
    'FIRST25':   0.25
  };

  /* ── Persistence ── */
  function save() {
    try {
      localStorage.setItem('aurelia_cart', JSON.stringify(items));
    } catch(e) { /* ignore */ }
  }

  function load() {
    try {
      const stored = localStorage.getItem('aurelia_cart');
      if (stored) items = JSON.parse(stored);
    } catch(e) { items = []; }
  }

  /* ── Core Operations ── */
  function addItem(productId, size, qty = 1) {
    const product = getProductById(productId);
    if (!product) return;

    const resolvedSize = size || (product.sizes && product.sizes.length > 0 ? product.sizes[0] : 'One Size');
    const key = `${productId}-${resolvedSize}`;
    const existing = items.find(i => i.key === key);

    if (existing) {
      existing.qty = Math.min(existing.qty + qty, 10);
    } else {
      items.push({
        key,
        productId,
        size: resolvedSize,
        qty,
        addedAt: Date.now()
      });
    }

    save();
    updateUI();
    showToast(`${product.name} added to cart`, 'success');
    openDrawer();
    triggerCartBadgeBump();
  }

  function removeItem(key) {
    items = items.filter(i => i.key !== key);
    save();
    updateUI();
    renderItems();
  }

  function updateQty(key, delta) {
    const item = items.find(i => i.key === key);
    if (!item) return;
    item.qty = Math.max(1, Math.min(item.qty + delta, 10));
    save();
    updateUI();
    renderItems();
  }

  function clear() {
    items = [];
    couponDiscount = 0;
    couponCode = '';
    save();
    updateUI();
    renderItems();
  }

  function applyCoupon(code) {
    const normalized = code.trim().toUpperCase();
    if (VALID_COUPONS[normalized]) {
      couponDiscount = VALID_COUPONS[normalized];
      couponCode = normalized;
      save();
      updateUI();
      renderItems();
      showToast(`Coupon applied! ${Math.round(couponDiscount * 100)}% off`, 'success');
    } else {
      showToast('Invalid coupon code', 'error');
    }
  }

  /* ── Calculations ── */
  function getSubtotal() {
    return items.reduce((acc, item) => {
      const product = getProductById(item.productId);
      return acc + (product ? product.price * item.qty : 0);
    }, 0);
  }

  function getDiscount() {
    return getSubtotal() * couponDiscount;
  }

  function getShipping() {
    const sub = getSubtotal() - getDiscount();
    return sub >= FREE_SHIPPING_THRESHOLD || sub === 0 ? 0 : SHIPPING_COST;
  }

  function getTax() {
    return (getSubtotal() - getDiscount()) * TAX_RATE;
  }

  function getTotal() {
    return getSubtotal() - getDiscount() + getShipping();
  }

  function getCount() {
    return items.reduce((acc, i) => acc + i.qty, 0);
  }

  function isEmpty() {
    return items.length === 0;
  }

  /* ── UI ── */
  function updateUI() {
    const count = getCount();
    document.querySelectorAll('.cart-count').forEach(el => {
      el.textContent = count > 0 ? count : '';
      el.style.display = count > 0 ? 'flex' : 'none';
    });
  }

  function triggerCartBadgeBump() {
    document.querySelectorAll('.cart-count').forEach(el => {
      el.classList.add('bump');
      setTimeout(() => el.classList.remove('bump'), 300);
    });
  }

  function renderItems() {
    const body = document.getElementById('cart-drawer-body');
    if (!body) return;

    if (isEmpty()) {
      body.innerHTML = `
        <div class="cart-empty">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          <p>Your cart is empty</p>
          <a href="../pages/shop.html" onclick="AureliaCart.closeDrawer()">Continue Shopping</a>
        </div>`;
      renderSummary();
      return;
    }

    body.innerHTML = `<div class="cart-items">${items.map(renderCartItem).join('')}</div>`;
    renderSummary();
  }

  function renderCartItem(item) {
    const product = getProductById(item.productId);
    if (!product) return '';
    const price = formatPrice(product.price * item.qty);

    return `
      <div class="cart-item" data-key="${item.key}">
        <img class="cart-item-img" src="${product.images[0]}" alt="${product.name}" loading="lazy">
        <div class="cart-item-info">
          <span class="cart-item-name">${product.name}</span>
          <span class="cart-item-meta">Size: ${item.size} &nbsp;|&nbsp; ${product.colors[0]?.name || ''}</span>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="AureliaCart.updateQty('${item.key}', -1)" aria-label="Decrease quantity">−</button>
            <span class="qty-value">${item.qty}</span>
            <button class="qty-btn" onclick="AureliaCart.updateQty('${item.key}', 1)" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px">
          <span class="cart-item-price">${price}</span>
          <button class="cart-item-remove" onclick="AureliaCart.removeItem('${item.key}')" aria-label="Remove ${product.name}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>
          </button>
        </div>
      </div>`;
  }

  function renderSummary() {
    const footer = document.getElementById('cart-drawer-footer');
    if (!footer) return;

    const subtotal = getSubtotal();
    const discount = getDiscount();
    const shipping = getShipping();
    const total = getTotal();

    const shippingText = shipping === 0
      ? `<span style="color:var(--color-success)">Free</span>`
      : formatPrice(shipping);

    const progressPct = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
    const remaining = Math.max(FREE_SHIPPING_THRESHOLD - subtotal, 0);

    footer.innerHTML = `
      ${shipping > 0 ? `
      <div style="padding:10px;background:var(--color-off-white);border-radius:2px">
        <div style="font-size:0.75rem;color:var(--color-gray);margin-bottom:6px">
          Spend ${formatPrice(remaining)} more for free shipping
        </div>
        <div style="height:2px;background:var(--color-border);border-radius:2px">
          <div style="height:100%;width:${progressPct}%;background:var(--color-olive);border-radius:2px;transition:width 0.4s"></div>
        </div>
      </div>` : '<p style="font-size:0.75rem;color:var(--color-success);text-align:center">✓ Free shipping applied</p>'}
      <div class="cart-coupon">
        <input type="text" id="coupon-input" placeholder="Promo code" 
               value="${couponCode}" aria-label="Promo code">
        <button onclick="AureliaCart.applyCoupon(document.getElementById('coupon-input').value)">Apply</button>
      </div>
      ${!isEmpty() ? `
      <div class="cart-summary-line"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
      ${discount > 0 ? `<div class="cart-summary-line" style="color:var(--color-success)"><span>Discount (${Math.round(couponDiscount * 100)}%)</span><span>−${formatPrice(discount)}</span></div>` : ''}
      <div class="cart-summary-line"><span>Shipping</span><span>${shippingText}</span></div>
      <div class="cart-summary-total"><span>Total</span><span>${formatPrice(total)}</span></div>
      <a href="../pages/checkout.html" class="btn-checkout">Proceed to Checkout</a>
      <button class="btn-continue-shopping" onclick="AureliaCart.closeDrawer()">Continue Shopping</button>
      ` : ''}
    `;
  }

  /* ── Drawer Control ── */
  function openDrawer() {
    const overlay = document.getElementById('cart-overlay');
    const drawer  = document.getElementById('cart-drawer');
    if (!overlay || !drawer) return;
    renderItems();
    overlay.classList.add('open');
    drawer.classList.add('open');
    document.body.classList.add('cart-open');
  }

  function closeDrawer() {
    const overlay = document.getElementById('cart-overlay');
    const drawer  = document.getElementById('cart-drawer');
    if (!overlay || !drawer) return;
    overlay.classList.remove('open');
    drawer.classList.remove('open');
    document.body.classList.remove('cart-open');
  }

  /* ── Init ── */
  function init() {
    load();
    updateUI();

    const overlay = document.getElementById('cart-overlay');
    if (overlay) overlay.addEventListener('click', closeDrawer);

    const closeBtn = document.getElementById('cart-close-btn');
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);

    const cartBtns = document.querySelectorAll('[data-action="open-cart"]');
    cartBtns.forEach(btn => btn.addEventListener('click', openDrawer));
  }

  return {
    init, addItem, removeItem, updateQty, clear,
    applyCoupon, openDrawer, closeDrawer,
    getSubtotal, getDiscount, getShipping, getTax, getTotal,
    getCount, isEmpty,
    getItems: () => [...items]
  };
})();

window.AureliaCart = AureliaCart;
