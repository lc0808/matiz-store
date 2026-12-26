import { CATALOG, CATEGORIES, SORT_LABELS } from '@/content/site';
import { SORT_OPTIONS, type SortOption } from '@/lib/catalog';
import type { Category } from '@/types/product';

const FILTER_CLASS =
  'press min-h-12 rounded-full px-4 sm:px-5 font-semibold hover:bg-mist aria-pressed:bg-ink aria-pressed:text-paper';
const FIELD_CLASS = 'border-ink h-12 rounded-full border-[1.5px] px-5';

type CatalogControlsProps = {
  category: Category | null;
  isOnlyFavorites: boolean;
  favoritesCount: number;
  searchId: number;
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
  searchId,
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
        className='-mx-2 flex flex-wrap'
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
        <label className='min-w-36 flex-1 sm:max-w-64'>
          <span className='sr-only'>{CATALOG.searchLabel}</span>
          <input
            key={searchId}
            type='search'
            defaultValue=''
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
