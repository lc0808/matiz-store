'use client';

import { getImageProps } from 'next/image';
import { useRef, type TouchEvent } from 'react';
import { ColorRuler } from '@/components/home/ColorRuler';
import { StageScene } from '@/components/home/StageScene';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { Arrow } from '@/components/ui/Arrow';
import { FloodPanel } from '@/components/ui/FloodPanel';
import { RoundButton } from '@/components/ui/RoundButton';
import { HOME } from '@/content/site';
import { announce } from '@/hooks/useAnnouncement';
import { useFlood } from '@/hooks/useFlood';
import { usePointerDepth } from '@/hooks/usePointerDepth';
import { getFloodOrigin } from '@/lib/flood';
import { getToneStyle } from '@/lib/tone';
import type { Product } from '@/types/product';

const SWIPE_DISTANCE = 48;

function preloadCutout({ cutout }: Product) {
  const { props } = getImageProps({
    src: cutout.src,
    alt: '',
    width: cutout.width,
    height: cutout.height,
    sizes: '(min-width: 1024px) 54vw, 100vw',
    quality: 90,
  });
  const image = new window.Image();
  image.sizes = props.sizes ?? '';
  image.srcset = props.srcSet ?? '';
}

type ColorStageProps = { products: Product[]; initial: Product };

export function ColorStage({ products, initial }: ColorStageProps) {
  const stageRef = useRef<HTMLElement>(null);
  const touchRef = useRef({ x: 0, y: 0 });
  const { layers, current, show, settle } = useFlood(initial);
  usePointerDepth(stageRef);

  function select(
    product: Product,
    trigger: Pick<Element, 'getBoundingClientRect'>
  ) {
    if (!stageRef.current) return;
    show(
      product,
      getFloodOrigin(
        trigger.getBoundingClientRect(),
        stageRef.current.getBoundingClientRect()
      )
    );
    announce(product.name);
  }

  function getNeighbor(step: number) {
    const index = products.indexOf(current) + step;
    return products[(index + products.length) % products.length];
  }

  function handleTouchStart({ touches }: TouchEvent) {
    const touch = touches[0];
    touchRef.current = { x: touch.clientX, y: touch.clientY };
  }

  function handleTouchEnd({ changedTouches }: TouchEvent) {
    const touch = changedTouches[0];
    const x = touch.clientX - touchRef.current.x;
    const y = touch.clientY - touchRef.current.y;
    if (Math.abs(x) < SWIPE_DISTANCE || Math.abs(x) < Math.abs(y) * 1.5) return;

    select(getNeighbor(x < 0 ? 1 : -1), {
      getBoundingClientRect: () =>
        new DOMRect(x < 0 ? window.innerWidth : 0, touch.clientY),
    });
  }

  return (
    <>
      <SiteHeader
        tone={current.tone}
        hasPaperBelow
        isSolid={current.cutout.anchor === 'cover'}
      />
      <section
        ref={stageRef}
        aria-label={HOME.rulerLabel}
        style={getToneStyle(current.tone)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className='relative h-svh min-h-152 touch-pan-y overflow-hidden select-none'
      >
        <div className='absolute inset-x-0 top-0 bottom-(--ruler)'>
          <FloodPanel layers={layers} onSettle={settle}>
            {(product, isEntering) => (
              <StageScene
                product={product}
                isEntering={isEntering}
                isInitial={product === initial && !isEntering}
              />
            )}
          </FloodPanel>
        </div>
        <div className='text-tone-ink pointer-events-none absolute inset-x-8 top-[46%] hidden justify-between transition-colors duration-300 *:pointer-events-auto lg:flex'>
          <RoundButton
            aria-label={HOME.previous}
            onPointerEnter={() => preloadCutout(getNeighbor(-1))}
            onClick={event => select(getNeighbor(-1), event.currentTarget)}
          >
            <Arrow direction='previous' />
          </RoundButton>
          <RoundButton
            aria-label={HOME.next}
            onPointerEnter={() => preloadCutout(getNeighbor(1))}
            onClick={event => select(getNeighbor(1), event.currentTarget)}
          >
            <Arrow direction='next' />
          </RoundButton>
        </div>
        <ColorRuler
          products={products}
          current={current}
          onSelect={select}
          onPreview={preloadCutout}
        />
      </section>
    </>
  );
}
