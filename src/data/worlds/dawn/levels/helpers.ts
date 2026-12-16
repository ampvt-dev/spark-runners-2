/**
 * The Snooze's shortcuts for writing waves, so each one fits on a line.
 * (How to read a wave is explained in ../../rustfall/levels/helpers.ts.)
 *
 * Robots from another world need their whole name: w(10, 'ark-teacup', ...).
 */
import type { Gust } from '../../../types';
import { MID, waveMaker } from '../../waves';
import { setPieceMaker } from '../../../setPieces';
import { groundMaker } from '../../ground';

export { MID };

/** 'sheep' becomes 'dawn-sheep'. */
export const w = waveMaker('dawn');

/** Set pieces: whole situations, like sp.crossfire(30, 'sheep', 4). See src/data/setPieces.ts. */
export const sp = setPieceMaker('dawn');

/** Ground targets: g(20, 'pillow-heap', 150) puts one on the ground. See src/data/worlds/ground.ts. */
export const g = groundMaker('dawn');

/** A giant yawn! yawn(30, 3, 150): at 30 s everything gets blown right for 3 seconds. */
export const yawn = (at: number, secs: number, push: number): Gust => ({ at, secs, push });
