'use client';

import { useEffect, useRef } from 'react';
import { PaletteBar } from '@/components/cart/PaletteBar';
import { PageMessage } from '@/components/ui/PageMessage';
import { CHECKOUT } from '@/content/site';
import type { CartItem } from '@/types/cart';

export function OrderDone({ items }: { items: CartItem[] }) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <>
      <PaletteBar items={items} className='palette-grow h-[42svh]' />
      <PageMessage
        heading={
          <h1
            ref={headingRef}
            tabIndex={-1}
            className='condensed text-product outline-none'
          >
            {CHECKOUT.doneTitle}
          </h1>
        }
        text={CHECKOUT.doneText}
      />
    </>
  );
}
