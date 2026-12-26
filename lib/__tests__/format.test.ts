import { describe, expect, it } from 'vitest';
import { formatPieces, formatPrice } from '@/lib/format';

describe('formatPrice', () => {
  it('formats in reais with cents', () => {
    expect(formatPrice(1250).replace(/\s/g, ' ')).toBe('R$ 1.250,00');
  });
});

describe('formatPieces', () => {
  it.each([
    [0, '0 peças'],
    [1, '1 peça'],
    [2, '2 peças'],
  ])('formats %i as %s', (count, expected) => {
    expect(formatPieces(count)).toBe(expected);
  });
});
