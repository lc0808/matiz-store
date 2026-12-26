'use client';

import { useState } from 'react';
import { LookPanel } from '@/components/home/LookPanel';
import { LOOK } from '@/content/site';
import { announce } from '@/hooks/useAnnouncement';
import { useFlood } from '@/hooks/useFlood';
import { pickLook } from '@/lib/catalog';
import type { FloodOrigin } from '@/lib/flood';
import { formatPrice } from '@/lib/format';
import type { Category, Product } from '@/types/product';

const BUTTON_CLASS =
  'press border-ink hover:bg-ink hover:text-paper min-h-12 rounded-full border-[1.5px] px-6 font-semibold';
const CENTER: FloodOrigin = { x: 0, y: 0, radius: 1600 };

type LookBuilderProps = { products: Product[]; initial: Product };

export function LookBuilder({ products, initial }: LookBuilderProps) {
  const [initialLook] = useState(() => pickLook(initial, products));
  const [lead, setLead] = useState<Category>(initial.category);

  function getInitial(category: Category) {
    return (
      initialLook.find(product => product.category === category) ?? initial
    );
  }

  const top = useFlood(getInitial('Camisetas'));
  const bottom = useFlood(getInitial('Calças'));
  const shoes = useFlood(getInitial('Calçados'));
  const panels = [top, bottom, shoes];
  const total = panels.reduce((sum, { current }) => sum + current.price, 0);

  function apply(look: Product[]) {
    panels.forEach(({ current, show }) => {
      const next = look.find(product => product.category === current.category);
      if (next) show(next, CENTER);
    });
    announce(look.map(product => product.name).join(', '));
  }

  function matchTones() {
    const reference = panels.find(({ current }) => current.category === lead);
    if (reference) apply(pickLook(reference.current, products));
  }

  function shuffle() {
    apply(
      panels.map(({ current }) => {
        const options = products.filter(
          product =>
            product.category === current.category && product !== current
        );
        return options[Math.floor(Math.random() * options.length)];
      })
    );
  }

  return (
    <section
      id={LOOK.id}
      aria-labelledby='look-title'
      className='scroll-mt-(--header)'
    >
      <div className='flex flex-wrap items-end justify-between gap-x-12 gap-y-6 px-5 pt-20 pb-8 lg:px-8 lg:pt-24 lg:pb-10'>
        <div>
          <h2 id='look-title' className='condensed text-title'>
            {LOOK.title}
          </h2>
          <p className='text-soft text-lead mt-4 max-w-prose text-pretty'>
            {LOOK.text}
          </p>
        </div>
        <div className='flex flex-wrap items-center gap-2'>
          <button type='button' onClick={matchTones} className={BUTTON_CLASS}>
            {LOOK.match}
          </button>
          <button type='button' onClick={shuffle} className={BUTTON_CLASS}>
            {LOOK.shuffle}
          </button>
        </div>
      </div>
      <ul className='grid md:grid-cols-3'>
        {panels.map(({ layers, current, show, settle }) => (
          <LookPanel
            key={current.category}
            options={products.filter(
              product => product.category === current.category
            )}
            layers={layers}
            onSelect={(product, origin) => {
              setLead(product.category);
              show(product, origin);
              announce(product.name);
            }}
            onSettle={settle}
          />
        ))}
      </ul>
      <p className='text-lead px-5 pt-5 text-right tabular-nums lg:px-8'>
        {LOOK.total}{' '}
        <strong className='text-heading font-semibold'>
          {formatPrice(total)}
        </strong>
      </p>
    </section>
  );
}
