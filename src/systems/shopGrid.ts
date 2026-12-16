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

/** The tiles to use for this many things (the Earned tab always has the small ones). */
export function gridFor(count: number, earned = false): TileGrid {
  return earned || count > ROWS * BIG_TILES.perRow ? SMALL_TILES : BIG_TILES;
}
