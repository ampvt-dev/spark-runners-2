/**
 * The Geode Mines' shortcut for writing waves, so each one fits on a line.
 * (How to read a wave is explained in ../../rustfall/levels/helpers.ts.)
 *
 * Robots from another world need their whole name: w(10, 'rustfall-catcher', ...).
 */
import type { PillarSpot } from '../../../types';
import { PILLAR } from '../../../../systems/pillars';
import { MID, waveMaker } from '../../waves';
import { setPieceMaker } from '../../../setPieces';
import { groundMaker } from '../../ground';

export { MID };
/** A crystal gate: gate(20, 300) is a row of crystals at 20 s with the gap at x = 300. See src/systems/pillars.ts. */
export { gate } from '../../../../systems/pillars';

/** 'bat' becomes 'geode-bat'. */
export const w = waveMaker('geode');

/** Set pieces: whole situations, like sp.crossfire(30, 'bat', 4). See src/data/setPieces.ts. */
export const sp = setPieceMaker('geode');

/** Ground targets: g(20, 'ore-heap', 150) puts one on the ground. See src/data/worlds/ground.ts. */
export const g = groundMaker('geode');

/** A crystal pillar: c(20, 300) stands one up at 20 s, x = 300. c(20, 300, 70) is a great big one. */
export const c = (at: number, x: number, r = PILLAR.radius): PillarSpot => ({ at, x, r });
