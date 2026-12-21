/** Every paint and sticker fits in the Paint Shop, above the Done button (src/systems/shopGrid.ts). */
import { describe, expect, it } from 'vitest';
import { DECALS, PAINTS } from '../src/data/cosmetics';
import { EARNABLE } from '../src/systems/milestones';
import { BIG_TILES, ROWS, SMALL_TILES, TINY_TILES, gridFor } from '../src/systems/shopGrid';

describe('the Paint Shop', () => {
  const tabs = {
    paints: PAINTS.filter((p) => !p.earn).length, // even with every reward and keepsake paint
    stickers: DECALS.filter((d) => !d.earn).length + 1, // and "None"
    earned: EARNABLE.length,
  };

  it.each(Object.entries(tabs))('%s fit in two rows', (tab, count) => {
    expect(count).toBeLessThanOrEqual(ROWS * gridFor(count, tab === 'earned').perRow);
  });

  it('has tiles that fit across the screen, do not touch, and are big enough for a finger', () => {
    for (const grid of [BIG_TILES, SMALL_TILES, TINY_TILES]) {
      expect(grid.perRow * grid.step).toBeLessThanOrEqual(768);
      expect(grid.step).toBeGreaterThan(grid.w);
      expect(Math.min(grid.w, grid.h)).toBeGreaterThanOrEqual(60);
    }
  });
});
