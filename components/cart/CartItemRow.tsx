'use client';

import Link from 'next/link';
import { Cutout } from '@/components/product/Cutout';
import { PRODUCT } from '@/content/site';
import { useCart, useCartDrawer } from '@/hooks/useCart';
import { formatPrice } from '@/lib/format';
import { getToneStyle } from '@/lib/tone';
import type { CartItem } from '@/types/cart';

const STEP_CLASS =
  'press grid size-11 place-items-center rounded-full text-heading leading-none hover:bg-mist';

export function CartItemRow({ product, size, quantity }: CartItem) {
  const { change } = useCart();
  const { closeDrawer } = useCartDrawer();

  return (
    <li
      style={getToneStyle(product.tone)}
      className='grid grid-cols-[5rem_1fr_auto] items-start gap-4'
    >
      <div className='bg-tone relative h-24 w-20 overflow-hidden'>
        <Cutout product={product} sizes='96px' isDecorative />
      </div>
      <div>
        <Link
          href={`/pecas/${product.slug}`}
          onClick={closeDrawer}
          className='font-semibold underline-offset-[0.25em] hover:underline'
        >
          {product.name}
        </Link>
        <p className='text-soft'>
          {PRODUCT.sizeLabel} {size}
        </p>
        <div className='-ml-3 flex items-center tabular-nums'>
          <button
            type='button'
            onClick={() => change(product.slug, size, -1)}
            aria-label={`Diminuir quantidade de ${product.name}, tamanho ${size}`}
            className={STEP_CLASS}
          >
            −
          </button>
          <span className='min-w-6 text-center'>{quantity}</span>
          <button
            type='button'
            onClick={() => change(product.slug, size, 1)}
            aria-label={`Aumentar quantidade de ${product.name}, tamanho ${size}`}
            className={STEP_CLASS}
          >
            +
          </button>
        </div>
      </div>
      <strong className='font-semibold tabular-nums'>
        {formatPrice(product.price * quantity)}
      </strong>
    </li>
  );
}
