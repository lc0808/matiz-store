/**
 * Nomeia a transição que abre a página de uma peça, para que só ela se mova
 * entre as duas páginas.
 */
export function getOpenTransition(slug: string) {
  return `open-${slug}`;
}
