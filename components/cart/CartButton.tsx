'use client';

import { PaletteBar } from '@/components/cart/PaletteBar';
import { CART } from '@/content/site';
import { useCart, useCartDrawer } from '@/hooks/useCart';
import { formatPieces } from '@/lib/format';

export function CartButton() {
  const { items, count } = useCart();
  const { openDrawer } = useCartDrawer();

  return (
    <button
      type='button'
      data-bag
      onClick={openDrawer}
      className='press bg-tone-ink text-tone flex h-11 items-center gap-3 rounded-full pr-5 pl-5 font-semibold transition-colors duration-300'
    >
      {CART.button}
      <span key={count} aria-hidden='true' className='bag-count tabular-nums'>
        {count}
      </span>
      <span className='sr-only'>{formatPieces(count)}</span>
      {count > 0 && (
        <PaletteBar
          items={items}
          className='bg-tone ring-tone h-4 w-12 rounded-full ring-2'
        />
      )}
    </button>
  );
}
