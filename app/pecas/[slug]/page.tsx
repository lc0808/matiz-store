import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { BuyForm } from '@/components/product/BuyForm';
import { Cutout } from '@/components/product/Cutout';
import { DisplayWord } from '@/components/product/DisplayWord';
import { Price } from '@/components/product/Price';
import { ProductTile } from '@/components/product/ProductTile';
import { PRODUCTS } from '@/content/products';
import { PRODUCT } from '@/content/site';
import { pickLook } from '@/lib/catalog';
import { formatPrice } from '@/lib/format';
import { getToneStyle } from '@/lib/tone';

type ProductPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map(({ slug }) => ({ slug }));
}

async function resolveProduct(params: ProductPageProps['params']) {
  const { slug } = await params;
  return PRODUCTS.find(product => product.slug === slug) ?? notFound();
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { name, description, photo } = await resolveProduct(params);
  return {
    title: name,
    description,
    openGraph: {
      title: name,
      description,
      images: [{ url: photo.src, alt: photo.alt }],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await resolveProduct(params);
  const look = pickLook(product, PRODUCTS);
  const lookTotal = look.reduce((total, item) => total + item.price, 0);

  return (
    <div style={getToneStyle(product.tone)} className='bg-tone text-tone-ink'>
      <SiteHeader
        tone={product.tone}
        isSolid={product.cutout.anchor === 'cover'}
      />
      <main id='conteudo'>
        <article
          data-piece
          className='lg:grid lg:grid-cols-[minmax(0,1fr)_27rem] xl:grid-cols-[minmax(0,1fr)_31rem]'
        >
          <div className='studio-light piece-stage relative overflow-hidden'>
            {product.cutout.anchor !== 'cover' && (
              <div className='absolute inset-x-0 top-(--header)'>
                <DisplayWord word={product.word} />
              </div>
            )}
            <Cutout
              product={product}
              sizes='(min-width: 1024px) 60vw, 100vw'
              isPriority
              hasMorph
            />
          </div>
          <div className='relative px-5 pt-6 pb-12 lg:row-span-2 lg:px-10 lg:py-0'>
            <div className='lg:sticky lg:top-0 lg:flex lg:h-svh lg:min-h-152 lg:flex-col lg:justify-center lg:pt-(--header)'>
              <h1 className='condensed text-product'>{product.name}</h1>
              <p className='text-lead mt-5 mb-6 text-pretty'>
                {product.description}
              </p>
              <Price product={product} className='text-heading mb-5' />
              <BuyForm product={product} />
              <ul className='mt-7 border-t-[1.5px] border-current/25'>
                {product.details.map(detail => (
                  <li
                    key={detail}
                    className='border-b-[1.5px] border-current/25 py-3'
                  >
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className='photo-bloom relative h-[120vw] overflow-hidden lg:h-[92svh]'>
            <Image
              src={product.photo.src}
              alt={product.photo.alt}
              fill
              quality={90}
              sizes='(min-width: 1024px) 66vw, 100vw'
              className='object-cover'
              style={{ objectPosition: product.photo.focus }}
            />
          </div>
        </article>
        <section
          aria-labelledby='look-title'
          className='pt-20 lg:px-8 lg:pt-32 lg:pb-32'
        >
          <div className='px-5 lg:px-0'>
            <h2 id='look-title' className='condensed text-title'>
              {PRODUCT.lookTitle}
            </h2>
            <p className='text-lead mt-4'>
              {PRODUCT.lookTotal}{' '}
              <strong className='font-semibold'>
                {formatPrice(lookTotal)}
              </strong>
            </p>
          </div>
          <ul className='mt-10 grid grid-cols-2'>
            {look
              .filter(item => item !== product)
              .map(item => (
                <ProductTile key={item.slug} product={item} sizes='50vw' />
              ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
