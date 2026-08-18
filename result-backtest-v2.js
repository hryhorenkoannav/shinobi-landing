(function () {
  function start() {
    if (window.innerWidth <= 768 || document.getElementById('rb-restore-v2')) return;

    function exactLeaf(re) {
      return Array.from(document.querySelectorAll('body *')).find(function (el) {
        return el.children.length === 0 && re.test((el.textContent || '').replace(/\s+/g, ' ').trim());
      });
    }

    function sectionRoot(el) {
      if (!el) return null;
      var n = el;
      var best = el.parentElement;
      for (var i = 0; n && n.parentElement && i < 14; i += 1) {
        var r = n.getBoundingClientRect();
        if (r.width > Math.min(900, window.innerWidth * .58) && r.height > 560 && r.height < 2300) best = n;
        if (n.parentElement === document.body) break;
        n = n.parentElement;
      }
      return best;
    }

    var priceLeaf = exactLeaf(/^КАКИЕ ЦЕНЫ И УСЛОВИЯ\??$/i);
    if (!priceLeaf) return;
    var pricingRoot = sectionRoot(priceLeaf);

    var resultLeaf = exactLeaf(/^КАЖЕТСЯ,? ЧТО ВСЕ ИДЕАЛЬНО/i);
    var backLeaf = exactLeaf(/^РЕЗУЛЬТАТЫ БЭК[-–— ]ТЕСТОВ:?$/i);
    var resultRoot = sectionRoot(resultLeaf);
    var backRoot = sectionRoot(backLeaf);

    [resultRoot, backRoot].forEach(function (root) {
      if (root && root !== pricingRoot && !root.contains(priceLeaf)) root.style.setProperty('display', 'none', 'important');
    });

    document.querySelectorAll('#result-backtest-restore, [data-rb-broken="true"]').forEach(function (el) {
      el.style.setProperty('display', 'none', 'important');
    });

    var images = Array.from(document.images).filter(function (img) {
      var w = img.naturalWidth || img.width;
      var h = img.naturalHeight || img.height;
      return img.src && w >= 500 && h >= 220 && w / h >= 1.25;
    });
    var seen = Object.create(null);
    var shots = images.filter(function (img) {
      if (seen[img.src]) return false;
      seen[img.src] = true;
      return true;
    }).slice(-3).map(function (img) { return img.src; });

    while (shots.length < 3) shots.push(shots[shots.length - 1] || '');

    var restore = document.createElement('section');
    restore.id = 'rb-restore-v2';
    restore.innerHTML = [
      '<div class="rbv2-result">',
        '<span class="rbv2-result-arrow" aria-hidden="true"></span>',
        '<p class="rbv2-kicker">КАЖЕТСЯ, ЧТО ВСЕ ИДЕАЛЬНО...</p>',
        '<p class="rbv2-kicker-accent">НО ЧТО НЕ ТАК?</p>',
        '<h2 class="rbv2-result-title">SHINOBI</h2>',
        '<p class="rbv2-description"><em>Так уж и быть, скажем.</em> Shinobi — досталось по жизни. Как и любой боец, он имеет шрамы.<br>Наш шрам это дизайн интерфейса. <span class="rbv2-description-pill">но мы работаем над этим</span></p>',
        '<div class="rbv2-result-base">',
          '<div class="rbv2-halo"></div>',
          '<div class="rbv2-result-circle"><span class="rbv2-circle-caption">для нас главное</span><strong class="rbv2-circle-title">РЕЗУЛЬТАТ</strong></div>',
          '<p class="rbv2-profit">Показывать стабильный&nbsp; среднемесячный профит от <strong>30%</strong> до <strong>90%</strong> в месяц</p>',
          '<button class="rbv2-result-cta" type="button">РЕГИСТРАЦИЯ</button>',
        '</div>',
      '</div>',
      '<div class="rbv2-backtests">',
        '<h2 class="rbv2-backtests-title">РЕЗУЛЬТАТЫ БЭК-ТЕСТОВ:</h2>',
        '<div class="rbv2-carousel" aria-label="Результаты бэк-тестов">',
          '<div class="rbv2-track"></div>',
          '<button class="rbv2-carousel-control rbv2-prev" type="button" aria-label="Предыдущий скриншот">‹</button>',
          '<button class="rbv2-carousel-control rbv2-next" type="button" aria-label="Следующий скриншот">›</button>',
          '<div class="rbv2-dots"></div>',
        '</div>',
        '<span class="rbv2-backtest-arrow" aria-hidden="true"></span>',
      '</div>'
    ].join('');

    var insertionParent = pricingRoot && pricingRoot.parentNode ? pricingRoot.parentNode : priceLeaf.parentNode;
    insertionParent.insertBefore(restore, pricingRoot || priceLeaf);

    var track = restore.querySelector('.rbv2-track');
    var dots = restore.querySelector('.rbv2-dots');
    function imageTag(src, cls) {
      if (!src) return '<span class="rbv2-shot ' + cls + '"></span>';
      return '<img class="rbv2-shot ' + cls + '" src="' + src.replace(/"/g, '&quot;') + '" alt="Скриншот результата бэк-теста">';
    }
    shots.forEach(function (_, index) {
      var order = [shots[(index + 2) % 3], shots[index], shots[(index + 1) % 3]];
      var slide = document.createElement('div');
      slide.className = 'rbv2-slide';
      slide.innerHTML = imageTag(order[0], 'rbv2-shot-side') + imageTag(order[1], 'rbv2-shot-center') + imageTag(order[2], 'rbv2-shot-side');
      track.appendChild(slide);
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'rbv2-dot' + (index === 0 ? ' is-active' : '');
      dot.setAttribute('aria-label', 'Показать результат ' + (index + 1));
      dot.addEventListener('click', function () { go(index); });
      dots.appendChild(dot);
    });

    var current = 0;
    var timer;
    function go(index) {
      current = (index + shots.length) % shots.length;
      track.style.transform = 'translateX(-' + (current * 100) + '%)';
      dots.querySelectorAll('.rbv2-dot').forEach(function (dot, i) { dot.classList.toggle('is-active', i === current); });
      window.clearInterval(timer);
      timer = window.setInterval(function () { go(current + 1); }, 5500);
    }
    restore.querySelector('.rbv2-prev').addEventListener('click', function () { go(current - 1); });
    restore.querySelector('.rbv2-next').addEventListener('click', function () { go(current + 1); });
    go(0);
  }

  if (document.readyState === 'complete') window.setTimeout(start, 120);
  else window.addEventListener('load', function () { window.setTimeout(start, 120); }, { once: true });
})();
