// ── Utilities ──────────────────────────────────────────────
function fmt(price) {
  return '$' + parseFloat(price).toFixed(2);
}

function stars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

function param(name) {
  return new URLSearchParams(window.location.search).get(name);
}

function toast(msg, type = 'success') {
  document.querySelector('.toast')?.remove();
  const t = document.createElement('div');
  t.className = `toast toast-${type}`;
  t.innerHTML = `<span>${type === 'success' ? '✓' : '✕'}</span> ${msg}`;
  document.body.appendChild(t);
  setTimeout(() => t.classList.add('show'), 10);
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 3000);
}

function quickAdd(id, e) {
  if (e) e.stopPropagation();
  CartManager.addItem(id, 1);
  toast('Added to cart!');
}

// ── Product Card ──────────────────────────────────────────
function productCard(p) {
  const disc = p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : null;
  return `
  <div class="product-card" onclick="location.href='product.html?id=${p.id}'">
    <div class="card-img-wrap">
      <img src="${p.image}" alt="${p.name}" loading="lazy">
      ${p.badge ? `<span class="badge badge-${p.badge.toLowerCase().replace(' ','-')}">${p.badge}</span>` : ''}
      ${disc ? `<span class="disc-tag">-${disc}%</span>` : ''}
      <div class="card-hover-btn">
        <button onclick="quickAdd(${p.id},event)">+ Add to Cart</button>
      </div>
    </div>
    <div class="card-body">
      <p class="card-cat">${p.category}</p>
      <h3 class="card-name">${p.name}</h3>
      <div class="card-stars" title="${p.rating}/5">
        ${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5-Math.floor(p.rating))}
        <span class="card-reviews">(${p.reviews})</span>
      </div>
      <div class="card-price">
        <span class="price-now">${fmt(p.price)}</span>
        ${p.originalPrice ? `<span class="price-was">${fmt(p.originalPrice)}</span>` : ''}
      </div>
    </div>
  </div>`;
}

// ── Navbar ────────────────────────────────────────────────
function buildNav() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  nav.innerHTML = `
  <div class="nav-inner">
    <a href="index.html" class="nav-logo">🛍️ DropShop</a>
    <nav class="nav-links" id="nav-links">
      <a href="index.html">Home</a>
      <a href="products.html">Shop</a>
      <div class="nav-dropdown">
        <span>Categories ▾</span>
        <div class="dropdown-menu">
          <a href="products.html?cat=electronics">⚡ Electronics</a>
          <a href="products.html?cat=clothing">👕 Clothing</a>
          <a href="products.html?cat=home">🏡 Home &amp; Garden</a>
          <a href="products.html?cat=sports">🏃 Sports</a>
          <a href="products.html?cat=beauty">✨ Beauty</a>
        </div>
      </div>
    </nav>
    <div class="nav-right">
      <div class="nav-search-wrap">
        <input id="nav-q" type="text" placeholder="Search…" onkeydown="if(event.key==='Enter')navSearch()">
        <button onclick="navSearch()">🔍</button>
      </div>
      <a href="cart.html" class="nav-cart">
        🛒<span id="cart-count" class="cart-badge" style="display:none">0</span>
      </a>
      <button class="hamburger" onclick="document.getElementById('nav-links').classList.toggle('open')" aria-label="Menu">☰</button>
    </div>
  </div>`;
  CartManager.updateBadge();
}

function navSearch() {
  const q = document.getElementById('nav-q').value.trim();
  if (q) location.href = `products.html?search=${encodeURIComponent(q)}`;
}

// ── Footer ────────────────────────────────────────────────
function buildFooter() {
  const f = document.getElementById('footer');
  if (!f) return;
  f.innerHTML = `
  <div class="footer-inner">
    <div>
      <div class="footer-logo">🛍️ DropShop</div>
      <p>Quality products, unbeatable prices.<br>Free shipping on orders over $50.</p>
    </div>
    <div>
      <h4>Shop</h4>
      <a href="products.html">All Products</a>
      <a href="products.html?cat=electronics">Electronics</a>
      <a href="products.html?cat=clothing">Clothing</a>
      <a href="products.html?cat=home">Home &amp; Garden</a>
      <a href="products.html?cat=sports">Sports</a>
      <a href="products.html?cat=beauty">Beauty</a>
    </div>
    <div>
      <h4>Help</h4>
      <a href="#">FAQ</a>
      <a href="#">Returns</a>
      <a href="#">Track Order</a>
      <a href="#">Contact Us</a>
    </div>
    <div>
      <h4>Account</h4>
      <a href="cart.html">My Cart</a>
      <a href="vendors.html">Vendor Guide</a>
      <a href="admin.html">Admin Panel</a>
    </div>
  </div>
  <div class="footer-bottom">
    <span>© 2024 DropShop. All rights reserved.</span>
    <span class="pay-icons">💳 Visa &nbsp; 💳 Mastercard &nbsp; 🅿️ PayPal</span>
  </div>`;
}

document.addEventListener('DOMContentLoaded', () => {
  buildNav();
  buildFooter();
});
