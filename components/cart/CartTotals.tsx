'use client';

import { CART } from '@/content/site';
import { useCart } from '@/hooks/useCart';
import { FREE_SHIPPING_FROM } from '@/lib/cart';
import { formatPrice } from '@/lib/format';

export function CartTotals() {
  const { subtotal, shipping, total } = useCart();
  const missing = FREE_SHIPPING_FROM - subtotal;

  return (
    <div className='grid gap-3 tabular-nums'>
      {missing > 0 && (
        <p className='text-soft'>
          Faltam {formatPrice(missing)} para o frete grátis.
        </p>
      )}
      <dl className='grid grid-cols-[1fr_auto] gap-y-1'>
        <dt>{CART.subtotal}</dt>
        <dd className='text-right'>{formatPrice(subtotal)}</dd>
        <dt>{CART.shipping}</dt>
        <dd className='text-right'>
          {shipping === 0 ? CART.freeShipping : formatPrice(shipping)}
        </dd>
        <dt className='text-heading font-semibold'>{CART.total}</dt>
        <dd className='text-heading text-right font-semibold'>
          {formatPrice(total)}
        </dd>
      </dl>
    </div>
  );
}
