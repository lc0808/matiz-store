import { FOOTER } from '@/content/site';

type ExternalLinkProps = { href: string; children: string };

export function ExternalLink({ href, children }: ExternalLinkProps) {
  return (
    <a
      href={href}
      target='_blank'
      rel='noopener noreferrer'
      className='link inline-flex min-h-11 items-center font-semibold'
    >
      {children}
      <span className='sr-only'>, {FOOTER.externalHint}</span>
    </a>
  );
}
