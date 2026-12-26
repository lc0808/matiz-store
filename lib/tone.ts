import type { CSSProperties } from 'react';
import type { Tone } from '@/types/product';

/**
 * Converte a cor de um produto nas variáveis CSS usadas por `bg-tone` e
 * `text-tone-ink`.
 */
export function getToneStyle({ background, ink }: Tone) {
  return { '--tone': background, '--tone-ink': ink } as CSSProperties;
}
