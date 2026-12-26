import Link from 'next/link';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { PRODUCTS } from '@/content/products';
import { FOOTER, NAV_LINKS, SITE } from '@/content/site';

const LETTER_COLORS = [
  'camiseta-chiclete',
  'bota-ambar',
  'calca-oliva',
  'camiseta-sem-planos',
  'trio-jeans',
].map(slug => PRODUCTS.find(product => product.slug === slug)?.tone.background);

export function SiteFooter() {
  return (
    <footer className='bg-ink text-paper overflow-hidden pt-16 lg:pt-24'>
      <div className='grid gap-x-20 gap-y-6 px-5 lg:grid-cols-2 lg:px-8'>
        <p className='text-lead max-w-prose text-pretty'>{FOOTER.notice}</p>
        <div className='max-w-prose'>
          <p className='text-lead text-pretty'>{FOOTER.prototypeText}</p>
          <ul className='mt-3 flex flex-wrap gap-x-7'>
            {NAV_LINKS.map(link => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className='link inline-flex min-h-11 items-center font-semibold'
                >
                  {link.label}
                </Link>
              </li>
            ))}
            {FOOTER.links.map(link => (
              <li key={link.href}>
                <ExternalLink href={link.href}>{link.label}</ExternalLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p aria-hidden='true' className='wordmark'>
        {[...SITE.name].map((letter, index) => (
          <span
            key={letter + index}
            className='wordmark-letter'
            style={{ color: LETTER_COLORS[index] }}
          >
            {letter}
          </span>
        ))}
      </p>
    </footer>
  );
}
