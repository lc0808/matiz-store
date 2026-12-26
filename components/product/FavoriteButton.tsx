'use client';

import { useFavorites } from '@/hooks/useFavorites';
import type { Product } from '@/types/product';

type FavoriteButtonProps = {
  product: Pick<Product, 'slug' | 'name'>;
  className?: string;
};

export function FavoriteButton({
  product,
  className = '',
}: FavoriteButtonProps) {
  const { favorites, toggle } = useFavorites();
  const isFavorite = favorites.includes(product.slug);

  return (
    <button
      type='button'
      aria-pressed={isFavorite}
      aria-label={`Favoritar ${product.name}`}
      onClick={() => toggle(product.slug)}
      className={`press grid size-13 shrink-0 place-items-center rounded-full ${className}`}
    >
      <svg
        viewBox='0 0 24 24'
        aria-hidden='true'
        className={`size-6 stroke-current stroke-[1.8] ${isFavorite ? 'heart-pop fill-current' : 'fill-none'}`}
      >
        <path d='M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z' />
      </svg>
    </button>
  );
}
