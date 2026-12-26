'use client';

import { useRef } from 'react';
import { Cutout } from '@/components/product/Cutout';
import { Price } from '@/components/product/Price';
import { QuickSizes } from '@/components/product/QuickSizes';
import { Arrow } from '@/components/ui/Arrow';
import { FloodPanel } from '@/components/ui/FloodPanel';
import { RoundButton } from '@/components/ui/RoundButton';
import { LOOK } from '@/content/site';
import type { FloodLayer } from '@/hooks/useFlood';
import { getFloodOrigin, type FloodOrigin } from '@/lib/flood';
import { getToneStyle } from '@/lib/tone';
import type { Product } from '@/types/product';

type LookPanelProps = {
  options: Product[];
  layers: FloodLayer[];
  onSelect: (product: Product, origin: FloodOrigin) => void;
  onSettle: (id: number) => void;
};

export function LookPanel({
  options,
  layers,
  onSelect,
  onSettle,
}: LookPanelProps) {
  const panelRef = useRef<HTMLLIElement>(null);
  const current = layers[layers.length - 1].product;

  function step(delta: number, trigger: Element) {
    if (!panelRef.current) return;
    const index = options.indexOf(current) + delta;
    onSelect(
      options[(index + options.length) % options.length],
      getFloodOrigin(
        trigger.getBoundingClientRect(),
        panelRef.current.getBoundingClientRect()
      )
    );
  }

  return (
    <li
      ref={panelRef}
      style={getToneStyle(current.tone)}
      className='relative h-88 overflow-hidden md:h-[min(46rem,82svh)]'
    >
      <FloodPanel layers={layers} onSettle={onSettle}>
        {(product, isEntering) => (
          <div className='studio-light grid h-full grid-cols-[1fr_1.1fr] md:flex md:flex-col'>
            <div className='relative order-2 min-h-0 md:order-1 md:flex-1'>
              <Cutout
                product={product}
                sizes='(min-width: 768px) 33vw, 55vw'
                className={isEntering ? 'piece-enter' : ''}
              />
            </div>
            <div className='order-1 flex flex-col justify-end gap-2 py-5 pl-5 md:order-2 md:px-6 md:pt-3'>
              <div className='justify-between gap-4 xl:flex'>
                <h3 className='text-lead font-semibold'>{product.name}</h3>
                <Price product={product} className='text-lead' />
              </div>
              <QuickSizes product={product} />
            </div>
          </div>
        )}
      </FloodPanel>
      <div className='text-tone-ink absolute top-5 left-5 flex gap-2 transition-colors duration-300 md:top-6 md:left-6'>
        <RoundButton
          aria-label={`${LOOK.previous} ${current.category.toLowerCase()}`}
          onClick={event => step(-1, event.currentTarget)}
        >
          <Arrow direction='previous' />
        </RoundButton>
        <RoundButton
          aria-label={`${LOOK.next} ${current.category.toLowerCase()}`}
          onClick={event => step(1, event.currentTarget)}
        >
          <Arrow direction='next' />
        </RoundButton>
      </div>
    </li>
  );
}
