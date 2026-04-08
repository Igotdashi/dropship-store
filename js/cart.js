const CartManager = {
  key: 'dropship_cart',

  getCart() {
    return JSON.parse(localStorage.getItem(this.key) || '[]');
  },

  save(cart) {
    localStorage.setItem(this.key, JSON.stringify(cart));
    this.updateBadge();
  },

  addItem(productId, qty = 1) {
    const product = getProductById(productId);
    if (!product) return;
    const cart = this.getCart();
    const existing = cart.find(i => i.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, qty });
    }
    this.save(cart);
  },

  removeItem(productId) {
    this.save(this.getCart().filter(i => i.id !== productId));
  },

  setQty(productId, qty) {
    if (qty < 1) { this.removeItem(productId); return; }
    const cart = this.getCart();
    const item = cart.find(i => i.id === productId);
    if (item) { item.qty = qty; this.save(cart); }
  },

  clearCart() {
    localStorage.removeItem(this.key);
    this.updateBadge();
  },

  getCount() {
    return this.getCart().reduce((s, i) => s + i.qty, 0);
  },

  getSubtotal() {
    return this.getCart().reduce((s, i) => s + i.price * i.qty, 0);
  },

  getShipping() {
    return this.getSubtotal() >= 50 ? 0 : 5.99;
  },

  getTotal() {
    return this.getSubtotal() + this.getShipping();
  },

  updateBadge() {
    const el = document.getElementById('cart-count');
    if (!el) return;
    const n = this.getCount();
    el.textContent = n;
    el.style.display = n > 0 ? 'flex' : 'none';
  }
};
