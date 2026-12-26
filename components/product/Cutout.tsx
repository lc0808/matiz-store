import Image from 'next/image';
import { ViewTransition, type CSSProperties } from 'react';
import { getOpenTransition } from '@/lib/transition';
import type { CutoutAnchor, Product } from '@/types/product';

const FRAME_CLASS: Record<CutoutAnchor, string> = {
  floor: 'inset-x-[6%] top-[calc(var(--clear)+12%)] bottom-[10%] items-end',
  bottom:
    'inset-x-[6%] top-[calc(var(--clear)+7%)] bottom-[calc(var(--bleed)*-1)] items-end',
  top: 'inset-x-[6%] -top-6 bottom-[7%] items-start',
  float: 'inset-x-[4%] top-[calc(var(--clear)+7%)] bottom-[8%] items-center',
  cover: '-inset-x-6 -top-6 bottom-[calc(var(--bleed)*-1)] items-center',
};

type CutoutProps = {
  product: Pick<Product, 'slug' | 'cutout' | 'photo'>;
  sizes: string;
  isPriority?: boolean;
  isEager?: boolean;
  isDecorative?: boolean;
  hasMorph?: boolean;
  className?: string;
};

export function Cutout({
  product: { slug, cutout, photo },
  sizes,
  isPriority = false,
  isEager = false,
  isDecorative = false,
  hasMorph = false,
  className = '',
}: CutoutProps) {
  const { src, width, height, anchor } = cutout;
  const isFramed = anchor !== 'cover';

  const piece = (
    <div
      data-cutout
      style={{ '--ratio': width / height } as CSSProperties}
      className={`relative shrink-0 ${isFramed ? 'cutout-contain' : 'cutout-cover'} ${className}`}
    >
      {anchor === 'floor' && (
        <span
          aria-hidden='true'
          className='absolute inset-x-[6%] -bottom-[4%] h-[9%] rounded-[50%] bg-black/40 blur-lg'
        />
      )}
      <Image
        src={src}
        alt={isDecorative ? '' : photo.alt}
        width={width}
        height={height}
        sizes={sizes}
        quality={90}
        priority={isPriority}
        loading={isEager ? 'eager' : undefined}
        draggable={false}
        className={`relative size-full ${anchor === 'float' ? 'hover-float' : ''}`}
      />
    </div>
  );

  return (
    <div
      className={`@container-[size] absolute flex justify-center ${FRAME_CLASS[anchor]}`}
    >
      {hasMorph ? (
        <ViewTransition
          name={`piece-${slug}`}
          share={{ [getOpenTransition(slug)]: 'morph', default: 'none' }}
          default='none'
        >
          {piece}
        </ViewTransition>
      ) : (
        piece
      )}
    </div>
  );
}
