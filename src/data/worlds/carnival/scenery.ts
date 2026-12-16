/**
 * SCENERY: each Carnival Comet level's background, built from layers.
 * (What the layers are is explained in ../rustfall/scenery.ts.)
 *
 * Half the bulbs are gone, so it's night at the fair. Confetti still falls.
 * Props with 'sign' in their name glow like neon.
 */
import type { Scenery } from '../../types';

const props = (...names: string[]) => names.map((p) => `prop-carnival-${p}`);
const BULBS = [0xffd84d, 0x43edff, 0x8fe36b, 0xff9a4a];

export const CARNIVAL_SCENERY: Record<string, Scenery> = {
  /** Level 1, Step Right Up: the midway, between the stalls. */
  'carnival-midway': {
    ground: 'bg-carnival-midway-far',
    mid: 'bg-carnival-mid',
    props: props('tent', 'bulb-sign', 'candy-floss', 'teacups', 'ticket-roll'),
    clouds: 0.1,
    drift: 'confetti',
    neon: BULBS,
    night: { dark: 0.5 },
  },
  /** Level 2, the Star Parade: a wide street covered in streamers. */
  'carnival-parade': {
    ground: 'bg-carnival-parade-far',
    mid: 'bg-carnival-mid',
    props: props('float', 'drum', 'bulb-sign', 'candy-floss', 'tent'),
    clouds: 0,
    drift: 'confetti',
    neon: BULBS,
    night: { dark: 0.52 },
  },
  /** Level 3, the Bumper Derby: a shiny floor with sparks on it. */
  'carnival-derby': {
    ground: 'bg-carnival-derby-far',
    props: props('bumper-wall', 'tyres', 'bulb-sign', 'ticket-roll'),
    clouds: 0,
    neon: BULBS,
    night: { dark: 0.48 },
  },
  /** Level 4, the Big Top: sawdust, and a spotlight swinging about. */
  'carnival-bigtop': {
    ground: 'bg-carnival-bigtop-far',
    mid: 'bg-carnival-mid',
    props: props('drum', 'cannon', 'ball', 'tent'),
    clouds: 0.08,
    drift: 'confetti',
    light: 'sunbeams',
    lightColor: 0xffe0a0,
    night: { dark: 0.54 },
  },
  /** Secret level, the Hall of Mirrors: everything scrolls the WRONG WAY. */
  'carnival-mirrors': {
    ground: 'bg-carnival-mirrors-far',
    props: props('mirror', 'ball', 'teacups'),
    clouds: 0,
    reverse: true,
    light: 'aurora',
    lightColor: 0xbfd8ff,
    night: { dark: 0.36 },
  },
};
