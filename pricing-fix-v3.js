(() => {
  const normalize = (value) => (value || '').replace(/\s+/g, ' ').trim().toUpperCase();
  const pricing = document.getElementById('pricing') || [...document.querySelectorAll('section')].find((section) =>
    [...section.querySelectorAll('h1,h2,h3')].some((heading) => normalize(heading.textContent).includes('КАКИЕ ЦЕНЫ И УСЛОВИЯ'))
  );

  if (!pricing) return;

  document.querySelectorAll('.pricing-figma-desktop, .pricing-figma-desktop-v3').forEach((node) => node.remove());
  document.getElementById('pricing-figma-desktop-css')?.remove();
  document.getElementById('pricing-figma-desktop-v3-css')?.remove();
  pricing.classList.remove('pricing-figma-section');
  pricing.classList.add('pricing-figma-section-v3');

  const features = [
    ['feature-1', 'доступ к программному обеспечению с телефона<br>и компьютера'],
    ['feature-2', 'доступ к боту'],
    ['feature-3', 'доступ к закрытому Телеграм-чату'],
    ['feature-4', 'доступ к стратегиям с возможностью<br>редактирования и ведения сделок вручную'],
    ['feature-5', 'доступ к автоматизированным стратегиям'],
    ['feature-6', 'без комиссий за сделки'],
  ];

  const view = document.createElement('div');
  view.className = 'pricing-figma-desktop-v3';
  view.setAttribute('aria-label', 'Цены и условия');
  view.innerHTML = `
    <h2 class="pricing-v3-title">
      <span class="pricing-v3-title-white">КАКИЕ</span><span class="pricing-v3-title-accent">ЦЕНЫ И УСЛОВИЯ?</span>
    </h2>
    <p class="pricing-v3-lead">
      <span>Все очень просто- </span><span class="pricing-v3-muted">платите за подписку и пользуйтесь<br>в удовольствие. </span><span>Никаких скрытых условий и платежей.</span>
    </p>
    <article class="pricing-v3-card">
      <div class="pricing-v3-card-inner"></div>
      <h3>ЕДИНЫЙ ТАРИФ</h3>
      <ul>${features.map(([className, text]) => `<li class="${className}"><i></i><span>${text}</span></li>`).join('')}</ul>
      <div class="pricing-v3-discount">СКИДКА -50% НА ПЕРВЫЙ МЕСЯЦ</div>
      <div class="pricing-v3-old-price">50$/день</div>
      <div class="pricing-v3-old-line"></div>
      <div class="pricing-v3-new-price">25$/день</div>
      <div class="pricing-v3-footnote">*полная сумма при оплате за месяц = 750$</div>
    </article>
    <a class="pricing-v3-register" href="#register">РЕГИСТРАЦИЯ</a>
    <button class="pricing-v3-arrow" type="button" aria-label="Перейти к следующему разделу"><span></span></button>
  `;
  pricing.appendChild(view);

  const style = document.createElement('style');
  style.id = 'pricing-figma-desktop-v3-css';
  style.textContent = `
    .pricing-figma-desktop-v3 { display: none; }

    @media (min-width: 769px) {
      .pricing-figma-section-v3 {
        position: relative !important;
        display: block !important;
        container-type: inline-size;
        width: 100% !important;
        max-width: none !important;
        height: auto !important;
        min-height: 0 !important;
        aspect-ratio: 1920 / 1558;
        margin: 0 !important;
        padding: 0 !important;
        overflow: hidden !important;
        background: #0c0b0e !important;
      }

      .pricing-figma-section-v3 > :not(.pricing-figma-desktop-v3) { display: none !important; }

      .pricing-figma-desktop-v3 {
        display: block;
        position: absolute;
        inset: 0;
        color: #fff;
        font-family: Raleway, Arial, sans-serif;
      }

      .pricing-v3-title {
        position: absolute;
        left: 19.791667cqw;
        top: 14.313222%;
        width: 55cqw;
        height: 6.290116%;
        margin: 0;
        display: flex;
        align-items: center;
        white-space: nowrap;
        font-family: Orbitron, Arial, sans-serif;
        font-size: 3.90625cqw;
        font-weight: 700;
        line-height: 1;
      }

      .pricing-v3-title-white {
        width: 13.90625cqw;
        height: 5.104167cqw;
        display: flex;
        align-items: center;
      }

      .pricing-v3-title-accent {
        width: 41.09375cqw;
        height: 5.104167cqw;
        display: flex;
        align-items: center;
        color: #050507;
        background: #eafc52;
      }

      .pricing-v3-lead {
        position: absolute;
        left: 33.697917cqw;
        top: 22.207959%;
        width: 37.447917cqw;
        height: 4.62131%;
        margin: 0;
        font-size: 1.354167cqw;
        font-weight: 500;
        line-height: 1.37;
        text-align: left;
      }

      .pricing-v3-muted { color: rgba(255,255,255,.43); }

      .pricing-v3-card {
        position: absolute;
        left: 34.322917cqw;
        top: 29.075738%;
        width: 31.302083cqw;
        height: 53.401797%;
        margin: 0;
        border: max(1px, .052083cqw) solid #eafc52;
        border-radius: 1.041667cqw;
        box-sizing: border-box;
        overflow: hidden;
        background: transparent;
      }

      .pricing-v3-card-inner {
        position: absolute;
        left: 2.66223%;
        top: 2.644231%;
        width: 94.675541%;
        height: 94.711538%;
        border: max(1px, .052083cqw) solid rgba(255,255,255,.8);
        border-radius: 1.041667cqw;
        box-sizing: border-box;
        background:
          radial-gradient(circle at 85% 8%, rgba(255,255,255,.035), transparent 42%),
          linear-gradient(135deg, rgba(0,0,0,.78), rgba(255,255,255,.035) 58%, rgba(0,0,0,.7));
        box-shadow: inset -1.869792cqw 1.869792cqw 1.869792cqw rgba(255,255,255,.03), inset 1.869792cqw -1.869792cqw 1.869792cqw rgba(0,0,0,.03);
      }

      .pricing-v3-card h3 {
        position: absolute;
        left: 0;
        top: 5.889423%;
        width: 100%;
        margin: 0;
        color: #ebfc56;
        font-size: 2.34375cqw;
        font-weight: 500;
        line-height: 1;
        text-align: center;
      }

      .pricing-v3-card ul { position: absolute; inset: 0; margin: 0; padding: 0; list-style: none; }
      .pricing-v3-card li {
        position: absolute;
        left: 11.980033%;
        width: 85.357737%;
        margin: 0;
        padding: 0;
        font-size: 1.041667cqw;
        font-weight: 500;
        line-height: 1.16;
      }
      .pricing-v3-card li i {
        position: absolute;
        left: -5.653021%;
        top: .182292cqw;
        width: .833333cqw;
        height: .833333cqw;
        border-radius: 50%;
        background: #ebfc56;
      }
      .pricing-v3-card li span { display: block; }
      .pricing-v3-card .feature-1 { top: 21.514423%; }
      .pricing-v3-card .feature-2 { top: 29.206731%; }
      .pricing-v3-card .feature-3 { top: 34.134615%; }
      .pricing-v3-card .feature-4 { top: 39.0625%; }
      .pricing-v3-card .feature-5 { top: 46.634615%; }
      .pricing-v3-card .feature-6 { top: 52.403846%; }

      .pricing-v3-discount {
        position: absolute;
        left: 2.66223%;
        top: 61.538462%;
        width: 94.675541%;
        height: 7.692308%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #ebfc56;
        background: linear-gradient(90deg, rgba(27,27,27,.15), #1b1b1b 16%, #1b1b1b 84%, rgba(27,27,27,.15));
        box-shadow: 0 .208333cqw .78125cqw rgba(0,0,0,.7);
        font-size: 1.302083cqw;
        font-style: italic;
        font-weight: 600;
        line-height: 1;
        z-index: 2;
      }

      .pricing-v3-old-price {
        position: absolute;
        left: 36.272879%;
        top: 70.552885%;
        width: 27.454243%;
        height: 6.490385%;
        color: rgba(255,255,255,.45);
        font-size: 1.822917cqw;
        font-weight: 600;
        line-height: 1.55;
        text-align: center;
      }
      .pricing-v3-old-line {
        position: absolute;
        left: 34.442596%;
        top: 73.798077%;
        width: 30.116473%;
        border-top: max(1px, .104167cqw) solid #767676;
      }
      .pricing-v3-new-price {
        position: absolute;
        left: 32.612313%;
        top: 77.043269%;
        width: 34.775374%;
        height: 8.413462%;
        font-size: 2.34375cqw;
        font-weight: 600;
        line-height: 1.55;
        text-align: center;
      }
      .pricing-v3-footnote {
        position: absolute;
        left: 15.973378%;
        top: 86.899038%;
        width: 69.21797%;
        height: 3.725962%;
        color: #bababa;
        font-size: 1.041667cqw;
        font-style: italic;
        font-weight: 500;
        line-height: 1.55;
        text-align: center;
        white-space: nowrap;
      }

      .pricing-v3-register {
        position: absolute;
        left: 40.416667cqw;
        top: 85.879333%;
        width: 19.114583cqw;
        height: 6.225931%;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 1.5625cqw;
        color: #000;
        background: #eafc52;
        font-size: 1.041667cqw;
        font-weight: 700;
        line-height: 1;
        text-decoration: none;
      }

      .pricing-v3-arrow {
        position: absolute;
        left: 49.166667cqw;
        top: 95.50706%;
        width: 1.927083cqw;
        height: 1.927083cqw;
        margin: 0;
        padding: 0;
        border: max(1px, .052083cqw) solid #fff;
        border-radius: 50%;
        background: transparent;
        cursor: pointer;
      }
      .pricing-v3-arrow span {
        position: absolute;
        left: 29%;
        top: 24%;
        width: 37%;
        height: 37%;
        border-right: max(1px, .078125cqw) solid #fff;
        border-bottom: max(1px, .078125cqw) solid #fff;
        transform: rotate(45deg);
      }
    }
  `;
  document.head.appendChild(style);

  view.querySelector('.pricing-v3-arrow').addEventListener('click', () => {
    const next = pricing.nextElementSibling;
    if (next) next.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
})();
