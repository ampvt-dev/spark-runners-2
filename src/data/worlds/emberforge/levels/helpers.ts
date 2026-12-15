/**
 * Ember Forge's shortcut for writing waves, so each one fits on a line.
 * (How to read a wave is explained in ../../rustfall/levels/helpers.ts.)
 *
 * Robots from another world need their whole name: w(10, 'rustfall-catcher', ...).
 */
import type { VentSpot } from '../../../types';
import { MID, waveMaker } from '../../waves';
import { setPieceMaker } from '../../../setPieces';
import { groundMaker } from '../../ground';

export { MID };

/** 'cinder' becomes 'emberforge-cinder'. */
export const w = waveMaker('emberforge');

/** Set pieces: whole situations, like sp.crossfire(30, 'cinder', 4). See src/data/setPieces.ts. */
export const sp = setPieceMaker('emberforge');

/** Ground targets: g(20, 'spoon-heap', 150) puts one on the ground. See src/data/worlds/ground.ts. */
export const g = groundMaker('emberforge');

/** Lava vents: vent(20, 300) puts one on the ground at 20 seconds. Keep the middle mostly clear! */
export const vent = (at: number, x: number): VentSpot => ({ at, x });
