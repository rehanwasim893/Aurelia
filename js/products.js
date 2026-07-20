/* ============================================================
   AURELIA™ — Products Data
   ============================================================ */

const AURELIA_PRODUCTS = [
  /* ── Women's Collection ── */
  {
    id: 1,
    name: "Cashmere Draped Coat",
    brand: "AURELIA",
    collection: "Autumn Winter 2025",
    category: "coats",
    gender: "women",
    price: 895,
    originalPrice: null,
    sale: false,
    isNew: true,
    isBestSeller: false,
    stock: "in-stock",
    rating: 4.8,
    reviewCount: 124,
    colors: [
      { name: "Camel", hex: "#C4946A" },
      { name: "Ivory", hex: "#F5F2EE" },
      { name: "Charcoal", hex: "#1C1C1A" }
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    soldOutSizes: [],
    description: "Draped in pure Mongolian cashmere, this oversized coat is defined by its fluid silhouette and understated elegance. The relaxed fit and wide lapels are designed to move gracefully. A testament to quiet luxury.",
    features: ["100% Mongolian Cashmere", "Dry Clean Only", "Oversized Fit", "Interior Silk Lining"],
    images: [
      "https://images.pexels.com/photos/34121562/pexels-photo-34121562.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
      "https://images.pexels.com/photos/10356436/pexels-photo-10356436.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"
    ],
    tags: ["cashmere", "coat", "winter", "luxury"]
  },
  {
    id: 2,
    name: "Silk Satin Slip Dress",
    brand: "AURELIA",
    collection: "Resort 2025",
    category: "dresses",
    gender: "women",
    price: 475,
    originalPrice: null,
    sale: false,
    isNew: true,
    isBestSeller: true,
    stock: "in-stock",
    rating: 4.9,
    reviewCount: 87,
    colors: [
      { name: "Ivory", hex: "#F5F2EE" },
      { name: "Champagne", hex: "#D4B896" },
      { name: "Noir", hex: "#1C1C1A" }
    ],
    sizes: ["XS", "S", "M", "L"],
    soldOutSizes: ["XS"],
    description: "Cut from the finest Italian silk satin, this bias-cut slip dress skims the body with effortless sophistication. The delicate adjustable straps and minimal silhouette make it a year-round essential.",
    features: ["100% Italian Silk Satin", "Bias Cut", "Adjustable Straps", "Dry Clean Only"],
    images: [
      "https://images.pexels.com/photos/34769660/pexels-photo-34769660.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
      "https://images.pexels.com/photos/9690414/pexels-photo-9690414.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"
    ],
    tags: ["silk", "dress", "slip", "resort"]
  },
  {
    id: 3,
    name: "Merino Turtleneck",
    brand: "AURELIA",
    collection: "Essentials",
    category: "knitwear",
    gender: "women",
    price: 285,
    originalPrice: 380,
    sale: true,
    isNew: false,
    isBestSeller: true,
    stock: "in-stock",
    rating: 4.7,
    reviewCount: 213,
    colors: [
      { name: "Oatmeal", hex: "#C8B89A" },
      { name: "Charcoal", hex: "#2E2E2B" },
      { name: "Olive", hex: "#6B6B47" },
      { name: "Blush", hex: "#D4A9A0" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    soldOutSizes: ["XS"],
    description: "Crafted from extra-fine Merino wool, this relaxed turtleneck offers unmatched softness and warmth without bulk. A wardrobe cornerstone refined over four seasons.",
    features: ["100% Extra-Fine Merino Wool", "Relaxed Fit", "Ribbed Cuffs and Hem", "Machine Washable"],
    images: [
      "https://images.pexels.com/photos/6069816/pexels-photo-6069816.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
      "https://images.pexels.com/photos/4355793/pexels-photo-4355793.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"
    ],
    tags: ["merino", "knitwear", "essential", "sale"]
  },
  {
    id: 4,
    name: "Wide-Leg Wool Trousers",
    brand: "AURELIA",
    collection: "Autumn Winter 2025",
    category: "trousers",
    gender: "women",
    price: 395,
    originalPrice: null,
    sale: false,
    isNew: true,
    isBestSeller: false,
    stock: "in-stock",
    rating: 4.6,
    reviewCount: 56,
    colors: [
      { name: "Chalk", hex: "#F0EDE8" },
      { name: "Tobacco", hex: "#8B6914" },
      { name: "Ink", hex: "#1C1C2E" }
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    soldOutSizes: [],
    description: "Sculpted from a premium Italian wool blend, these wide-leg trousers offer a commanding, tailored silhouette. The high waist and fluid drape are designed for effortless movement.",
    features: ["Italian Wool Blend", "High Rise", "Wide Leg", "Dry Clean Recommended"],
    images: [
      "https://images.pexels.com/photos/38290945/pexels-photo-38290945.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
      "https://images.pexels.com/photos/37260957/pexels-photo-37260957.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"
    ],
    tags: ["trousers", "wool", "wide-leg", "tailored"]
  },
  {
    id: 5,
    name: "Structured Linen Blazer",
    brand: "AURELIA",
    collection: "Spring Summer 2025",
    category: "blazers",
    gender: "women",
    price: 545,
    originalPrice: 695,
    sale: true,
    isNew: false,
    isBestSeller: false,
    stock: "low-stock",
    rating: 4.5,
    reviewCount: 41,
    colors: [
      { name: "Sand", hex: "#C8B89A" },
      { name: "White", hex: "#FAFAFA" }
    ],
    sizes: ["XS", "S", "M", "L"],
    soldOutSizes: ["XL"],
    description: "Precision-cut from Belgian linen, this blazer strikes the perfect balance between structure and ease. The single-button closure and long lapels create a refined yet relaxed silhouette.",
    features: ["100% Belgian Linen", "Single Button", "Shoulder Padding", "Dry Clean Only"],
    images: [
      "https://images.pexels.com/photos/9218536/pexels-photo-9218536.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
      "https://images.pexels.com/photos/15432337/pexels-photo-15432337.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"
    ],
    tags: ["blazer", "linen", "sale", "summer"]
  },
  {
    id: 6,
    name: "Leather Minimal Tote",
    brand: "AURELIA",
    collection: "Accessories",
    category: "accessories",
    gender: "women",
    price: 695,
    originalPrice: null,
    sale: false,
    isNew: false,
    isBestSeller: true,
    stock: "in-stock",
    rating: 4.9,
    reviewCount: 308,
    colors: [
      { name: "Cognac", hex: "#9B5E2E" },
      { name: "Black", hex: "#1C1C1A" },
      { name: "Ivory", hex: "#F5F2EE" }
    ],
    sizes: ["One Size"],
    soldOutSizes: [],
    description: "Hand-stitched in Florence from full-grain vegetable-tanned leather, this minimal tote develops a beautiful patina over time. Spacious enough for daily essentials yet refined enough for any occasion.",
    features: ["Full-Grain Leather", "Hand-Stitched", "Vegetable Tanned", "Made in Italy"],
    images: [
      "https://images.pexels.com/photos/20408654/pexels-photo-20408654.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
      "https://images.pexels.com/photos/9690414/pexels-photo-9690414.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"
    ],
    tags: ["leather", "tote", "accessories", "bestseller"]
  },
  /* ── Men's Collection ── */
  {
    id: 7,
    name: "Relaxed Wool Overcoat",
    brand: "AURELIA",
    collection: "Autumn Winter 2025",
    category: "coats",
    gender: "men",
    price: 1150,
    originalPrice: null,
    sale: false,
    isNew: true,
    isBestSeller: false,
    stock: "in-stock",
    rating: 4.8,
    reviewCount: 67,
    colors: [
      { name: "Camel", hex: "#C4946A" },
      { name: "Stone", hex: "#8A8070" },
      { name: "Midnight", hex: "#1A1A2E" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    soldOutSizes: [],
    description: "A defining piece of the AW25 collection — this overcoat is constructed from a double-faced Loro Piana wool blend. The relaxed shoulders and clean lines make it the ultimate investment outerwear.",
    features: ["Loro Piana Wool Blend", "Double-Faced", "Horn Buttons", "Fully Lined", "Made in Italy"],
    images: [
      "https://images.pexels.com/photos/17842463/pexels-photo-17842463.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
      "https://images.pexels.com/photos/7653836/pexels-photo-7653836.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"
    ],
    tags: ["overcoat", "wool", "winter", "luxury"]
  },
  {
    id: 8,
    name: "Cashmere Crewneck Sweater",
    brand: "AURELIA",
    collection: "Essentials",
    category: "knitwear",
    gender: "men",
    price: 345,
    originalPrice: null,
    sale: false,
    isNew: false,
    isBestSeller: true,
    stock: "in-stock",
    rating: 4.7,
    reviewCount: 189,
    colors: [
      { name: "Oatmeal", hex: "#C8B89A" },
      { name: "Navy", hex: "#1B2A4A" },
      { name: "Charcoal", hex: "#2E2E2B" },
      { name: "Olive", hex: "#6B6B47" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    soldOutSizes: [],
    description: "Two-ply Mongolian cashmere, hand-finished in Italy. Our most-loved sweater — refined season after season into its purest form. Exceptional softness, exceptional warmth.",
    features: ["2-Ply Mongolian Cashmere", "Hand-Finished", "Regular Fit", "Dry Clean Only"],
    images: [
      "https://images.pexels.com/photos/7959077/pexels-photo-7959077.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
      "https://images.pexels.com/photos/7653856/pexels-photo-7653856.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"
    ],
    tags: ["cashmere", "knitwear", "essential", "bestseller"]
  },
  {
    id: 9,
    name: "Tailored Linen Suit",
    brand: "AURELIA",
    collection: "Spring Summer 2025",
    category: "suits",
    gender: "men",
    price: 1295,
    originalPrice: 1595,
    sale: true,
    isNew: false,
    isBestSeller: false,
    stock: "in-stock",
    rating: 4.6,
    reviewCount: 34,
    colors: [
      { name: "Ecru", hex: "#E8DDD0" },
      { name: "Olive", hex: "#6B6B47" }
    ],
    sizes: ["46", "48", "50", "52", "54"],
    soldOutSizes: ["46"],
    description: "A masterclass in summer tailoring. Constructed from a lightweight Irish linen with a subtle texture, this suit offers breathability without compromising on structure or refinement.",
    features: ["Irish Linen", "Half-Lined", "Two-Button", "Notched Lapel", "Made in Italy"],
    images: [
      "https://images.pexels.com/photos/17615759/pexels-photo-17615759.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
      "https://images.pexels.com/photos/6764702/pexels-photo-6764702.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"
    ],
    tags: ["suit", "linen", "sale", "summer", "tailored"]
  },
  {
    id: 10,
    name: "Leather Chelsea Boots",
    brand: "AURELIA",
    collection: "Accessories",
    category: "footwear",
    gender: "men",
    price: 585,
    originalPrice: null,
    sale: false,
    isNew: false,
    isBestSeller: true,
    stock: "in-stock",
    rating: 4.8,
    reviewCount: 142,
    colors: [
      { name: "Black", hex: "#1C1C1A" },
      { name: "Tobacco", hex: "#8B6914" }
    ],
    sizes: ["40", "41", "42", "43", "44", "45", "46"],
    soldOutSizes: ["40"],
    description: "Handcrafted in Northampton, England using centuries-old Goodyear welting. The sleek profile and elastic side panels deliver an effortless silhouette that improves with age.",
    features: ["Goodyear Welted", "Full-Grain Calf Leather", "Leather Sole", "Made in England"],
    images: [
      "https://images.pexels.com/photos/37008332/pexels-photo-37008332.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
      "https://images.pexels.com/photos/34769613/pexels-photo-34769613.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"
    ],
    tags: ["boots", "leather", "footwear", "bestseller"]
  },
  {
    id: 11,
    name: "Cotton Poplin Dress Shirt",
    brand: "AURELIA",
    collection: "Essentials",
    category: "shirts",
    gender: "men",
    price: 195,
    originalPrice: null,
    sale: false,
    isNew: false,
    isBestSeller: false,
    stock: "in-stock",
    rating: 4.5,
    reviewCount: 78,
    colors: [
      { name: "White", hex: "#FAFAFA" },
      { name: "Sky Blue", hex: "#8FB3C8" },
      { name: "Pale Pink", hex: "#E8C4B8" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    soldOutSizes: [],
    description: "Two-ply Egyptian cotton poplin, woven in Portugal. The precise collar construction and mother-of-pearl buttons elevate this shirt beyond the ordinary. A study in refined simplicity.",
    features: ["2-Ply Egyptian Cotton", "Mother-of-Pearl Buttons", "French Seams", "Made in Portugal"],
    images: [
      "https://images.pexels.com/photos/6764703/pexels-photo-6764703.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
      "https://images.pexels.com/photos/9594147/pexels-photo-9594147.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"
    ],
    tags: ["shirt", "cotton", "essential"]
  },
  {
    id: 12,
    name: "Heavyweight Denim Jacket",
    brand: "AURELIA",
    collection: "Autumn Winter 2025",
    category: "jackets",
    gender: "men",
    price: 425,
    originalPrice: null,
    sale: false,
    isNew: true,
    isBestSeller: false,
    stock: "low-stock",
    rating: 4.6,
    reviewCount: 29,
    colors: [
      { name: "Indigo", hex: "#1B2E58" },
      { name: "Washed Black", hex: "#2E2E2B" }
    ],
    sizes: ["S", "M", "L", "XL"],
    soldOutSizes: [],
    description: "Woven from 14oz Japanese selvedge denim, this jacket ages beautifully — developing unique fades and creases that make it entirely your own. Oversized proportions, minimal hardware.",
    features: ["14oz Japanese Selvedge", "YKK Hardware", "Oversized Fit", "Made in Japan"],
    images: [
      "https://images.pexels.com/photos/6764702/pexels-photo-6764702.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
      "https://images.pexels.com/photos/34769613/pexels-photo-34769613.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"
    ],
    tags: ["denim", "jacket", "winter", "new"]
  }
];

/* ── Reviews Data ── */
const AURELIA_REVIEWS = {
  1: [
    { author: "Isabelle M.", location: "Paris, France", rating: 5, date: "October 2025", text: "Absolutely exceptional quality. The cashmere is so soft and the drape is exactly as shown. Worth every penny — this is the kind of piece you keep for decades." },
    { author: "Sarah K.", location: "New York, USA", rating: 5, date: "September 2025", text: "I've been looking for the perfect oversized coat for years. AURELIA delivered. The construction is impeccable and it's incredibly warm without being heavy." },
    { author: "Elena V.", location: "Milan, Italy", rating: 4, date: "September 2025", text: "Beautiful coat, the color is exactly as shown. Slightly longer than expected but I actually love the length. Packaging was also premium — felt like a real gift." }
  ],
  2: [
    { author: "Charlotte B.", location: "London, UK", rating: 5, date: "November 2025", text: "This dress is stunning. The silk feels like water on your skin and the bias cut is perfection. I've worn it to three events and received compliments every single time." },
    { author: "Amara J.", location: "Lagos, Nigeria", rating: 5, date: "October 2025", text: "Honestly one of the best purchases I've made. The quality is superb and the shipping was incredibly fast. Will be buying more pieces." }
  ],
  7: [
    { author: "Thomas R.", location: "Copenhagen, Denmark", rating: 5, date: "October 2025", text: "This overcoat is a statement piece. The Loro Piana wool feels incredibly luxurious and the tailoring is precise. It elevates any outfit instantly." },
    { author: "James W.", location: "Sydney, Australia", rating: 4, date: "September 2025", text: "Perfect for the Australian winter. The quality is exceptional — the fabric weight is ideal. Went with my usual size and the fit is slightly relaxed which I love." }
  ]
};

/* ── Helper Functions ── */
function getProductById(id) {
  return AURELIA_PRODUCTS.find(p => p.id === parseInt(id));
}

function getProductsByGender(gender) {
  return AURELIA_PRODUCTS.filter(p => p.gender === gender);
}

function getProductsByCategory(category) {
  return AURELIA_PRODUCTS.filter(p => p.category === category);
}

function getBestSellers() {
  return AURELIA_PRODUCTS.filter(p => p.isBestSeller);
}

function getNewArrivals() {
  return AURELIA_PRODUCTS.filter(p => p.isNew);
}

function getSaleProducts() {
  return AURELIA_PRODUCTS.filter(p => p.sale);
}

function formatPrice(price) {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: 0
  }).format(price);
}

function renderStars(rating) {
  let html = '<div class="stars" role="img" aria-label="' + rating + ' out of 5 stars">';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      html += '<svg class="star" viewBox="0 0 12 12"><path d="M6 1l1.4 2.8L11 4.2l-2.5 2.4.6 3.4L6 8.5l-3.1 1.5.6-3.4L1 4.2l3.6-.4z"/></svg>';
    } else if (i - 0.5 <= rating) {
      html += '<svg class="star" viewBox="0 0 12 12"><defs><clipPath id="half-' + i + '"><rect x="0" y="0" width="6" height="12"/></clipPath></defs><path d="M6 1l1.4 2.8L11 4.2l-2.5 2.4.6 3.4L6 8.5l-3.1 1.5.6-3.4L1 4.2l3.6-.4z" fill="var(--color-border)"/><path d="M6 1l1.4 2.8L11 4.2l-2.5 2.4.6 3.4L6 8.5l-3.1 1.5.6-3.4L1 4.2l3.6-.4z" fill="var(--color-sand)" clip-path="url(#half-' + i + ')"/></svg>';
    } else {
      html += '<svg class="star star--empty" viewBox="0 0 12 12"><path d="M6 1l1.4 2.8L11 4.2l-2.5 2.4.6 3.4L6 8.5l-3.1 1.5.6-3.4L1 4.2l3.6-.4z"/></svg>';
    }
  }
  html += '</div>';
  return html;
}

function renderProductCard(product, delay = 0) {
  const priceHTML = product.sale
    ? `<span class="price-current">${formatPrice(product.price)}</span><span class="price-original">${formatPrice(product.originalPrice)}</span>`
    : `<span class="price-current">${formatPrice(product.price)}</span>`;

  const badges = [];
  if (product.isNew) badges.push('<span class="badge badge--new">New</span>');
  if (product.sale) badges.push('<span class="badge badge--sale">Sale</span>');
  if (product.stock === 'sold-out') badges.push('<span class="badge badge--sold-out">Sold Out</span>');

  const stockBadge = product.stock === 'low-stock'
    ? '<span class="badge badge--sale" style="background:var(--color-sand);color:var(--color-charcoal)">Low Stock</span>'
    : '';
  if (product.stock === 'low-stock') badges.push(stockBadge);

  const colorsHTML = product.colors.slice(0, 4).map(c =>
    `<span class="color-dot" style="background:${c.hex}" title="${c.name}"></span>`
  ).join('');

  const isWishlisted = AureliaWishlist && AureliaWishlist.has(product.id) ? 'wishlisted' : '';

  return `
    <article class="product-card reveal" style="transition-delay:${delay}ms" 
             data-product-id="${product.id}" role="article" aria-label="${product.name}">
      <div class="product-card-media">
        <img class="product-card-img product-card-img--primary"
             src="${product.images[0]}"
             alt="${product.name}"
             loading="lazy"
             width="400" height="533">
        ${product.images[1] ? `<img class="product-card-img product-card-img--hover"
             src="${product.images[1]}"
             alt="${product.name} alternate view"
             loading="lazy"
             width="400" height="533">` : ''}
        <div class="product-badges">${badges.join('')}</div>
        <div class="product-card-actions">
          <button class="product-card-btn" 
                  onclick="AureliaQuickView.open(${product.id}); event.stopPropagation();"
                  aria-label="Quick view ${product.name}">
            Quick View
          </button>
          <button class="product-card-btn" 
                  onclick="AureliaCart.addItem(${product.id}, null, 1); event.stopPropagation();"
                  aria-label="Add ${product.name} to cart">
            Add to Cart
          </button>
          <button class="product-card-wishlist ${isWishlisted}" 
                  onclick="AureliaWishlist.toggle(${product.id}); event.stopPropagation();"
                  aria-label="${isWishlisted ? 'Remove from' : 'Add to'} wishlist">
            <svg viewBox="0 0 24 24" stroke="currentColor" fill="none">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
        </div>
      </div>
      <div class="product-card-info">
        <span class="product-card-brand">${product.collection}</span>
        <a href="../pages/product.html?id=${product.id}" class="product-card-name">${product.name}</a>
        <div class="product-card-rating">
          ${renderStars(product.rating)}
          <span class="rating-count">(${product.reviewCount})</span>
        </div>
        <div class="product-card-price">${priceHTML}</div>
        <div class="product-colors">${colorsHTML}</div>
      </div>
    </article>`;
}

/* ── Export ── */
window.AURELIA_PRODUCTS = AURELIA_PRODUCTS;
window.AURELIA_REVIEWS = AURELIA_REVIEWS;
window.getProductById = getProductById;
window.formatPrice = formatPrice;
window.renderStars = renderStars;
window.renderProductCard = renderProductCard;
window.getNewArrivals = getNewArrivals;
window.getBestSellers = getBestSellers;
window.getSaleProducts = getSaleProducts;
