/**
 * SCENERY: each Geode Mines level's background, built from layers.
 * (What the layers are is explained in ../rustfall/scenery.ts.)
 *
 * There's no moon down here, so these are the darkest levels in the game. But
 * the crystals glow, so it's a sparkly dark, not a scary one.
 */
import type { Scenery } from '../../types';

const props = (...names: string[]) => names.map((p) => `prop-geode-${p}`);

/** A purple sort of dark. */
const DARK = 0x150f2e;

export const GEODE_SCENERY: Record<string, Scenery> = {
  /** Level 1, Going Down: wooden beams and little crystals. */
  'geode-shaft': {
    ground: 'bg-geode-shaft-far',
    mid: 'bg-geode-mid',
    props: props('crystals', 'beam', 'barrow', 'bucket', 'toadstool'),
    drift: 'spores',
    night: { dark: 0.58, color: DARK },
  },
  /** Level 2, the Mine Cart: rails, rails and more rails. It goes by three times as fast. */
  'geode-rails': {
    ground: 'bg-geode-rails-far',
    mid: 'bg-geode-mid',
    props: props('beam', 'signal', 'crystals', 'barrow'),
    night: { dark: 0.52, color: DARK },
  },
  /** Level 3, Echo Cavern: an enormous dark cave with a lake in it. */
  'geode-cavern': {
    ground: 'bg-geode-cavern-far',
    mid: 'bg-geode-mid',
    props: props('crystals', 'giant-crystal', 'toadstool', 'bucket'),
    drift: 'spores',
    night: { dark: 0.64, color: DARK },
  },
  /** Level 4, the Big Digger: the very bottom. Somebody small used to live here. */
  'geode-deep': {
    ground: 'bg-geode-deep-far',
    mid: 'bg-geode-mid',
    props: props('giant-crystal', 'crystals', 'lost-toys', 'beam'),
    light: 'aurora',
    lightColor: 0xb48cff,
    night: { dark: 0.58, color: DARK },
  },
  /** Secret level, the Sock Seam: a wall of rock that's mostly socks. */
  'geode-seam': {
    ground: 'bg-geode-seam-far',
    props: props('sock-pile', 'washing-basket', 'giant-peg'),
    drift: 'spores',
    night: { dark: 0.4, color: DARK },
  },
};
