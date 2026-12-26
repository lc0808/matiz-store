import type { Category, Product } from '@/types/product';

export const SORT_OPTIONS = ['tone', 'lowest-price', 'highest-price'] as const;

export type SortOption = (typeof SORT_OPTIONS)[number];

export type CatalogFilters = {
  category: Category | null;
  query: string;
  sort: SortOption;
  onlySlugs: string[] | null;
};

const SEARCH_TERMS: Record<Category, string> = {
  Calçados: 'sapato tenis',
  Camisetas: 'camiseta blusa',
  Calças: 'calca',
};

function normalize(text: string) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function matchesQuery(product: Product, query: string) {
  const text = [
    product.name,
    product.description,
    ...product.details,
    SEARCH_TERMS[product.category],
  ].join(' ');

  return normalize(query)
    .split(/\s+/)
    .every(word => normalize(text).includes(word));
}

/**
 * Aplica categoria, busca, favoritas e ordenação ao catálogo. A busca ignora
 * acentos e maiúsculas.
 */
export function filterProducts(
  products: Product[],
  { category, query, sort, onlySlugs }: CatalogFilters
) {
  const filtered = products.filter(
    product =>
      (category === null || product.category === category) &&
      (onlySlugs === null || onlySlugs.includes(product.slug)) &&
      matchesQuery(product, query)
  );

  if (sort === 'tone') return filtered;

  const direction = sort === 'lowest-price' ? 1 : -1;
  return filtered.sort((a, b) => (a.price - b.price) * direction);
}

/**
 * Monta um look com a peça e a de tom mais próximo em cada outra categoria. A
 * proximidade é a distância na ordem do catálogo.
 */
export function pickLook(product: Product, products: Product[]) {
  const position = products.indexOf(product);
  const byDistance = products
    .map((item, index) => ({ item, distance: Math.abs(index - position) }))
    .sort((a, b) => a.distance - b.distance)
    .map(({ item }) => item);

  return byDistance.filter(
    (item, index) =>
      byDistance.findIndex(other => other.category === item.category) === index
  );
}
