/**
 * SCENERY: each Dark Drawer level's background, built from layers.
 * (What the layers are is explained in ../rustfall/scenery.ts.)
 *
 * We're tiny, and it's a very big drawer. First the wooden floor at the back,
 * then the button box, then the soft grey hills of fluff under everything.
 */
import type { Scenery } from '../../types';

const props = (...names: string[]) => names.map((p) => `prop-darkdrawer-${p}`);

/** A warm, woody, shut-in dark. */
const DARK = 0x1c1418;

export const DARKDRAWER_SCENERY: Record<string, Scenery> = {
  /** Level 1, Down the Back: bare boards, pencil marks, and a lot of lost things. */
  'darkdrawer-back': {
    ground: 'bg-darkdrawer-back-far',
    mid: 'bg-darkdrawer-mid',
    props: props('pencil', 'marble', 'thimble', 'stamp', 'sweet'),
    night: { dark: 0.58, color: DARK },
  },
  /** Level 2, the Button Box: buttons as far as you can see. */
  'darkdrawer-buttons': {
    ground: 'bg-darkdrawer-buttons-far',
    mid: 'bg-darkdrawer-mid',
    props: props('big-button', 'cotton-reel', 'thimble', 'zip'),
    night: { dark: 0.54, color: DARK },
  },
  /** Level 3, Under the Fluff: soft grey hills. Nobody has ever hoovered in here. */
  'darkdrawer-fluff': {
    ground: 'bg-darkdrawer-fluff-far',
    mid: 'bg-darkdrawer-fluff-mid',
    props: props('fluff-hill', 'marble', 'sweet', 'old-photo'),
    drift: 'spores',
    night: { dark: 0.6, color: DARK },
  },
};
