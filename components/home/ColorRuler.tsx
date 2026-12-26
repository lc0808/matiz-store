import { HOME } from '@/content/site';
import { getToneStyle } from '@/lib/tone';
import type { Product } from '@/types/product';

type ColorRulerProps = {
  products: Product[];
  current: Product;
  onSelect: (product: Product) => void;
  onPreview: (product: Product) => void;
};

export function ColorRuler({
  products,
  current,
  onSelect,
  onPreview,
}: ColorRulerProps) {
  return (
    <div
      role='group'
      aria-label={HOME.rulerLabel}
      className='flex h-14 min-w-0 lg:h-20'
    >
      {products.map(product => {
        const isCurrent = product === current;

        return (
          <button
            key={product.slug}
            type='button'
            aria-pressed={isCurrent}
            aria-label={product.name}
            onClick={() => onSelect(product)}
            onPointerEnter={() => onPreview(product)}
            onFocus={() => onPreview(product)}
            style={getToneStyle(product.tone)}
            className={`bg-tone text-tone-ink min-w-0 basis-0 overflow-hidden text-left font-semibold whitespace-nowrap -outline-offset-6 transition-[flex-grow] duration-400 ease-(--ease-out) ${
              isCurrent
                ? 'grow-[2.5] shadow-[inset_0_0.375rem_0_currentColor] lg:grow-[4.2]'
                : 'grow hover:grow-[1.8]'
            }`}
          >
            <span
              aria-hidden='true'
              className={`hidden px-4 transition-opacity duration-200 lg:inline ${isCurrent ? 'opacity-100 delay-200' : 'opacity-0'}`}
            >
              {product.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
