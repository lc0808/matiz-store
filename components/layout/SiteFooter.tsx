import { ExternalLink } from '@/components/ui/ExternalLink';
import { FOOTER, SITE } from '@/content/site';

export function SiteFooter() {
  return (
    <footer className='bg-ink text-paper grid gap-8 px-5 py-14 lg:grid-cols-[1fr_1fr] lg:px-8 lg:py-20'>
      <p className='text-title font-bold tracking-tighter'>{SITE.name}</p>
      <div className='grid max-w-prose gap-4'>
        <p className='text-pretty'>{FOOTER.notice}</p>
        <p className='text-pretty'>{FOOTER.prototypeText}</p>
        <ul className='flex flex-wrap gap-x-7'>
          {FOOTER.links.map(link => (
            <li key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
