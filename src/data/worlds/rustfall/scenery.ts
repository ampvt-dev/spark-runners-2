/**
 * SCENERY: each Rustfall level's background, built from layers.
 * Every level has its own place, colors and mood.
 *
 * From far to near:
 *   1. ground   – the far layer, scrolls slowest
 *   2. mid      – a see-through layer (ridges, canyon walls, girders) that scrolls faster
 *   3. props    – things along the edges (tires, drills, smokestacks...)
 *   4. clouds   – soft shadows drifting over everything
 *   5. weather  – dust, storm streaks, embers or snow flying past, fastest of all
 *   6. shade    – a see-through color on top, for the time of day
 *   7. light    – sunbeams, lightning, a furnace glow or the northern lights
 *
 * Mix and match! The speeds are in src/config/tuning.ts.
 */
import type { Scenery } from '../../types';

const props = (area: string, names: string[]) => names.map((p) => `prop-${area}-${p}`);

export const RUSTFALL_SCENERY: Record<string, Scenery> = {
  /** Level 1, Party Crashers: the Freedom Day party, with the lights out. Your headlight shows the way. */
  'rustfall-night': {
    ground: 'bg-rustfall-night-far',
    mid: 'bg-rustfall-mid',
    tint: 0x8c93d6, // moonlight
    props: props('rustfall', ['stall', 'bunting', 'speaker', 'tires', 'gear', 'wreck', 'rock']),
    propTint: 0xb4b8ec,
    clouds: 0.12,
    weather: 'dust',
    night: { dark: 0.5 }, // how dark it is (src/systems/light.ts): moonlit, never pitch black
  },
  /** Golden junkyard dunes on a bright day (Spark Runners 1's first level). */
  'rustfall-day': {
    ground: 'bg-rustfall-far',
    mid: 'bg-rustfall-mid',
    props: props('rustfall', ['tires', 'gear', 'wreck', 'tower', 'pipes', 'rock']),
    clouds: 0.18,
    weather: 'dust',
  },
  /** Level 2, Lantern Canyon: the old crawler canyon by moonlight, drills asleep, crystals glinting. */
  'rustfall-canyon': {
    ground: 'bg-canyon-far',
    mid: 'bg-rustfall-canyon',
    tint: 0x8a86c8, // moonlight on red rock
    props: props('canyon', ['boulder', 'drill', 'minecart', 'crystals', 'scaffold']),
    propTint: 0xb6b2ea,
    clouds: 0.08,
    weather: 'dust',
    night: { dark: 0.58 }, // a bit darker than level 1: you need the lanterns and the glow-bugs
  },
  /** Level 3, Scrap Storm: wet storm flats at midnight. The lightning shows you what's coming. */
  'rustfall-storm': {
    ground: 'bg-storm-far',
    mid: 'bg-rustfall-mid',
    tint: 0x8088b0,
    props: props('storm', ['rod', 'dish', 'fence', 'heap', 'tower']),
    propTint: 0xa8b0d4,
    clouds: 0.4,
    weather: 'storm',
    rain: 0.35,
    light: 'lightning',
    night: { dark: 0.46 },
  },
  /** Level 4, The Prize Machine: an old fairground on the dunes, with every bulb switched off. */
  'rustfall-fair': {
    ground: 'bg-rustfall-night-far',
    mid: 'bg-rustfall-mid',
    tint: 0xa89ce0, // a purple fairground night
    props: props('rustfall', ['teacup', 'prize-stand', 'bunting', 'speaker', 'stall', 'gear']),
    propTint: 0xc4b8f0,
    clouds: 0.15,
    weather: 'dust',
    night: { dark: 0.5 },
  },
  /** Secret level, Scrapjaw's Snack Bar: his old foundry, with the ovens still warm. No night here! */
  'rustfall-snack-bar': {
    ground: 'bg-foundry-far',
    mid: 'bg-foundry-mid',
    tint: 0xffd88a,
    props: props('foundry', ['barrels', 'conveyor', 'stack']).concat(props('rustfall', ['stall', 'speaker', 'tires'])),
    clouds: 0,
    weather: 'embers',
    light: 'furnace',
  },
};
