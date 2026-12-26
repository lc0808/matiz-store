'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { CartButton } from '@/components/cart/CartButton';
import { NAV_LINKS, SITE } from '@/content/site';
import { getToneStyle } from '@/lib/tone';
import type { Tone } from '@/types/product';

const PAPER_STYLE = getToneStyle({
  background: 'var(--paper)',
  ink: 'var(--ink)',
});

type Surface = 'clear' | 'toned' | 'paper';

const SURFACE_CLASS: Record<Surface, string> = {
  clear: 'bg-transparent',
  toned: 'bg-tone',
  paper: 'bg-tone',
};

type SiteHeaderProps = {
  tone?: Tone;
  hasPaperBelow?: boolean;
  isSolid?: boolean;
};

export function SiteHeader({
  tone,
  hasPaperBelow = false,
  isSolid = false,
}: SiteHeaderProps) {
  const isToned = tone !== undefined;
  const [surface, setSurface] = useState<Surface>(isToned ? 'clear' : 'paper');

  useEffect(() => {
    if (!isToned) return;

    function update() {
      const isPastStage =
        hasPaperBelow && window.scrollY > window.innerHeight * 0.85;
      const isAtTop = window.scrollY < 8;
      setSurface(isPastStage ? 'paper' : isAtTop ? 'clear' : 'toned');
    }

    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [isToned, hasPaperBelow]);

  return (
    <header
      style={tone && surface !== 'paper' ? getToneStyle(tone) : PAPER_STYLE}
      className={`site-header text-tone-ink inset-x-0 top-0 z-40 flex h-(--header) items-center gap-6 px-5 transition-colors duration-300 lg:gap-8 lg:px-8 ${SURFACE_CLASS[surface === 'clear' && isSolid ? 'toned' : surface]} ${isToned ? 'fixed' : 'sticky'}`}
    >
      <Link
        href='/'
        className='text-brand mr-auto inline-flex min-h-11 items-center font-bold tracking-tighter'
      >
        {SITE.name}
      </Link>
      <nav aria-label='Principal' className='hidden gap-8 lg:flex'>
        {NAV_LINKS.map(link => (
          <Link
            key={link.href}
            href={link.href}
            className='nav-link inline-flex min-h-11 items-center font-semibold'
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <CartButton />
    </header>
  );
}
