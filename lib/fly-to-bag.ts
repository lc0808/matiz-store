const DURATION = 850;
const EASE_SHRINK = 'cubic-bezier(0.32, 0.72, 0, 1)';
const EASE_TRAVEL = 'cubic-bezier(0.77, 0, 0.175, 1)';
const BAG_SELECTOR = '[data-bag]';
const PIECE_SELECTOR = '[data-piece]';
const CUTOUT_SELECTOR = '[data-cutout] img';

/**
 * Leva uma cópia da peça até a sacola. Não faz nada quando a pessoa
 * prefere menos movimento.
 */
export function flyToBag(trigger: Element) {
  const source = trigger
    .closest(PIECE_SELECTOR)
    ?.querySelector<HTMLImageElement>(CUTOUT_SELECTOR);
  const bag = document.querySelector(BAG_SELECTOR);
  const isReduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (!source || !bag || isReduced) return;

  const from = source.getBoundingClientRect();
  const to = bag.getBoundingClientRect();
  const x = to.left + to.width / 2 - (from.left + from.width / 2);
  const y = to.top + to.height / 2 - (from.top + from.height / 2);
  const flight = document.createElement('div');
  const image = document.createElement('img');

  image.src = source.currentSrc;
  image.alt = '';
  Object.assign(image.style, { width: '100%', height: '100%' });
  Object.assign(flight.style, {
    position: 'fixed',
    zIndex: '60',
    pointerEvents: 'none',
    left: `${from.left}px`,
    top: `${from.top}px`,
    width: `${from.width}px`,
    height: `${from.height}px`,
  });
  flight.append(image);
  document.body.append(flight);

  image.animate(
    { scale: [1, 0.08], rotate: ['0deg', '14deg'] },
    { duration: DURATION, easing: EASE_SHRINK }
  );
  image.animate(
    { opacity: [1, 1, 0], offset: [0, 0.85, 1] },
    { duration: DURATION }
  );
  flight
    .animate(
      { translate: ['0 0', `${x}px ${y}px`] },
      { duration: DURATION, easing: EASE_TRAVEL }
    )
    .finished.finally(() => flight.remove());
}
