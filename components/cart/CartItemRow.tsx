'use client';

import Image from 'next/image';
import Link from 'next/link';
import { PRODUCT } from '@/content/site';
import { useCart, useCartDrawer } from '@/hooks/useCart';
import { formatPrice } from '@/lib/format';
import { getToneStyle } from '@/lib/tone';
import type { CartItem } from '@/types/cart';

const STEP_CLASS =
  'grid size-11 place-items-center text-heading leading-none hover:bg-mist';

export function CartItemRow({ product, size, quantity }: CartItem) {
  const { change } = useCart();
  const { closeDrawer } = useCartDrawer();

  return (
    <li
      style={getToneStyle(product.tone)}
      className='grid grid-cols-[0.75rem_5rem_1fr_auto] items-start gap-4'
    >
      <span aria-hidden='true' className='bg-tone h-full' />
      <Image
        src={product.photo.src}
        alt=''
        width={160}
        height={192}
        sizes='80px'
        className='h-24 w-20 object-cover'
        style={{ objectPosition: product.photo.focus }}
      />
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
