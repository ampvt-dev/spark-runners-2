/**
 * SCENERY: each Snooze level's background, built from layers.
 * (What the layers are is explained in ../rustfall/scenery.ts.)
 *
 * Every level is LIGHTER than the one before. Midnight blue on the rug, purple
 * over the quilt, and at the top of the bed the sky is going pink and gold.
 */
import type { Scenery } from '../../types';

const props = (...names: string[]) => names.map((p) => `prop-dawn-${p}`);

export const DAWN_SCENERY: Record<string, Scenery> = {
  /** Level 1, Five More Minutes: the stripy rug beside the bed. */
  'dawn-rug': {
    ground: 'bg-dawn-rug-far',
    mid: 'bg-dawn-mid',
    props: props('mug', 'book', 'slipper-pair', 'moon-cushion'),
    night: { dark: 0.6, color: 0x10142e },
  },
  /** Level 2, Pillow Fort: a patchwork quilt, with feathers coming down like snow. */
  'dawn-quilt': {
    ground: 'bg-dawn-quilt-far',
    mid: 'bg-dawn-pillow-mid',
    props: props('moon-cushion', 'star-cushion', 'teapot', 'book'),
    drift: 'spores',
    night: { dark: 0.42, color: 0x2a1c48 },
  },
  /** Level 3, Wakey Wakey: the very edge of the duvet, and the sky behind it. */
  'dawn-sky': {
    ground: 'bg-dawn-sky-far',
    mid: 'bg-dawn-sky-mid',
    props: props('pink-cloud', 'star-cushion', 'sunbeam'),
    night: { dark: 0.22, color: 0x4a2c50 },
  },
};
