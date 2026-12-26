import { describe, expect, it } from 'vitest';
import { PRODUCTS } from '@/content/products';
import {
  addLine,
  changeQuantity,
  countPieces,
  FREE_SHIPPING_FROM,
  getShipping,
  parseCartLines,
  resolveItems,
  SHIPPING_PRICE,
  sumItems,
} from '@/lib/cart';

const [first, second] = PRODUCTS;
const size = first.sizes[0];

describe('addLine', () => {
  it('creates a line for a new product and size', () => {
    expect(addLine([], first.slug, size)).toEqual([
      { slug: first.slug, size, quantity: 1 },
    ]);
  });

  it('increases the quantity when product and size repeat', () => {
    const lines = addLine(addLine([], first.slug, size), first.slug, size);
    expect(lines).toEqual([{ slug: first.slug, size, quantity: 2 }]);
  });

  it('keeps different sizes in separate lines', () => {
    const lines = addLine(
      addLine([], first.slug, size),
      first.slug,
      first.sizes[1]
    );
    expect(lines).toHaveLength(2);
  });
});

describe('changeQuantity', () => {
  it('removes the line that reaches zero', () => {
    const lines = addLine([], first.slug, size);
    expect(changeQuantity(lines, first.slug, size, -1)).toEqual([]);
  });

  it('does not touch other lines', () => {
    const other = { slug: second.slug, size: second.sizes[0], quantity: 3 };
    const lines = [{ slug: first.slug, size, quantity: 1 }, other];
    expect(changeQuantity(lines, first.slug, size, 1)[1]).toEqual(other);
  });
});

describe('totals', () => {
  it('counts pieces and sums prices by quantity', () => {
    const items = resolveItems(
      [
        { slug: first.slug, size, quantity: 2 },
        { slug: second.slug, size: second.sizes[0], quantity: 1 },
      ],
      PRODUCTS
    );
    expect(countPieces(items)).toBe(3);
    expect(sumItems(items)).toBe(first.price * 2 + second.price);
  });

  it('ignores products that left the catalog', () => {
    expect(
      resolveItems([{ slug: 'inexistente', size: 'P', quantity: 1 }], PRODUCTS)
    ).toEqual([]);
  });

  it('charges shipping only below the free shipping value', () => {
    expect(getShipping(0)).toBe(0);
    expect(getShipping(FREE_SHIPPING_FROM - 1)).toBe(SHIPPING_PRICE);
    expect(getShipping(FREE_SHIPPING_FROM)).toBe(0);
  });
});

describe('parseCartLines', () => {
  it('keeps valid lines', () => {
    const lines = [{ slug: first.slug, size, quantity: 2 }];
    expect(parseCartLines(lines, PRODUCTS)).toEqual(lines);
  });

  it.each([
    ['a value that is not a list', { slug: first.slug }],
    ['an unknown product', [{ slug: 'inexistente', size, quantity: 1 }]],
    ['an unknown size', [{ slug: first.slug, size: 'XXG', quantity: 1 }]],
    ['a negative quantity', [{ slug: first.slug, size, quantity: -1 }]],
    ['a fractional quantity', [{ slug: first.slug, size, quantity: 1.5 }]],
    ['null', [null]],
  ])('discards %s', (_, value) => {
    expect(parseCartLines(value, PRODUCTS)).toEqual([]);
  });
});
