/**
 * SCENERY: each Ember Forge level's background, built from layers.
 * (What the layers are is explained in ../rustfall/scenery.ts.)
 *
 * Night again, but a warm one: embers float up and the lava is never far away.
 */
import type { Scenery } from '../../types';

const props = (...names: string[]) => names.map((p) => `prop-emberforge-${p}`);

export const EMBERFORGE_SCENERY: Record<string, Scenery> = {
  /** Level 1, Hot Feet: black rock with glowing cracks. */
  'emberforge-rock': {
    ground: 'bg-emberforge-rock-far',
    mid: 'bg-emberforge-mid',
    props: props('spire', 'cooled-lava', 'bucket', 'warning-sign', 'spoon'),
    clouds: 0.16,
    weather: 'embers',
    night: { dark: 0.48 },
  },
  /** Level 2, Lava Lane: a slow river of lava down the middle. The brightest night in the galaxy. */
  'emberforge-lane': {
    ground: 'bg-emberforge-lava-far',
    mid: 'bg-emberforge-mid',
    props: props('spire', 'cooled-lava', 'bridge', 'warning-sign', 'bucket'),
    clouds: 0.1,
    weather: 'embers',
    light: 'furnace',
    night: { dark: 0.4 },
  },
  /** Level 3, the Bottle Works: conveyor belts, pipes and thousands of bottles. */
  'emberforge-works': {
    ground: 'bg-emberforge-works-far',
    props: props('bottles', 'pipes', 'press', 'bucket', 'spoon'),
    clouds: 0,
    weather: 'embers',
    light: 'furnace',
    night: { dark: 0.5 },
  },
  /** Level 4, Old Smelty: the great hall of the forge, where the fires have nearly gone out. */
  'emberforge-hall': {
    ground: 'bg-emberforge-works-far',
    tint: 0xd8a8a0,
    props: props('press', 'pipes', 'spire', 'bottles'),
    propTint: 0xe8c0b4,
    clouds: 0.1,
    weather: 'embers',
    night: { dark: 0.54 },
  },
  /** Secret level, the Marshmallow Mine: soft cream walls and a warm campfire glow. */
  'emberforge-mallow': {
    ground: 'bg-emberforge-mallow-far',
    props: props('mallow-pile', 'biscuits', 'campfire', 'spoon'),
    clouds: 0,
    drift: 'spores', // powdered sugar, floating about
    light: 'furnace',
    lightColor: 0xffb060,
    night: { dark: 0.36 },
  },
};
