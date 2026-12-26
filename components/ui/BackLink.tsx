import Link from 'next/link';
import { SITE } from '@/content/site';

export function BackLink() {
  return (
    <Link
      href='/'
      className='link inline-flex min-h-11 items-center font-semibold'
    >
      {SITE.backLink}
    </Link>
  );
}
