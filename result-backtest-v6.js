(function () {
  "use strict";

  var V6 = "rbv6";

  function norm(value) {
    return String(value || "").replace(/\s+/g, " ").trim().toUpperCase();
  }

  function visible(el) {
    if (!el || !el.getBoundingClientRect) return false;
    var s = getComputedStyle(el);
    var r = el.getBoundingClientRect();
    return s.display !== "none" && s.visibility !== "hidden" && r.width > 0 && r.height > 0;
  }

  function smallestText(needle) {
    var target = norm(needle);
    var matches = Array.prototype.filter.call(document.querySelectorAll("body *"), function (el) {
      return el.id.indexOf(V6) !== 0 && visible(el) && norm(el.textContent).indexOf(target) !== -1;
    });
    matches.sort(function (a, b) {
      return a.getElementsByTagName("*").length - b.getElementsByTagName("*").length;
    });
    return matches[0] || null;
  }

  function sectionFor(el, required, forbidden) {
    if (!el) return null;
    var current = el;
    var best = el;
    while (current && current !== document.body) {
      var text = norm(current.textContent);
      var hasRequired = required.every(function (word) { return text.indexOf(norm(word)) !== -1; });
      var hasForbidden = forbidden.some(function (word) { return text.indexOf(norm(word)) !== -1; });
      if (hasRequired && !hasForbidden) best = current;
      if (hasForbidden) break;
      current = current.parentElement;
    }
    return best;
  }

  function imageSources(block) {
    var sources = [];
    function accept(img) {
      var src = img.currentSrc || img.src || "";
      var key = src.toLowerCase();
      var w = img.naturalWidth || Number(img.getAttribute("width")) || 0;
      var h = img.naturalHeight || Number(img.getAttribute("height")) || 1;
      if (!src || sources.indexOf(src) !== -1) return;
      if (/samurai|shinobi|warrior|logo|icon|group\s*68|star\s*1/.test(key)) return;
      if (w >= 350 && w / h >= 1.15) sources.push(src);
    }
    if (block) Array.prototype.forEach.call(block.querySelectorAll("img"), accept);
    if (sources.length < 3) Array.prototype.forEach.call(document.images, accept);
    return sources.slice(0, 3);
  }

  function down(href, extra) {
    var a = document.createElement("a");
    a.className = "rbv6-down " + (extra || "");
    a.href = href;
    a.setAttribute("aria-label", "Перейти к следующему разделу");
    return a;
  }

  function resultSection() {
    var section = document.createElement("section");
    section.id = "rbv6-result";
    section.setAttribute("aria-label", "Для нас главное — результат");
    section.innerHTML =
      '<h2 class="rbv6-ideal">КАЖЕТСЯ, ЧТО ВСЕ ИДЕАЛЬНО...</h2>' +
      '<p class="rbv6-wrong">НО ЧТО НЕ ТАК?</p>' +
      '<div class="rbv6-brand">SHINOBI</div>' +
      '<p class="rbv6-copy"><em>Так уж и быть, скажем.</em> Shinobi — досталось по жизни. Как и любой боец, он имеет шрамы.<br>Наш шрам это дизайн интерфейса. <span class="rbv6-copy-badge">но мы работаем над этим</span></p>' +
      '<div class="rbv6-halo"><div class="rbv6-result-circle"><em>для нас главное</em><strong>РЕЗУЛЬТАТ</strong></div></div>' +
      '<p class="rbv6-profit">Показывать стабильный&nbsp; среднемесячный профит от <strong>30%</strong> до <strong>90%</strong> в месяц</p>' +
      '<a class="rbv6-result-cta" href="#pricing">РЕГИСТРАЦИЯ</a>' +
      '<div class="rbv6-outline-strip" aria-hidden="true">SHINOBI SHINOBI SHINOBI SHINOBI SHINOBI SHINOBI</div>';
    return section;
  }

  function backtestSection(sources) {
    var section = document.createElement("section");
    section.id = "rbv6-backtest";
    section.setAttribute("aria-label", "Результаты бэк-тестов");

    var title = document.createElement("h2");
    title.className = "rbv6-backtest-title";
    title.textContent = "РЕЗУЛЬТАТЫ БЭК-ТЕСТОВ:";
    section.appendChild(title);

    var gallery = document.createElement("div");
    gallery.className = "rbv6-gallery";
    var slots = ["left", "center", "right"];
    sources.forEach(function (src, i) {
      var img = document.createElement("img");
      img.className = "rbv6-shot";
      img.src = src;
      img.alt = "Результат бэк-теста " + (i + 1);
      img.dataset.slot = slots[i];
      gallery.appendChild(img);
    });
    section.appendChild(gallery);
    section.appendChild(down("#pricing", "rbv6-backtest-down"));

    if (sources.length > 1) {
      window.setInterval(function () {
        var shots = Array.prototype.slice.call(gallery.querySelectorAll(".rbv6-shot"));
        shots.forEach(function (shot) {
          shot.dataset.slot = shot.dataset.slot === "left" ? "center" : shot.dataset.slot === "center" ? "right" : "left";
        });
      }, 4500);
    }
    return section;
  }

  function init() {
    if (window.innerWidth <= 700) return;
    ["rbv6-result", "rbv6-backtest"].forEach(function (id) {
      var old = document.getElementById(id);
      if (old) old.remove();
    });

    var priceText = smallestText("КАКИЕ ЦЕНЫ И УСЛОВИЯ");
    var pricing = sectionFor(priceText, ["КАКИЕ ЦЕНЫ И УСЛОВИЯ", "ЕДИНЫЙ ТАРИФ"], ["ЕЩЕ НЕ ГОТОВЫ"]);
    if (!pricing || !pricing.parentNode) return;

    var problemText = smallestText("КАЖЕТСЯ, ЧТО ВСЕ ИДЕАЛЬНО");
    var problem = sectionFor(problemText, ["КАЖЕТСЯ, ЧТО ВСЕ ИДЕАЛЬНО", "РЕЗУЛЬТАТ"], ["РЕЗУЛЬТАТЫ БЭК-ТЕСТОВ"]);
    var backText = smallestText("РЕЗУЛЬТАТЫ БЭК-ТЕСТОВ");
    var backtest = sectionFor(backText, ["РЕЗУЛЬТАТЫ БЭК-ТЕСТОВ"], ["КАКИЕ ЦЕНЫ И УСЛОВИЯ"]);
    var sources = imageSources(backtest);

    if (problem && problem !== pricing) problem.classList.add("rbv6-superseded");
    if (backtest && backtest !== pricing) backtest.classList.add("rbv6-superseded");

    var result = resultSection();
    var back = backtestSection(sources);
    pricing.parentNode.insertBefore(result, pricing);
    pricing.parentNode.insertBefore(back, pricing);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
