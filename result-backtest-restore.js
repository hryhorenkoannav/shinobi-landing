(() => {
  if (window.innerWidth < 768 || document.getElementById('result-backtest-restore')) return;

  const norm = value => (value || '').replace(/\s+/g, ' ').trim().toUpperCase();
  const leafWith = needle => Array.from(document.querySelectorAll('h1,h2,h3,h4,p,div,span'))
    .find(el => el.children.length === 0 && norm(el.textContent).includes(norm(needle)));

  const oldResultHeading = leafWith('КАЖЕТСЯ, ЧТО ВСЕ ИДЕАЛЬНО');
  const oldBacktestHeading = leafWith('РЕЗУЛЬТАТЫ БЭК-ТЕСТОВ');
  const pricing = document.getElementById('pricing') || leafWith('КАКИЕ ЦЕНЫ И УСЛОВИЯ')?.closest('section,div[id]');
  if (!pricing) return;

  const imageSources = [];
  const rememberImages = root => {
    if (!root) return;
    root.querySelectorAll('img').forEach(img => {
      const src = img.currentSrc || img.src;
      if (src && !imageSources.includes(src)) imageSources.push(src);
    });
  };

  const findSectionRoot = heading => {
    if (!heading) return null;
    let node = heading;
    let candidate = heading.parentElement;
    while (node.parentElement && node.parentElement !== document.body) {
      node = node.parentElement;
      const text = norm(node.textContent);
      const rect = node.getBoundingClientRect();
      if (text.includes('КАКИЕ ЦЕНЫ И УСЛОВИЯ')) break;
      if (rect.width >= Math.min(window.innerWidth * .62, 1050) && rect.height >= 360 && rect.height <= 2600) {
        candidate = node;
        break;
      }
    }
    return candidate;
  };

  const oldResultRoot = findSectionRoot(oldResultHeading);
  const oldBacktestRoot = findSectionRoot(oldBacktestHeading);
  rememberImages(oldBacktestRoot);

  // Fallback: capture the large chart images already used by the page.
  if (imageSources.length < 3) {
    document.querySelectorAll('img').forEach(img => {
      const src = img.currentSrc || img.src;
      const w = img.naturalWidth || img.width;
      const h = img.naturalHeight || img.height;
      if (src && w > 450 && h > 220 && w / h > 1.25 && !imageSources.includes(src)) imageSources.push(src);
    });
  }

  [oldResultRoot, oldBacktestRoot].forEach(root => {
    if (root && root !== pricing && !root.contains(pricing)) {
      root.style.setProperty('display', 'none', 'important');
      root.dataset.rbReplaced = 'true';
    }
  });

  const wrapper = document.createElement('div');
  wrapper.id = 'result-backtest-restore';
  wrapper.innerHTML = `
    <section class="rb-result" aria-label="Результат">
      <p class="rb-result__topline">КАЖЕТСЯ, ЧТО ВСЕ ИДЕАЛЬНО...</p>
      <p class="rb-result__question">НО ЧТО НЕ ТАК?</p>
      <h2 class="rb-result__brand">SHINOBI</h2>
      <p class="rb-result__copy"><em>Так уж и быть, скажем.</em> Shinobi — досталось по жизни. Как и любой боец, он имеет шрамы.<br>Наш шрам это дизайн интерфейса. <mark>но мы работаем над этим</mark></p>
      <div class="rb-result__emblem" aria-label="Для нас главное — результат">
        <div class="rb-result__halo"></div>
        <div class="rb-result__circle"><span>для нас главное</span><strong>РЕЗУЛЬТАТ</strong></div>
      </div>
      <p class="rb-result__profit">Показывать стабильный среднемесячный профит от <strong>30%</strong> до <strong>90%</strong> в месяц</p>
      <a class="rb-result__register" href="#pricing">РЕГИСТРАЦИЯ</a>
      <div class="rb-result__outline" aria-hidden="true">SHINOBI SHINOBI SHINOBI SHINOBI SHINOBI SHINOBI</div>
    </section>
    <section class="rb-backtests" aria-label="Результаты бэк-тестов">
      <h2 class="rb-backtests__title">РЕЗУЛЬТАТЫ БЭК-ТЕСТОВ:</h2>
      <div class="rb-carousel" role="region" aria-label="Галерея результатов бэк-тестов">
        <button class="rb-carousel__nav rb-carousel__nav--prev" type="button" aria-label="Предыдущий скриншот">‹</button>
        <div class="rb-carousel__stage"></div>
        <button class="rb-carousel__nav rb-carousel__nav--next" type="button" aria-label="Следующий скриншот">›</button>
      </div>
      <a class="rb-down" href="#pricing" aria-label="Перейти к ценам"></a>
    </section>`;

  pricing.parentNode.insertBefore(wrapper, pricing);

  const stage = wrapper.querySelector('.rb-carousel__stage');
  const sources = imageSources.slice(0, 3);
  sources.forEach((src, index) => {
    const img = document.createElement('img');
    img.className = 'rb-carousel__slide';
    img.src = src;
    img.alt = `Результат бэк-теста ${index + 1}`;
    img.decoding = 'async';
    stage.appendChild(img);
  });

  const slides = Array.from(stage.children);
  let active = Math.min(1, Math.max(0, slides.length - 1));
  const paint = () => slides.forEach((slide, index) => {
    slide.classList.toggle('is-active', index === active);
    slide.classList.toggle('is-prev', index === (active - 1 + slides.length) % slides.length && slides.length > 1);
    slide.classList.toggle('is-next', index === (active + 1) % slides.length && slides.length > 1);
  });
  const move = delta => {
    if (!slides.length) return;
    active = (active + delta + slides.length) % slides.length;
    paint();
  };
  wrapper.querySelector('.rb-carousel__nav--prev').addEventListener('click', () => move(-1));
  wrapper.querySelector('.rb-carousel__nav--next').addEventListener('click', () => move(1));
  paint();
})();
