export type FloodOrigin = { x: number; y: number; radius: number };

type Box = { left: number; top: number; width: number; height: number };

/**
 * Calcula de onde a cor se espalha: o centro do elemento tocado, em relação ao
 * painel, e o raio que cobre o painel inteiro.
 */
export function getFloodOrigin(trigger: Box, panel: Box): FloodOrigin {
  const x = trigger.left + trigger.width / 2 - panel.left;
  const y = trigger.top + trigger.height / 2 - panel.top;

  return {
    x,
    y,
    radius: Math.ceil(
      Math.hypot(Math.max(x, panel.width - x), Math.max(y, panel.height - y))
    ),
  };
}
