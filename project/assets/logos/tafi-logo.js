/**
 * Tafi — Logo component library
 *
 * Renders Tafi wordmark and symbol from inline SVG so they can be placed
 * anywhere without fetch/img tags and with full color control.
 *
 * Usage (declarative — drop in HTML):
 *   <span data-tafi-logo="wordmark" data-color="rosa" data-star="dark"></span>
 *   <span data-tafi-logo="symbol"   data-color="rosa" data-star="white"></span>
 *
 * Or programmatically:
 *   document.getElementById('x').innerHTML = TafiLogo.wordmark({ color: '#FF80B2', star: '#1B1819' });
 *
 * Attributes:
 *   data-tafi-logo  "wordmark" | "symbol"
 *   data-color      named: rosa | dark | white  |  or any hex
 *   data-star       color of the star glyph — named or hex (defaults to contrast)
 *   data-width      optional px width (defaults: wordmark=120, symbol=48)
 */

(function () {
  const NAMED = {
    rosa:  '#FF80B2',
    dark:  '#1B1819',
    white: '#FFFFFF',
    lime:  '#BAF15B',
    pink9: '#660F32',
  };
  const resolve = (c) => (c && NAMED[c]) || c || '#FF80B2';

  // Symbol = isotipo t + star, drawn from the SVG master
  const symbol = ({ color = '#FF80B2', star, width = 48 } = {}) => {
    const fill = resolve(color);
    const starFill = resolve(star || (fill.toLowerCase() === '#ffffff' ? '#1B1819' : '#FFFFFF'));
    return `<svg viewBox="0 0 48 42" width="${width}" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Tafi">
      <path fill="${fill}" d="M 24.718 38.219 L 23.253 32.839 C 22.994 31.887 22.012 31.325 21.061 31.583 C 20.29 31.793 19.305 31.927 18.55 31.927 C 16.679 31.927 15.73 30.758 15.73 28.45 L 15.73 17.425 L 21.8 17.425 C 22.782 17.425 23.582 16.617 23.582 15.625 L 23.582 10.323 C 23.582 9.332 22.782 8.524 21.8 8.524 L 15.793 8.524 L 15.793 2.027 C 15.793 1.451 15.549 0.9 15.124 0.517 C 14.699 0.133 14.13 -0.052 13.564 0.013 L 11.314 0.265 C 7.99 0.638 5.483 3.466 5.483 6.843 L 5.483 8.523 L 1.782 8.523 C 0.8 8.523 0 9.331 0 10.322 L 0 15.624 C 0 16.616 0.8 17.424 1.782 17.424 L 5.483 17.424 L 5.483 28.449 C 5.483 33.077 6.627 36.527 8.885 38.701 C 10.798 40.545 13.506 41.476 16.949 41.476 C 17.26 41.476 17.578 41.468 17.901 41.453 C 20.08 41.341 21.721 41.036 23.566 40.402 C 24.463 40.094 24.969 39.134 24.719 38.218 Z"/>
      <g transform="translate(24.783 22.197)"><path fill="${starFill}" d="M 10.211 0.627 L 12.454 5.217 L 17.47 5.953 C 18.383 6.087 18.748 7.22 18.088 7.869 L 14.457 11.441 L 15.314 16.486 C 15.47 17.405 14.515 18.105 13.699 17.671 L 9.212 15.289 L 4.725 17.671 C 3.909 18.105 2.955 17.405 3.111 16.486 L 3.968 11.441 L 0.337 7.869 C -0.323 7.219 0.041 6.086 0.954 5.953 L 5.971 5.217 L 8.214 0.627 C 8.622 -0.209 9.802 -0.209 10.21 0.627 Z"/></g>
    </svg>`;
  };

  // Wordmark = full "tafi" word; we map color to the correct source file
  // We ship three canonical combos as inline SVG references. Assets live in assets/logos/
  const wordmark = ({ color = 'rosa', star, width = 120 } = {}) => {
    // Pick pre-made file; fall back to rosa
    let src;
    const c = (color || '').toLowerCase();
    if (c === 'rosa' || resolve(c) === '#FF80B2')       src = 'assets/logos/wordmark-rosa-dark.svg';
    else if (c === 'dark' || resolve(c) === '#1B1819')  src = 'assets/logos/wordmark-dark-rosa.svg';
    else if (c === 'white' || resolve(c) === '#FFFFFF') src = 'assets/logos/wordmark-white-rosa.svg';
    else src = 'assets/logos/wordmark-rosa-dark.svg';
    // If caller wants rosa-on-dark (star white) use the specific variant
    if (c === 'rosa' && (star === 'white' || resolve(star) === '#FFFFFF'))
      src = 'assets/logos/wordmark-rosa-white.svg';
    if (c === 'dark' && (star === 'lime' || resolve(star) === '#BAF15B'))
      src = 'assets/logos/wordmark-dark-lime.svg';
    return `<img src="${src}" alt="Tafi" style="width:${width}px;height:auto;display:block" />`;
  };

  // Declarative hydration
  function hydrate(root = document) {
    root.querySelectorAll('[data-tafi-logo]').forEach(el => {
      const kind = el.getAttribute('data-tafi-logo');
      const opts = {
        color: el.getAttribute('data-color') || undefined,
        star:  el.getAttribute('data-star')  || undefined,
        width: parseInt(el.getAttribute('data-width'), 10) || undefined,
      };
      if (kind === 'symbol')   el.innerHTML = symbol(opts);
      if (kind === 'wordmark') el.innerHTML = wordmark(opts);
    });
  }

  window.TafiLogo = { symbol, wordmark, hydrate };

  // Auto-hydrate on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => hydrate());
  } else {
    hydrate();
  }
})();
