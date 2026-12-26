'use client';

import Image, { getImageProps } from 'next/image';
import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import { ColorRuler } from '@/components/home/ColorRuler';
import { BuyForm } from '@/components/product/BuyForm';
import { Price } from '@/components/product/Price';
import { HOME } from '@/content/site';
import { announce } from '@/hooks/useAnnouncement';
import { getToneStyle } from '@/lib/tone';
import type { Product } from '@/types/product';

const PHOTO_SIZES = '(min-width: 1024px) 53vw, 100vw';
const PHOTO_QUALITY = 90;

function preloadPhoto({ photo }: Product) {
  const { props } = getImageProps({
    src: photo.src,
    alt: '',
    fill: true,
    sizes: PHOTO_SIZES,
    quality: PHOTO_QUALITY,
  });
  const image = new window.Image();
  image.sizes = props.sizes ?? '';
  image.srcset = props.srcSet ?? '';
}

type ColorStageProps = {
  products: Product[];
  initial: Product;
  header: ReactNode;
  children: ReactNode;
};

export function ColorStage({
  products,
  initial,
  header,
  children,
}: ColorStageProps) {
  const [current, setCurrent] = useState(initial);

  function handleSelect(product: Product) {
    setCurrent(product);
    announce(product.name);
  }

  return (
    <div
      style={getToneStyle(current.tone)}
      className='bg-tone text-tone-ink tone-shift'
    >
      {header}
      <main id='conteudo'>
        <h1 className='sr-only'>{HOME.heading}</h1>
        <section
          aria-label={HOME.rulerLabel}
          className='stage-height grid grid-cols-[minmax(0,1fr)] lg:grid-rows-[minmax(0,1fr)_auto]'
        >
          <div className='order-2 grid min-h-0 lg:order-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]'>
            <div className='relative aspect-square max-h-[46svh] w-full overflow-hidden lg:order-2 lg:aspect-auto lg:max-h-none'>
              <Image
                key={current.slug}
                src={current.photo.src}
                alt={current.photo.alt}
                fill
                priority={current === initial}
                quality={PHOTO_QUALITY}
                sizes={PHOTO_SIZES}
                className={`object-cover ${current === initial ? '' : 'photo-enter'}`}
                style={{ objectPosition: current.photo.focus }}
              />
            </div>
            <div className='flex min-h-0 flex-col justify-end px-5 pt-5 pb-7 lg:px-8 lg:pt-4 lg:pb-8'>
              <h2 className='condensed text-display'>{current.name}</h2>
              <p className='text-lead mt-4 mb-4 max-w-120 text-pretty lg:mt-6 lg:mb-5'>
                {current.description}
              </p>
              <Price product={current} className='text-heading mb-4' />
              <BuyForm key={current.slug} product={current} />
              <Link
                href={`/pecas/${current.slug}`}
                className='link mt-1 inline-flex min-h-11 items-center self-start font-semibold'
              >
                {HOME.detailsLink}
              </Link>
            </div>
          </div>
          <div className='order-1 min-w-0 lg:order-2'>
            <ColorRuler
              products={products}
              current={current}
              onSelect={handleSelect}
              onPreview={preloadPhoto}
            />
          </div>
        </section>
        {children}
      </main>
    </div>
  );
}
