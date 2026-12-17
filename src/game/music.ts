/**
 * MUSIC PLAYER: what the rest of the game calls to play a song.
 *
 *   music.play(scene, 'rustfall')   → starts a song (fades the last one out)
 *   music.duck(true)                → quieter, for the pause menu
 *   music.setVolume(0)              → off
 *
 * Songs are written as notes in src/data/music.ts, and the band in
 * src/game/band.ts plays them. If there's a real music file
 * (music-<id>.mp3), that plays instead.
 */
import Phaser from 'phaser';
import { MUSIC_VOLUME } from '../config/tuning';
import { getSong } from '../data/registry';
import { Band } from './band';

class MusicPlayer {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private band: Band | null = null;
  private file: Phaser.Sound.BaseSound | null = null;
  private current: string | null = null;
  private volume = 1;
  private ducked = false;

  /** Starts a song by id. Does nothing if it's already playing. */
  play(scene: Phaser.Scene, id: string): void {
    if (this.current === id) return;
    this.current = id;
    if (scene.sound.locked) {
      // iPads only allow sound after the first tap
      scene.sound.once(Phaser.Sound.Events.UNLOCKED, () => {
        if (this.current === id) this.start(scene, id);
      });
      return;
    }
    this.start(scene, id);
  }

  /** Fades the music out. */
  stop(): void {
    this.current = null;
    this.fadeOut();
  }

  /** 0 = off, 1 = full. */
  setVolume(v: number): void {
    this.volume = v;
    this.applyVolume();
  }

  /** Makes the music quieter while a menu is open. */
  duck(on: boolean): void {
    this.ducked = on;
    this.applyVolume();
  }

  private get level(): number {
    return MUSIC_VOLUME * this.volume * (this.ducked ? 0.35 : 1);
  }

  private applyVolume(): void {
    if (this.master && this.ctx) this.master.gain.setTargetAtTime(this.level, this.ctx.currentTime, 0.1);
    if (this.file && 'setVolume' in this.file) (this.file as Phaser.Sound.WebAudioSound).setVolume(this.level);
  }

  private start(scene: Phaser.Scene, id: string): void {
    this.fadeOut();
    // A real music file, if it's there
    const fileKey = `music-${id}`;
    if (scene.cache.audio.exists(fileKey)) {
      this.file = scene.sound.add(fileKey, { loop: getSong(id).loop, volume: this.level });
      this.file.play();
      return;
    }
    const manager = scene.sound;
    if (!(manager instanceof Phaser.Sound.WebAudioSoundManager)) return;
    this.setup(manager);
    this.band!.play(getSong(id));
  }

  private fadeOut(): void {
    if (this.file) {
      const f = this.file;
      this.file = null;
      f.stop();
      f.destroy();
    }
    this.band?.stop();
  }

  /** Makes the volume knob and hires the band, once. */
  private setup(manager: Phaser.Sound.WebAudioSoundManager): void {
    if (this.ctx) return;
    this.ctx = manager.context;
    this.master = this.ctx.createGain();
    this.master.gain.value = this.level;
    this.master.connect(manager.destination);
    this.band = new Band(this.ctx, this.master);
    this.band.onEnd = () => (this.current = null);
  }
}

/** The one music player for the whole game. */
export const music = new MusicPlayer();
