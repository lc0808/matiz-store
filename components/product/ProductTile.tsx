import Image from 'next/image';
import Link from 'next/link';
import { FavoriteButton } from '@/components/product/FavoriteButton';
import { Price } from '@/components/product/Price';
import { QuickSizes } from '@/components/product/QuickSizes';
import { getToneStyle } from '@/lib/tone';
import type { Product } from '@/types/product';

type ProductTileProps = { product: Product; sizes: string; className?: string };

export function ProductTile({
  product,
  sizes,
  className = 'flex',
}: ProductTileProps) {
  return (
    <li
      style={getToneStyle(product.tone)}
      className={`bg-tone text-tone-ink group relative flex-col ${className}`}
    >
      <div className='relative aspect-4/5 overflow-hidden'>
        <Image
          src={product.photo.src}
          alt={product.photo.alt}
          fill
          sizes={sizes}
          className='object-cover transition-transform duration-600 ease-(--ease-out) group-hover:scale-104'
          style={{ objectPosition: product.photo.focus }}
        />
      </div>
      <div className='flex flex-1 flex-col gap-2 px-4 pt-4 pb-3 sm:px-5'>
        <div className='flex flex-1 flex-col gap-x-4 xl:flex-row xl:justify-between'>
          <h3 className='font-semibold'>
            <Link
              href={`/pecas/${product.slug}`}
              className='underline-offset-[0.25em] group-hover:underline before:absolute before:inset-x-0 before:top-0 before:aspect-4/5'
            >
              {product.name}
            </Link>
          </h3>
          <Price product={product} />
        </div>
        <QuickSizes product={product} />
      </div>
      <FavoriteButton
        product={product}
        className='bg-tone text-tone-ink absolute top-0 right-0'
      />
    </li>
  );
}
