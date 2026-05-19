'use strict';

const PRODUCTS = [
  /* ── HOT DOGS ─────────────────────────────────────── */
  {
    id: 'italiano',
    name: 'Italiano',
    cat: 'hot-dogs',
    price: '$3.490',
    desc: 'Salchicha, tomate, palta, mayonesa',
    img: 'images/recursos/umDmEesNCrAGBhyQe-300-x.webp'
  },
  {
    id: 'dinamico',
    name: 'Dinámico',
    cat: 'hot-dogs',
    price: '$3.490',
    desc: 'Salchicha, tomate, palta, mayonesa',
    img: 'images/recursos/BdDPxnpe3zc2EueGH-300-x.webp'
  },
  {
    id: 'cripoco',
    name: 'Cripoco',
    cat: 'hot-dogs',
    price: '$3.490',
    desc: 'Salchicha, tomate, sabroso, mayonesa',
    img: 'images/recursos/NYLcjNo6Gst9rSdEc-300-x.webp'
  },
  {
    id: 'samano',
    name: 'Samano',
    cat: 'hot-dogs',
    price: '$3.490',
    desc: 'Salchicha, tomate, sabroso, mayonesa',
    img: 'images/recursos/RTpvqEoKFjad8Sgbp-300-x.webp'
  },
  {
    id: 'coraler',
    name: 'Coraler',
    cat: 'hot-dogs',
    price: '$3.490',
    desc: 'Salchicha, tomate, palta, mayonesa',
    img: 'images/recursos/9caFaBbATuGHGb7vH-300-x.webp'
  },

  /* ── COMBOS ───────────────────────────────────────── */
  {
    id: 'doggero-1',
    name: 'Doggero 1',
    cat: 'combos',
    price: '$7.990',
    desc: 'Hot dog + papas medianas + bebida 350ml',
    img: 'images/recursos/sz9JnEfJJmLozh2cB-300-x.webp'
  },
  {
    id: 'comboche',
    name: 'Comboche',
    cat: 'combos',
    price: '$12.990',
    desc: '2 hot dogs + papas grandes + 2 bebidas 350ml',
    img: 'images/recursos/FFBQkG9zfYqRjYmCR-300-x.webp'
  },
  {
    id: 'campus',
    name: 'Campus',
    cat: 'combos',
    price: '$11.990',
    desc: '2 hot dogs + postre + bebida 350ml',
    img: 'images/recursos/Rdhr6qbmMnHXwbZ6c-300-x.webp'
  },
  {
    id: 'combo-fanta',
    name: 'Combo Fanta',
    cat: 'combos',
    price: '$9.490',
    desc: 'Hot dog + papas medianas + Fanta 350ml',
    img: 'images/recursos/pjvS4F4drwhfkc8tv-300-x.webp'
  },

  /* ── SNACKS ───────────────────────────────────────── */
  {
    id: 'chicken-burger',
    name: 'Chicken Burger',
    cat: 'snacks',
    price: '$4.990',
    desc: 'Hamburguesa de pollo crocante con salsa especial',
    img: 'images/recursos/hmxT6KKDJ7Gu4vAvR-300-x.webp'
  },

  /* ── BEBIDAS ──────────────────────────────────────── */
  {
    id: 'coca-cola',
    name: 'Coca-Cola 350ml',
    cat: 'bebidas',
    price: '$1.490',
    desc: 'Bebida gaseosa Coca-Cola fría',
    img: 'images/recursos/umDmEesNCrAGBhyQe-300-x.webp'
  },

  /* ── POSTRES ──────────────────────────────────────── */
  {
    id: 'helado',
    name: 'Helado Softee',
    cat: 'postres',
    price: '$990',
    desc: 'Helado suave de vainilla en cono',
    img: 'images/recursos/Rdhr6qbmMnHXwbZ6c-300-x.webp'
  }
];

(function () {
  const grid = document.getElementById('product-grid');
  const tabs = document.querySelectorAll('.cat-tab');
  const selectMobile = document.getElementById('cat-select-mobile');

  if (!grid) return;

  function cardHTML(product) {
    return `
      <article class="card product-card" data-cat="${product.cat}" data-id="${product.id}">
        <div class="card__img-wrap">
          <img class="card__img" src="${product.img}" alt="${product.name}" loading="lazy">
          <span class="card__price-badge">${product.price}</span>
        </div>
        <div class="card__body">
          <h3 class="card__name">${product.name}</h3>
          <p class="card__desc">${product.desc}</p>
          <div class="card__footer">
            <button class="btn btn--primary btn--pill" aria-label="Agregar ${product.name} al carrito">
              Agregar +
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderAll() {
    grid.innerHTML = PRODUCTS.map(cardHTML).join('');
  }

  function filterProducts(activeCat) {
    document.querySelectorAll('.product-card').forEach(card => {
      card.style.display = card.dataset.cat === activeCat ? '' : 'none';
    });
  }

  function setActiveTab(cat) {
    tabs.forEach(tab => {
      const isActive = tab.dataset.cat === cat;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
    if (selectMobile) selectMobile.value = cat;
    filterProducts(cat);
  }

  // Wiring tabs desktop
  tabs.forEach(tab => {
    tab.addEventListener('click', () => setActiveTab(tab.dataset.cat));
  });

  // Wiring select mobile
  if (selectMobile) {
    selectMobile.addEventListener('change', () => setActiveTab(selectMobile.value));
  }

  // Init
  renderAll();
  setActiveTab('hot-dogs');
})();
