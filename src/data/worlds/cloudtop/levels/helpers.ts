/**
 * Cloudtop's shortcut for writing waves, so each one fits on a line.
 * (How to read a wave is explained in ../../rustfall/levels/helpers.ts.)
 *
 * Robots from another world need their whole name: w(10, 'rustfall-catcher', ...).
 */
import type { Gust } from '../../../types';
import { MID, waveMaker } from '../../waves';
import { setPieceMaker } from '../../../setPieces';
import { groundMaker } from '../../ground';

export { MID };

/** 'kite' becomes 'cloudtop-kite'. */
export const w = waveMaker('cloudtop');

/** Set pieces: whole situations, like sp.crossfire(30, 'gull', 4). See src/data/setPieces.ts. */
export const sp = setPieceMaker('cloudtop');

/** Ground targets: g(20, 'lost-mail', 150) puts one on the ground. See src/data/worlds/ground.ts. */
export const g = groundMaker('cloudtop');

/** A gust of wind: gust(20, 3, 150) blows at 20 s, for 3 s, to the right. Minus blows left. See src/systems/wind.ts. */
export const gust = (at: number, secs: number, push: number): Gust => ({ at, secs, push });
