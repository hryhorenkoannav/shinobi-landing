(function () {
  const clean = (value) => (value || '').replace(/\s+/g, ' ').trim().toUpperCase();

  function initBacktests() {
    const heading = [...document.querySelectorAll('h1,h2,h3,h4,p,div,span')]
      .find((node) => clean(node.textContent) === 'РЕЗУЛЬТАТЫ БЭК-ТЕСТОВ:');
    if (!heading) return;

    let section = heading.closest('section');
    if (!section) {
      section = heading.parentElement;
      while (section && section.parentElement) {
        const images = section.querySelectorAll('img');
        if (images.length >= 3) break;
        section = section.parentElement;
      }
    }
    if (!section) return;

    section.classList.add('backtests-pixel-perfect-v2');
    heading.classList.add('backtests-pixel-heading-v2');

    let gallery = section.querySelector('.backtests-static-gallery-v2');
    if (!gallery) {
      gallery = document.createElement('div');
      gallery.className = 'backtests-static-gallery-v2';

      let screenshots = [...section.querySelectorAll('img')].filter((img) => {
        const rect = img.getBoundingClientRect();
        const src = (img.getAttribute('src') || '').toLowerCase();
        return rect.width > 150 && rect.height > 90 && !src.includes('arrow') && !src.includes('icon');
      });

      screenshots.sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left);
      screenshots = screenshots.slice(0, 3);
      screenshots.forEach((img, index) => {
        img.classList.add('backtests-static-image-v2', `backtests-static-image-v2--${index + 1}`);
        gallery.appendChild(img);
      });
      section.appendChild(gallery);
    } else {
      [...gallery.querySelectorAll('img')].slice(0, 3).forEach((img, index) => {
        img.classList.add('backtests-static-image-v2', `backtests-static-image-v2--${index + 1}`);
      });
    }

    const sectionRect = section.getBoundingClientRect();
    const arrowCandidates = [...section.querySelectorAll('img,button,a,span,div')].filter((node) => {
      if (node === gallery || node.contains(gallery)) return false;
      const rect = node.getBoundingClientRect();
      const centered = Math.abs((rect.left + rect.width / 2) - (sectionRect.left + sectionRect.width / 2)) < sectionRect.width * 0.12;
      return rect.width >= 20 && rect.width <= 70 && rect.height >= 20 && rect.height <= 70 && centered;
    });
    if (arrowCandidates.length) {
      arrowCandidates.sort((a, b) => b.getBoundingClientRect().top - a.getBoundingClientRect().top);
      arrowCandidates[0].classList.add('backtests-pixel-arrow-v2');
    }
  }

  const style = document.createElement('style');
  style.textContent = `
    @media (min-width: 769px) {
      .backtests-pixel-perfect-v2 {
        position: relative !important;
        width: 100% !important;
        height: 50.833333vw !important;
        max-height: 976px !important;
        min-height: 0 !important;
        padding: 0 !important;
        margin: 0 !important;
        overflow: hidden !important;
        background: #0c0b0e !important;
        container-type: inline-size;
      }

      .backtests-pixel-perfect-v2 .backtests-pixel-heading-v2 {
        position: absolute !important;
        top: 6.510417cqw !important;
        left: 19.791667cqw !important;
        width: 51.71875cqw !important;
        height: 4.895833cqw !important;
        margin: 0 !important;
        padding: 0 !important;
        color: #fff !important;
        font-family: Orbitron, sans-serif !important;
        font-size: 3.90625cqw !important;
        font-weight: 700 !important;
        line-height: 1 !important;
        letter-spacing: 0 !important;
        text-align: left !important;
        white-space: nowrap !important;
        z-index: 3 !important;
      }

      .backtests-static-gallery-v2 {
        position: absolute !important;
        inset: 0 !important;
        margin: 0 !important;
        padding: 0 !important;
        overflow: hidden !important;
        pointer-events: none !important;
        z-index: 1 !important;
      }

      .backtests-static-gallery-v2 .backtests-static-image-v2 {
        position: absolute !important;
        display: block !important;
        max-width: none !important;
        height: auto !important;
        margin: 0 !important;
        object-fit: contain !important;
        transform: none !important;
        animation: none !important;
        transition: none !important;
      }

      .backtests-static-gallery-v2 .backtests-static-image-v2--1 {
        top: 13.020833cqw !important;
        left: 11.979167cqw !important;
        width: 17.34375cqw !important;
      }

      .backtests-static-gallery-v2 .backtests-static-image-v2--2 {
        top: 12.239583cqw !important;
        left: 32.447917cqw !important;
        width: 31.354167cqw !important;
      }

      .backtests-static-gallery-v2 .backtests-static-image-v2--3 {
        top: 13.020833cqw !important;
        left: 67.1875cqw !important;
        width: 17.395833cqw !important;
      }

      .backtests-pixel-perfect-v2 .backtests-pixel-arrow-v2 {
        position: absolute !important;
        top: 41.822917cqw !important;
        left: 49.010417cqw !important;
        width: 1.927083cqw !important;
        height: 1.927083cqw !important;
        min-width: 0 !important;
        min-height: 0 !important;
        margin: 0 !important;
        padding: 0 !important;
        transform: none !important;
        z-index: 5 !important;
      }
    }
  `;
  document.head.appendChild(style);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBacktests, { once: true });
  } else {
    initBacktests();
  }
})();
