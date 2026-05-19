'use strict';

const CAROUSEL_ITEMS = [
  {
    id: 'doggero-1',
    name: 'Doggero 1',
    price: '$7.990',
    img: 'images/recursos/sz9JnEfJJmLozh2cB-300-x.webp',
    alt: 'Doggero 1 — wrap con papas y Sprite'
  },
  {
    id: 'combo-dinamico',
    name: 'Combo Dinámico',
    price: '$9.990',
    img: 'images/recursos/BdDPxnpe3zc2EueGH-300-x.webp',
    alt: 'Combo Dinámico — 2 hot dogs con Coca-Cola y papas'
  },
  {
    id: 'combo-comboche',
    name: 'Comboche',
    price: '$12.990',
    img: 'images/recursos/FFBQkG9zfYqRjYmCR-300-x.webp',
    alt: 'Comboche — 2 hot dogs con papas fritas y 2 Coca-Colas'
  },
  {
    id: 'combo-cripoco',
    name: 'Cripoco',
    price: '$8.990',
    img: 'images/recursos/NYLcjNo6Gst9rSdEc-300-x.webp',
    alt: 'Cripoco — hot dogs con vegetales frescos'
  },
  {
    id: 'combo-campus',
    name: 'Campus',
    price: '$11.990',
    img: 'images/recursos/Rdhr6qbmMnHXwbZ6c-300-x.webp',
    alt: 'Campus — hot dogs con postre y bebida'
  },
  {
    id: 'combo-chicken',
    name: 'Chicken Combo',
    price: '$9.490',
    img: 'images/recursos/hmxT6KKDJ7Gu4vAvR-300-x.webp',
    alt: 'Combo Chicken Burger con papas y bebida'
  }
];

(function () {
  const track = document.getElementById('carousel-track');
  const btnPrev = document.getElementById('carousel-prev');
  const btnNext = document.getElementById('carousel-next');

  if (!track || !btnPrev || !btnNext) return;

  let current = 0;
  let autoTimer = null;

  function buildSlides() {
    track.innerHTML = CAROUSEL_ITEMS.map((item, i) => `
      <div class="carousel__slide" role="listitem" aria-label="Slide ${i + 1} de ${CAROUSEL_ITEMS.length}">
        <div class="slide-inner">
          <div class="slide__img-wrap">
            <img
              class="slide__img"
              src="${item.img}"
              alt="${item.alt}"
              loading="${i === 0 ? 'eager' : 'lazy'}"
            >
          </div>
          <div class="slide__info">
            <p class="slide__name">${item.name}</p>
            <p class="slide__price">${item.price}</p>
          </div>
        </div>
      </div>
    `).join('');
  }

  function goTo(index) {
    current = ((index % CAROUSEL_ITEMS.length) + CAROUSEL_ITEMS.length) % CAROUSEL_ITEMS.length;
    track.style.transform = `translateX(-${current * 100}%)`;
  }

  function startAuto() {
    autoTimer = setInterval(() => goTo(current + 1), 5000);
  }

  function resetAuto() {
    clearInterval(autoTimer);
    startAuto();
  }

  btnPrev.addEventListener('click', () => { goTo(current - 1); resetAuto(); });
  btnNext.addEventListener('click', () => { goTo(current + 1); resetAuto(); });

  // Soporte touch / swipe
  let touchStartX = 0;
  const carousel = document.getElementById('home-carousel');

  carousel.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  carousel.addEventListener('touchend', (e) => {
    const delta = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 50) {
      goTo(delta > 0 ? current + 1 : current - 1);
      resetAuto();
    }
  }, { passive: true });

  buildSlides();
  goTo(0);
  startAuto();
})();
