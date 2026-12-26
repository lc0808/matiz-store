import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { BuyForm } from '@/components/product/BuyForm';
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
      <SiteHeader />
      <main id='conteudo'>
        <article className='grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]'>
          <div className='photo-height relative aspect-4/5 lg:aspect-auto'>
            <Image
              src={product.photo.src}
              alt={product.photo.alt}
              fill
              priority
              quality={90}
              sizes='(min-width: 1024px) 54vw, 100vw'
              className='object-cover'
              style={{ objectPosition: product.photo.focus }}
            />
          </div>
          <div className='flex flex-col justify-center px-5 pt-6 pb-8 lg:px-12 lg:py-8'>
            <h1 className='condensed text-product'>{product.name}</h1>
            <p className='text-lead my-5 max-w-120 text-pretty lg:my-6'>
              {product.description}
            </p>
            <Price product={product} className='text-heading mb-5' />
            <BuyForm product={product} />
            <ul className='mt-6 flex flex-wrap gap-x-6 gap-y-1'>
              {product.details.map(detail => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </div>
        </article>
        <section
          aria-labelledby='look-title'
          className='pt-16 lg:px-8 lg:pt-20 lg:pb-24'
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
          <ul className='mt-10 grid grid-cols-2 sm:grid-cols-3'>
            {look.map(item => (
              <ProductTile
                key={item.slug}
                product={item}
                sizes='(min-width: 640px) 33vw, 50vw'
                className={item === product ? 'hidden sm:flex' : 'flex'}
              />
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
