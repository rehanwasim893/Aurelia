/* ============================================================
   AURELIA™ — Checkout Module
   ============================================================ */

const AureliaCheckout = (() => {
  'use strict';

  let currentStep = 1;
  let paymentMethod = 'card';
  let promoDiscount = 0;
  let promoCodes = { 'AURELIA10': 0.10, 'WELCOME20': 0.20, 'LUXURY15': 0.15 };

  /* ── Step Navigation ── */
  function goToStep(step) {
    document.querySelectorAll('.checkout-step').forEach(el => {
      el.classList.toggle('active', parseInt(el.dataset.step) === step);
    });
    document.querySelectorAll('.step-indicator').forEach(el => {
      const s = parseInt(el.dataset.step);
      el.classList.toggle('completed', s < step);
      el.classList.toggle('active', s === step);
    });
    currentStep = step;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ── Validation ── */
  function validateStep1() {
    const required = ['shipping-first', 'shipping-last', 'shipping-email', 'shipping-phone', 'shipping-address', 'shipping-city', 'shipping-postcode', 'shipping-country'];
    let valid = true;
    required.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      if (!el.value.trim()) {
        el.style.borderColor = 'var(--color-error)';
        valid = false;
      } else {
        el.style.borderColor = '';
      }
    });
    const email = document.getElementById('shipping-email');
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      email.style.borderColor = 'var(--color-error)';
      valid = false;
    }
    if (!valid) showToast('Please fill in all required fields correctly', 'error');
    return valid;
  }

  function validateStep2() {
    if (paymentMethod === 'card') {
      const card = document.getElementById('card-number');
      const exp  = document.getElementById('card-expiry');
      const cvv  = document.getElementById('card-cvv');
      if (!card?.value || !exp?.value || !cvv?.value) {
        showToast('Please enter your card details', 'error');
        return false;
      }
    }
    return true;
  }

  /* ── Promo Code ── */
  function applyPromo() {
    const input = document.getElementById('checkout-promo');
    if (!input) return;
    const code = input.value.trim().toUpperCase();
    if (promoCodes[code]) {
      promoDiscount = promoCodes[code];
      showToast(`Code applied! ${Math.round(promoDiscount * 100)}% discount`, 'success');
      renderSummary();
    } else {
      showToast('Invalid promo code', 'error');
    }
  }

  /* ── Order Summary ── */
  function renderSummary() {
    const container = document.getElementById('checkout-order-summary');
    if (!container) return;

    const items = AureliaCart.getItems();
    const subtotal = AureliaCart.getSubtotal();
    const discount = subtotal * promoDiscount;
    const shipping = subtotal - discount >= 250 || subtotal === 0 ? 0 : 15;
    const total    = subtotal - discount + shipping;

    const itemsHTML = items.map(item => {
      const p = getProductById(item.productId);
      if (!p) return '';
      return `
        <div style="display:flex;gap:12px;padding:12px 0;border-bottom:1px solid var(--color-border)">
          <img src="${p.images[0]}" alt="${p.name}" width="64" height="85" 
               style="object-fit:cover;border-radius:2px;background:var(--color-off-white);flex-shrink:0">
          <div style="flex:1;min-width:0">
            <p style="font-size:0.875rem;font-weight:500;margin-bottom:2px;line-height:1.3">${p.name}</p>
            <p style="font-size:0.75rem;color:var(--color-gray)">Size: ${item.size} &nbsp;·&nbsp; Qty: ${item.qty}</p>
          </div>
          <span style="font-size:0.875rem;font-weight:500;white-space:nowrap">${formatPrice(p.price * item.qty)}</span>
        </div>`;
    }).join('');

    container.innerHTML = `
      <div style="font-size:0.6875rem;font-weight:500;letter-spacing:0.15em;text-transform:uppercase;margin-bottom:var(--spacing-lg)">
        Order Summary (${items.length} item${items.length !== 1 ? 's' : ''})
      </div>
      ${items.length ? itemsHTML : '<p style="font-size:0.875rem;color:var(--color-gray);text-align:center;padding:var(--spacing-xl) 0">Your cart is empty</p>'}
      ${items.length ? `
        <div style="padding-top:var(--spacing-lg);display:flex;flex-direction:column;gap:8px">
          <div style="display:flex;justify-content:space-between;font-size:0.8125rem;color:var(--color-gray)">
            <span>Subtotal</span><span>${formatPrice(subtotal)}</span>
          </div>
          ${discount > 0 ? `<div style="display:flex;justify-content:space-between;font-size:0.8125rem;color:var(--color-success)">
            <span>Promo Discount</span><span>−${formatPrice(discount)}</span>
          </div>` : ''}
          <div style="display:flex;justify-content:space-between;font-size:0.8125rem;color:var(--color-gray)">
            <span>Shipping</span><span>${shipping === 0 ? '<span style="color:var(--color-success)">Free</span>' : formatPrice(shipping)}</span>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:1rem;font-weight:500;padding-top:var(--spacing-md);border-top:1px solid var(--color-border);margin-top:var(--spacing-sm)">
            <span>Total</span><span>${formatPrice(total)}</span>
          </div>
          <p style="font-size:0.6875rem;color:var(--color-gray);margin-top:4px">Including VAT where applicable</p>
        </div>
      ` : ''}`;
  }

  /* ── Payment Method ── */
  function setPaymentMethod(method) {
    paymentMethod = method;
    document.querySelectorAll('.payment-method-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.method === method);
    });
    document.querySelectorAll('.payment-fields').forEach(el => {
      el.style.display = el.dataset.method === method ? 'block' : 'none';
    });
  }

  /* ── Place Order ── */
  function placeOrder() {
    if (!validateStep2()) return;

    const btn = document.getElementById('place-order-btn');
    if (!btn) return;

    btn.disabled = true;
    btn.innerHTML = '<span class="loading-dots"><span></span><span></span><span></span></span>';

    setTimeout(() => {
      goToStep(3);
      AureliaCart.clear();
      renderSummary();

      // Generate random order number
      const orderNum = 'AUR-' + Math.random().toString(36).substr(2, 6).toUpperCase();
      const orderEl = document.getElementById('order-number');
      if (orderEl) orderEl.textContent = orderNum;

      const emailEl = document.getElementById('confirmation-email');
      if (emailEl) {
        const emailInput = document.getElementById('shipping-email');
        emailEl.textContent = emailInput?.value || 'your email';
      }
    }, 2000);
  }

  /* ── Card Number Formatting ── */
  function formatCardInput() {
    const input = document.getElementById('card-number');
    if (!input) return;
    input.addEventListener('input', (e) => {
      let val = e.target.value.replace(/\D/g, '').substring(0, 16);
      val = val.replace(/(\d{4})(?=\d)/g, '$1 ');
      e.target.value = val;
    });

    const expiry = document.getElementById('card-expiry');
    if (expiry) {
      expiry.addEventListener('input', (e) => {
        let val = e.target.value.replace(/\D/g, '').substring(0, 4);
        if (val.length > 2) val = val.substring(0, 2) + '/' + val.substring(2);
        e.target.value = val;
      });
    }

    const cvv = document.getElementById('card-cvv');
    if (cvv) {
      cvv.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/\D/g, '').substring(0, 4);
      });
    }
  }

  /* ── Init ── */
  function init() {
    renderSummary();
    formatCardInput();

    // Step navigation buttons
    document.getElementById('continue-to-payment')?.addEventListener('click', () => {
      if (validateStep1()) goToStep(2);
    });

    document.getElementById('back-to-shipping')?.addEventListener('click', () => goToStep(1));

    document.getElementById('place-order-btn')?.addEventListener('click', placeOrder);

    // Payment method selection
    document.querySelectorAll('.payment-method-btn').forEach(btn => {
      btn.addEventListener('click', () => setPaymentMethod(btn.dataset.method));
    });

    // Promo
    document.getElementById('apply-promo-btn')?.addEventListener('click', applyPromo);

    const promoInput = document.getElementById('checkout-promo');
    promoInput?.addEventListener('keydown', (e) => { if (e.key === 'Enter') applyPromo(); });

    // Same as billing checkbox
    const sameAsBilling = document.getElementById('same-as-billing');
    if (sameAsBilling) {
      sameAsBilling.addEventListener('change', (e) => {
        const billingSection = document.getElementById('billing-address-section');
        if (billingSection) billingSection.style.display = e.target.checked ? 'none' : 'block';
      });
    }

    // Set initial payment method
    setPaymentMethod('card');
  }

  return { init, goToStep, applyPromo, placeOrder, setPaymentMethod };
})();

window.AureliaCheckout = AureliaCheckout;
