'use client';

import { CART } from '@/content/site';
import { useCart, useCartDrawer } from '@/hooks/useCart';
import { formatPieces } from '@/lib/format';

export function CartButton() {
  const { count } = useCart();
  const { openDrawer } = useCartDrawer();

  return (
    <button
      type='button'
      onClick={openDrawer}
      className='min-h-11 font-semibold underline-offset-[0.3em] hover:underline'
    >
      {CART.button} (<span aria-hidden='true'>{count}</span>
      <span className='sr-only'>{formatPieces(count)}</span>)
    </button>
  );
}
