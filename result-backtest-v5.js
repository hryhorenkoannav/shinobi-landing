(function () {
  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  ready(function () {
    if (!window.matchMedia('(min-width: 769px)').matches) return;
    if (document.getElementById('rb-restore-v5')) return;

    var all = Array.from(document.querySelectorAll('body *'));
    function exactText(needle) {
      return all.filter(function (el) {
        return el.children.length === 0 && (el.textContent || '').trim().indexOf(needle) !== -1;
      });
    }

    var pricingText = exactText('КАКИЕ ЦЕНЫ И УСЛОВИЯ?')[0];
    var pricing = pricingText && (pricingText.closest('section') || pricingText.closest('[id]') || pricingText.parentElement);
    if (!pricing) return;

    var chartCandidates = [];
    Array.from(document.images).forEach(function (img) {
      var src = img.currentSrc || img.src || '';
      var w = img.naturalWidth || Number(img.getAttribute('width')) || img.getBoundingClientRect().width;
      var h = img.naturalHeight || Number(img.getAttribute('height')) || img.getBoundingClientRect().height;
      if (src && w > 450 && h > 170 && w / Math.max(h, 1) > 1.25) chartCandidates.push(src);
    });
    chartCandidates = Array.from(new Set(chartCandidates));
    if (chartCandidates.length > 3) chartCandidates = chartCandidates.slice(-3);

    var oldResultNodes = exactText('КАЖЕТСЯ, ЧТО ВСЕ ИДЕАЛЬНО');
    var oldBacktestNodes = exactText('РЕЗУЛЬТАТЫ БЭК-ТЕСТОВ');
    oldResultNodes.concat(oldBacktestNodes).forEach(function (el) {
      var host = el.closest('section');
      if (host && host !== pricing) host.style.setProperty('display', 'none', 'important');
    });

    document.body.classList.add('rbv5-ready');

    var result = document.createElement('section');
    result.id = 'rb-restore-v5';
    result.className = 'rbv5-section rbv5-result';
    result.setAttribute('aria-label', 'Результат');
    result.innerHTML =
      '<div class="rbv5-kicker">КАЖЕТСЯ, ЧТО ВСЕ ИДЕАЛЬНО...</div>' +
      '<div class="rbv5-question">НО ЧТО НЕ ТАК?</div>' +
      '<div class="rbv5-brand">SHINOBI</div>' +
      '<div class="rbv5-result-copy"><em>Так уж и быть, скажем.</em> Shinobi — досталось по жизни. Как и любой боец, он имеет шрамы.<br>Наш шрам это дизайн интерфейса.<span class="chip">но мы работаем над этим</span></div>' +
      '<div class="rbv5-halo"><div class="rbv5-result-circle"><em>для нас главное</em><strong>РЕЗУЛЬТАТ</strong></div></div>' +
      '<div class="rbv5-profit">Показывать стабильный&nbsp; среднемесячный профит от <strong>30%</strong> до <strong>90%</strong> в месяц</div>' +
      '<div class="rbv5-result-cta"><button class="rbv5-btn" type="button">РЕГИСТРАЦИЯ</button></div>' +
      '<div class="rbv5-outline-strip" aria-hidden="true">SHINOBI SHINOBI SHINOBI SHINOBI SHINOBI SHINOBI</div>';

    var backtest = document.createElement('section');
    backtest.id = 'rb-backtest-v5';
    backtest.className = 'rbv5-section rbv5-backtest';
    backtest.setAttribute('aria-label', 'Результаты бэк-тестов');
    backtest.innerHTML = '<h2 class="rbv5-backtest-title">РЕЗУЛЬТАТЫ БЭК-ТЕСТОВ:</h2><div class="rbv5-gallery"></div><button class="rbv5-down" type="button" aria-label="Следующий график"></button>';

    pricing.parentNode.insertBefore(result, pricing);
    pricing.parentNode.insertBefore(backtest, pricing);

    var gallery = backtest.querySelector('.rbv5-gallery');
    chartCandidates.forEach(function (src, i) {
      var img = new Image();
      img.className = 'rbv5-chart';
      img.src = src;
      img.alt = 'Результат бэк-теста ' + (i + 1);
      gallery.appendChild(img);
    });

    var slides = Array.from(gallery.children);
    var current = 0;
    function paint() {
      slides.forEach(function (slide, i) {
        slide.className = 'rbv5-chart is-hidden';
        if (i === current) slide.className = 'rbv5-chart is-current';
        else if (i === (current - 1 + slides.length) % slides.length) slide.className = 'rbv5-chart is-prev';
        else if (i === (current + 1) % slides.length) slide.className = 'rbv5-chart is-next';
      });
    }
    function next() {
      if (!slides.length) return;
      current = (current + 1) % slides.length;
      paint();
    }
    paint();
    backtest.querySelector('.rbv5-down').addEventListener('click', next);
    if (slides.length > 1) window.setInterval(next, 4500);
  });
})();
