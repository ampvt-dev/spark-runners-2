/**
 * SCENERY: each Cloudtop level's background, built from layers.
 * (What the layers are is explained in ../rustfall/scenery.ts.)
 *
 * We're above the clouds, so the moon is bright: these are the bluest nights.
 */
import type { Scenery } from '../../types';

const props = (...names: string[]) => names.map((p) => `prop-cloudtop-${p}`);

export const CLOUDTOP_SCENERY: Record<string, Scenery> = {
  /** Level 1, Windy Welcome: green islands and rope bridges. */
  'cloudtop-isles': {
    ground: 'bg-cloudtop-isles-far',
    mid: 'bg-cloudtop-mid',
    props: props('island', 'windmill', 'mailbox', 'washing-line', 'cloud-bank'),
    clouds: 0.18,
    drift: 'leaves',
    night: { dark: 0.46 },
  },
  /** Level 2, Special Delivery: over the sorting office. There's mail everywhere. */
  'cloudtop-post': {
    ground: 'bg-cloudtop-post-far',
    mid: 'bg-cloudtop-mid',
    props: props('mailbox', 'parcels', 'cloud-bank', 'island'),
    clouds: 0.14,
    drift: 'papers',
    night: { dark: 0.48 },
  },
  /** Level 3, Lighthouse Row: the darkest stretch of sky, until you light it up. */
  'cloudtop-row': {
    ground: 'bg-cloudtop-row-far',
    mid: 'bg-cloudtop-mid',
    props: props('rowboat', 'bell', 'island', 'cloud-bank'),
    clouds: 0.2,
    rain: 0.25,
    night: { dark: 0.6 },
  },
  /** Level 4, the Tallest Tower: so high up that the stars are below us. */
  'cloudtop-tower': {
    ground: 'bg-cloudtop-tower-far',
    mid: 'bg-cloudtop-mid',
    props: props('windmill', 'bell', 'flag', 'cloud-bank'),
    clouds: 0.1,
    light: 'lightning',
    night: { dark: 0.52 },
  },
  /** Secret level, Cloud Nine: the softest cloud there is. Shhh. */
  'cloudtop-nine': {
    ground: 'bg-cloudtop-nine-far',
    props: props('pillow', 'fence', 'alarm-clock'),
    clouds: 0.06,
    light: 'aurora',
    lightColor: 0xb8d0ff,
    night: { dark: 0.34 },
  },
};
