import { Catalog } from '@/components/home/Catalog';
import { ColorStage } from '@/components/home/ColorStage';
import { LookBuilder } from '@/components/home/LookBuilder';
import { INITIAL_PRODUCT, PRODUCTS } from '@/content/products';
import { HOME } from '@/content/site';

export default function HomePage() {
  return (
    <main id='conteudo'>
      <h1 className='sr-only'>{HOME.heading}</h1>
      <ColorStage products={PRODUCTS} initial={INITIAL_PRODUCT} />
      <LookBuilder products={PRODUCTS} initial={INITIAL_PRODUCT} />
      <Catalog products={PRODUCTS} />
    </main>
  );
}
