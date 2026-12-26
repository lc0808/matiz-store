'use client';

import { useEffect, useId, useState, type FormEvent } from 'react';
import { FavoriteButton } from '@/components/product/FavoriteButton';
import { ActionButton } from '@/components/ui/ActionButton';
import { PRODUCT } from '@/content/site';
import { announce } from '@/hooks/useAnnouncement';
import { useCart } from '@/hooks/useCart';
import { flyToBag } from '@/lib/fly-to-bag';
import type { Product } from '@/types/product';

const CONFIRMATION_TIME = 1800;

export function BuyForm({ product }: { product: Product }) {
  const [size, setSize] = useState<string | null>(null);
  const [hasError, setHasError] = useState(false);
  const [additions, setAdditions] = useState(0);
  const [isConfirming, setIsConfirming] = useState(false);
  const groupName = useId();
  const errorId = useId();
  const { add } = useCart();

  useEffect(() => {
    if (additions === 0) return;
    const timer = setTimeout(() => setIsConfirming(false), CONFIRMATION_TIME);
    return () => clearTimeout(timer);
  }, [additions]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (size === null) {
      setHasError(true);
      event.currentTarget.querySelector('input')?.focus();
      return;
    }
    add(product.slug, size);
    flyToBag(event.currentTarget);
    announce(`${product.name}, tamanho ${size}, foi para a sacola.`);
    setAdditions(count => count + 1);
    setIsConfirming(true);
  }

  function handleSizeChange(next: string) {
    setSize(next);
    setHasError(false);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <fieldset aria-describedby={hasError ? errorId : undefined}>
        <legend className='sr-only'>{PRODUCT.sizeLabel}</legend>
        <div className='flex flex-wrap gap-1.5 lg:gap-1 xl:gap-1.5'>
          {product.sizes.map(option => (
            <label key={option} className='relative cursor-pointer'>
              <input
                type='radio'
                name={groupName}
                value={option}
                checked={size === option}
                onChange={() => handleSizeChange(option)}
                className='peer absolute inset-0 cursor-pointer opacity-0'
              />
              <span className='press peer-checked:bg-tone-ink peer-checked:text-tone grid size-11 place-items-center rounded-full border-[1.5px] border-current font-semibold peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 hover:shadow-[inset_0_0_0_1.5px_currentColor]'>
                {option}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <p
        id={errorId}
        role='alert'
        className='text-small min-h-6 pt-0.5 font-semibold'
      >
        {hasError && PRODUCT.sizeError}
      </p>
      <div className='flex items-center gap-2'>
        <ActionButton type='submit' className='flex-1'>
          {isConfirming ? PRODUCT.added : PRODUCT.addLabel}
        </ActionButton>
        <FavoriteButton
          product={product}
          className='border-[1.5px] border-current'
        />
      </div>
    </form>
  );
}
