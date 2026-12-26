import Link from 'next/link';
import { BuyForm } from '@/components/product/BuyForm';
import { Cutout } from '@/components/product/Cutout';
import { DisplayWord } from '@/components/product/DisplayWord';
import { Price } from '@/components/product/Price';
import { HOME } from '@/content/site';
import type { Product } from '@/types/product';

type StageSceneProps = {
  product: Product;
  isEntering: boolean;
  isInitial: boolean;
};

export function StageScene({
  product,
  isEntering,
  isInitial,
}: StageSceneProps) {
  return (
    <div className='studio-light flex h-full flex-col pt-(--header) lg:block'>
      <div
        data-depth='-10'
        className='absolute inset-x-0 top-(--header) lg:-mt-2'
      >
        <DisplayWord word={product.word} isEntering={isEntering} />
      </div>
      <div className='relative -mt-(--header) min-h-0 flex-1 [--clear:var(--header)] lg:absolute lg:inset-x-[27%] lg:inset-y-0 lg:mt-0 lg:[--bleed:1.5rem] xl:inset-x-[23%]'>
        <div data-depth='18' className='absolute inset-0'>
          <Cutout
            product={product}
            sizes='(min-width: 1024px) 54vw, 100vw'
            isPriority={isInitial}
            isEager
            className={isEntering ? 'piece-enter' : ''}
          />
        </div>
      </div>
      <div
        className={`relative grid gap-4 px-5 pt-3 pb-5 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-0 lg:grid-cols-2 lg:items-end lg:px-8 lg:pb-8 lg:*:pointer-events-auto ${isEntering ? 'info-enter' : ''}`}
      >
        <div className='flex items-baseline justify-between gap-4 lg:block lg:w-58 xl:w-68'>
          <h2 className='condensed text-subtitle'>{product.name}</h2>
          <p className='stage-description mt-3 mb-4 text-pretty'>
            {product.description}
          </p>
          <Price product={product} className='text-heading shrink-0 lg:mt-2' />
          <Link
            href={`/pecas/${product.slug}`}
            className='link mt-1 hidden min-h-11 items-center font-semibold lg:inline-flex'
          >
            {HOME.detailsLink}
          </Link>
        </div>
        <div className='lg:w-72 lg:justify-self-end xl:w-76'>
          <BuyForm product={product} />
        </div>
      </div>
    </div>
  );
}
