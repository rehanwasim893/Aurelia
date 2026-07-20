# AURELIA™ — Luxury Fashion E-Commerce

A premium, production-ready frontend luxury fashion e-commerce website built with HTML5, CSS3, and Vanilla JavaScript (ES6).

## 🏠 Project Structure

```
AURELIA/
├── index.html              # Home page
├── pages/
│   ├── shop.html           # Shop with filters
│   ├── product.html        # Product detail
│   ├── cart.html           # Shopping cart
│   ├── checkout.html       # Checkout flow
│   ├── wishlist.html       # Saved items
│   ├── about.html          # Brand story
│   └── contact.html        # Contact form
├── css/
│   ├── style.css           # Main styles
│   ├── shop.css            # Shop-specific styles
│   ├── product.css         # Product page styles
│   ├── animations.css      # Animation styles
│   └── responsive.css      # Responsive breakpoints
└── js/
    ├── app.js              # Main app entry point
    ├── products.js         # Product data & renderers
    ├── cart.js             # Cart module (localStorage)
    ├── wishlist.js         # Wishlist module
    ├── filters.js          # Shop filter engine
    ├── search.js           # Search overlay
    ├── checkout.js         # Checkout flow
    └── animations.js       # GSAP & scroll animations
```

## 🚀 Getting Started

1. Clone or download the project
2. Open `AURELIA/index.html` in your browser
3. All files reference each other via relative paths — no build step required

For the best experience, serve via a local server:
```bash
# Using Python
python -m http.server 8080

# Using Node.js
npx serve .

# Using VS Code
Install the "Live Server" extension and click "Go Live"
```

## ✨ Features

### Shop
- Live search with instant results
- Multi-filter system (gender, category, size, colour, price, availability, collection)
- Sort by newest, popular, price, rating
- Grid/List view toggle
- Animated product cards with hover image swap

### Product
- Image gallery with zoom on hover/click
- Size & colour selector
- Quantity control
- Add to cart / Add to wishlist
- Customer reviews
- Related products
- Accordion for product details

### Cart
- Slide-out cart drawer (persistent via localStorage)
- Quantity update / remove
- Coupon codes: `AURELIA10`, `WELCOME20`, `LUXURY15`, `FIRST25`
- Free shipping threshold indicator
- Order summary with tax

### Checkout
- 3-step flow (Delivery → Payment → Confirmation)
- Form validation
- Multiple payment method UI (Card, PayPal, Apple Pay)
- Card number auto-formatting
- Promo code field
- Animated success screen

### Wishlist
- Toggle from any product card
- Persistent across sessions

## 🎨 Design System

**Fonts:** Cormorant Garamond (serif) + Jost (sans-serif)

**Colours:**
- Off White: `#FAF8F5`
- Sand: `#C8B89A`
- Charcoal: `#1C1C1A`
- Olive: `#6B6B47`
- Warm White: `#F5F2EE`

**Libraries:**
- GSAP 3.12 (animations + ScrollTrigger)
- Swiper 11 (lookbook carousel)
- Lenis (smooth scrolling)

## 🔑 Promo Codes
| Code | Discount |
|------|----------|
| AURELIA10 | 10% off |
| WELCOME20 | 20% off |
| LUXURY15 | 15% off |
| FIRST25 | 25% off |

## 📱 Responsive
- Desktop (1440px+)
- Laptop (1024–1279px)
- Tablet (768–1023px)
- Mobile (< 767px)

## 🌐 Browser Support
Chrome, Firefox, Safari, Edge (all modern versions)

---

© 2026 AURELIA™. All rights reserved.
