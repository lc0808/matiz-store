'use client';

import { useId, useState, type FormEvent } from 'react';
import { FavoriteButton } from '@/components/product/FavoriteButton';
import { ActionButton } from '@/components/ui/ActionButton';
import { PRODUCT } from '@/content/site';
import { announce } from '@/hooks/useAnnouncement';
import { useCart, useCartDrawer } from '@/hooks/useCart';
import type { Product } from '@/types/product';

export function BuyForm({ product }: { product: Product }) {
  const [size, setSize] = useState<string | null>(null);
  const [hasError, setHasError] = useState(false);
  const errorId = useId();
  const { add } = useCart();
  const { openDrawer } = useCartDrawer();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (size === null) {
      setHasError(true);
      event.currentTarget.querySelector('input')?.focus();
      return;
    }
    add(product.slug, size);
    announce(`${product.name}, tamanho ${size}, foi para a sacola.`);
    openDrawer();
  }

  function handleSizeChange(next: string) {
    setSize(next);
    setHasError(false);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <fieldset aria-describedby={hasError ? errorId : undefined}>
        <legend className='text-small mb-2'>{PRODUCT.sizeLabel}</legend>
        <div className='flex flex-wrap gap-1.5'>
          {product.sizes.map(option => (
            <label key={option} className='relative cursor-pointer'>
              <input
                type='radio'
                name='size'
                value={option}
                checked={size === option}
                onChange={() => handleSizeChange(option)}
                className='peer absolute inset-0 cursor-pointer opacity-0'
              />
              <span className='peer-checked:bg-tone-ink peer-checked:text-tone grid h-11 min-w-12 place-items-center border-[1.5px] border-current px-2.5 font-semibold peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 hover:shadow-[inset_0_0_0_1px_currentColor]'>
                {option}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <p id={errorId} role='alert' className='text-small min-h-[1.5em] pt-1'>
        {hasError && PRODUCT.sizeError}
      </p>
      <div className='mt-1.5 flex items-center gap-2'>
        <ActionButton type='submit' className='flex-1 sm:flex-none'>
          {PRODUCT.addLabel}
        </ActionButton>
        <FavoriteButton product={product} />
      </div>
    </form>
  );
}
