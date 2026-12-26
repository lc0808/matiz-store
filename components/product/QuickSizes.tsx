'use client';

import { announce } from '@/hooks/useAnnouncement';
import { useCart } from '@/hooks/useCart';
import { flyToBag } from '@/lib/fly-to-bag';
import type { Product } from '@/types/product';

export function QuickSizes({ product }: { product: Product }) {
  const { items, add } = useCart();
  const columns = product.sizes.length === 4 ? 'grid-cols-4' : 'grid-cols-3';

  function handleAdd(size: string, trigger: Element) {
    add(product.slug, size);
    flyToBag(trigger);
    announce(`${product.name}, tamanho ${size}, foi para a sacola.`);
  }

  return (
    <ul className={`-mx-2.5 grid ${columns} sm:flex sm:flex-wrap`}>
      {product.sizes.map(size => {
        const quantity =
          items.find(
            item => item.product.slug === product.slug && item.size === size
          )?.quantity ?? 0;

        return (
          <li key={size} className='grid place-items-center'>
            <button
              type='button'
              onClick={event => handleAdd(size, event.currentTarget)}
              aria-label={`Adicionar ${product.name}, tamanho ${size}${quantity > 0 ? `, ${quantity} na sacola` : ''}`}
              className={`press hover:bg-tone-ink hover:text-tone size-11 rounded-full font-semibold ${quantity > 0 ? 'bg-tone-ink text-tone' : ''}`}
            >
              {size}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
