/**
 * THE STICKER BOOK: everything a pilot can earn, on pages of stickers.
 *
 * A sticker you have is bright. One you don't have yet is a dark shape, with
 * how to get it and how close you are. Nothing in here is ever sold.
 *
 * bookPages() works the whole book out from the save, so there's nothing extra
 * to remember: do the thing, and the sticker is there.
 * The screen is src/scenes/StickerBookScene.ts. No Phaser here, so
 * tests/stickerBook.test.ts can check it.
 */
import { EVOLUTIONS } from '../data/evolutions';
import { HULLS } from '../data/hulls';
import { NIGHT_LOGS } from '../data/nightLogs';
import { RACE_COURSES } from '../data/races';
import { NOSE_CANNONS } from '../data/noseCannons';
import { WINGMATES } from '../data/wingmates';
import { BOSSES, LEVELS, WORLDS } from '../data/worlds';
import { EVOLVE_ROBOTS, MASTER_ROBOTS, evolvedCannon, isEvolved, robotsWith } from './evolution';
import { starLevels } from './lostStars';
import { EARNABLE, goalText, progressToward } from './milestones';
import type { Profile } from './save';
import { courseOpen } from './race';
import { masteredSprite } from './shipLook';
import { trophies } from './station';
import { shownInShop } from './supernova';
import { hiddenWorldOpen } from './unlocks';
import { LEVEL_AT, flightsWith } from './wingmates';

export interface Sticker {
  name: string;
  how: string; // how to get it, 12 words or fewer
  art?: string; // its picture...
  paint?: number; // ...or a blob of this paint
  have: number;
  need: number;
  waiting?: boolean; // all counted up, but there's still a button to press (EVOLVE!)
}

export interface BookPage {
  title: string;
  stickers: Sticker[];
}

/** Is this sticker in the book yet? */
export const isStuck = (s: Sticker): boolean => !s.waiting && s.have >= s.need;

/** The pictures for the Trophy Room's five big counts, in its order. */
const COUNT_ART = ['pickup-lost-star', 'map-node-level-lit', 'icon-nose-rivet-blaster', 'map-node-secret', 'icon-night-log'];
const COUNT_HOW = ['Free every star from its jar', 'Clear every level', 'Beat every boss', 'Find every secret way', "Catch every page of Dot's diary"];

export function bookPages(p: Profile): BookPage[] {
  const done = (levelId: string) => p.campaign.levelsDone.includes(levelId) || p.supernova.levelsDone.includes(levelId);
  const starHome = (levelId: string) => [p.campaign, p.supernova].some((mode) => mode.lostStars?.includes(levelId));
  const withStars = starLevels(WORLDS, LEVELS);
  const secrets = LEVELS.flatMap((l) => (l.secrets ?? []).map((s) => s.id));

  return [
    {
      title: 'The Big Five',
      stickers: trophies(p, WORLDS, LEVELS, NIGHT_LOGS.map((l) => l.id), secrets).map((t, i) => ({ name: t.name, how: COUNT_HOW[i], art: COUNT_ART[i], have: t.got, need: t.of })),
    },
    {
      title: 'Worlds',
      stickers: WORLDS.map((world) => {
        const stars = withStars.filter((id) => world.levels.includes(id));
        const secret = (world.hidden && !hiddenWorldOpen(p.campaign, world)) || (world.supernovaOnly && !p.supernova.farRiftUnlocked);
        return { name: secret ? '???' : world.name, how: 'Bring all its Lost Stars home', art: `planet-${world.id}`, have: stars.filter(starHome).length, need: stars.length };
      }),
    },
    {
      title: 'Bosses',
      stickers: LEVELS.filter((l) => l.boss).map((l) => {
        const boss = BOSSES.find((b) => b.id === l.boss)!;
        const beaten = done(l.id);
        return { name: beaten ? boss.name : '???', how: beaten ? 'Beaten!' : `Somebody in ${l.name}`, art: boss.phases[0].sprite, have: beaten ? 1 : 0, need: 1 };
      }),
    },
    {
      title: 'Race cups',
      stickers: RACE_COURSES.map((course) => ({ name: courseOpen(p, course) ? course.name : '???', how: 'Beat Vega for the gold cup', art: 'race-cup-gold', have: p.races.cups[course.id] ?? 0, need: 3 })),
    },
    {
      title: 'Paints and ship stickers',
      stickers: EARNABLE.map((item) => {
        const { have, need, done: earned } = progressToward(p, item.earn);
        const mine = earned || p.cosmeticsOwned.includes(item.id);
        return { name: item.name, how: goalText(item.earn), ...(item.kind === 'paint' ? { paint: item.color } : { art: item.art }), have: mine ? need : have, need };
      }),
    },
    {
      title: 'Evolved Nose Cannons',
      stickers: EVOLUTIONS.filter((e) => shownInShop(NOSE_CANNONS.find((n) => n.id === e.cannon)!, p)).map((e) => {
        const cannon = NOSE_CANNONS.find((n) => n.id === e.cannon)!;
        const evolved = isEvolved(p.loadout, cannon.id);
        const robots = Math.min(EVOLVE_ROBOTS, robotsWith(p, cannon.id));
        const ready = robots >= EVOLVE_ROBOTS;
        return {
          name: evolved ? e.name : cannon.name,
          how: evolved ? e.trick : ready ? 'Power 11? Then EVOLVE it!' : `Scrap ${EVOLVE_ROBOTS} robots with it`,
          art: evolvedCannon(cannon).icon,
          have: robots, // (an evolved one has had its 300: see repairEvolution)
          need: EVOLVE_ROBOTS,
          waiting: ready && !evolved,
        };
      }),
    },
    {
      title: 'Mastered ships',
      stickers: HULLS.filter((h) => shownInShop(h, p)).map((h) => ({ name: h.name, how: `Scrap ${MASTER_ROBOTS} robots with it`, art: masteredSprite(h.sprites), have: Math.min(MASTER_ROBOTS, robotsWith(p, h.id)), need: MASTER_ROBOTS })),
    },
    {
      title: 'Grown-up buddies',
      stickers: WINGMATES.map((m) => {
        const top = LEVEL_AT[LEVEL_AT.length - 1];
        return { name: m.name, how: `Clear ${top} levels together`, art: m.icon, have: Math.min(top, flightsWith(p, m.id)), need: top };
      }),
    },
  ];
}

/** "43 of 97 stickers". */
export function bookTotal(pages: BookPage[]): { got: number; of: number } {
  const all = pages.flatMap((page) => page.stickers);
  return { got: all.filter(isStuck).length, of: all.length };
}

/** A long page turns into two or more, so every screen holds at most `most` stickers. */
export function splitPages(pages: BookPage[], most: number): BookPage[] {
  return pages.flatMap((page) =>
    Array.from({ length: Math.max(1, Math.ceil(page.stickers.length / most)) }, (_, i) => ({ title: page.title, stickers: page.stickers.slice(i * most, (i + 1) * most) })),
  );
}
