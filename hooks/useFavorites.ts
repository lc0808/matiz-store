import { PRODUCTS } from '@/content/products';
import { useStore } from '@/hooks/useStore';
import { createPersistentStore } from '@/lib/store';

const favoritesStore = createPersistentStore<string[]>(
  'matiz-favorites',
  [],
  value =>
    Array.isArray(value)
      ? PRODUCTS.map(product => product.slug).filter(slug =>
          value.includes(slug)
        )
      : []
);

function toggle(slug: string) {
  const favorites = favoritesStore.get();
  favoritesStore.set(
    favorites.includes(slug)
      ? favorites.filter(item => item !== slug)
      : [...favorites, slug]
  );
}

export function useFavorites() {
  return { favorites: useStore(favoritesStore), toggle };
}
