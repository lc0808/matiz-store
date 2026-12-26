import type { Product } from '@/types/product';

export type CartLine = { slug: string; size: string; quantity: number };

export type CartItem = { product: Product; size: string; quantity: number };
