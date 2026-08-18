(() => {
  const init = () => {
    const section = document.querySelector('#pricing') || [...document.querySelectorAll('section')]
      .find((node) => node.textContent.includes('КАКИЕ ЦЕНЫ И УСЛОВИЯ'));

    if (!section) return;

    document.querySelectorAll('.pricing-final-overlay').forEach((node) => node.remove());
    document.getElementById('pricing-final-style')?.remove();

    section.classList.add('pricing-final-section');

    const overlay = document.createElement('div');
    overlay.className = 'pricing-final-overlay';
    overlay.setAttribute('aria-label', 'Цены и условия');
    overlay.innerHTML = `
      <h2 class="pf-title"><span class="pf-title-white">КАКИЕ&nbsp;</span><span class="pf-title-accent">ЦЕНЫ И УСЛОВИЯ?</span></h2>

      <p class="pf-subtitle">
        <span>Все очень просто- </span><span class="pf-muted">платите за подписку и пользуйтесь<br>в удовольствие. </span><strong>Никаких скрытых условий и платежей.</strong>
      </p>

      <div class="pf-card-outer">
        <div class="pf-card-inner"></div>
        <h3 class="pf-card-title">ЕДИНЫЙ ТАРИФ</h3>

        <ul class="pf-features">
          <li class="pf-feature pf-feature-1"><i></i><span>доступ к программному обеспечению с телефона<br>и компьютера</span></li>
          <li class="pf-feature pf-feature-2"><i></i><span>доступ к боту</span></li>
          <li class="pf-feature pf-feature-3"><i></i><span>доступ к закрытому Телеграм-чату</span></li>
          <li class="pf-feature pf-feature-4"><i></i><span>доступ к стратегиям с возможностью<br>редактирования и ведения сделок вручную</span></li>
          <li class="pf-feature pf-feature-5"><i></i><span>доступ к автоматизированным стратегиям</span></li>
          <li class="pf-feature pf-feature-6"><i></i><span>без комиссий за сделки</span></li>
        </ul>

        <div class="pf-discount">СКИДКА -50% НА ПЕРВЫЙ МЕСЯЦ</div>
        <div class="pf-old-price">50$/день</div>
        <div class="pf-old-strike"></div>
        <div class="pf-new-price">25$/день</div>
        <div class="pf-note">*полная сумма при оплате за месяц = 750$</div>
      </div>

      <button type="button" class="pf-register">РЕГИСТРАЦИЯ</button>
      <button type="button" class="pf-arrow" aria-label="Перейти к следующему разделу"><span></span></button>
    `;
    section.appendChild(overlay);

    const style = document.createElement('style');
    style.id = 'pricing-final-style';
    style.textContent = `
      @media (min-width: 769px) {
        .pricing-final-section {
          container-type: inline-size !important;
          position: relative !important;
          width: 100% !important;
          height: 81.1458333333cqw !important;
          min-height: 0 !important;
          padding: 0 !important;
          margin: 0 !important;
          overflow: hidden !important;
          background: #0c0b0e !important;
        }

        .pricing-final-section > :not(.pricing-final-overlay) {
          display: none !important;
        }

        .pricing-final-overlay {
          display: block !important;
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          color: #fff;
          font-family: Raleway, Arial, sans-serif;
          background: #0c0b0e;
          overflow: hidden;
        }

        .pf-title {
          position: absolute;
          left: 19.7916667cqw;
          top: 11.6145833cqw;
          width: 54.0625cqw;
          height: 5.1041667cqw;
          margin: 0;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          white-space: nowrap;
          font-family: Orbitron, Raleway, sans-serif;
          font-size: 3.90625cqw;
          font-weight: 700;
          line-height: 1;
          letter-spacing: 0;
          text-transform: uppercase;
        }

        .pf-title-white {
          display: inline-flex;
          align-items: center;
          height: 100%;
          color: #fff;
        }

        .pf-title-accent {
          display: inline-flex;
          align-items: center;
          height: 100%;
          padding: 0 0.35cqw 0.16cqw;
          color: #000;
          background: #eafc52;
          box-sizing: border-box;
        }

        .pf-subtitle {
          position: absolute;
          left: 33.6979167cqw;
          top: 18.0208333cqw;
          width: 37.4479167cqw;
          height: 3.75cqw;
          margin: 0;
          font-family: Raleway, Arial, sans-serif;
          font-size: 1.3541667cqw;
          font-weight: 500;
          line-height: 1.37;
          letter-spacing: 0;
          text-align: left;
          color: #fff;
        }

        .pf-subtitle .pf-muted { color: #858585; }
        .pf-subtitle strong { color: #fff; font-weight: 500; }

        .pf-card-outer {
          position: absolute;
          left: 34.3229167cqw;
          top: 23.59375cqw;
          width: 31.3020833cqw;
          height: 43.3333333cqw;
          box-sizing: border-box;
          border: 0.0520833cqw solid #aabe26;
          border-radius: 1.0416667cqw;
          background: transparent;
        }

        .pf-card-inner {
          position: absolute;
          left: 0.78125cqw;
          top: 1.09375cqw;
          width: 29.6354167cqw;
          height: 41.0416667cqw;
          box-sizing: border-box;
          border: 0.0520833cqw solid rgba(255,255,255,.82);
          border-radius: 1.0416667cqw;
          background:
            radial-gradient(circle at 80% 10%, rgba(255,255,255,.035), transparent 45%),
            linear-gradient(150deg, rgba(255,255,255,.025), rgba(0,0,0,.18));
          box-shadow:
            inset -1.87cqw 1.87cqw 1.87cqw rgba(255,255,255,.03),
            inset 1.87cqw -1.87cqw 1.87cqw rgba(0,0,0,.03);
          pointer-events: none;
        }

        .pf-card-title {
          position: absolute;
          left: 0;
          top: 3.8020833cqw;
          width: 100%;
          height: 2.8645833cqw;
          margin: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: Raleway, Arial, sans-serif;
          font-size: 2.34375cqw;
          font-weight: 500;
          line-height: 1;
          color: #ebfc56;
          text-align: center;
        }

        .pf-features {
          position: absolute;
          inset: 0;
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .pf-feature {
          position: absolute;
          left: 2.0833333cqw;
          width: 26.71875cqw;
          min-height: 1.1979167cqw;
          display: grid;
          grid-template-columns: 0.8333333cqw 1fr;
          column-gap: 0.78125cqw;
          align-items: start;
          margin: 0;
          padding: 0;
          font-family: Raleway, Arial, sans-serif;
          font-size: 1.0416667cqw;
          font-weight: 500;
          line-height: 1.16;
          color: #fff;
          text-align: left;
        }

        .pf-feature i {
          display: block;
          width: 0.8333333cqw;
          height: 0.8333333cqw;
          margin-top: 0.13cqw;
          border-radius: 50%;
          background: #ebfc56;
        }

        .pf-feature-1 { top: 9.3229167cqw; }
        .pf-feature-2 { top: 12.65625cqw; }
        .pf-feature-3 { top: 14.7916667cqw; }
        .pf-feature-4 { top: 16.9270833cqw; }
        .pf-feature-5 { top: 20.2604167cqw; }
        .pf-feature-6 { top: 22.7083333cqw; }

        .pf-discount {
          position: absolute;
          left: 0.78125cqw;
          top: 26.6666667cqw;
          width: 29.6354167cqw;
          height: 3.3333333cqw;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: Raleway, Arial, sans-serif;
          font-size: 1.3020833cqw;
          font-weight: 600;
          font-style: italic;
          line-height: 1;
          color: #ebfc56;
          background: linear-gradient(90deg, rgba(27,27,27,.8), rgba(27,27,27,.98), rgba(27,27,27,.8));
          box-shadow: 0 0.2083333cqw 0.78125cqw rgba(0,0,0,.9);
          white-space: nowrap;
        }

        .pf-old-price {
          position: absolute;
          left: 11.3541667cqw;
          top: 30.5729167cqw;
          width: 8.59375cqw;
          height: 2.8125cqw;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: Raleway, Arial, sans-serif;
          font-size: 1.8229167cqw;
          font-weight: 600;
          line-height: 1.55;
          color: rgba(255,255,255,.45);
          white-space: nowrap;
        }

        .pf-old-strike {
          position: absolute;
          left: 10.78125cqw;
          top: 31.9791667cqw;
          width: 9.4270833cqw;
          height: 0.1041667cqw;
          background: #767676;
        }

        .pf-new-price {
          position: absolute;
          left: 10.2083333cqw;
          top: 33.3854167cqw;
          width: 10.8854167cqw;
          height: 3.6458333cqw;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: Raleway, Arial, sans-serif;
          font-size: 2.34375cqw;
          font-weight: 600;
          line-height: 1.55;
          color: #fff;
          white-space: nowrap;
        }

        .pf-note {
          position: absolute;
          left: 5cqw;
          top: 37.65625cqw;
          width: 21.6666667cqw;
          height: 1.6145833cqw;
          font-family: Raleway, Arial, sans-serif;
          font-size: 1.0416667cqw;
          font-weight: 500;
          font-style: italic;
          line-height: 1.55;
          text-align: center;
          color: #bababa;
          white-space: nowrap;
        }

        .pf-register {
          position: absolute;
          left: 40.4166667cqw;
          top: 69.6875cqw;
          width: 19.1145833cqw;
          height: 5.0520833cqw;
          padding: 0;
          border: 0;
          border-radius: 1.5625cqw;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: Raleway, Arial, sans-serif;
          font-size: 1.1458333cqw;
          font-weight: 600;
          line-height: 1;
          color: #000;
          background: #eafc52;
          cursor: pointer;
        }

        .pf-arrow {
          position: absolute;
          left: 49.1666667cqw;
          top: 77.5cqw;
          width: 1.9270833cqw;
          height: 1.9270833cqw;
          padding: 0;
          border: 0.0520833cqw solid #fff;
          border-radius: 50%;
          background: transparent;
          cursor: pointer;
        }

        .pf-arrow span {
          position: absolute;
          left: 50%;
          top: 43%;
          width: 0.5208333cqw;
          height: 0.5208333cqw;
          border-right: 0.1041667cqw solid #fff;
          border-bottom: 0.1041667cqw solid #fff;
          transform: translate(-50%, -50%) rotate(45deg);
        }
      }

      @media (max-width: 768px) {
        .pricing-final-overlay { display: none !important; }
      }
    `;
    document.head.appendChild(style);

    overlay.querySelector('.pf-register')?.addEventListener('click', () => {
      document.querySelector('#registration, [data-registration], form')?.scrollIntoView({ behavior: 'smooth' });
    });
    overlay.querySelector('.pf-arrow')?.addEventListener('click', () => {
      section.nextElementSibling?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
