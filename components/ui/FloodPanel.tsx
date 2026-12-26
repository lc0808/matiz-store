'use client';

import type { CSSProperties, ReactNode } from 'react';
import type { FloodLayer } from '@/hooks/useFlood';
import { getToneStyle } from '@/lib/tone';
import type { Product } from '@/types/product';

type FloodPanelProps = {
  layers: FloodLayer[];
  onSettle: (id: number) => void;
  children: (product: Product, isEntering: boolean) => ReactNode;
};

function getOriginStyle({ origin }: FloodLayer) {
  if (!origin) return {};
  return {
    '--flood-x': `${origin.x}px`,
    '--flood-y': `${origin.y}px`,
    '--flood-radius': `${origin.radius}px`,
  } as CSSProperties;
}

export function FloodPanel({ layers, onSettle, children }: FloodPanelProps) {
  return layers.map((layer, index) => (
    <div
      key={layer.id}
      data-piece
      inert={index < layers.length - 1}
      style={{ ...getToneStyle(layer.product.tone), ...getOriginStyle(layer) }}
      onAnimationEnd={event => {
        if (event.target === event.currentTarget) onSettle(layer.id);
      }}
      className={`bg-tone text-tone-ink absolute inset-0 overflow-hidden ${layer.origin ? 'flood' : ''}`}
    >
      {children(layer.product, layer.origin !== null)}
    </div>
  ));
}
