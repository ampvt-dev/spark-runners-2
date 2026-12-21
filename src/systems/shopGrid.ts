/**
 * PAINT SHOP TILES: how big they are, and how many go in a row.
 *
 * There's room for two rows above the Done button. A few things to show? Big
 * tiles, 5 to a row. More than 10? Smaller tiles, 9 to a row, so 18 fit.
 *
 * No Phaser here, so tests/shopGrid.test.ts can check that everything fits.
 */
export interface TileGrid {
  perRow: number;
  rowStep: number; // from one row to the next
  w: number;
  h: number;
  step: number; // from one tile to the next
}

export const ROWS = 2;
export const BIG_TILES: TileGrid = { perRow: 5, rowStep: 140, w: 124, h: 128, step: 136 };
export const SMALL_TILES: TileGrid = { perRow: 9, rowStep: 128, w: 78, h: 112, step: 83 };
/** Ten in a row, for when nine aren't enough (the Earned tab, since the Christmas stickers). */
export const TINY_TILES: TileGrid = { perRow: 10, rowStep: 128, w: 70, h: 112, step: 75 };

/** The tiles to use for this many things (the Earned tab always has the small ones, or tiny ones if it's very full). */
export function gridFor(count: number, earned = false): TileGrid {
  if (!earned && count <= ROWS * BIG_TILES.perRow) return BIG_TILES;
  return count > ROWS * SMALL_TILES.perRow ? TINY_TILES : SMALL_TILES;
}
