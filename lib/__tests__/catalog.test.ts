import { describe, expect, it } from 'vitest';
import { PRODUCTS } from '@/content/products';
import { filterProducts, pickLook, type CatalogFilters } from '@/lib/catalog';
import { getContrast } from '@/lib/contrast';

const ALL: CatalogFilters = {
  category: null,
  query: '',
  sort: 'tone',
  onlySlugs: null,
};

function getNames(filters: Partial<CatalogFilters>) {
  return filterProducts(PRODUCTS, { ...ALL, ...filters }).map(
    product => product.name
  );
}

describe('filterProducts', () => {
  it('returns the whole catalog in color order without filters', () => {
    expect(getNames({})).toEqual(PRODUCTS.map(product => product.name));
  });

  it('filters by category', () => {
    expect(getNames({ category: 'Camisetas' })).toHaveLength(5);
  });

  it('searches without accents or uppercase', () => {
    expect(getNames({ query: 'AMBAR' })).toEqual(['Bota Âmbar']);
  });

  it('finds pants by the word calça and leaves shoes out', () => {
    const found = filterProducts(PRODUCTS, { ...ALL, query: 'calça' });
    expect(found).toHaveLength(5);
    expect(found.every(product => product.category === 'Calças')).toBe(true);
  });

  it('requires every word of the search', () => {
    expect(getNames({ query: 'camiseta costas' })).toEqual([
      'Camiseta Sem Planos',
    ]);
  });

  it('sorts by price without changing the original list', () => {
    const before = [...PRODUCTS];
    const prices = filterProducts(PRODUCTS, {
      ...ALL,
      sort: 'lowest-price',
    }).map(product => product.price);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
    expect(PRODUCTS).toEqual(before);
  });

  it('keeps only favorites when requested', () => {
    expect(getNames({ onlySlugs: ['bota-ambar'] })).toEqual(['Bota Âmbar']);
    expect(getNames({ onlySlugs: [] })).toEqual([]);
  });
});

describe('pickLook', () => {
  it.each(PRODUCTS.map(product => [product.name, product] as const))(
    'builds a look with one piece per category from %s',
    (_, product) => {
      const look = pickLook(product, PRODUCTS);
      expect(look[0]).toBe(product);
      expect(new Set(look.map(item => item.category)).size).toBe(3);
      expect(look).toHaveLength(3);
    }
  );
});

describe('catalog data', () => {
  it('has unique slugs', () => {
    expect(new Set(PRODUCTS.map(product => product.slug)).size).toBe(
      PRODUCTS.length
    );
  });

  it.each(PRODUCTS.map(product => [product.name, product.tone] as const))(
    'has readable text over the color of %s',
    (_, tone) => {
      expect(getContrast(tone.background, tone.ink)).toBeGreaterThanOrEqual(
        4.5
      );
    }
  );
});
