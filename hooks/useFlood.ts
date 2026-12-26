import { useState } from 'react';
import type { FloodOrigin } from '@/lib/flood';
import type { Product } from '@/types/product';

const MAX_LAYERS = 5;

export type FloodLayer = {
  id: number;
  product: Product;
  origin: FloodOrigin | null;
};

export function useFlood(initial: Product) {
  const [layers, setLayers] = useState<FloodLayer[]>([
    { id: 0, product: initial, origin: null },
  ]);
  const last = layers[layers.length - 1];

  function show(product: Product, origin: FloodOrigin) {
    if (product === last.product) return;
    setLayers([
      ...layers.slice(1 - MAX_LAYERS),
      { id: last.id + 1, product, origin },
    ]);
  }

  function settle(id: number) {
    setLayers(current => current.filter(layer => layer.id >= id));
  }

  return { layers, current: last.product, show, settle };
}
