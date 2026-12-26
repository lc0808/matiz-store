'use client';

import { useState } from 'react';
import { CatalogControls } from '@/components/home/CatalogControls';
import { ProductTile } from '@/components/product/ProductTile';
import { CATALOG } from '@/content/site';
import { useFavorites } from '@/hooks/useFavorites';
import { filterProducts, type SortOption } from '@/lib/catalog';
import { formatPieces } from '@/lib/format';
import type { Category, Product } from '@/types/product';

export function Catalog({ products }: { products: Product[] }) {
  const [category, setCategory] = useState<Category | null>(null);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortOption>('tone');
  const [isOnlyFavorites, setIsOnlyFavorites] = useState(false);
  const { favorites } = useFavorites();
  const visible = filterProducts(products, {
    category,
    query,
    sort,
    onlySlugs: isOnlyFavorites ? favorites : null,
  });

  function reset() {
    setCategory(null);
    setQuery('');
    setIsOnlyFavorites(false);
  }

  return (
    <section
      id={CATALOG.id}
      aria-labelledby='catalog-title'
      className='bg-paper text-ink'
    >
      <div className='grid gap-7 px-5 pt-16 pb-6 lg:px-8 lg:pt-24 lg:pb-8'>
        <div>
          <h2 id='catalog-title' className='condensed text-title max-w-[13em]'>
            {CATALOG.title}
          </h2>
          <p className='text-soft text-lead mt-4'>{CATALOG.hint}</p>
        </div>
        <CatalogControls
          category={category}
          isOnlyFavorites={isOnlyFavorites}
          favoritesCount={favorites.length}
          query={query}
          sort={sort}
          onCategoryChange={setCategory}
          onFavoritesToggle={() => setIsOnlyFavorites(value => !value)}
          onQueryChange={setQuery}
          onSortChange={setSort}
        />
      </div>
      <p role='status' className='sr-only'>
        {formatPieces(visible.length)}
      </p>
      {visible.length > 0 ? (
        <ul className='grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4'>
          {visible.map(product => (
            <ProductTile
              key={product.slug}
              product={product}
              sizes='(min-width: 1280px) 25vw, (min-width: 768px) 34vw, 50vw'
            />
          ))}
        </ul>
      ) : (
        <div className='bg-mist px-5 py-16 lg:px-8'>
          <p className='text-heading font-semibold'>{CATALOG.emptyTitle}</p>
          <p className='text-soft mt-1'>
            {isOnlyFavorites && favorites.length === 0
              ? CATALOG.emptyFavorites
              : CATALOG.emptyText}
          </p>
          <button
            type='button'
            onClick={reset}
            className='link mt-4 min-h-11 font-semibold'
          >
            {CATALOG.reset}
          </button>
        </div>
      )}
    </section>
  );
}
