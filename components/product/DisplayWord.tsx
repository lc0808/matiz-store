import type { CSSProperties } from 'react';
import type { DisplayWord as DisplayWordType } from '@/types/product';

const ACCENTED_CAPITAL = /^[À-Ý]/;

type DisplayWordProps = { word: DisplayWordType; isEntering?: boolean };

export function DisplayWord({ word, isEntering = false }: DisplayWordProps) {
  return (
    <p
      aria-hidden='true'
      data-accented={ACCENTED_CAPITAL.test(word.text) || undefined}
      style={{ '--word-width': word.width } as CSSProperties}
      className={`display-word ${isEntering ? 'word-enter' : ''}`}
    >
      {word.text}
    </p>
  );
}
