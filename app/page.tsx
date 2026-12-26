import { Catalog } from '@/components/home/Catalog';
import { ColorStage } from '@/components/home/ColorStage';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { INITIAL_PRODUCT, PRODUCTS } from '@/content/products';

export default function HomePage() {
  return (
    <ColorStage
      products={PRODUCTS}
      initial={INITIAL_PRODUCT}
      header={<SiteHeader />}
    >
      <Catalog products={PRODUCTS} />
    </ColorStage>
  );
}
