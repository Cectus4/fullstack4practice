const formatShopPrice = value => new Intl.NumberFormat('ru-RU', {
  style: 'currency', currency: 'RUB', maximumFractionDigits: 0,
}).format(value);

const cartKey = 'shopproject_kr4_cart';
let cart = {};
try {
  const saved = JSON.parse(localStorage.getItem(cartKey));
  for (const product of products) {
    const quantity = saved?.[product.id];
    if (product.isAvailable && Number.isSafeInteger(quantity) && quantity > 0) {
      cart[product.id] = quantity;
    }
  }
} catch {
  // Корзина продолжает работать в памяти, если хранилище недоступно.
}

function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
}

function saveCart() {
  try {
    localStorage.setItem(cartKey, JSON.stringify(cart));
  } catch {
    // При недоступном хранилище изменения действуют до перезагрузки.
  }
  renderCart();
}

function shopNode(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

function createCatalogCard(product) {
  const card = shopNode('article', '', 'product-card ' + product.badgeClass);
  const title = shopNode('h3', product.title, 'product-card__title');
  card.dataset.name = product.title;
  card.dataset.price = String(product.price);
  card.dataset.category = product.category;
  const image = shopNode('img', '', 'product-card__image');
  image.src = product.image;
  image.alt = product.alt;
  image.width = 640;
  image.height = 640;
  image.loading = 'lazy';
  const actions = shopNode('div', '', 'product-card__actions');
  const details = shopNode('a', 'Подробнее', 'button button--secondary');
  details.href = 'product.html?id=' + product.id;
  const button = shopNode('button', 'В корзину', 'button button--primary');
  button.type = 'button';
  button.disabled = !product.isAvailable;
  button.addEventListener('click', () => addToCart(product.id));
  actions.append(details, button);
  card.append(image, title,
    shopNode('p', product.description, 'product-card__description'),
    shopNode('p', categoryLabels[product.category] + ' · ' + (product.isAvailable ? 'В наличии' : 'Нет в наличии')),
    shopNode('p', formatShopPrice(product.price), 'product-card__price'),
    actions);
  return card;
}

function renderCart() {
  const selected = products.filter(product => cart[product.id] > 0);
  const count = selected.reduce((sum, product) => sum + cart[product.id], 0);
  document.querySelectorAll('[data-cart-count]').forEach(element => {
    element.textContent = String(count);
  });
  const list = document.querySelector('#cart-items');
  if (!list) return;
  list.replaceChildren();
  for (const product of selected) {
    const quantity = cart[product.id];
    const row = shopNode('li', product.title + ' — ' + formatShopPrice(product.price) + ' × ' + quantity);
    const input = shopNode('input', '');
    input.type = 'number';
    input.min = '1';
    input.step = '1';
    input.value = String(quantity);
    input.setAttribute('aria-label', 'Количество: ' + product.title);
    input.addEventListener('change', () => {
      const next = Number(input.value);
      if (Number.isSafeInteger(next) && next > 0) cart[product.id] = next;
      saveCart();
    });
    const remove = shopNode('button', 'Удалить', 'button button--secondary');
    remove.type = 'button';
    remove.addEventListener('click', () => {
      delete cart[product.id];
      saveCart();
    });
    row.append(' ', input, ' ', remove);
    list.append(row);
  }
  document.querySelector('#cart-empty').hidden = selected.length > 0;
  const total = selected.reduce((sum, product) => sum + product.price * cart[product.id], 0);
  document.querySelector('#cart-total').textContent = 'Итого: ' + formatShopPrice(total);
}

renderCart();
