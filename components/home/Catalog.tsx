'use client';

import { useRef, useState } from 'react';
import { CatalogControls } from '@/components/home/CatalogControls';
import { ProductTile } from '@/components/product/ProductTile';
import { CATALOG } from '@/content/site';
import { useFavorites } from '@/hooks/useFavorites';
import { filterProducts, type SortOption } from '@/lib/catalog';
import { formatPieces } from '@/lib/format';
import { rearrange } from '@/lib/rearrange';
import type { Category, Product } from '@/types/product';

export function Catalog({ products }: { products: Product[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [category, setCategory] = useState<Category | null>(null);
  const [query, setQuery] = useState('');
  const [searchId, setSearchId] = useState(0);
  const [sort, setSort] = useState<SortOption>('tone');
  const [isOnlyFavorites, setIsOnlyFavorites] = useState(false);
  const { favorites } = useFavorites();
  const visible = filterProducts(products, {
    category,
    query,
    sort,
    onlySlugs: isOnlyFavorites ? favorites : null,
  });
  const isWhole = visible.length === products.length && sort === 'tone';

  function change(update: () => void) {
    rearrange(sectionRef.current, update);
  }

  function reset() {
    setSearchId(id => id + 1);
    change(() => {
      setCategory(null);
      setQuery('');
      setIsOnlyFavorites(false);
    });
  }

  return (
    <section
      ref={sectionRef}
      id={CATALOG.id}
      aria-labelledby='catalog-title'
      className='scroll-mt-(--header)'
    >
      <div className='grid gap-7 px-5 pt-20 pb-6 lg:px-8 lg:pt-24 lg:pb-8'>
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
          searchId={searchId}
          sort={sort}
          onCategoryChange={next => change(() => setCategory(next))}
          onFavoritesToggle={() =>
            change(() => setIsOnlyFavorites(value => !value))
          }
          onQueryChange={next => change(() => setQuery(next))}
          onSortChange={next => change(() => setSort(next))}
        />
      </div>
      <p role='status' className='sr-only'>
        {formatPieces(visible.length)}
      </p>
      {visible.length > 0 ? (
        <ul className='grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4'>
          {visible.map((product, index) => (
            <ProductTile
              key={product.slug}
              product={product}
              sizes='(min-width: 1280px) 25vw, (min-width: 768px) 34vw, 50vw'
              className={
                isWhole && index === visible.length - 1
                  ? 'col-span-2 md:col-span-1 xl:col-span-2'
                  : ''
              }
            />
          ))}
        </ul>
      ) : (
        <div className='bg-mist px-5 py-20 lg:px-8'>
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
