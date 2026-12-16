/**
 * AUDIO
 *
 * Call `playSound(scene, 'sfx-shot')` from anywhere.
 *  - If the real sound file is in public/assets/audio, it plays that.
 *  - Otherwise it makes a little synth "bleep" so the game is never silent.
 *
 * iPad rule: browsers only allow sound after the first tap. Phaser handles
 * that unlock for us; until then, sounds are silently skipped.
 */
import Phaser from 'phaser';

type Wave = OscillatorType | 'noise';

interface Synth {
  wave: Wave;
  from: number; // starting pitch (Hz), or filter cutoff for noise
  to: number; // ending pitch
  secs: number; // length
  vol: number; // loudness, 0–1
  minGap?: number; // seconds before the same sound can play again
}

/** Placeholder bleeps, one per sound key. Tweak these freely! */
const SYNTHS: Record<string, Synth> = {
  'sfx-shot': { wave: 'square', from: 900, to: 500, secs: 0.05, vol: 0.025, minGap: 0.07 },
  'sfx-hit': { wave: 'triangle', from: 320, to: 180, secs: 0.05, vol: 0.08, minGap: 0.03 },
  'sfx-explode': { wave: 'noise', from: 2400, to: 120, secs: 0.35, vol: 0.35 },
  'sfx-pickup-scrap': { wave: 'square', from: 1200, to: 1900, secs: 0.08, vol: 0.05, minGap: 0.04 },
  'sfx-pickup-power': { wave: 'triangle', from: 400, to: 1400, secs: 0.3, vol: 0.12 },
  'sfx-shield-hit': { wave: 'sine', from: 700, to: 250, secs: 0.18, vol: 0.18 },
  'sfx-armor-hit': { wave: 'sawtooth', from: 180, to: 60, secs: 0.22, vol: 0.16 },
  'sfx-ui-tap': { wave: 'sine', from: 660, to: 990, secs: 0.06, vol: 0.15 },
  'sfx-ui-buy': { wave: 'square', from: 900, to: 1500, secs: 0.12, vol: 0.06, minGap: 0.05 },
  'sfx-ui-error': { wave: 'square', from: 220, to: 160, secs: 0.2, vol: 0.08 },
  'sfx-spark-burst': { wave: 'noise', from: 300, to: 6000, secs: 0.8, vol: 0.4 },
  'sfx-level-clear': { wave: 'triangle', from: 520, to: 1560, secs: 0.9, vol: 0.18 },
  'sfx-warp-detected': { wave: 'square', from: 600, to: 1200, secs: 0.5, vol: 0.08 },
  'sfx-ui-sell': { wave: 'square', from: 1300, to: 700, secs: 0.12, vol: 0.06 },
  'sfx-droid-blip-1': { wave: 'square', from: 880, to: 1320, secs: 0.09, vol: 0.05 },
  'sfx-power-stall': { wave: 'sawtooth', from: 260, to: 70, secs: 0.45, vol: 0.12, minGap: 0.5 },
  'sfx-boss-warning': { wave: 'sawtooth', from: 330, to: 660, secs: 0.7, vol: 0.09 },
  'sfx-saw-bite': { wave: 'sawtooth', from: 260, to: 150, secs: 0.06, vol: 0.06, minGap: 0.06 },
  'sfx-missile-launch': { wave: 'noise', from: 500, to: 2600, secs: 0.22, vol: 0.12, minGap: 0.08 },
  'sfx-boom': { wave: 'noise', from: 1800, to: 90, secs: 0.3, vol: 0.28, minGap: 0.05 },
  'sfx-boss-clink': { wave: 'square', from: 2400, to: 2100, secs: 0.05, vol: 0.04, minGap: 0.08 }, // a shot bounces off a guarded boss
  'sfx-boss-move': { wave: 'triangle', from: 520, to: 880, secs: 0.35, vol: 0.12, minGap: 0.3 }, // a boss winds up a signature move
  // Rare power-ups (src/data/boosts.ts): one sound each when you grab it, and one when any runs out
  'sfx-boost-full-blast': { wave: 'sawtooth', from: 300, to: 1800, secs: 0.45, vol: 0.1 },
  'sfx-boost-shimmer-shell': { wave: 'sine', from: 1400, to: 2600, secs: 0.5, vol: 0.16 },
  'sfx-boost-zoom-juice': { wave: 'square', from: 500, to: 2200, secs: 0.3, vol: 0.07 },
  'sfx-close-call': { wave: 'sine', from: 1500, to: 2300, secs: 0.05, vol: 0.05, minGap: 0.08 },
  'sfx-unlock': { wave: 'triangle', from: 520, to: 1560, secs: 0.5, vol: 0.14 },
  'sfx-star-free': { wave: 'sine', from: 620, to: 2480, secs: 0.9, vol: 0.2 },
  'sfx-boing': { wave: 'triangle', from: 150, to: 620, secs: 0.28, vol: 0.2, minGap: 0.15 },
  'sfx-gust': { wave: 'noise', from: 300, to: 1100, secs: 1.1, vol: 0.12, minGap: 0.6 },
  'sfx-crystal': { wave: 'sine', from: 2600, to: 900, secs: 0.4, vol: 0.18, minGap: 0.1 },
  'sfx-twinkle-hit': { wave: 'sine', from: 1500, to: 700, secs: 0.16, vol: 0.12, minGap: 0.1 },
  'sfx-lava-spurt': { wave: 'noise', from: 260, to: 1900, secs: 0.5, vol: 0.16, minGap: 0.2 },
  // Spark Runners 2: new cannons, ship moves, lanterns, the Streak meter and Magpie Bots
  'sfx-zap': { wave: 'sawtooth', from: 1700, to: 420, secs: 0.07, vol: 0.035, minGap: 0.07 },
  'sfx-boomerang': { wave: 'triangle', from: 380, to: 820, secs: 0.16, vol: 0.07, minGap: 0.1 },
  'sfx-kernel': { wave: 'square', from: 420, to: 620, secs: 0.05, vol: 0.03, minGap: 0.07 },
  'sfx-popcorn': { wave: 'square', from: 1300, to: 600, secs: 0.05, vol: 0.04, minGap: 0.04 },
  'sfx-move-zip': { wave: 'noise', from: 700, to: 5200, secs: 0.2, vol: 0.22 },
  'sfx-move-bubble': { wave: 'sine', from: 260, to: 900, secs: 0.3, vol: 0.2 },
  'sfx-move-magnet': { wave: 'triangle', from: 180, to: 760, secs: 0.45, vol: 0.18 },
  'sfx-move-split': { wave: 'square', from: 420, to: 1260, secs: 0.2, vol: 0.09 },
  'sfx-move-blink': { wave: 'sine', from: 1500, to: 500, secs: 0.14, vol: 0.2 },
  'sfx-move-bees': { wave: 'sawtooth', from: 190, to: 250, secs: 0.5, vol: 0.09 },
  'sfx-move-flare': { wave: 'triangle', from: 900, to: 2400, secs: 0.5, vol: 0.16 },
  'sfx-move-bonk': { wave: 'sawtooth', from: 120, to: 420, secs: 0.3, vol: 0.16 },
  'sfx-race-beep': { wave: 'square', from: 520, to: 520, secs: 0.16, vol: 0.09 },
  'sfx-race-go': { wave: 'square', from: 1040, to: 1040, secs: 0.45, vol: 0.1 },
  'sfx-race-gate': { wave: 'triangle', from: 880, to: 1320, secs: 0.1, vol: 0.16 },
  'sfx-race-gold': { wave: 'triangle', from: 1100, to: 1980, secs: 0.22, vol: 0.18 },
  'sfx-race-miss': { wave: 'sine', from: 300, to: 190, secs: 0.16, vol: 0.12 },
  'sfx-race-bump': { wave: 'square', from: 420, to: 120, secs: 0.26, vol: 0.12 },
  'sfx-race-finish': { wave: 'triangle', from: 520, to: 1560, secs: 0.7, vol: 0.2 },
  'sfx-emote': { wave: 'triangle', from: 620, to: 930, secs: 0.12, vol: 0.14 },
  'sfx-honk': { wave: 'square', from: 330, to: 300, secs: 0.3, vol: 0.09 },
  'sfx-wake-up': { wave: 'triangle', from: 440, to: 1320, secs: 0.4, vol: 0.18 },
  'sfx-mega-burst': { wave: 'sawtooth', from: 90, to: 900, secs: 0.8, vol: 0.2 },
  'sfx-move-tiptoe': { wave: 'sine', from: 520, to: 240, secs: 0.35, vol: 0.12 },
  'sfx-move-sunup': { wave: 'triangle', from: 520, to: 1560, secs: 0.7, vol: 0.17 },
  'sfx-bonk': { wave: 'square', from: 260, to: 90, secs: 0.12, vol: 0.16, minGap: 0.05 },
  'sfx-bubble-eat': { wave: 'sine', from: 900, to: 420, secs: 0.07, vol: 0.1, minGap: 0.04 },
  'sfx-clap': { wave: 'square', from: 190, to: 70, secs: 0.12, vol: 0.2 },
  'sfx-lantern': { wave: 'triangle', from: 620, to: 1240, secs: 0.4, vol: 0.16 },
  'sfx-streak-full': { wave: 'triangle', from: 780, to: 1960, secs: 0.45, vol: 0.13 },
  'sfx-streak-lost': { wave: 'triangle', from: 520, to: 200, secs: 0.3, vol: 0.1 },
  'sfx-magpie-snatch': { wave: 'square', from: 1700, to: 900, secs: 0.08, vol: 0.06, minGap: 0.05 },
  // Spark Burst types (src/data/bursts.ts; a Nova uses sfx-spark-burst)
  'sfx-burst-freeze': { wave: 'sine', from: 2400, to: 300, secs: 0.9, vol: 0.2 },
  'sfx-burst-beam': { wave: 'sawtooth', from: 90, to: 240, secs: 2.4, vol: 0.16 },
  'sfx-burst-storm': { wave: 'noise', from: 400, to: 3200, secs: 1.6, vol: 0.28 },
  'sfx-burst-dome': { wave: 'triangle', from: 320, to: 960, secs: 0.8, vol: 0.2 },
  // Wingmates
  'sfx-mate-squish': { wave: 'sine', from: 520, to: 180, secs: 0.14, vol: 0.16 },
  'sfx-mate-song': { wave: 'square', from: 660, to: 1320, secs: 0.6, vol: 0.06 },
  'sfx-boost-end': { wave: 'triangle', from: 700, to: 260, secs: 0.3, vol: 0.12, minGap: 0.2 },
};

const lastPlayed = new Map<string, number>();
let noiseBuffer: AudioBuffer | null = null;

function webAudio(scene: Phaser.Scene): Phaser.Sound.WebAudioSoundManager | null {
  const manager = scene.sound;
  return manager instanceof Phaser.Sound.WebAudioSoundManager ? manager : null;
}

export function playSound(scene: Phaser.Scene, key: string): void {
  if (scene.sound.locked) return; // no first tap yet
  if (scene.cache.audio.exists(key)) {
    scene.sound.play(key);
    return;
  }
  const synth = SYNTHS[key];
  const manager = webAudio(scene);
  if (!synth || !manager) return;

  const ctx = manager.context;
  const now = ctx.currentTime;
  if (synth.minGap && now - (lastPlayed.get(key) ?? -1) < synth.minGap) return;
  lastPlayed.set(key, now);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(synth.vol, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + synth.secs);
  gain.connect(manager.destination);

  if (synth.wave === 'noise') {
    const source = ctx.createBufferSource();
    source.buffer = getNoise(ctx);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(synth.from, now);
    filter.frequency.exponentialRampToValueAtTime(synth.to, now + synth.secs);
    source.connect(filter).connect(gain);
    source.start(now);
    source.stop(now + synth.secs);
  } else {
    const osc = ctx.createOscillator();
    osc.type = synth.wave;
    osc.frequency.setValueAtTime(synth.from, now);
    osc.frequency.exponentialRampToValueAtTime(synth.to, now + synth.secs);
    osc.connect(gain);
    osc.start(now);
    osc.stop(now + synth.secs);
  }
}

/** One second of random static, made once and reused for explosions. */
export function getNoise(ctx: BaseAudioContext): AudioBuffer {
  if (!noiseBuffer) {
    noiseBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  return noiseBuffer;
}
