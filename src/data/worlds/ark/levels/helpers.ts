/**
 * The Lantern Ark's shortcut for writing waves, so each one fits on a line.
 * (How to read a wave is explained in ../../rustfall/levels/helpers.ts.)
 *
 * Robots from another world need their whole name: w(10, 'rustfall-magpie', ...).
 */
import type { Blackout } from '../../../types';
import { MID, waveMaker } from '../../waves';
import { setPieceMaker } from '../../../setPieces';
import { groundMaker } from '../../ground';

export { MID };

/** 'teacup' becomes 'ark-teacup'. */
export const w = waveMaker('ark');

/** Set pieces: whole situations, like sp.crossfire(30, 'teacup', 4). See src/data/setPieces.ts. */
export const sp = setPieceMaker('ark');

/** Ground targets: g(20, 'lamp-heap', 150) puts one on the ground. See src/data/worlds/ground.ts. */
export const g = groundMaker('ark');

/** CLAP CLAP! clap(30, 8): at 30 s the lights go off for 8 seconds. Put a lantern near it! See src/systems/blackout.ts. */
export const clap = (at: number, secs: number): Blackout => ({ at, secs });
