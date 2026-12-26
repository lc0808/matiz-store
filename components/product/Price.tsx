import { formatPrice } from '@/lib/format';
import type { Product } from '@/types/product';

type PriceProps = {
  product: Pick<Product, 'price' | 'originalPrice'>;
  className?: string;
};

export function Price({ product, className = '' }: PriceProps) {
  return (
    <p className={`tabular-nums ${className}`}>
      {product.originalPrice !== undefined && (
        <>
          <span className='sr-only'>De </span>
          <s className='mr-2 text-[0.8em] opacity-85'>
            {formatPrice(product.originalPrice)}
          </s>
          <span className='sr-only'> por </span>
        </>
      )}
      <strong className='font-semibold'>{formatPrice(product.price)}</strong>
    </p>
  );
}
