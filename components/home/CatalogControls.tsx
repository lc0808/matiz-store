import { CATALOG, CATEGORIES, SORT_LABELS } from '@/content/site';
import { SORT_OPTIONS, type SortOption } from '@/lib/catalog';
import type { Category } from '@/types/product';

const FILTER_CLASS =
  'min-h-11 font-semibold text-soft hover:text-ink aria-pressed:text-ink aria-pressed:shadow-[inset_0_-3px_0_currentColor]';
const FIELD_CLASS = 'border-ink h-11 border-[1.5px] px-3';

type CatalogControlsProps = {
  category: Category | null;
  isOnlyFavorites: boolean;
  favoritesCount: number;
  query: string;
  sort: SortOption;
  onCategoryChange: (category: Category | null) => void;
  onFavoritesToggle: () => void;
  onQueryChange: (query: string) => void;
  onSortChange: (sort: SortOption) => void;
};

export function CatalogControls({
  category,
  isOnlyFavorites,
  favoritesCount,
  query,
  sort,
  onCategoryChange,
  onFavoritesToggle,
  onQueryChange,
  onSortChange,
}: CatalogControlsProps) {
  return (
    <div className='flex flex-wrap items-center justify-between gap-x-10 gap-y-4'>
      <div
        role='group'
        aria-label={CATALOG.categoryLabel}
        className='flex flex-wrap gap-x-6'
      >
        {[null, ...CATEGORIES].map(option => (
          <button
            key={option ?? CATALOG.all}
            type='button'
            aria-pressed={category === option}
            onClick={() => onCategoryChange(option)}
            className={FILTER_CLASS}
          >
            {option ?? CATALOG.all}
          </button>
        ))}
        <button
          type='button'
          aria-pressed={isOnlyFavorites}
          onClick={onFavoritesToggle}
          className={FILTER_CLASS}
        >
          {CATALOG.favorites} ({favoritesCount})
        </button>
      </div>
      <div className='flex flex-1 flex-wrap gap-3 sm:justify-end'>
        <label className='min-w-44 flex-1 sm:max-w-64'>
          <span className='sr-only'>{CATALOG.searchLabel}</span>
          <input
            type='search'
            value={query}
            onChange={event => onQueryChange(event.target.value)}
            placeholder={CATALOG.searchPlaceholder}
            className={`${FIELD_CLASS} placeholder:text-soft w-full`}
          />
        </label>
        <label
          className={`${FIELD_CLASS} flex items-center has-focus-visible:outline-3 has-focus-visible:outline-offset-3`}
        >
          <span className='sr-only'>{CATALOG.sortLabel}</span>
          <select
            value={sort}
            onChange={event => {
              const next = SORT_OPTIONS.find(
                option => option === event.target.value
              );
              if (next) onSortChange(next);
            }}
            className='h-full outline-none'
          >
            {SORT_OPTIONS.map(option => (
              <option key={option} value={option}>
                {SORT_LABELS[option]}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}
