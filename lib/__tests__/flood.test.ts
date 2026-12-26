import { describe, expect, it } from 'vitest';
import { getFloodOrigin } from '@/lib/flood';

const PANEL = { left: 100, top: 50, width: 400, height: 300 };

describe('getFloodOrigin', () => {
  it('starts at the center of the trigger, relative to the panel', () => {
    const origin = getFloodOrigin(
      { left: 100, top: 50, width: 40, height: 20 },
      PANEL
    );
    expect(origin).toMatchObject({ x: 20, y: 10 });
  });

  it('reaches the farthest corner of the panel', () => {
    const origin = getFloodOrigin(
      { left: 100, top: 50, width: 0, height: 0 },
      PANEL
    );
    expect(origin.radius).toBe(500);
  });
});
