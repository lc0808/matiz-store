import { useEffect, type RefObject } from 'react';

const EASE = 0.09;
const REST = 0.001;

export function usePointerDepth(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = ref.current;
    const canMove = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
    ).matches;
    if (!element || !canMove) return;

    const stage = element;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;

    function draw() {
      current.x += (target.x - current.x) * EASE;
      current.y += (target.y - current.y) * EASE;
      stage.querySelectorAll<HTMLElement>('[data-depth]').forEach(item => {
        const depth = Number(item.dataset.depth);
        item.style.transform = `translate3d(${current.x * depth}px, ${current.y * depth}px, 0)`;
      });
      const isResting =
        Math.abs(target.x - current.x) + Math.abs(target.y - current.y) < REST;
      frame = isResting ? 0 : requestAnimationFrame(draw);
    }

    function start() {
      if (frame === 0) frame = requestAnimationFrame(draw);
    }

    function follow(event: PointerEvent) {
      const box = stage.getBoundingClientRect();
      target.x = ((event.clientX - box.left) / box.width - 0.5) * 2;
      target.y = ((event.clientY - box.top) / box.height - 0.5) * 2;
      start();
    }

    function release() {
      target.x = 0;
      target.y = 0;
      start();
    }

    stage.addEventListener('pointermove', follow);
    stage.addEventListener('pointerleave', release);
    return () => {
      cancelAnimationFrame(frame);
      stage.removeEventListener('pointermove', follow);
      stage.removeEventListener('pointerleave', release);
    };
  }, [ref]);
}
