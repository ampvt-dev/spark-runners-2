/**
 * Carnival Comet's shortcut for writing waves, so each one fits on a line.
 * (How to read a wave is explained in ../../rustfall/levels/helpers.ts.)
 *
 * Robots from another world need their whole name: w(10, 'rustfall-catcher', ...).
 */
import { MID, waveMaker } from '../../waves';
import { setPieceMaker } from '../../../setPieces';
import { groundMaker } from '../../ground';

export { MID };

/** 'bumper' becomes 'carnival-bumper'. */
export const w = waveMaker('carnival');

/** Set pieces: whole situations, like sp.crossfire(30, 'dart', 4). See src/data/setPieces.ts. */
export const sp = setPieceMaker('carnival');

/** Ground targets: g(20, 'prize-heap', 150) puts one on the ground. See src/data/worlds/ground.ts. */
export const g = groundMaker('carnival');
