'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, type CSSProperties } from 'react';
import { Cutout } from '@/components/product/Cutout';
import { FavoriteButton } from '@/components/product/FavoriteButton';
import { Price } from '@/components/product/Price';
import { QuickSizes } from '@/components/product/QuickSizes';
import { getToneStyle } from '@/lib/tone';
import { getOpenTransition } from '@/lib/transition';
import type { Product } from '@/types/product';

type ProductTileProps = {
  product: Product;
  sizes: string;
  className?: string;
};

export function ProductTile({
  product,
  sizes,
  className = '',
}: ProductTileProps) {
  const [isPhotoReady, setIsPhotoReady] = useState(false);
  const isCover = product.cutout.anchor === 'cover';

  return (
    <li
      data-piece
      data-photo-ready={isPhotoReady || undefined}
      style={
        {
          ...getToneStyle(product.tone),
          '--tile-name': `tile-${product.slug}`,
        } as CSSProperties
      }
      className={`bg-tone text-tone-ink group relative flex flex-col ${className}`}
    >
      <div className='studio-light relative h-[58vw] overflow-hidden sm:h-[62vw] md:h-[42vw] xl:h-[31vw]'>
        <div
          className={`tile-piece absolute inset-0 ${isCover ? '' : 'tile-piece-fade'}`}
        >
          <Cutout product={product} sizes={sizes} hasMorph />
        </div>
        {!isCover && (
          <Image
            src={product.photo.src}
            alt=''
            fill
            sizes={sizes}
            onLoad={() => setIsPhotoReady(true)}
            className='tile-photo object-cover'
            style={{ objectPosition: product.photo.focus }}
          />
        )}
      </div>
      <div className='relative flex flex-1 flex-col gap-2 px-4 pt-3 pb-3 sm:px-5 sm:pb-4'>
        <div className='flex flex-1 flex-col gap-x-4 xl:flex-row xl:justify-between'>
          <h3 className='font-semibold'>
            <Link
              href={`/pecas/${product.slug}`}
              transitionTypes={[getOpenTransition(product.slug)]}
              className='underline-offset-[0.25em] group-hover:underline'
            >
              {product.name}
              <span className='absolute inset-x-0 bottom-full h-[58vw] sm:h-[62vw] md:h-[42vw] xl:h-[31vw]' />
            </Link>
          </h3>
          <Price product={product} />
        </div>
        <QuickSizes product={product} />
      </div>
      <FavoriteButton
        product={product}
        className={`text-tone-ink group-hover:bg-tone absolute top-2 right-2 ${isCover ? 'bg-tone' : ''}`}
      />
    </li>
  );
}
