'use client';

import { usePathname } from 'next/navigation';
import { PaletteBar } from '@/components/cart/PaletteBar';
import { CART } from '@/content/site';
import { useCart, useCartDrawer } from '@/hooks/useCart';
import { formatPieces, formatPrice } from '@/lib/format';

export function PaletteDock() {
  const { items, count, subtotal } = useCart();
  const { openDrawer } = useCartDrawer();
  const pathname = usePathname();

  if (count === 0 || pathname === '/finalizar') return null;

  return (
    <aside
      data-dock
      aria-label={CART.title}
      className='dock-enter bg-ink text-paper fixed inset-x-0 bottom-0 z-10 flex h-(--dock) items-stretch'
    >
      <PaletteBar items={items} className='my-4 ml-4 flex-1 sm:ml-6' />
      <p className='flex flex-col justify-center px-4 text-right leading-tight sm:px-6'>
        <strong className='font-semibold tabular-nums'>
          {formatPrice(subtotal)}
        </strong>
        <span className='text-small'>{formatPieces(count)}</span>
      </p>
      <button
        type='button'
        onClick={openDrawer}
        className='bg-paper text-ink hover:bg-mist px-5 font-semibold -outline-offset-6 sm:px-8'
      >
        {CART.open}
      </button>
    </aside>
  );
}
