import Link from 'next/link';
import { CartButton } from '@/components/cart/CartButton';
import { CATALOG, SITE } from '@/content/site';

export function SiteHeader() {
  return (
    <header className='flex h-(--header) items-center gap-6 px-5 lg:gap-8 lg:px-8'>
      <Link
        href='/'
        className='text-brand mr-auto inline-flex min-h-11 items-center font-bold tracking-tighter'
      >
        {SITE.name}
      </Link>
      <nav aria-label='Principal' className='hidden sm:block'>
        <Link
          href={`/#${CATALOG.id}`}
          className='inline-flex min-h-11 items-center font-semibold underline-offset-[0.3em] hover:underline'
        >
          {SITE.catalogLink}
        </Link>
      </nav>
      <CartButton />
    </header>
  );
}
