(function () {
  'use strict';

  function normalise(value) {
    return String(value || '').replace(/\s+/g, ' ').trim().toUpperCase();
  }

  function findPricingSection() {
    var direct = document.querySelector('#pricing, [data-section="pricing"]');
    if (direct) return direct;

    var nodes = Array.prototype.slice.call(
      document.querySelectorAll('section, article, main > div, body > div')
    );
    return nodes.find(function (node) {
      return normalise(node.textContent).indexOf('КАКИЕ ЦЕНЫ И УСЛОВИЯ') !== -1;
    }) || null;
  }

  function nextSection(section) {
    var current = section.nextElementSibling;
    while (current && !/^(SECTION|ARTICLE)$/i.test(current.tagName)) {
      current = current.nextElementSibling;
    }
    return current;
  }

  function install() {
    var section = findPricingSection();
    if (!section || section.querySelector('.pricing-figma-desktop')) return;

    section.classList.add('pricing-figma-section');

    var desktop = document.createElement('div');
    desktop.className = 'pricing-figma-desktop';
    desktop.setAttribute('aria-label', 'Цены и условия');
    desktop.innerHTML = [
      '<h2 class="pricing-figma-title">КАКИЕ <span>ЦЕНЫ И УСЛОВИЯ?</span></h2>',
      '<p class="pricing-figma-lead"><strong>Все очень просто-</strong> платите за подписку и пользуйтесь<br>в удовольствие. <strong>Никаких скрытых условий и платежей.</strong></p>',
      '<div class="pricing-figma-card">',
        '<div class="pricing-figma-card-inner"></div>',
        '<h3>ЕДИНЫЙ ТАРИФ</h3>',
        '<ul class="pricing-figma-list">',
          '<li>доступ к программному обеспечению с телефона<br>и компьютера</li>',
          '<li>доступ к боту</li>',
          '<li>доступ к закрытому Телеграм-чату</li>',
          '<li>доступ к стратегиям с возможностью<br>редактирования и ведения сделок вручную</li>',
          '<li>доступ к автоматизированным стратегиям</li>',
          '<li>без комиссий за сделки</li>',
        '</ul>',
        '<div class="pricing-figma-discount">СКИДКА -50% НА ПЕРВЫЙ МЕСЯЦ</div>',
        '<div class="pricing-figma-old-price">50$/день</div>',
        '<div class="pricing-figma-old-line"></div>',
        '<div class="pricing-figma-new-price">25$/день</div>',
        '<div class="pricing-figma-note">*полная сумма при оплате за месяц = 750$</div>',
      '</div>',
      '<a class="pricing-figma-register" href="#registration">РЕГИСТРАЦИЯ</a>',
      '<button class="pricing-figma-arrow" type="button" aria-label="Перейти к следующему разделу"><span></span></button>'
    ].join('');
    section.appendChild(desktop);

    var target = nextSection(section);
    desktop.querySelector('.pricing-figma-arrow').addEventListener('click', function () {
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    if (!document.getElementById('pricing-figma-v2-styles')) {
      var style = document.createElement('style');
      style.id = 'pricing-figma-v2-styles';
      style.textContent = `
        .pricing-figma-desktop { display: none; }

        @media (min-width: 769px) {
          .pricing-figma-section {
            position: relative !important;
            box-sizing: border-box !important;
            width: 100% !important;
            height: auto !important;
            min-height: 0 !important;
            aspect-ratio: 1920 / 1558 !important;
            margin: 0 !important;
            padding: 0 !important;
            overflow: hidden !important;
            background: #0c0b0e !important;
            container-type: inline-size;
          }

          .pricing-figma-section > :not(.pricing-figma-desktop) {
            display: none !important;
          }

          .pricing-figma-desktop {
            display: block;
            position: absolute;
            inset: 0;
            box-sizing: border-box;
            color: #fff;
            font-family: 'Raleway', Arial, sans-serif;
          }

          .pricing-figma-title {
            position: absolute;
            left: 19.791667%;
            top: 14.441592%;
            width: 54.0625%;
            height: 6.033376%;
            margin: 0;
            padding: 0;
            white-space: nowrap;
            color: #fff;
            font-family: 'Orbitron', Arial, sans-serif;
            font-size: 3.90625cqw;
            font-weight: 700;
            line-height: 1;
            letter-spacing: 0;
            text-align: left;
            text-transform: uppercase;
          }

          .pricing-figma-title span {
            display: inline-block;
            box-sizing: border-box;
            height: 6.290116cqw;
            margin-left: -0.14em;
            padding: 0.015em 0.055em 0.08em;
            color: #050507;
            background: #eafc52;
          }

          .pricing-figma-lead {
            position: absolute;
            left: 33.697917%;
            top: 22.207959%;
            width: 37.447917%;
            height: 4.621309%;
            margin: 0;
            padding: 0;
            color: #777;
            font-size: 1.354167cqw;
            font-weight: 500;
            line-height: 1.37;
            letter-spacing: 0;
            text-align: left;
          }

          .pricing-figma-lead strong {
            color: #fff;
            font-weight: 500;
          }

          .pricing-figma-card {
            position: absolute;
            left: 34.322917%;
            top: 29.075738%;
            width: 31.302083%;
            height: 53.401797%;
            box-sizing: border-box;
            border: 1px solid rgba(234, 252, 82, 0.92);
            border-radius: 1.041667cqw;
            background: transparent;
          }

          .pricing-figma-card-inner {
            position: absolute;
            left: 2.66223%;
            top: 2.644231%;
            width: 94.675541%;
            height: 94.711538%;
            box-sizing: border-box;
            border: 1px solid rgba(255, 255, 255, 0.72);
            border-radius: 1.041667cqw;
            background:
              linear-gradient(135deg, rgba(255,255,255,0.035), transparent 37%, rgba(255,255,255,0.018) 100%),
              linear-gradient(180deg, rgba(27,27,27,0.95), rgba(11,10,13,0.2));
            box-shadow:
              inset -1.87cqw 1.87cqw 1.87cqw rgba(255,255,255,0.03),
              inset 1.87cqw -1.87cqw 1.87cqw rgba(0,0,0,0.3);
            pointer-events: none;
          }

          .pricing-figma-card h3 {
            position: absolute;
            left: 7.8203%;
            top: 8.293269%;
            width: 84.3594%;
            margin: 0;
            color: #ebfc56;
            font-size: 2.083333cqw;
            font-weight: 500;
            line-height: 1;
            text-align: center;
          }

          .pricing-figma-list {
            position: absolute;
            inset: 0;
            margin: 0;
            padding: 0;
            list-style: none;
          }

          .pricing-figma-list li {
            position: absolute;
            left: 11.980033%;
            width: 85.357738%;
            margin: 0;
            padding: 0;
            color: #fff;
            font-size: 1.041667cqw;
            font-weight: 500;
            line-height: 1.16;
            letter-spacing: 0;
            text-align: left;
          }

          .pricing-figma-list li::before {
            content: '';
            position: absolute;
            left: -6.156%;
            top: 0.15em;
            width: 0.833333cqw;
            height: 0.833333cqw;
            border-radius: 50%;
            background: #ebfc56;
          }

          .pricing-figma-list li:nth-child(1) { top: 21.514423%; }
          .pricing-figma-list li:nth-child(2) { top: 29.206731%; }
          .pricing-figma-list li:nth-child(3) { top: 34.134615%; }
          .pricing-figma-list li:nth-child(4) { top: 39.0625%; }
          .pricing-figma-list li:nth-child(5) { top: 46.754808%; }
          .pricing-figma-list li:nth-child(6) { top: 52.403846%; }

          .pricing-figma-discount {
            position: absolute;
            left: 2.66223%;
            top: 61.538462%;
            width: 94.675541%;
            height: 7.692308%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-sizing: border-box;
            color: #ebfc56;
            background: linear-gradient(180deg, #1b1b1b 0%, rgba(27,27,27,0.12) 100%);
            box-shadow: 0 0.208333cqw 0.78125cqw #000;
            font-size: 1.302083cqw;
            font-style: italic;
            font-weight: 600;
            line-height: 1;
            text-align: center;
          }

          .pricing-figma-old-price {
            position: absolute;
            left: 36.272878%;
            top: 70.552885%;
            width: 27.454243%;
            color: rgba(255,255,255,0.45);
            font-size: 1.822917cqw;
            font-weight: 600;
            line-height: 1.55;
            text-align: center;
          }

          .pricing-figma-old-line {
            position: absolute;
            left: 34.442596%;
            top: 73.798077%;
            width: 30.116473%;
            height: 2px;
            background: #767676;
          }

          .pricing-figma-new-price {
            position: absolute;
            left: 32.612313%;
            top: 77.043269%;
            width: 34.775374%;
            color: #fff;
            font-size: 2.34375cqw;
            font-weight: 600;
            line-height: 1.55;
            text-align: center;
          }

          .pricing-figma-note {
            position: absolute;
            left: 15.973378%;
            top: 86.899038%;
            width: 69.21797%;
            color: #bababa;
            font-size: 1.041667cqw;
            font-style: italic;
            font-weight: 500;
            line-height: 1.55;
            text-align: center;
            white-space: nowrap;
          }

          .pricing-figma-register {
            position: absolute;
            left: 40.416667%;
            top: 85.879333%;
            width: 19.114583%;
            height: 6.22593%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-sizing: border-box;
            border: 0;
            border-radius: 1.5625cqw;
            color: #050507;
            background: #eafc52;
            font-size: 1.145833cqw;
            font-weight: 700;
            line-height: 1;
            text-decoration: none;
          }

          .pricing-figma-arrow {
            position: absolute;
            left: 49.166667%;
            top: 95.507061%;
            width: 1.927083cqw;
            height: 1.927083cqw;
            margin: 0;
            padding: 0;
            border: 1px solid #fff;
            border-radius: 50%;
            background: transparent;
            cursor: pointer;
          }

          .pricing-figma-arrow span {
            position: absolute;
            left: 50%;
            top: 45%;
            width: 0.46cqw;
            height: 0.46cqw;
            border-right: 1px solid #fff;
            border-bottom: 1px solid #fff;
            transform: translate(-50%, -50%) rotate(45deg);
          }
        }
      `;
      document.head.appendChild(style);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', install, { once: true });
  } else {
    install();
  }
})();
