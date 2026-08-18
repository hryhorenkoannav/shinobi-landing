(function () {
  'use strict';
  if (window.innerWidth < 769 || document.getElementById('rb-restore-v4')) return;

  const clean = value => String(value || '').replace(/\s+/g, ' ').trim().toUpperCase();
  const all = Array.from(document.querySelectorAll('body *'));
  const exact = label => all.find(el => el.children.length === 0 && clean(el.textContent) === clean(label));
  const pricingTitle = exact('КАКИЕ ЦЕНЫ И УСЛОВИЯ?');
  if (!pricingTitle) return;

  function sectionAround(node, stopText) {
    if (!node) return null;
    let current = node;
    while (current.parentElement && current.parentElement !== document.body) {
      const parent = current.parentElement;
      const text = clean(parent.textContent);
      if (text.includes(clean(stopText))) break;
      if (parent.scrollHeight > Math.max(2500, window.innerHeight * 3.5)) break;
      current = parent;
    }
    return current;
  }

  // Hide all earlier generated variants and the two original desktop blocks.
  document.querySelectorAll('[id^="rb-restore-"]').forEach(el => {
    if (el.id !== 'rb-restore-v4') el.style.setProperty('display', 'none', 'important');
  });
  [exact('КАЖЕТСЯ, ЧТО ВСЕ ИДЕАЛЬНО...'), exact('РЕЗУЛЬТАТЫ БЭК-ТЕСТОВ:')]
    .map(node => sectionAround(node, 'КАКИЕ ЦЕНЫ И УСЛОВИЯ?'))
    .filter(Boolean)
    .forEach(el => el.style.setProperty('display', 'none', 'important'));

  // Reuse only the three wide back-test screenshots already supplied by the user.
  let charts = Array.from(document.images)
    .filter(img => {
      const src = (img.currentSrc || img.src || '').toLowerCase();
      const w = img.naturalWidth || img.width || 0;
      const h = img.naturalHeight || img.height || 0;
      return w >= 350 && h >= 150 && w / Math.max(h, 1) > 1.25 &&
        !/samurai|shinobi|logo|icon|star|group 68|rectangle/.test(src);
    })
    .map(img => img.currentSrc || img.src);
  charts = Array.from(new Set(charts));
  if (charts.length > 3) charts = charts.slice(-3);
  while (charts.length && charts.length < 3) charts.push(charts[charts.length % charts.length]);

  const shell = document.createElement('div');
  shell.id = 'rb-restore-v4';
  shell.innerHTML = `
    <section class="rbv4-result" aria-label="Для нас главное — результат">
      <span class="rbv4-result-arrow" aria-hidden="true"></span>
      <h2 class="rbv4-perfect rbv4-orbitron">КАЖЕТСЯ, ЧТО ВСЕ ИДЕАЛЬНО...</h2>
      <p class="rbv4-wrong">НО ЧТО НЕ ТАК?</p>
      <div class="rbv4-brand rbv4-orbitron">SHINOBI</div>
      <p class="rbv4-copy"><em>Так уж и быть, скажем.</em> Shinobi — досталось по жизни. Как и любой боец, он имеет шрамы.<br>Наш шрам это дизайн интерфейса. <span class="rbv4-pill">но мы работаем над этим</span></p>
      <div class="rbv4-halo" aria-hidden="true"></div>
      <div class="rbv4-result-circle"><span>для нас главное</span><strong>РЕЗУЛЬТАТ</strong></div>
      <p class="rbv4-profit">Показывать стабильный среднемесячный профит от <strong>30%</strong> до <strong>90%</strong> в месяц</p>
      <button class="rbv4-register" type="button">РЕГИСТРАЦИЯ</button>
      <div class="rbv4-outline" aria-hidden="true">SHINOBI SHINOBI SHINOBI SHINOBI SHINOBI SHINOBI</div>
    </section>
    <section class="rbv4-backtest" aria-label="Результаты бэк-тестов">
      <h2 class="rbv4-backtest-title rbv4-orbitron">РЕЗУЛЬТАТЫ БЭК-ТЕСТОВ:</h2>
      <div class="rbv4-slider" aria-label="Галерея результатов"></div>
      <button class="rbv4-backtest-arrow" type="button" aria-label="Следующий график"></button>
    </section>`;

  let pricingSection = pricingTitle;
  while (pricingSection.parentElement && pricingSection.parentElement !== document.body) {
    const parentText = clean(pricingSection.parentElement.textContent);
    if (parentText.includes('ЕЩЕ НЕ ГОТОВЫ?')) break;
    if (pricingSection.parentElement.scrollHeight > Math.max(2400, window.innerHeight * 3)) break;
    pricingSection = pricingSection.parentElement;
  }
  pricingSection.parentNode.insertBefore(shell, pricingSection);

  const slider = shell.querySelector('.rbv4-slider');
  const arrow = shell.querySelector('.rbv4-backtest-arrow');
  if (!charts.length) {
    slider.innerHTML = '<div style="position:absolute;inset:15% 20%;border:1px solid #555;border-radius:12px"></div>';
    return;
  }

  let index = 0;
  let busy = false;
  function paint() {
    const prev = charts[(index + charts.length - 1) % charts.length];
    const active = charts[index % charts.length];
    const next = charts[(index + 1) % charts.length];
    slider.innerHTML = `<img class="rbv4-chart prev" src="${prev}" alt=""><img class="rbv4-chart active" src="${active}" alt="Результат бэк-теста"><img class="rbv4-chart next" src="${next}" alt="">`;
  }
  function advance() {
    if (busy) return;
    busy = true;
    slider.classList.add('moving');
    setTimeout(() => {
      index = (index + 1) % charts.length;
      slider.classList.remove('moving');
      paint();
      busy = false;
    }, 560);
  }
  paint();
  arrow.addEventListener('click', advance);
  slider.addEventListener('click', advance);
  setInterval(advance, 5200);
})();
