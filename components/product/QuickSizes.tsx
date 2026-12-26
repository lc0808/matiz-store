'use client';

import { announce } from '@/hooks/useAnnouncement';
import { useCart } from '@/hooks/useCart';
import type { Product } from '@/types/product';

export function QuickSizes({ product }: { product: Product }) {
  const { items, add } = useCart();
  const columns = product.sizes.length === 4 ? 'grid-cols-4' : 'grid-cols-3';

  function handleAdd(size: string) {
    add(product.slug, size);
    announce(`${product.name}, tamanho ${size}, foi para a sacola.`);
  }

  return (
    <ul className={`-mx-2 grid ${columns} sm:flex sm:flex-wrap`}>
      {product.sizes.map(size => {
        const quantity =
          items.find(
            item => item.product.slug === product.slug && item.size === size
          )?.quantity ?? 0;

        return (
          <li key={size} className='sm:p-0.5'>
            <button
              type='button'
              onClick={() => handleAdd(size)}
              aria-label={`Adicionar ${product.name}, tamanho ${size}${quantity > 0 ? `, ${quantity} na sacola` : ''}`}
              className={`h-11 w-full px-2 font-semibold shadow-[inset_0_0_0_0_currentColor] transition-shadow hover:shadow-[inset_0_0_0_2px_currentColor] active:scale-95 sm:min-w-11 ${quantity > 0 ? 'bg-tone-ink text-tone' : ''}`}
            >
              {size}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
