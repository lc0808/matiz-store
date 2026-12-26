import type { CartItem, CartLine } from '@/types/cart';
import type { Product } from '@/types/product';

export const FREE_SHIPPING_FROM = 300;
export const SHIPPING_PRICE = 25;

function isSameLine(line: CartLine, slug: string, size: string) {
  return line.slug === slug && line.size === size;
}

/**
 * Adiciona uma unidade da peça no tamanho informado.
 */
export function addLine(lines: CartLine[], slug: string, size: string) {
  if (!lines.some(line => isSameLine(line, slug, size))) {
    return [...lines, { slug, size, quantity: 1 }];
  }
  return changeQuantity(lines, slug, size, 1);
}

/**
 * Soma `delta` à quantidade de uma linha e remove a linha que chegar a zero.
 */
export function changeQuantity(
  lines: CartLine[],
  slug: string,
  size: string,
  delta: number
) {
  return lines
    .map(line =>
      isSameLine(line, slug, size)
        ? { ...line, quantity: line.quantity + delta }
        : line
    )
    .filter(line => line.quantity > 0);
}

/**
 * Troca o slug de cada linha pelo produto correspondente do catálogo.
 */
export function resolveItems(
  lines: CartLine[],
  products: Product[]
): CartItem[] {
  return lines.flatMap(({ slug, size, quantity }) => {
    const product = products.find(item => item.slug === slug);
    return product ? [{ product, size, quantity }] : [];
  });
}

/**
 * Conta as unidades da sacola.
 */
export function countPieces(lines: { quantity: number }[]) {
  return lines.reduce((total, line) => total + line.quantity, 0);
}

/**
 * Soma o preço das peças, sem o frete.
 */
export function sumItems(items: CartItem[]) {
  return items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );
}

/**
 * Calcula o frete a partir do valor das peças.
 */
export function getShipping(subtotal: number) {
  return subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_PRICE;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

/**
 * Lê uma sacola salva e descarta linhas inválidas ou de peças que não existem
 * mais no catálogo.
 */
export function parseCartLines(
  value: unknown,
  products: Product[]
): CartLine[] {
  if (!Array.isArray(value)) return [];

  return value.flatMap(line => {
    if (!isRecord(line)) return [];
    const { slug, size, quantity } = line;
    const product = products.find(item => item.slug === slug);
    const isValid =
      product !== undefined &&
      typeof size === 'string' &&
      product.sizes.includes(size) &&
      typeof quantity === 'number' &&
      Number.isInteger(quantity) &&
      quantity > 0;

    return isValid ? [{ slug: product.slug, size, quantity }] : [];
  });
}
