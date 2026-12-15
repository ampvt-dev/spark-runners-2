/**
 * SPARK BURSTS ON SCREEN: runs and draws every Burst that takes a while
 * (Time Freeze, Mega Beam, Magnet Storm, Lantern Dome). A Nova is over at
 * once, so the level scene does that one itself.
 *
 * Each ship can have one Burst going: ours, and (in co-op) each friend's. A
 * friend's Burst is drawn here too, and freezes the world or shelters us
 * here, but the robots it hurts come from their iPad, like their shots do.
 *
 * The rules (how far, how hard, how long) are in src/systems/bursts.ts.
 */
import Phaser from 'phaser';
import { GAME_H, GAME_W } from '../config/display';
import type { SparkBurst } from '../data/bursts';
import { BEAM_HALF_WIDTH, DOME_RADIUS, LiveBurst, STORM_EATS, STORM_REACH, beamDamage, domeDamage, inBeam, stormPull, touchesDome } from '../systems/bursts';
import type { Point } from '../systems/motion';
import { playSound } from './audio';
import type { BossFight } from './BossFight';
import type { BossRobot } from './objects/Boss';
import type { Bullet } from './objects/Bullet';
import type { Player } from './objects/Player';
import type { Robot } from './objects/Robot';

/** What a Burst can touch in the level. */
export interface BurstWorld {
  robots(): Robot[];
  bullets(): Bullet[];
  boss(): BossRobot | null;
  bossFight(): BossFight | null;
  hitRobot(robot: Robot, damage: number): void;
  hitBoss(damage: number): void;
  sparkle(x: number, y: number): void;
}

interface ShipBurst {
  ship: Player;
  mine: boolean;
  live: LiveBurst;
}

/** Robots, pickups and shots are drawn under these; the ships (30) over them. */
const DEPTH = 28;
/** A Burst blinks when this many seconds (or fewer) are left. */
const BLINK_FROM = 0.8;

export class SparkBursts {
  private ships = new Map<number, ShipBurst>();
  private paper: Phaser.GameObjects.Graphics; // beams, rings and domes, drawn fresh every frame
  private frost: Phaser.GameObjects.Rectangle; // the cold blue over a frozen world
  private time = 0;

  constructor(
    private scene: Phaser.Scene,
    private world: BurstWorld,
  ) {
    this.paper = scene.add.graphics().setDepth(DEPTH).setBlendMode(Phaser.BlendModes.ADD);
    this.frost = scene.add.rectangle(GAME_W / 2, GAME_H / 2, GAME_W * 1.5, GAME_H * 1.5, 0x8fd8ff).setDepth(DEPTH - 1).setAlpha(0);
  }

  /** A ship (in `seat`) set off its Burst. Returns which one it was. */
  start(seat: number, ship: Player, burstId: string, mine: boolean): SparkBurst {
    const entry = this.ships.get(seat) ?? { ship, mine, live: new LiveBurst() };
    entry.ship = ship;
    entry.mine = mine;
    this.ships.set(seat, entry);
    const burst = entry.live.start(burstId);
    playSound(this.scene, burst.sound);
    return burst;
  }

  /** That ship burst or left: its Burst stops. */
  stop(seat: number): void {
    this.ships.get(seat)?.live.stop();
  }

  private get going(): ShipBurst[] {
    return [...this.ships.values()].filter((s) => s.live.burst !== null && !s.ship.destroyed);
  }
  /** Is any Burst still going? (They all turn the night into day.) */
  get any(): boolean {
    return this.going.length > 0;
  }
  /** Somebody froze time: only ships and their shots move. */
  get frozen(): boolean {
    return this.going.some((s) => s.live.is('time-freeze'));
  }
  /** Our Magnet Storm is on: every pickup flies to us. */
  get storming(): boolean {
    return this.going.some((s) => s.mine && s.live.is('magnet-storm'));
  }
  /** Is this spot safe under somebody's Lantern Dome? */
  covers(at: Point): boolean {
    return this.going.some((s) => s.live.is('lantern-dome') && touchesDome(s.ship, at, 0));
  }

  /** Every frame, after the ships have moved. */
  update(dt: number): void {
    this.time += dt;
    this.paper.clear();
    let frost = 0;
    for (const s of this.going) {
      const left = s.live.left;
      const blink = left < BLINK_FROM && Math.floor(this.time * 12) % 2 === 0;
      const id = s.live.burst!.id;
      const hits = s.live.tick(dt);
      if (id === 'time-freeze') {
        frost = Math.max(frost, blink ? 0.1 : 0.22);
        this.drawClock(s);
      } else if (id === 'mega-beam') {
        this.beam(s, hits);
      } else if (id === 'magnet-storm') {
        this.storm(s);
      } else if (id === 'lantern-dome') {
        this.dome(s, hits, blink);
      }
    }
    this.frost.setAlpha(this.frost.alpha + (frost - this.frost.alpha) * Math.min(1, dt * 10));
  }

  // --- Time Freeze ---------------------------------------------------------------------

  /** A ring round the ship that runs down like a clock. */
  private drawClock(s: ShipBurst): void {
    const { x, y } = s.ship;
    const from = -Math.PI / 2;
    this.paper.lineStyle(3, 0xffffff, 0.35).strokeCircle(x, y, 62);
    this.paper.lineStyle(7, 0x9fe8ff, 0.95).beginPath().arc(x, y, 62, from, from + Math.PI * 2 * (1 - s.live.progress)).strokePath();
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      this.paper.lineStyle(3, 0xffffff, 0.9).lineBetween(x + Math.cos(a) * 52, y + Math.sin(a) * 52, x + Math.cos(a) * 58, y + Math.sin(a) * 58);
    }
  }

  // --- Mega Beam -----------------------------------------------------------------------

  private beam(s: ShipBurst, hits: number): void {
    const { ship } = s;
    const from = { x: ship.x, y: ship.y + ship.hull.muzzle.y };
    for (const b of this.world.bullets()) {
      if (!inBeam(from, b, b.radius)) continue;
      this.world.sparkle(b.x, b.y);
      b.kill();
    }
    if (s.mine && hits > 0) {
      const damage = beamDamage(ship.noseDamage) * hits;
      for (const r of this.world.robots()) {
        if (!r.active || r.y < 0 || !inBeam(from, r, r.kind.hitRadius)) continue;
        this.world.sparkle(r.x + Phaser.Math.Between(-14, 14), r.y + Phaser.Math.Between(-14, 14));
        this.world.hitRobot(r, damage);
      }
      const boss = this.world.boss();
      this.world.bossFight()?.beam(from, damage);
      if (boss?.solid && inBeam(from, boss, boss.data.hitRadius)) {
        this.world.sparkle(boss.x + Phaser.Math.Between(-40, 40), boss.y + Phaser.Math.Between(0, 40));
        this.world.hitBoss(damage);
      }
      this.scene.cameras.main.shake(90, 0.003);
    }
    // It opens fast, throbs, and closes to a thread at the end
    const k = s.live.progress;
    const open = Math.min(1, k * 14) * Math.min(1, (1 - k) * 8);
    const half = BEAM_HALF_WIDTH * open * (1 + Math.sin(this.time * 46) * 0.05);
    const tall = from.y + 60;
    const layers: [number, number, number][] = [[1.25, 0x1c7fe0, 0.28], [1, 0x43edff, 0.5], [0.62, 0xbdf6ff, 0.7], [0.3, 0xffffff, 1]];
    for (const [width, color, alpha] of layers) {
      this.paper.fillStyle(color, alpha).fillRect(from.x - half * width, -60, half * width * 2, tall);
      this.paper.fillEllipse(from.x, from.y, half * width * 2.1, half * width * 0.9);
    }
    // Rings of light racing up it
    for (let i = 0; i < 5; i++) {
      const up = (this.time * 1.9 + i / 5) % 1;
      this.paper.lineStyle(4, 0xffffff, 0.6 * open).strokeEllipse(from.x, from.y - up * from.y, half * 2.3, half * 0.5);
    }
  }

  // --- Magnet Storm --------------------------------------------------------------------

  private storm(s: ShipBurst): void {
    const { ship } = s;
    for (const b of this.world.bullets()) {
      const pull = stormPull(ship, b);
      if (!pull) continue;
      b.vx = pull.x;
      b.vy = pull.y;
      if (Math.hypot(b.x - ship.x, b.y - ship.y) > STORM_EATS) continue;
      this.world.sparkle(b.x, b.y);
      playSound(this.scene, 'sfx-bubble-eat');
      b.kill();
    }
    // A whirlpool: three arms, winding in
    const fade = Math.min(1, (1 - s.live.progress) * 6);
    for (let arm = 0; arm < 3; arm++) {
      const turn = this.time * 5 + (arm / 3) * Math.PI * 2;
      this.paper.lineStyle(5, arm === 1 ? 0xffd277 : 0xff9f5a, 0.55 * fade).beginPath();
      for (let i = 0; i <= 18; i++) {
        const k = i / 18;
        const r = STORM_EATS + (STORM_REACH - STORM_EATS) * k;
        const a = turn + k * 3.4;
        const x = ship.x + Math.cos(a) * r;
        const y = ship.y + Math.sin(a) * r;
        if (i === 0) this.paper.moveTo(x, y);
        else this.paper.lineTo(x, y);
      }
      this.paper.strokePath();
    }
    this.paper.lineStyle(4, 0xfff3d8, 0.8 * fade).strokeCircle(ship.x, ship.y, STORM_EATS);
  }

  // --- Lantern Dome --------------------------------------------------------------------

  private dome(s: ShipBurst, hits: number, blink: boolean): void {
    const { ship } = s;
    for (const b of this.world.bullets()) {
      if (!touchesDome(ship, b, b.radius)) continue;
      this.world.sparkle(b.x, b.y);
      playSound(this.scene, 'sfx-bubble-eat');
      b.kill();
    }
    if (s.mine && hits > 0) {
      const damage = domeDamage(ship.noseDamage) * hits;
      for (const r of this.world.robots()) {
        if (!r.active || r.kind.ground || !touchesDome(ship, r, r.kind.hitRadius)) continue;
        this.world.sparkle(r.x, r.y);
        playSound(this.scene, 'sfx-bonk');
        this.world.hitRobot(r, damage);
      }
    }
    const size = DOME_RADIUS * Math.min(1, s.live.progress * 16 + 0.2) * (1 + Math.sin(this.time * 4) * 0.02);
    const glow = blink ? 0.35 : 1;
    this.paper.fillStyle(0xffd98a, 0.16 * glow).fillCircle(ship.x, ship.y, size).fillCircle(ship.x, ship.y, size * 0.7);
    this.paper.lineStyle(10, 0xffc46b, 0.35 * glow).strokeCircle(ship.x, ship.y, size - 3);
    this.paper.lineStyle(4, 0xfff6d8, glow).strokeCircle(ship.x, ship.y, size);
    // The ribs of a paper lantern
    for (const k of [0.35, 0.75]) this.paper.lineStyle(2, 0xfff6d8, 0.4 * glow).strokeEllipse(ship.x, ship.y, size * 2 * k, size * 2);
  }
}
