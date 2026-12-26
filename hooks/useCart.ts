import { PRODUCTS } from '@/content/products';
import { useStore } from '@/hooks/useStore';
import {
  addLine,
  changeQuantity,
  countPieces,
  getShipping,
  parseCartLines,
  resolveItems,
  sumItems,
} from '@/lib/cart';
import { createPersistentStore, createStore } from '@/lib/store';
import type { CartLine } from '@/types/cart';

const cartStore = createPersistentStore<CartLine[]>('matiz-cart', [], value =>
  parseCartLines(value, PRODUCTS)
);
const drawerStore = createStore(false);

function add(slug: string, size: string) {
  cartStore.set(addLine(cartStore.get(), slug, size));
}

function change(slug: string, size: string, delta: number) {
  cartStore.set(changeQuantity(cartStore.get(), slug, size, delta));
}

function clear() {
  cartStore.set([]);
}

export function useCart() {
  const lines = useStore(cartStore);
  const items = resolveItems(lines, PRODUCTS);
  const subtotal = sumItems(items);
  const shipping = getShipping(subtotal);

  return {
    items,
    count: countPieces(lines),
    subtotal,
    shipping,
    total: subtotal + shipping,
    add,
    change,
    clear,
  };
}

function openDrawer() {
  drawerStore.set(true);
}

function closeDrawer() {
  drawerStore.set(false);
}

export function useCartDrawer() {
  return { isOpen: useStore(drawerStore), openDrawer, closeDrawer };
}
