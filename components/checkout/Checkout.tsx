'use client';

import { useState } from 'react';
import { CartItemRow } from '@/components/cart/CartItemRow';
import { CartTotals } from '@/components/cart/CartTotals';
import { PaletteBar } from '@/components/cart/PaletteBar';
import { CheckoutForm } from '@/components/checkout/CheckoutForm';
import { OrderDone } from '@/components/checkout/OrderDone';
import { PageMessage } from '@/components/ui/PageMessage';
import { CART, CHECKOUT } from '@/content/site';
import { useCart } from '@/hooks/useCart';
import type { CartItem } from '@/types/cart';

export function Checkout() {
  const { items, clear } = useCart();
  const [order, setOrder] = useState<CartItem[] | null>(null);

  function handleConfirm() {
    setOrder(items);
    clear();
    window.scrollTo({ top: 0 });
  }

  if (order) return <OrderDone items={order} />;

  if (items.length === 0) {
    return (
      <PageMessage
        heading={<h1 className='condensed text-product'>{CART.emptyTitle}</h1>}
        text={CART.emptyText}
      />
    );
  }

  return (
    <>
      <PaletteBar items={items} className='h-6' />
      <div className='grid gap-x-20 gap-y-14 px-5 pt-12 pb-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:px-8 lg:pt-16 lg:pb-28'>
        <div>
          <h1 className='condensed text-title'>{CHECKOUT.title}</h1>
          <p className='text-lead mt-4 mb-12 max-w-prose text-pretty'>
            {CHECKOUT.notice}
          </p>
          <CheckoutForm onConfirm={handleConfirm} />
        </div>
        <section aria-labelledby='summary-title' className='lg:pt-2'>
          <h2 id='summary-title' className='text-heading mb-5 font-semibold'>
            {CHECKOUT.summaryTitle}
          </h2>
          <ul className='mb-8 grid gap-6'>
            {items.map(item => (
              <CartItemRow
                key={`${item.product.slug}-${item.size}`}
                {...item}
              />
            ))}
          </ul>
          <CartTotals />
        </section>
      </div>
    </>
  );
}
