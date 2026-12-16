/**
 * The Dark Drawer's shortcut for writing waves, so each one fits on a line.
 * (How to read a wave is explained in ../../rustfall/levels/helpers.ts.)
 *
 * Robots from another world need their whole name: w(10, 'geode-sock', ...).
 */
import type { Gust } from '../../../types';
import { MID, waveMaker } from '../../waves';
import { setPieceMaker } from '../../../setPieces';
import { groundMaker } from '../../ground';

export { MID };

/** 'button' becomes 'darkdrawer-button'. */
export const w = waveMaker('darkdrawer');

/** Set pieces: whole situations, like sp.crossfire(30, 'button', 4). See src/data/setPieces.ts. */
export const sp = setPieceMaker('darkdrawer');

/** Ground targets: g(20, 'odds-heap', 150) puts one on the ground. See src/data/worlds/ground.ts. */
export const g = groundMaker('darkdrawer');

/** Somebody opens the drawer! open(30, 2.5, 150): at 30 s everything slides right for 2.5 seconds, and light pours in. */
export const open = (at: number, secs: number, push: number): Gust => ({ at, secs, push });
