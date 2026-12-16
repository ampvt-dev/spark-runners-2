/**
 * SAVE CODES: a pilot's progress squeezed into a short code a grown-up can
 * write down, like  K7PQ-2M9X-H4TA-0RWE-8B3N-VZ6C-Q
 *
 * Why: Safari can clear a website's saved data, and iPads get replaced.
 * Type the code into another iPad (Parent area → Restore) and the pilot is back.
 *
 * What's in a code: name, picture, Cadet or Ace, scrap, the parts on the ship
 * (with power levels), cleared levels, secrets found, paint and stickers
 * (worn and owned), Night-Light Logs found, Midnight progress (version 3:
 * beaten the campaign?, Midnight levels, secrets and chips, the Snooze and
 * the true ending), the garage (version 4: every part you own, and the
 * power level of each gun resting there) and Star levels (also version 4: the
 * most stars cleared on each level, in the campaign and in Midnight), and the
 * Workshop (version 5: the Spark Burst, wings, engine, gizmos and buddies).
 * Everything else is worked out again when the code is read (which story
 * scenes you've seen...).
 * Play time and checkpoints aren't kept.
 *
 * How it works:
 *  1. Every piece becomes a few bits (0s and 1s). An item is stored as its
 *     number in the catalog list below, so a code is tiny.
 *  2. A checksum is added, so a typo is caught instead of loading wrong data.
 *  3. The bits are written 5 at a time as letters and digits (Crockford base 32:
 *     no I, L, O or U, so nothing looks alike). Case and dashes don't matter.
 *
 * IMPORTANT for anyone adding content: new items, levels and secrets must go
 * at the END of their lists, or old codes will read wrong. The tests check this.
 */
import { DECALS, PAINTS, STARTER_PAINT } from '../data/cosmetics';
import { repairMilestones } from './milestones';
import { HULLS } from '../data/hulls';
import { ITEMS } from '../data/items';
import { LEVELS } from '../data/levels';
import { NIGHT_LOGS } from '../data/nightLogs';
import { AVATARS, NAME_MAX } from '../data/names';
import { NOSE_CANNONS } from '../data/noseCannons';
import { POWER_CORES, SHIELD_CORES } from '../data/cores';
import { TAIL_GUNS } from '../data/tailGuns';
import { WINGBOTS } from '../data/wingbots';
import { WORLDS } from '../data/worlds';
import { BURSTS } from '../data/bursts';
import { GIZMOS } from '../data/gizmos';
import { WINGMATES } from '../data/wingmates';
import { gizmoPart, ownsGizmo, repairGizmos } from './gizmos';
import { flightsWith, repairFlights } from './wingmates';
import { KIT, repairPieces } from './workshop';
import { secretSaveOrder } from './secrets';
import { repairLostStars, starLevels } from './lostStars';
import { repairPlating } from './plating';
import { MASTER_ROBOTS, masteredHulls, repairEvolution } from './evolution';
import { getItem } from '../data/registry';
import { RACE_COURSES } from '../data/races';
import { BitReader, BitWriter, bitsOf, checksum, fromLetters, groups, toLetters } from './codeBits';
import { FIRST_LEVEL, newProfile, type Loadout, type Profile, type Progress } from './save';
import { MAX_STARS, starsCleared } from './stars';
import { updateCampaignBeaten } from './unlocks';
import { supernovaOpenExtras } from './supernova';

/**
 * Bump this (and keep reading the old one) if the layout of a code ever changes.
 *  1: the first codes (M4).
 *  2: adds paint, stickers and Night-Light Logs, and room for more levels and secrets.
 *  3: adds Supernova (at the very end, so everything before reads like version 2):
 *       1 bit   campaign beaten?
 *       1 bit   Midnight unlocked?   ...and only if it is:
 *       1 bit   Snooze unlocked?
 *       1 bit   true ending?
 *       flags   Midnight levels cleared (7-bit count), secrets (6), Night-Light Logs (6)
 *     A pilot without Midnight only adds 2 bits.
 *  4: adds the garage (at the very end again, so everything before reads
 *     like version 3): every part you own, and the power level of each gun
 *     resting there. See writeGarage below for the layout. A pilot with
 *     nothing in the garage besides the starter ship only adds 1 bit.
 *     Then Star levels, at the very end (see writeStars below). Version 4
 *     hadn't shipped yet when stars were added, so they're part of it.
 *     A pilot with no Star levels cleared only adds 1 bit.
 *  5: adds the Workshop (at the very end again): the Spark Burst, swapped
 *     wings and engine, gizmos, buddies, and how many levels each ship and
 *     buddy has flown. See writeWorkshop below. A pilot who hasn't cleared
 *     a level or changed anything there only adds 1 bit.
 *     Then plating, Lost Stars, evolved cannons, mastered ships and race
 *     cups (see writeHome below). Version 5 hadn't shipped yet when they were added, so
 *     they're part of it. 1 bit if there are none.
 *     Version 5 also learned a few shortcuts, because a pilot who has done
 *     EVERYTHING had a code over 200 letters long: "all of them" is 1 bit
 *     in every yes/no list, "full power" is 1 bit for a gun, and "all grown
 *     up" is 1 bit for the ships and the buddies. That pilot's code is now
 *     under 90 letters.
 */
export const CODE_VERSION = 5;
const MAX_SCRAP = 2 ** 20 - 1; // about a million: more than anyone will hold

/** The lists items, levels and secrets are numbered by. Only ever add to the end! */
export const CATALOG = {
  hulls: HULLS.map((i) => i.id),
  noses: NOSE_CANNONS.map((i) => i.id),
  tails: TAIL_GUNS.map((i) => i.id),
  shields: SHIELD_CORES.map((i) => i.id),
  powers: POWER_CORES.map((i) => i.id),
  wings: WINGBOTS.map((i) => i.id),
  levels: LEVELS.map((l) => l.id),
  // Numbered by the world each secret leads to, so new secrets hidden in old levels still go at the end
  secrets: secretSaveOrder(LEVELS, WORLDS),
  paints: PAINTS.map((c) => c.id),
  decals: DECALS.map((c) => c.id),
  chips: NIGHT_LOGS.map((c) => c.id),
  bursts: BURSTS.map((b) => b.id as string),
  gizmos: GIZMOS.map((g) => g.id as string),
  mates: WINGMATES.map((m) => m.id as string),
};

/**
 * How many bits hold the length of each yes/no list. Version 1 only had room
 * for 63 levels and 31 secrets; version 2 has room for 127 and 63.
 */
const COUNT_BITS = {
  1: { levels: 6, secrets: 5 },
  2: { levels: 7, secrets: 6, paints: 5, decals: 5, chips: 6 },
  3: { levels: 7, secrets: 6, paints: 5, decals: 5, chips: 6 },
  4: { levels: 7, secrets: 6, paints: 5, decals: 5, chips: 6 },
  5: { levels: 7, secrets: 6, paints: 5, decals: 5, chips: 6 },
} as const;

/** The code versions this game can write (the newest is the usual one; tests write the old ones too). */
export type CodeVersion = 1 | 2 | 3 | 4 | 5;

export type CodeResult = { ok: true; profile: Profile } | { ok: false; reason: 'empty' | 'typo' | 'newer' | 'game1' };

/**
 * Spark Runners 2's codes start their checksum at this number (Spark Runners 1 started
 * at 0). So a Spark Runners 1 code can never load into this game as the wrong parts:
 * its checksum only matches the old way, and readSaveCode says "that's a game 1 code".
 */
export const GAME_SEED = 0x2b2;

// --- Making a code ---------------------------------------------------------------

/** Makes a pilot's save code. `version` is only changed by tests, to make old codes. */
export function makeSaveCode(p: Profile, version: CodeVersion = CODE_VERSION): string {
  const out = new BitWriter();
  const l = p.loadout;
  out.write(p.difficulty === 'ace' ? 1 : 0, 1);
  out.write(Math.max(0, AVATARS.indexOf(p.avatar)), 3);
  const letters = [...p.name.toUpperCase()].filter((ch) => ch >= 'A' && ch <= 'Z').slice(0, NAME_MAX);
  out.write(letters.length, 4);
  for (const ch of letters) out.write(ch.charCodeAt(0) - 65, 5);
  out.write(Math.min(MAX_SCRAP, Math.max(0, Math.floor(p.scrap))), 20);
  out.write(indexOf(CATALOG.hulls, l.hull), 5);
  out.write(indexOf(CATALOG.noses, l.nose), 5);
  out.write(l.noseLevel - 1, 4);
  out.write(l.tail ? indexOf(CATALOG.tails, l.tail) + 1 : 0, 5);
  out.write(l.tailLevel - 1, 4);
  out.write(l.tailMode, 1);
  out.write(indexOf(CATALOG.shields, l.shield), 5);
  out.write(indexOf(CATALOG.powers, l.power), 5);
  out.write(l.wingL ? indexOf(CATALOG.wings, l.wingL) + 1 : 0, 5);
  out.write(l.wingR ? indexOf(CATALOG.wings, l.wingR) + 1 : 0, 5);
  const bits = COUNT_BITS[version];
  writeFlags(out, CATALOG.levels, p.campaign.levelsDone, bits.levels, version);
  writeFlags(out, CATALOG.secrets, p.campaign.secretsFound, bits.secrets, version);
  if ('paints' in bits) {
    // Version 2: paint and sticker worn (sticker 0 = none), what's owned, and Night-Light Logs
    out.write(indexOf(CATALOG.paints, l.paint), 5);
    out.write(l.decal ? indexOf(CATALOG.decals, l.decal) + 1 : 0, 5);
    writeFlags(out, CATALOG.paints, p.cosmeticsOwned, bits.paints, version);
    writeFlags(out, CATALOG.decals, p.cosmeticsOwned, bits.decals, version);
    writeFlags(out, CATALOG.chips, p.campaign.memoryChips, bits.chips, version);
  }
  if (version >= 3) writeSupernova(out, p, COUNT_BITS[3], version);
  if (version >= 4) writeGarage(out, p, version);
  if (version >= 4) writeStars(out, p, COUNT_BITS[4].levels);
  if (version >= 5) writeWorkshop(out, p);
  if (version >= 5) writeHome(out, p);

  // In front: the code version and a checksum of everything after it.
  // The total is padded to a whole number of letters (5 bits each).
  const body = out.bits;
  while ((3 + 10 + body.length) % 5 !== 0) body.push(0);
  const all = new BitWriter();
  all.write(version, 3);
  all.write(checksum([...bitsOf(version, 3), ...body], GAME_SEED), 10); // the version is checked too
  all.bits.push(...body);
  return groups(toLetters(all.bits));
}

// --- Reading a code ----------------------------------------------------------------

/** What the start of a Spark Runners 1 code says about its pilot (for keepsakes). */
export interface Game1Pilot {
  name: string;
  avatar: string;
  difficulty: 'cadet' | 'ace';
  levelsDone: number;
  beatNull: boolean;
}

/** Spark Runners 1's last campaign level (Emperor Null) was number 28 on its level list, counting from 0. */
const GAME1_FINAL_LEVEL_SPOT = 28;

/** The ship's bits in a code, in order: hull, nose, its power, tail, its power, tail mode, shield, power core, two Wingbots. */
const SHIP_BITS = [5, 5, 4, 5, 4, 1, 5, 5, 5, 5];

/**
 * Reads the start of a SPARK RUNNERS 1 code: the pilot, and which levels they
 * cleared. Everything after that is numbered by game 1's lists, so it's skipped.
 * Returns null if it isn't a good game 1 code.
 */
export function readGame1Code(code: string): Game1Pilot | null {
  const bits = fromLetters(cleanCode(code));
  if (!bits || bits.length < 13) return null;
  const head = new BitReader(bits);
  const version = head.read(3);
  const sum = head.read(10);
  const body = bits.slice(13);
  if (version < 1 || version > 4 || checksum(body, 0) !== sum) return null;
  const r = new BitReader(body);
  const difficulty = r.read(1) === 1 ? 'ace' : 'cadet';
  const avatar = AVATARS[r.read(3)] ?? AVATARS[0];
  const nameLength = r.read(4);
  let name = '';
  for (let i = 0; i < nameLength; i++) name += String.fromCharCode(65 + r.read(5));
  r.read(20); // scrap (game 2 starts everyone fresh)
  for (const width of SHIP_BITS) r.read(width);
  const count = r.read(COUNT_BITS[version as CodeVersion].levels);
  const cleared = Array.from({ length: count }, () => r.read(1) === 1);
  return {
    name: name.charAt(0) + name.slice(1).toLowerCase() || 'Pilot',
    avatar,
    difficulty,
    levelsDone: cleared.filter(Boolean).length,
    beatNull: cleared[GAME1_FINAL_LEVEL_SPOT] === true,
  };
}

export function readSaveCode(code: string, slot: 1 | 2): CodeResult {
  const clean = cleanCode(code);
  if (clean.length === 0) return { ok: false, reason: 'empty' };
  const bits = fromLetters(clean);
  if (!bits || bits.length < 13) return { ok: false, reason: 'typo' };
  const head = new BitReader(bits);
  const version = head.read(3);
  const sum = head.read(10);
  const body = bits.slice(13);
  if (version === 0) return { ok: false, reason: 'typo' };
  if (checksum([...bitsOf(version, 3), ...body], GAME_SEED) !== sum) return { ok: false, reason: checksum(body, 0) === sum ? 'game1' : 'typo' };
  if (version > CODE_VERSION) return { ok: false, reason: 'newer' };

  try {
    const r = new BitReader(body);
    const difficulty = r.read(1) === 1 ? 'ace' : 'cadet';
    const avatar = AVATARS[r.read(3)] ?? AVATARS[0];
    const nameLength = r.read(4);
    let name = '';
    for (let i = 0; i < nameLength; i++) name += String.fromCharCode(65 + r.read(5));
    name = name.charAt(0) + name.slice(1).toLowerCase(); // "BOLT" → "Bolt", like the name keyboard
    const profile = newProfile(slot, name || 'Pilot', avatar, difficulty);
    profile.scrap = r.read(20);
    const l = profile.loadout;
    l.hull = pick(CATALOG.hulls, r.read(5));
    l.nose = pick(CATALOG.noses, r.read(5));
    l.noseLevel = range(r.read(4) + 1, 1, 11);
    l.tail = pickOrNone(CATALOG.tails, r.read(5));
    const tailLevel = r.read(4) + 1;
    l.tailLevel = l.tail ? range(tailLevel, 1, 11) : 1;
    l.tailMode = r.read(1);
    l.shield = pick(CATALOG.shields, r.read(5));
    l.power = pick(CATALOG.powers, r.read(5));
    l.wingL = pickOrNone(CATALOG.wings, r.read(5));
    l.wingR = pickOrNone(CATALOG.wings, r.read(5));
    const bits = COUNT_BITS[version as CodeVersion];
    profile.campaign.levelsDone = readFlags(r, CATALOG.levels, bits.levels, version);
    profile.campaign.secretsFound = readFlags(r, CATALOG.secrets, bits.secrets, version);
    if ('paints' in bits) {
      // Version 2 and up. (A version 1 code keeps a new pilot's paint: amber, no sticker.)
      l.paint = CATALOG.paints[r.read(5)] ?? STARTER_PAINT;
      l.decal = CATALOG.decals[r.read(5) - 1] ?? null;
      profile.cosmeticsOwned = [...readFlags(r, CATALOG.paints, bits.paints, version), ...readFlags(r, CATALOG.decals, bits.decals, version)];
      profile.campaign.memoryChips = readFlags(r, CATALOG.chips, bits.chips, version);
    }
    if (version >= 3) readSupernova(r, profile, COUNT_BITS[3], version);
    if (version >= 4) readGarage(r, profile, version);
    if (version >= 4) readStars(r, profile, COUNT_BITS[4].levels);
    if (version >= 5) readWorkshop(r, profile);
    if (version >= 5) readHome(r, profile);
    fillInTheRest(profile);
    repairMilestones(profile); // counts start from what the earned paints and stickers prove
    return { ok: true, profile };
  } catch {
    return { ok: false, reason: 'typo' }; // a number pointed past the end of a list
  }
}

/** Uppercase, no spaces or dashes, and the look-alikes fixed (O → 0, I and L → 1). */
export function cleanCode(code: string): string {
  return code
    .toUpperCase()
    .replace(/[\s-]/g, '')
    .replace(/O/g, '0')
    .replace(/[IL]/g, '1');
}

/**
 * Works out everything a code doesn't store:
 *  - the parts on the ship are in the garage (a code from before version 4
 *    only knew those, so that's how an old pilot's parts become theirs),
 *  - the secret levels you've opened,
 *  - the story scenes you've seen (the ones for levels you've cleared),
 *  - the shop: everything already seen (no wall of NEW badges).
 *  - whether the campaign is beaten (cleared the final level, so it isn't stored).
 *  - Midnight's open levels: its secret levels, and the Snooze once unlocked.
 */
function fillInTheRest(p: Profile): void {
  const sn = p.supernova;
  const snFound = LEVELS.flatMap((l) => l.secrets ?? []).filter((s) => sn.secretsFound.includes(s.id));
  sn.levelsOpen = sn.unlocked ? [...supernovaOpenExtras(sn), ...snFound.map((s) => s.destination)] : [];
  const l = p.loadout;
  for (const id of [l.hull, l.nose, l.tail, l.shield, l.power, l.wingL, l.wingR]) {
    if (id && !p.partsOwned.includes(id)) p.partsOwned.push(id);
  }
  const found = LEVELS.flatMap((l) => l.secrets ?? []).filter((s) => p.campaign.secretsFound.includes(s.id));
  p.campaign.levelsOpen = [FIRST_LEVEL, ...found.map((s) => s.destination)];
  const done = LEVELS.filter((l) => p.campaign.levelsDone.includes(l.id) || sn.levelsDone.includes(l.id));
  p.storySeen = ['prologue', ...done.flatMap((l) => [l.story?.before, l.story?.after]).filter((s): s is string => !!s)];
  p.shopSeen = [...ITEMS, ...KIT].map((i) => i.id);
  updateCampaignBeaten(p);
  // Only what this pilot really has can be on the ship
  repairPieces(p);
  repairGizmos(p);
  repairFlights(p);
  repairPlating(p);
  repairEvolution(p);
  for (const progress of [p.campaign, sn]) repairLostStars(progress, starLevels(WORLDS, LEVELS));
}

// --- Version 3: Midnight --------------------------------------------------------------

type FlagBits = { levels: number; secrets: number; chips: number };

/** Writes the Midnight part of a version 3 code (see CODE_VERSION for the layout). */
function writeSupernova(out: BitWriter, p: Profile, bits: FlagBits, version: number): void {
  const sn = p.supernova;
  out.write(p.campaignBeaten ? 1 : 0, 1);
  out.write(sn.unlocked ? 1 : 0, 1);
  if (!sn.unlocked) return;
  out.write(sn.farRiftUnlocked ? 1 : 0, 1);
  out.write(sn.trueEnding ? 1 : 0, 1);
  writeFlags(out, CATALOG.levels, sn.levelsDone, bits.levels, version);
  writeFlags(out, CATALOG.secrets, sn.secretsFound, bits.secrets, version);
  writeFlags(out, CATALOG.chips, sn.memoryChips, bits.chips, version);
}

/** Reads it back. A restored pilot starts with the Midnight switch off. */
function readSupernova(r: BitReader, p: Profile, bits: FlagBits, version: number): void {
  const sn = p.supernova;
  p.campaignBeaten = r.read(1) === 1;
  sn.unlocked = r.read(1) === 1;
  if (!sn.unlocked) return;
  sn.farRiftUnlocked = r.read(1) === 1;
  sn.trueEnding = r.read(1) === 1;
  sn.levelsDone = readFlags(r, CATALOG.levels, bits.levels, version);
  sn.secretsFound = readFlags(r, CATALOG.secrets, bits.secrets, version);
  sn.memoryChips = readFlags(r, CATALOG.chips, bits.chips, version);
}

// --- Version 4: the garage -------------------------------------------------------------

/**
 * The parts lists, in the order the garage is written, with the slots each
 * list fills. `starter`: the FIRST part of this list is a starter part that
 * every pilot owns (the lists only grow at the end, so that never changes).
 */
type GarageList = { list: keyof typeof CATALOG; slots: (keyof Loadout)[]; starter: boolean; gun?: boolean };
const GARAGE: GarageList[] = [
  { list: 'hulls', slots: ['hull'], starter: true },
  { list: 'noses', slots: ['nose'], starter: true, gun: true },
  { list: 'tails', slots: ['tail'], starter: false, gun: true },
  { list: 'shields', slots: ['shield'], starter: true },
  { list: 'powers', slots: ['power'], starter: true },
  { list: 'wings', slots: ['wingL', 'wingR'], starter: false },
];
/** Room for 31 parts in each list (the parts on the ship already need fewer than 32). */
const GARAGE_COUNT_BITS = 5;

/**
 * Writes the garage:
 *   1 bit    anything in it besides the starter ship and what's on the ship?
 *   ...and only if there is, for each parts list (hulls, noses, tails,
 *   shields, powers, wings, in that order):
 *     1 bit    anything to say about this list?   ...and only if there is:
 *     5 bits   how far down the list to go (past there: not yours, or a gun at power 1)
 *     1 bit    do you own ALL the parts that far down? (then no yes/no bits are needed)
 *     then for each part that far down the list:
 *       - on the ship, or the list's first part (a starter): no bit, it's yours.
 *       - any other part: 1 bit, yours or not (left out if you own them all).
 *       - a gun that's yours but not on the ship: its power level, as 1 bit
 *         "powered up?" and, only if it is, 4 bits (power level - 1).
 *         (Version 5 asks "full power?" first, so a full-power gun is 2 bits.)
 * So a pilot with nothing extra in the garage adds just 1 bit.
 */
function writeGarage(out: BitWriter, p: Profile, version: number): void {
  const blocks = GARAGE.map((g) => garageBlock(p, g, version));
  const anything = blocks.some((block) => block !== null);
  out.write(anything ? 1 : 0, 1);
  if (!anything) return;
  for (const block of blocks) {
    out.write(block ? 1 : 0, 1);
    if (block) out.bits.push(...block.bits);
  }
}

/** The bits for one parts list (see writeGarage), or null if there's nothing to say. */
function garageBlock(p: Profile, g: GarageList, version: number): BitWriter | null {
  const list = CATALOG[g.list];
  // (Free parts are everybody's, so a code never spends a letter on them)
  const parts = list.map((id, i) => garagePart(p, g, i, p.partsOwned.includes(id) && getItem(id).price > 0));
  const level = (i: number) => p.gunLevels[list[i]] ?? 1;
  const worthWriting = (i: number) => (parts[i].needsBit && parts[i].owned) || (parts[i].hasLevel && level(i) > 1);
  // How far down the list there's something to say (the rest are left off)
  let count = parts.length;
  while (count > 0 && !worthWriting(count - 1)) count--;
  if (count === 0) return null;

  const block = new BitWriter();
  block.write(count, GARAGE_COUNT_BITS);
  const ownsAll = parts.slice(0, count).every((part) => !part.needsBit || part.owned);
  block.write(ownsAll ? 1 : 0, 1);
  for (let i = 0; i < count; i++) {
    if (parts[i].needsBit && !ownsAll) block.write(parts[i].owned ? 1 : 0, 1);
    if (parts[i].hasLevel) writeLevel(block, level(i), version);
  }
  return block;
}

/** Reads the garage back (see writeGarage). Parts from a newer game are skipped. */
function readGarage(r: BitReader, p: Profile, version: number): void {
  if (r.read(1) === 0) return; // nothing extra in the garage
  for (const g of GARAGE) {
    if (r.read(1) === 0) continue;
    const list = CATALOG[g.list];
    const count = r.read(GARAGE_COUNT_BITS);
    const ownsAll = r.read(1) === 1;
    for (let i = 0; i < count; i++) {
      const id = list[i]; // undefined for a part this game doesn't know yet
      const sure = garagePart(p, g, i, false); // on the ship, or a starter? Then it's yours, no bit needed
      const bought = sure.needsBit && (ownsAll || r.read(1) === 1);
      const part = garagePart(p, g, i, bought);
      if (part.owned && id && !p.partsOwned.includes(id)) p.partsOwned.push(id);
      if (part.hasLevel) {
        const level = readLevel(r, version);
        if (id && level > 1) p.gunLevels[id] = level;
      }
    }
  }
}

/**
 * What the code needs to know about part number `i` of a garage list.
 * `bought` says if it's in the pilot's garage (parts on the ship and starter parts are theirs anyway).
 */
function garagePart(p: Profile, g: GarageList, i: number, bought: boolean) {
  const id = CATALOG[g.list][i];
  const onShip = id !== undefined && g.slots.some((slot) => p.loadout[slot] === id);
  const starter = g.starter && i === 0;
  const owned = onShip || starter || bought;
  return {
    owned,
    needsBit: !onShip && !starter, // the code has to say if it's yours
    hasLevel: !!g.gun && owned && !onShip, // a gun resting in the garage
  };
}

const FULL_POWER = 11;

function writeLevel(out: BitWriter, level: number, version: number): void {
  const powered = level > 1;
  out.write(powered ? 1 : 0, 1);
  if (!powered) return;
  if (version >= 5) out.write(level >= FULL_POWER ? 1 : 0, 1);
  if (version < 5 || level < FULL_POWER) out.write(Math.min(FULL_POWER, level) - 1, 4);
}
function readLevel(r: BitReader, version: number): number {
  if (r.read(1) === 0) return 1;
  if (version >= 5 && r.read(1) === 1) return FULL_POWER;
  return range(r.read(4) + 1, 1, FULL_POWER);
}

// --- Version 4 (still): Star levels ------------------------------------------------------

/** The progress lists that keep stars, in the order a code writes them (Midnight's only once it's unlocked). */
const starLists = (p: Profile): Progress[] => (p.supernova.unlocked ? [p.campaign, p.supernova] : [p.campaign]);

/**
 * Writes the Star levels (src/systems/stars.ts):
 *   1 bit    any Star levels cleared at all?   ...and only if there are,
 *   for the campaign, then Supernova (only if it's unlocked):
 *     7 bits   how far down the levels list to go (past there: no stars)
 *     ...and only if that's more than 0:
 *     1 bit    is every level that far down at Star 3? (then nothing more)
 *     2 bits   for each level that far down: its stars, 0 to 3
 * The "no"s at the end are left off, like the yes/no lists, so a pilot
 * with no Star levels adds just 1 bit, and one with Star 3 everywhere
 * adds only a few.
 */
function writeStars(out: BitWriter, p: Profile, countBits: number): void {
  const lists = starLists(p).map((progress) => CATALOG.levels.map((id) => starsCleared(progress, id)));
  const anything = lists.some((stars) => stars.some((n) => n > 0));
  out.write(anything ? 1 : 0, 1);
  if (!anything) return;
  for (const stars of lists) {
    let count = stars.length;
    while (count > 0 && stars[count - 1] === 0) count--;
    out.write(count, countBits);
    if (count === 0) continue;
    const allTop = stars.slice(0, count).every((n) => n === MAX_STARS);
    out.write(allTop ? 1 : 0, 1);
    if (!allTop) for (const n of stars.slice(0, count)) out.write(n, 2);
  }
}

/** Reads the Star levels back (see writeStars). Stars for levels from a newer game are skipped. */
function readStars(r: BitReader, p: Profile, countBits: number): void {
  if (r.read(1) === 0) return; // no Star levels
  for (const progress of starLists(p)) {
    const stars: Record<string, number> = {};
    const count = r.read(countBits);
    const allTop = count > 0 && r.read(1) === 1;
    for (let i = 0; i < count; i++) {
      const n = allTop ? MAX_STARS : r.read(2);
      const id = CATALOG.levels[i]; // undefined for a level this game doesn't know yet
      if (id && n > 0) stars[id] = n;
    }
    progress.stars = stars;
  }
}

// --- Version 5: the Workshop ---------------------------------------------------------------

/** Flights are written up to here. Nothing needs more (buddies and ships are all grown up by then). */
const MAX_FLIGHTS = 15;

/**
 * Writes the Workshop (src/systems/workshop.ts, gizmos.ts and wingmates.ts):
 *   1 bit    anything to say?   ...and only if there is:
 *   4 bits   the Spark Burst
 *   5 + 5    the ships the wings and the engine come from (0 = the body's own)
 *   flags    gizmos owned (5-bit count), then 4 sockets of 5 bits (nose, nose, tail, tail; 0 = empty)
 *   flags    buddies owned (5-bit count), then 5 bits for the one who's flying (0 = nobody)
 *   flights  for the ships, then the buddies: a 5-bit count, then (if it's more than 0)
 *            1 bit "all at 15?", and only if they aren't, 4 bits each, up to 15
 */
function writeWorkshop(out: BitWriter, p: Profile): void {
  const block = new BitWriter();
  const l = p.loadout;
  const orNone = (list: string[], id: string | null | undefined) => (id ? list.indexOf(id) + 1 : 0);
  block.write(indexOf(CATALOG.bursts, l.burst), 4);
  block.write(orNone(CATALOG.hulls, l.wingsFrom), 5);
  block.write(orNone(CATALOG.hulls, l.engineFrom), 5);
  writeFlags(block, CATALOG.gizmos, CATALOG.gizmos.filter((id) => ownsGizmo(p, id)), 5, 5);
  for (const sockets of [l.noseGizmos, l.tailGizmos]) for (const i of [0, 1]) block.write(orNone(CATALOG.gizmos, sockets[i]), 5);
  writeFlags(block, CATALOG.mates, p.partsOwned, 5, 5);
  block.write(orNone(CATALOG.mates, l.mate), 5);
  for (const list of [CATALOG.hulls, CATALOG.mates]) {
    const flights = list.map((id) => Math.min(MAX_FLIGHTS, flightsWith(p, id)));
    let count = flights.length;
    while (count > 0 && flights[count - 1] === 0) count--;
    block.write(count, 5);
    if (count === 0) continue;
    const allUp = flights.slice(0, count).every((n) => n === MAX_FLIGHTS);
    block.write(allUp ? 1 : 0, 1);
    if (!allUp) for (const n of flights.slice(0, count)) block.write(n, 4);
  }
  const anything = block.bits.some((bit) => bit === 1); // (everything left alone is all 0s)
  out.write(anything ? 1 : 0, 1);
  if (anything) out.bits.push(...block.bits);
}

/** Reads the Workshop back (see writeWorkshop). Things from a newer game are skipped. */
function readWorkshop(r: BitReader, p: Profile): void {
  if (r.read(1) === 0) return;
  const l = p.loadout;
  l.burst = CATALOG.bursts[r.read(4)] ?? l.burst;
  l.wingsFrom = CATALOG.hulls[r.read(5) - 1] ?? null;
  l.engineFrom = CATALOG.hulls[r.read(5) - 1] ?? null;
  p.partsOwned.push(...readFlags(r, CATALOG.gizmos, 5, 5).map(gizmoPart));
  const socket = () => CATALOG.gizmos[r.read(5) - 1];
  l.noseGizmos = [socket(), socket()].filter(Boolean);
  l.tailGizmos = [socket(), socket()].filter(Boolean);
  p.partsOwned.push(...readFlags(r, CATALOG.mates, 5, 5));
  l.mate = CATALOG.mates[r.read(5) - 1] ?? null;
  for (const list of [CATALOG.hulls, CATALOG.mates]) {
    const count = r.read(5);
    const allUp = count > 0 && r.read(1) === 1;
    for (let i = 0; i < count; i++) {
      const n = allUp ? MAX_FLIGHTS : r.read(4);
      if (n > 0 && list[i]) p.flights[list[i]] = n;
    }
  }
}

// --- Version 5: plating, Lost Stars, evolved cannons and mastered ships ---------------------------------------------------------

/**
 *   1 bit    anything to say?   ...and only if there is:
 *   4 bits   how many platings are bought (src/data/platings.ts)
 *   flags    the levels whose Lost Star is home (7-bit count; only levels that
 *            hide one are on this list, see STAR_LEVELS), in the campaign
 *            and then, only if it's unlocked, the same for Midnight
 *   flags    the Nose Cannons that have evolved (5-bit count)
 *   flags    the ships that are mastered (5-bit count)
 *   cups     the Spark Runs cups: a 4-bit count, then 2 bits for each course
 * How many robots you've scrapped with the others isn't kept: they start again.
 */
/** The levels with a Lost Star, in the order of the levels list (so new ones still go at the end). */
const STAR_LEVELS = LEVELS.map((l) => l.id).filter((id) => starLevels(WORLDS, LEVELS).includes(id));

function writeHome(out: BitWriter, p: Profile): void {
  const lists = starLists(p).map((progress) => progress.lostStars ?? []);
  const mastered = masteredHulls(p);
  const anything = p.loadout.plating > 0 || [...lists, p.loadout.evolved, mastered, Object.keys(p.races.cups)].some((list) => list.length > 0);
  out.write(anything ? 1 : 0, 1);
  if (!anything) return;
  out.write(range(p.loadout.plating, 0, 15), 4);
  for (const list of lists) writeFlags(out, STAR_LEVELS, list, 7, 5);
  writeFlags(out, CATALOG.noses, p.loadout.evolved, 5, 5);
  writeFlags(out, CATALOG.hulls, mastered, 5, 5);
  writeCups(out, p);
}

function readHome(r: BitReader, p: Profile): void {
  if (r.read(1) === 0) return;
  p.loadout.plating = r.read(4);
  for (const progress of starLists(p)) progress.lostStars = readFlags(r, STAR_LEVELS, 7, 5);
  p.loadout.evolved = readFlags(r, CATALOG.noses, 5, 5);
  for (const id of readFlags(r, CATALOG.hulls, 5, 5)) p.robotsBy[id] = MASTER_ROBOTS;
  readCups(r, p);
}

/**
 * Race cups (src/systems/race.ts). The ghosts stay on the iPad: they have their own codes.
 */
function writeCups(out: BitWriter, p: Profile): void {
  const cups = RACE_COURSES.map((c) => range(p.races.cups[c.id] ?? 0, 0, 3));
  while (cups.length > 0 && cups[cups.length - 1] === 0) cups.pop();
  out.write(cups.length, 4);
  for (const cup of cups) out.write(cup, 2);
}

function readCups(r: BitReader, p: Profile): void {
  const count = r.read(4);
  for (let i = 0; i < count; i++) {
    const cup = r.read(2);
    if (cup > 0 && RACE_COURSES[i]) p.races.cups[RACE_COURSES[i].id] = cup;
  }
}

// --- Little helpers ------------------------------------------------------------------

const indexOf = (list: string[], id: string) => Math.max(0, list.indexOf(id));
const range = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

function pick(list: string[], index: number): string {
  if (index >= list.length) throw new Error('No such item');
  return list[index];
}
const pickOrNone = (list: string[], n: number) => (n === 0 ? null : pick(list, n - 1));

/**
 * A count, then one yes/no bit for each entry in the list. The "no"s at the
 * end are left off (the count says where to stop), so a new pilot's code stays short.
 * From version 5, 1 bit right after the count says "yes to all of them!", and
 * then no yes/no bits are needed (a list with nothing in it skips that bit).
 */
function writeFlags(out: BitWriter, list: string[], have: string[], countBits: number, version: number): void {
  let count = list.length;
  while (count > 0 && !have.includes(list[count - 1])) count--;
  out.write(count, countBits);
  if (version >= 5 && count > 0) {
    const all = list.slice(0, count).every((id) => have.includes(id));
    out.write(all ? 1 : 0, 1);
    if (all) return;
  }
  for (const id of list.slice(0, count)) out.write(have.includes(id) ? 1 : 0, 1);
}
function readFlags(r: BitReader, list: string[], countBits: number, version: number): string[] {
  const count = r.read(countBits);
  if (version >= 5 && count > 0 && r.read(1) === 1) return list.slice(0, count);
  const out: string[] = [];
  for (let i = 0; i < count; i++) if (r.read(1) === 1 && list[i]) out.push(list[i]); // unknown ones (from a newer game) are skipped
  return out;
}

/** The most groups of 4 letters that fit on one line of the grown-ups screen. */
const GROUPS_PER_LINE = 8;
const MAX_LINES = 5;

/**
 * The most letters the Restore screen takes. The longest code there can be
 * today is about 150 (everything owned, with every number different); a pilot who
 * really finished everything has under 90. tests/saveCode.test.ts checks this.
 */
export const MAX_CODE_LETTERS = 240;

/**
 * "ABCD-EFGH-JKMN-PQRS-TVWX-YZ01" → shorter lines of about the same length,
 * so a long code fits on screen: one line for a short code, two for most,
 * three or four for a long late-game code with a big garage. The very longest
 * ones get longer lines too, so they never need more than five.
 */
export function codeLines(code: string): string {
  const groups = code.split('-');
  if (groups.length <= 5) return code;
  const lines = Math.min(MAX_LINES, Math.max(2, Math.ceil(groups.length / GROUPS_PER_LINE)));
  const perLine = Math.ceil(groups.length / lines);
  const out: string[] = [];
  for (let i = 0; i < groups.length; i += perLine) out.push(groups.slice(i, i + perLine).join('-'));
  return out.join('\n');
}
