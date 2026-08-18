(() => {
  const normalise = (value = "") =>
    value.replace(/\s+/g, " ").trim().toUpperCase();


  const allElements = () =>
    Array.from(document.querySelectorAll("body *"));


  /* =========================================================
     FIND TEXT NODE
     ========================================================= */

  const findCompactTextNode = (text) => {
    const target = normalise(text);

    return (
      allElements()
        .filter((element) =>
          normalise(element.textContent).includes(target)
        )
        .sort((first, second) => {
          const childDelta =
            first.children.length - second.children.length;

          return (
            childDelta ||
            normalise(first.textContent).length -
              normalise(second.textContent).length
          );
        })[0] || null
    );
  };


  /* =========================================================
     FIND AUDIENCE CARD
     "КОМУ ПОДОЙДЕТ SHINOBI?"
     ========================================================= */

  const findAudienceCard = (label, otherLabel) => {
    let current = findCompactTextNode(label);
    let fallback = null;

    while (current && current !== document.body) {
      const text = normalise(current.textContent);
      const rect = current.getBoundingClientRect();

      const isCard =
        text.includes(normalise(label)) &&
        text.includes("ДАЕТ ВОЗМОЖНОСТЬ") &&
        !text.includes(normalise(otherLabel));

      if (isCard) {
        fallback = current;

        if (
          rect.width >= 280 &&
          rect.width <= 700 &&
          rect.height >= 220 &&
          rect.height <= 700
        ) {
          return current;
        }
      }

      current = current.parentElement;
    }

    return fallback;
  };


  /* =========================================================
     PRECISION STYLES

     ВАЖНО:
     Здесь теперь остаются стили ТОЛЬКО для Audience.

     Секция TRUTH больше вообще не создается
     и не стилизуется этим JS.
     ========================================================= */

  const injectStyles = () => {
    let style = document.getElementById(
      "precision-fix-styles"
    );

    if (!style) {
      style = document.createElement("style");
      style.id = "precision-fix-styles";
      document.head.appendChild(style);
    }

    /*
     * Каждый запуск полностью перезаписывает содержимое style.
     * Поэтому даже при повторном запуске старые правила
     * .pf-problem-* не останутся.
     */

    style.textContent = `
      @media (min-width: 901px) {

        .pf-audience-card {
          box-sizing: border-box !important;

          flex: 0 0 455px !important;

          width: 455px !important;
          min-width: 455px !important;
          max-width: 455px !important;

          height: 396px !important;
          min-height: 396px !important;
          max-height: 396px !important;

          margin: 0 !important;
          padding: 34px 42px 30px !important;

          border: 0 !important;
          border-radius: 20px !important;

          background:
            transparent
            url("assets/images/rectangle-43.png")
            center / 100% 100%
            no-repeat !important;

          box-shadow: none !important;

          overflow: hidden !important;
        }


        .pf-audience-card::before,
        .pf-audience-card::after {
          content: none !important;
          display: none !important;
        }


        .pf-audience-row {
          box-sizing: border-box !important;

          display: flex !important;

          flex-direction: row !important;

          justify-content: flex-start !important;
          align-items: flex-start !important;

          gap: 248px !important;

          width: 1158px !important;
          max-width: 1158px !important;

          margin-left: auto !important;
          margin-right: auto !important;
        }

      }
    `;
  };


  /* =========================================================
     REMOVE OLD TRUTH PATCH

     Раньше precision-fix.js создавал:
     .pf-problem-desktop

     и скрывал настоящую секцию TRUTH через:
     .pf-problem-original

     Теперь полностью очищаем этот старый патч.
     ========================================================= */

  const restoreTruthSection = () => {
    /*
     * Удаляем старую JS-копию секции, если она
     * каким-либо образом осталась в DOM.
     */

    document
      .querySelectorAll(".pf-problem-desktop")
      .forEach((element) => {
        element.remove();
      });


    /*
     * Возвращаем настоящий #truth.
     */

    const truthSection =
      document.querySelector("#truth");

    if (truthSection) {
      truthSection.classList.remove(
        "pf-problem-host"
      );


      /*
       * Убираем класс, которым старый JS
       * скрывал оригинальные элементы.
       */

      truthSection
        .querySelectorAll(".pf-problem-original")
        .forEach((element) => {
          element.classList.remove(
            "pf-problem-original"
          );
        });


      /*
       * На случай, если класс каким-то образом
       * оказался непосредственно на container.
       */

      truthSection
        .querySelectorAll(
          ".pf-problem-host"
        )
        .forEach((element) => {
          element.classList.remove(
            "pf-problem-host"
          );
        });
    }


    /*
     * Дополнительная очистка старых классов
     * вне #truth, если предыдущий скрипт
     * когда-то поставил их не туда.
     */

    document
      .querySelectorAll(".pf-problem-original")
      .forEach((element) => {
        element.classList.remove(
          "pf-problem-original"
        );
      });

    document
      .querySelectorAll(".pf-problem-host")
      .forEach((element) => {
        element.classList.remove(
          "pf-problem-host"
        );
      });
  };


  /* =========================================================
     INSTALL
     ========================================================= */

  const install = () => {
    /*
     * Сначала убираем старую подмену TRUTH.
     */

    restoreTruthSection();


    /*
     * Затем оставляем precision-fix
     * только для Audience.
     */

    injectStyles();


    const noviceCard = findAudienceCard(
      "НОВИЧКАМ",
      "ПРОФЕССИОНАЛАМ"
    );


    const professionalCard = findAudienceCard(
      "ПРОФЕССИОНАЛАМ",
      "НОВИЧКАМ"
    );


    [noviceCard, professionalCard]
      .filter(Boolean)
      .forEach((card) => {
        card.classList.add(
          "pf-audience-card"
        );
      });


    if (
      noviceCard &&
      professionalCard
    ) {
      const sharedParent =
        noviceCard.parentElement;


      if (
        sharedParent &&
        sharedParent ===
          professionalCard.parentElement
      ) {
        sharedParent.classList.add(
          "pf-audience-row"
        );
      }
    }
  };


  /* =========================================================
     RUN
     ========================================================= */

  if (
    document.readyState === "loading"
  ) {
    document.addEventListener(
      "DOMContentLoaded",
      install,
      {
        once: true
      }
    );
  } else {
    install();
  }
})();