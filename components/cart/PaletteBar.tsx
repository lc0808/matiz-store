import type { CartItem } from '@/types/cart';

type PaletteBarProps = { items: CartItem[]; className?: string };

export function PaletteBar({ items, className = '' }: PaletteBarProps) {
  return (
    <div aria-hidden='true' className={`flex overflow-hidden ${className}`}>
      {items.map(({ product, size, quantity }) => (
        <span
          key={`${product.slug}-${size}`}
          className='min-w-1 transition-[flex-grow] duration-500 ease-(--ease-out)'
          style={{
            backgroundColor: product.tone.background,
            flexGrow: product.price * quantity,
          }}
        />
      ))}
    </div>
  );
}
