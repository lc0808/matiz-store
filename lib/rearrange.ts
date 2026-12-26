import { flushSync } from 'react-dom';

const ACTIVE_CLASS = 'rearranging';

let lastTransition: ViewTransition | null = null;

/**
 * Aplica uma mudança na lista e desliza cada peça até a nova posição. Uma nova
 * chamada interrompe a animação em andamento, sem perder a mudança.
 */
export function rearrange(container: Element | null, update: () => void) {
  const isReduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (!container || isReduced || !('startViewTransition' in document)) {
    update();
    return;
  }

  container.classList.add(ACTIVE_CLASS);
  const transition = document.startViewTransition(() => flushSync(update));
  lastTransition = transition;

  transition.ready.catch(() => undefined);
  transition.finished.finally(() => {
    if (lastTransition === transition) container.classList.remove(ACTIVE_CLASS);
  });
}
