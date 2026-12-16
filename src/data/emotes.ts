/**
 * EMOTE STICKERS: what pilots can say to each other in a co-op game.
 *
 * There's no typing and no talking: you can only pick from this list. So
 * nobody can ever say anything unkind, even by accident.
 *
 * iPads send a sticker's PLACE in this list, so new ones go at the END.
 */
export interface Emote {
  words: string; // what the bubble says (the code writes it: no words in pictures)
  icon: string;
  color: number;
  sound: string;
}

export const EMOTES: Emote[] = [
  { words: 'Nice!', icon: 'icon-emote-nice', color: 0xffd277, sound: 'sfx-emote' },
  { words: 'Help!', icon: 'icon-emote-help', color: 0xff8f7a, sound: 'sfx-emote' },
  { words: 'Ha ha!', icon: 'icon-emote-ha', color: 0x9be27a, sound: 'sfx-emote' },
  { words: 'Thank you!', icon: 'icon-emote-thanks', color: 0xc9b8ff, sound: 'sfx-emote' },
  { words: 'Follow me!', icon: 'icon-emote-follow', color: 0x9be7ff, sound: 'sfx-emote' },
  { words: 'HONK!', icon: 'icon-emote-honk', color: 0xf6a436, sound: 'sfx-honk' },
];
