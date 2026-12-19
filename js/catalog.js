function renderCatalog(products, container) {
  if (!container) return;

  container.innerHTML = '';

  if (!products.length) {
    const empty = document.createElement('div');
    empty.classList.add('empty-state');
    const title = document.createElement('h3');
    title.textContent = 'Ничего не найдено';
    const text = document.createElement('p');
    text.textContent = 'Попробуйте изменить запрос или выбрать другую категорию.';
    empty.append(title, text);
    container.append(empty);
    return;
  }

  products.forEach((product) => {
    const card = document.createElement('article');
    card.classList.add('product-card');
    card.dataset.id = product.id;

    if (product.badge) {
      const badge = document.createElement('span');
      badge.classList.add('product-card__badge');
      badge.textContent = product.badge;
      card.append(badge);
    }

    const img = document.createElement('img');
    img.classList.add('product-card__image');
    img.src = product.image;
    img.alt = product.title;
    img.loading = 'lazy';
    card.append(img);

    const content = document.createElement('div');
    content.classList.add('product-card__content');

    const title = document.createElement('h3');
    title.classList.add('product-card__title');
    title.textContent = product.title;

    const description = document.createElement('p');
    description.classList.add('product-card__description');
    description.textContent = product.description;

    const price = document.createElement('p');
    price.classList.add('product-card__price');
    price.textContent = product.price === 0 ? 'Бесплатно' : `${product.price} ₽`;

    const button = document.createElement('button');
    button.classList.add('button', 'product-card__button');
    button.type = 'button';
    button.textContent = 'Забрать';
    button.addEventListener('click', () => {
      addToCart(product.id);
    });

    content.append(title, description, price, button);
    card.append(content);
    container.append(card);
  });
}

function initCatalog() {
  const grid = document.querySelector('#product-grid');
  const search = document.querySelector('#search-input');
  const category = document.querySelector('#filter-category');
  const sort = document.querySelector('#sort-select');
  const count = document.querySelector('#product-count');

  if (!grid) return;

  function update() {
    const query = search ? search.value.trim().toLowerCase() : '';
    const cat = category ? category.value : 'all';
    const sortBy = sort ? sort.value : 'default';

    let list = products.filter((p) => {
      const matchesQuery = !query || p.title.toLowerCase().includes(query);
      const matchesCategory = cat === 'all' || p.category === cat;
      return matchesQuery && matchesCategory;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'title') {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    }

    renderCatalog(list, grid);

    if (count) {
      count.textContent = `Найдено: ${list.length}`;
    }
  }

  if (search) search.addEventListener('input', update);
  if (category) category.addEventListener('change', update);
  if (sort) sort.addEventListener('change', update);

  update();
}

function initPopular() {
  const grid = document.querySelector('#popular-grid');
  if (!grid) return;

  const popular = products.slice(0, 3);
  renderCatalog(popular, grid);
}
