(() => {
  const normalize = (value) => (value || '')
    .replace(/\u00a0/g, ' ')
    .replace(/[‐‑‒–—]/g, '-')
    .replace(/\s+/g, ' ')
    .trim()
    .toUpperCase();

  const install = () => {
    const heading = [...document.querySelectorAll('h1, h2, h3, h4, [role="heading"]')]
      .find((node) => normalize(node.textContent) === 'РЕЗУЛЬТАТЫ БЭК-ТЕСТОВ:');

    if (!heading) return;

    const section = heading.closest('section') || heading.parentElement;
    if (!section || section.dataset.backtestsPixelPerfect === 'true') return;

    section.dataset.backtestsPixelPerfect = 'true';
    section.classList.add('backtests-pixel-perfect');
    heading.classList.add('backtests-pixel-heading');

    const sectionRect = section.getBoundingClientRect();
    const shotImages = [...section.querySelectorAll('img')]
      .filter((image) => {
        const rect = image.getBoundingClientRect();
        const source = `${image.currentSrc || ''} ${image.src || ''} ${image.alt || ''}`;
        return rect.width > 180 && rect.height > 100 && !/arrow|chevron|icon/i.test(source);
      })
      .sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left)
      .slice(0, 3);

    if (shotImages.length) {
      const gallery = document.createElement('div');
      gallery.className = `backtests-pixel-gallery backtests-pixel-gallery--${shotImages.length}`;
      gallery.setAttribute('aria-label', 'Результаты бэк-тестов');
      section.append(gallery);

      shotImages.forEach((image, index) => {
        image.classList.add('backtests-pixel-shot', `backtests-pixel-shot--${index + 1}`);
        image.removeAttribute('width');
        image.removeAttribute('height');
        gallery.append(image);
      });
    }

    const arrowCandidates = [...section.querySelectorAll('a, button, [class*="arrow"], [class*="down"], img, svg')]
      .map((node) => {
        const container = node.closest('a, button') || node;
        return { node: container, rect: container.getBoundingClientRect() };
      })
      .filter(({ rect }) => {
        const centerX = rect.left + rect.width / 2;
        const relativeTop = rect.top - sectionRect.top;
        return rect.width >= 20 && rect.width <= 70
          && rect.height >= 20 && rect.height <= 70
          && relativeTop > sectionRect.height * 0.55
          && Math.abs(centerX - (sectionRect.left + sectionRect.width / 2)) < sectionRect.width * 0.16;
      })
      .sort((a, b) => b.rect.top - a.rect.top);

    if (arrowCandidates[0]) {
      arrowCandidates[0].node.classList.add('backtests-pixel-arrow');
    }
  };

  const style = document.createElement('style');
  style.textContent = `
    @media (min-width: 769px) {
      .backtests-pixel-perfect {
        position: relative !important;
        box-sizing: border-box !important;
        width: 100% !important;
        height: 50.833333cqw !important;
        min-height: 0 !important;
        margin: 0 !important;
        padding: 0 !important;
        overflow: hidden !important;
        container-type: inline-size;
        background: #0c0b0e !important;
      }

      .backtests-pixel-heading {
        position: absolute !important;
        z-index: 3 !important;
        top: 6.510417cqw !important;
        left: 19.791667cqw !important;
        width: 51.71875cqw !important;
        height: 4.895833cqw !important;
        margin: 0 !important;
        padding: 0 !important;
        color: #fff !important;
        font-family: Orbitron, sans-serif !important;
        font-size: 3.90625cqw !important;
        font-style: normal !important;
        font-weight: 700 !important;
        line-height: 1 !important;
        letter-spacing: 0 !important;
        text-align: left !important;
        text-transform: uppercase !important;
        white-space: nowrap !important;
      }

      .backtests-pixel-gallery {
        position: absolute !important;
        z-index: 1 !important;
        inset: 0 !important;
        margin: 0 !important;
        padding: 0 !important;
        overflow: hidden !important;
        pointer-events: none !important;
      }

      .backtests-pixel-shot {
        position: absolute !important;
        display: block !important;
        max-width: none !important;
        height: auto !important;
        margin: 0 !important;
        padding: 0 !important;
        border: 0 !important;
        border-radius: 0 !important;
        box-shadow: none !important;
        object-fit: contain !important;
        opacity: 1 !important;
        transform: none !important;
        animation: none !important;
      }

      .backtests-pixel-shot--1 {
        top: 18.489583cqw !important;
        left: 0 !important;
        width: 23.697917cqw !important;
      }

      .backtests-pixel-shot--2 {
        top: 14.791667cqw !important;
        left: 27.864583cqw !important;
        width: 44.0625cqw !important;
      }

      .backtests-pixel-shot--3 {
        top: 18.489583cqw !important;
        right: 0 !important;
        left: auto !important;
        width: 23.697917cqw !important;
      }

      .backtests-pixel-arrow {
        position: absolute !important;
        z-index: 4 !important;
        top: 41.822917cqw !important;
        left: 49.010417cqw !important;
        width: 1.927083cqw !important;
        height: 1.927083cqw !important;
        min-width: 0 !important;
        min-height: 0 !important;
        margin: 0 !important;
        padding: 0 !important;
        transform: none !important;
      }

      .backtests-pixel-arrow img,
      .backtests-pixel-arrow svg {
        display: block !important;
        width: 100% !important;
        height: 100% !important;
      }
    }
  `;
  document.head.append(style);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', install, { once: true });
  } else {
    install();
  }
})();
