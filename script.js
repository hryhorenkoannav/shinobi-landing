/* =========================================================
   MOBILE MENU
   ========================================================= */

const burger = document.querySelector('.burger');
const menu = document.querySelector('.mobile-menu');
const closeButton = document.querySelector('.mobile-menu__close');
const mobileLinks = document.querySelectorAll('.mobile-menu a');

function setMenu(open) {
  if (!burger || !menu) return;

  document.body.classList.toggle('menu-open', open);

  burger.setAttribute(
    'aria-expanded',
    open ? 'true' : 'false'
  );

  menu.setAttribute(
    'aria-hidden',
    open ? 'false' : 'true'
  );
}


/* Открытие / закрытие по бургеру */
burger?.addEventListener('click', (event) => {
  event.preventDefault();
  event.stopPropagation();

  const isOpen =
    document.body.classList.contains('menu-open');

  setMenu(!isOpen);
});


/* Закрытие по крестику */
closeButton?.addEventListener('click', (event) => {
  event.preventDefault();

  setMenu(false);
});


/* Закрытие после клика по пункту меню */
mobileLinks.forEach((link) => {
  link.addEventListener('click', () => {
    setMenu(false);
  });
});


/* Закрытие по затемненной области */
menu?.addEventListener('click', (event) => {
  if (event.target === menu) {
    setMenu(false);
  }
});


/* Закрытие по Escape */
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    setMenu(false);
  }
});


/* =========================================================
   HOW — STEPS
   ========================================================= */

const steps = [
  ...document.querySelectorAll('.step')
];

steps.forEach((step) => {
  step.addEventListener('click', () => {

    steps.forEach((item) => {
      const active = item === step;

      item.classList.toggle(
        'is-active',
        active
      );

      item.setAttribute(
        'aria-selected',
        String(active)
      );
    });

  });
});


/* =========================================================
   EMPTY LINKS
   ========================================================= */

document
  .querySelectorAll('a[href="#"]')
  .forEach((link) => {

    link.addEventListener(
      'click',
      (event) => {
        event.preventDefault();
      }
    );

  });


/* =========================================================
   BACKTESTS SLIDER
   ========================================================= */

(() => {

  const slider =
    document.querySelector(
      '.backtests-slider'
    );


  if (!slider) {
    return;
  }


  const slides =
    Array.from(
      slider.querySelectorAll(
        '[data-backtest-slide]'
      )
    );


  if (slides.length < 3) {
    return;
  }


  /*
   * Центральным при первой загрузке
   * делаем второй элемент:
   *
   * left.png
   * center.png
   * right.png
   *
   * Это соответствует первому кадру Figma.
   */

  let centerIndex = 1;

  let timer = null;

  let startX = 0;

  let pointerDown = false;


  /* =======================================================
     MODULO
     ======================================================= */

  const mod = (number, length) =>
    ((number % length) + length) % length;


  /* =======================================================
     RENDER
     ======================================================= */

  const render = () => {

    const total =
      slides.length;


    const leftIndex =
      mod(
        centerIndex - 1,
        total
      );


    const rightIndex =
      mod(
        centerIndex + 1,
        total
      );


    slides.forEach(
      (slide, index) => {

        slide.classList.remove(
          'is-left',
          'is-center',
          'is-right',
          'is-hidden-left',
          'is-hidden-right'
        );


        /* CENTER */

        if (index === centerIndex) {

          slide.classList.add(
            'is-center'
          );

          return;
        }


        /* LEFT */

        if (index === leftIndex) {

          slide.classList.add(
            'is-left'
          );

          return;
        }


        /* RIGHT */

        if (index === rightIndex) {

          slide.classList.add(
            'is-right'
          );

          return;
        }


        /*
         * Остальные карточки размещаем
         * за пределами видимой сцены.
         */

        const forwardDistance =
          mod(
            index - centerIndex,
            total
          );


        if (
          forwardDistance <
          total / 2
        ) {

          slide.classList.add(
            'is-hidden-right'
          );

        } else {

          slide.classList.add(
            'is-hidden-left'
          );

        }

      }
    );

  };


  /* =======================================================
     NEXT
     ======================================================= */

  const next = () => {

    centerIndex =
      mod(
        centerIndex + 1,
        slides.length
      );

    render();

  };


  /* =======================================================
     PREVIOUS
     ======================================================= */

  const previous = () => {

    centerIndex =
      mod(
        centerIndex - 1,
        slides.length
      );

    render();

  };


  /* =======================================================
     STOP AUTO
     ======================================================= */

  const stopAuto = () => {

    if (!timer) {
      return;
    }


    window.clearInterval(
      timer
    );


    timer = null;

  };


  /* =======================================================
     START AUTO
     ======================================================= */

  const startAuto = () => {

    stopAuto();


    timer =
      window.setInterval(
        next,
        5000
      );

  };


  /* =======================================================
     POINTER DOWN
     ======================================================= */

  slider.addEventListener(
    'pointerdown',
    (event) => {

      pointerDown = true;

      startX =
        event.clientX;


      slider.setPointerCapture?.(
        event.pointerId
      );


      stopAuto();

    }
  );


  /* =======================================================
     POINTER UP
     ======================================================= */

  slider.addEventListener(
    'pointerup',
    (event) => {

      if (!pointerDown) {
        return;
      }


      pointerDown = false;


      const distance =
        event.clientX - startX;


      /*
       * Минимальное движение,
       * после которого меняем слайд.
       */

      if (
        Math.abs(distance) >
        60
      ) {

        if (distance < 0) {

          next();

        } else {

          previous();

        }

      }


      startAuto();

    }
  );


  /* =======================================================
     POINTER CANCEL
     ======================================================= */

  slider.addEventListener(
    'pointercancel',
    () => {

      pointerDown = false;

      startAuto();

    }
  );


  /* =======================================================
     INITIAL RENDER
     ======================================================= */

  render();


  /*
   * Автоматическое переключение запускаем
   * не сразу, чтобы сначала был виден
   * исходный кадр из Figma.
   */

  window.setTimeout(
    startAuto,
    3500
  );

})();