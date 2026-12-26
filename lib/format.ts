const CURRENCY = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

/**
 * Formata um valor em reais.
 */
export function formatPrice(value: number) {
  return CURRENCY.format(value);
}

/**
 * Formata a quantidade de peças no singular ou no plural.
 */
export function formatPieces(count: number) {
  return count === 1 ? '1 peça' : `${count} peças`;
}
