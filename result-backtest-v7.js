(function () {
  'use strict';

  var norm = function (s) { return (s || '').replace(/\s+/g, ' ').trim().toLowerCase(); };
  var forbidden = function (el) {
    return !!(el && el.closest && el.closest('[id^="rbv"],[id^="rb-restore"],[id^="rb-backtest"]'));
  };

  function smallestText(phrase) {
    var p = norm(phrase), best = null;
    document.querySelectorAll('h1,h2,h3,h4,p,span,div').forEach(function (el) {
      if (forbidden(el) || !norm(el.textContent).includes(p)) return;
      if (!best || el.getElementsByTagName('*').length < best.getElementsByTagName('*').length) best = el;
    });
    return best;
  }

  function climb(el, predicate) {
    var n = el;
    for (var i = 0; n && i < 14; i++, n = n.parentElement) {
      if (predicate(n)) return n;
    }
    return null;
  }

  function rect(el) { try { return el.getBoundingClientRect(); } catch (_) { return {width:0,height:0}; } }

  function findPricing() {
    var e = smallestText('какие цены и условия');
    return climb(e, function (n) {
      var r = rect(n), t = norm(n.textContent);
      return r.width > 500 && r.height > 700 && t.includes('единый тариф') && t.includes('25$/день');
    });
  }

  function findProblem() {
    var e = smallestText('кажется, что все идеально');
    return climb(e, function (n) {
      var r = rect(n), t = norm(n.textContent);
      return r.width > 500 && r.height > 650 && t.includes('для нас главное') && t.includes('результат') && t.includes('30%');
    });
  }

  function landscapeImages() {
    var seen = {}, out = [];
    document.querySelectorAll('img').forEach(function (img) {
      if (forbidden(img)) return;
      var src = img.currentSrc || img.src || '';
      if (!src || seen[src]) return;
      var w = img.naturalWidth || rect(img).width, h = img.naturalHeight || rect(img).height;
      var low = src.toLowerCase();
      if (w < 350 || h < 170 || w / Math.max(h, 1) < 1.25) return;
      if (/samurai|shinobi|warrior|logo|icon|arrow|star|group.?68/.test(low)) return;
      seen[src] = true;
      out.push(img);
    });
    return out;
  }

  function findBacktest(images) {
    var e = smallestText('результаты бэк-тестов');
    return climb(e, function (n) {
      var r = rect(n);
      return r.width > 500 && r.height > 500 && n.querySelectorAll('img').length >= 1;
    }) || climb(e, function (n) { return rect(n).height > 500; });
  }

  function resultMarkup() {
    var s = document.createElement('section');
    s.id = 'rbv7-result';
    s.setAttribute('aria-label', 'Главное — результат');
    s.innerHTML =
      '<div class="rbv7-ideal">КАЖЕТСЯ, ЧТО ВСЕ ИДЕАЛЬНО...</div>' +
      '<div class="rbv7-wrong">НО ЧТО НЕ ТАК?</div>' +
      '<div class="rbv7-name">SHINOBI</div>' +
      '<div class="rbv7-copy"><em>Так уж и быть, скажем.</em> Shinobi — досталось по жизни. Как и любой боец, он имеет шрамы.<br>Наш шрам это дизайн интерфейса. <span class="rbv7-pill">но мы работаем над этим</span></div>' +
      '<div class="rbv7-halo"><div class="rbv7-circle"><em>для нас главное</em><strong>РЕЗУЛЬТАТ</strong></div></div>' +
      '<div class="rbv7-profit">Показывать стабильный среднемесячный профит от <b>30%</b> до <b>90%</b> в месяц</div>' +
      '<a class="rbv7-result-cta" href="#pricing">РЕГИСТРАЦИЯ</a>' +
      '<div class="rbv7-outline" aria-hidden="true">SHINOBI SHINOBI SHINOBI SHINOBI SHINOBI SHINOBI</div>';
    return s;
  }

  function backtestMarkup(images) {
    var s = document.createElement('section');
    s.id = 'rbv7-backtest';
    s.setAttribute('aria-label', 'Результаты бэк-тестов');
    var gallery = document.createElement('div');
    gallery.className = 'rbv7-gallery';
    images.slice(0, 3).forEach(function (old, i) {
      var img = document.createElement('img');
      img.className = 'rbv7-slide';
      img.alt = 'Результат бэк-теста ' + (i + 1);
      img.src = old.currentSrc || old.src;
      img.dataset.slot = ['left','center','right'][i];
      gallery.appendChild(img);
    });
    var title = document.createElement('h2');
    title.className = 'rbv7-backtest-title';
    title.textContent = 'РЕЗУЛЬТАТЫ БЭК-ТЕСТОВ:';
    var down = document.createElement('span');
    down.className = 'rbv7-down';
    down.setAttribute('aria-hidden', 'true');
    s.appendChild(title);
    s.appendChild(gallery);
    s.appendChild(down);
    return s;
  }

  function init() {
    if (window.innerWidth <= 700 || document.getElementById('rbv7-result')) return;
    var pricing = findPricing();
    if (!pricing || !pricing.parentNode) return;
    var images = landscapeImages();
    if (images.length < 3) return;
    var problem = findProblem();
    var backtest = findBacktest(images);
    var result = resultMarkup();
    var tests = backtestMarkup(images);
    pricing.parentNode.insertBefore(result, pricing);
    pricing.parentNode.insertBefore(tests, pricing);
    if (problem && problem !== result) problem.classList.add('rbv7-superseded');
    if (backtest && backtest !== tests) backtest.classList.add('rbv7-superseded');

    var slides = Array.prototype.slice.call(tests.querySelectorAll('.rbv7-slide'));
    if (slides.length === 3) {
      window.setInterval(function () {
        var slots = slides.map(function (x) { return x.dataset.slot; });
        slides.forEach(function (x, i) { x.dataset.slot = slots[(i + 2) % 3]; });
      }, 4500);
    }
  }

  window.addEventListener('load', function () { window.setTimeout(init, 1400); });
  window.setTimeout(init, 3200);
})();
