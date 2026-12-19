const CART_KEY = 'kr4_cart';

function getCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (e) {
    // ignore
  }
}

function addToCart(productId) {
  const cart = getCart();
  if (!cart.includes(productId)) {
    cart.push(productId);
    saveCart(cart);
    updateCartCount();
    updateCartPage();
  }
}

function removeFromCart(productId) {
  const cart = getCart().filter((id) => id !== productId);
  saveCart(cart);
  updateCartCount();
  updateCartPage();
}

function getCartTotal(cart) {
  return cart.reduce((sum, id) => {
    const product = products.find((p) => p.id === id);
    return sum + (product ? product.price : 0);
  }, 0);
}

function updateCartCount() {
  const badge = document.querySelector('#cart-count');
  if (!badge) return;
  const cart = getCart();
  badge.textContent = cart.length ? `(${cart.length})` : '';
}

function updateCartPage() {
  const container = document.querySelector('#cart-items');
  if (!container) return;

  const cart = getCart();
  container.innerHTML = '';

  if (!cart.length) {
    const empty = document.createElement('p');
    empty.textContent = 'Корзина пуста.';
    container.append(empty);
    return;
  }

  cart.forEach((id) => {
    const product = products.find((p) => p.id === id);
    if (!product) return;

    const item = document.createElement('article');
    item.classList.add('product-card');
    item.dataset.id = product.id;

    const title = document.createElement('h3');
    title.textContent = product.title;

    const desc = document.createElement('p');
    desc.textContent = product.description;

    const price = document.createElement('p');
    price.textContent = product.price === 0 ? 'Бесплатно' : `${product.price} ₽`;

    const remove = document.createElement('button');
    remove.classList.add('button', 'button--secondary');
    remove.type = 'button';
    remove.textContent = 'Убрать';
    remove.addEventListener('click', () => removeFromCart(product.id));

    item.append(title, desc, price, remove);
    container.append(item);
  });

  const total = document.querySelector('#cart-total');
  if (total) {
    const sum = getCartTotal(cart);
    total.textContent = `Сумма: ${sum === 0 ? '0 ₽ (все собаки бесплатны)' : sum + ' ₽'}`;
  }
}
function initProductPage() {
  const btn = document.querySelector('#add-to-cart-btn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    addToCart(1); // id Мило
    btn.textContent = 'Добавлено ✓';
    btn.disabled = true;
  });
}
