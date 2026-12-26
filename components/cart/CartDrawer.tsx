'use client';

import Link from 'next/link';
import { useEffect, useRef, type MouseEvent } from 'react';
import { CartItemRow } from '@/components/cart/CartItemRow';
import { CartTotals } from '@/components/cart/CartTotals';
import { PaletteBar } from '@/components/cart/PaletteBar';
import { CART } from '@/content/site';
import { useCart, useCartDrawer } from '@/hooks/useCart';

export function CartDrawer() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { items } = useCart();
  const { isOpen, closeDrawer } = useCartDrawer();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open === isOpen) return;
    if (isOpen) dialog.showModal();
    else dialog.close();
  }, [isOpen]);

  function closeOnBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) closeDrawer();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby='cart-title'
      onClose={closeDrawer}
      onClick={closeOnBackdrop}
      className='drawer-enter bg-paper text-ink fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-md'
    >
      <div className='flex min-h-full flex-col'>
        <div className='flex items-center justify-between px-6 py-4'>
          <h2
            id='cart-title'
            className='text-subtitle font-semibold tracking-tighter'
          >
            {CART.title}
          </h2>
          <button
            type='button'
            onClick={closeDrawer}
            className='link min-h-11 font-semibold'
          >
            {CART.close}
          </button>
        </div>

        {items.length === 0 ? (
          <div className='px-6 py-8'>
            <p className='text-heading font-semibold'>{CART.emptyTitle}</p>
            <p className='text-soft mt-1'>{CART.emptyText}</p>
          </div>
        ) : (
          <>
            <PaletteBar items={items} className='h-18' />
            <ul className='grid flex-1 content-start gap-6 py-6 pr-6'>
              {items.map(item => (
                <CartItemRow
                  key={`${item.product.slug}-${item.size}`}
                  {...item}
                />
              ))}
            </ul>
            <div className='bg-paper sticky bottom-0 grid gap-5 px-6 pt-4 pb-6'>
              <CartTotals />
              <Link
                href='/finalizar'
                onClick={closeDrawer}
                className='bg-ink text-paper grid min-h-13 place-items-center font-semibold transition-opacity hover:opacity-85'
              >
                {CART.checkout}
              </Link>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
