/**
 * SCENERY: each Glowshroom Bog level's background, built from layers.
 * (What the layers are is explained in ../rustfall/scenery.ts.)
 *
 * Always night here, but never a black one: moonlight, warm water, and
 * glowing spores floating up out of the mud.
 */
import type { Scenery } from '../../types';

const props = (...names: string[]) => names.map((p) => `prop-glowshroom-${p}`);

export const GLOWSHROOM_SCENERY: Record<string, Scenery> = {
  /** Level 1, Mushroom Lane: a mossy path between giant toadstools. */
  'glowshroom-lane': {
    ground: 'bg-glowshroom-lane-far',
    mid: 'bg-glowshroom-mid',
    props: props('toadstools', 'fern', 'log', 'snail', 'signpost'),
    clouds: 0.1,
    drift: 'spores',
    night: { dark: 0.5 },
  },
  /** Level 2, the Moth Parade: a hedge avenue hung with paper lamps, all switched off. */
  'glowshroom-parade': {
    ground: 'bg-glowshroom-lane-far',
    mid: 'bg-glowshroom-mid',
    tint: 0xc0a8f0, // violet moonlight
    props: props('paper-lamp', 'toadstools', 'banner', 'fern', 'snail'),
    propTint: 0xd8c8ff,
    clouds: 0.08,
    drift: 'spores',
    light: 'aurora',
    lightColor: 0x9be86b,
    night: { dark: 0.56 },
  },
  /** Level 3, Soggy Bottom: deep green water, lily pads and a lot of rain. */
  'glowshroom-soggy': {
    ground: 'bg-glowshroom-water-far',
    mid: 'bg-glowshroom-mid',
    tint: 0x9fc8c8,
    props: props('reeds', 'lily', 'log', 'boot', 'fern'),
    propTint: 0xb4d8d4,
    clouds: 0.3,
    weather: 'bubbles',
    rain: 0.5,
    night: { dark: 0.48 },
  },
  /** Level 4, the Croak Pond: a big still pond with the moon in it. King Croak's bath. */
  'glowshroom-pond': {
    ground: 'bg-glowshroom-water-far',
    props: props('lily', 'reeds', 'toadstools', 'throne', 'boot'),
    clouds: 0.08,
    weather: 'bubbles',
    drift: 'spores',
    night: { dark: 0.5 },
  },
  /** Secret level, the Glow-Bug Disco: a dance floor made of mushrooms. Light them ALL. */
  'glowshroom-disco': {
    ground: 'bg-glowshroom-disco-far',
    tint: 0xffffff,
    props: props('disco-ball', 'speaker-shroom', 'paper-lamp', 'toadstools'),
    clouds: 0,
    drift: 'spores',
    light: 'aurora',
    lightColor: 0x6cf0ff,
    night: { dark: 0.42 },
  },
};
