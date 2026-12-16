/**
 * THE SPARK STATION: your home base. It's a big old dollhouse floating in
 * space, with its front wall missing, so you can see into all ten rooms.
 *
 * When Countess Candela took the stars, the Station went dark. Every Lost Star
 * you bring home (src/systems/lostStars.ts) helps light it up again, room by
 * room, and the crew move in. Each room DOES something when you tap it.
 *
 *   stars: how many Lost Stars must be home before this room lights up
 *   hello: what the droid says the first time you see it lit (12 words or fewer)
 *   does:  what a tap does (src/scenes/StationScene.ts)
 *
 * The rules are in src/systems/station.ts. The last room is a secret until the
 * very end of the game. It's a small bedroom, with an empty shelf...
 */

export type RoomJob =
  | 'welcome' // the droid tells you which star to look for next
  | 'workshop'
  | 'snacks' // Scrapjaw's joke of the moment
  | 'logs'
  | 'radio' // plays the next song
  | 'nest'
  | 'paint'
  | 'movies' // watch the story again
  | 'trophies'
  | 'bedroom';

export interface StationRoom {
  id: string;
  name: string;
  stars: number;
  hello: string;
  does: RoomJob;
  button: string; // a word or two on the room's little sign
}

/** From the top of the house to the bottom, left then right (that's where they're drawn). */
export const STATION_ROOMS: StationRoom[] = [
  { id: 'bedroom', name: 'The Little Bedroom', stars: 25, hello: 'A bedroom? With one empty shelf. Who is it for?', does: 'bedroom', button: 'Peek in' },
  { id: 'radio', name: 'Radio Booth', stars: 6, hello: "Static's radio booth! He only has every song ever.", does: 'radio', button: 'Next song' },
  { id: 'movies', name: 'Movie Room', stars: 15, hello: 'A movie room! Starring US! I do my own stunts.', does: 'movies', button: 'Watch' },
  { id: 'nest', name: 'Wingmate Nest', stars: 8, hello: 'The buddies have a nest! Mind your toes. They nibble.', does: 'nest', button: 'Say hi' },
  { id: 'trophies', name: 'Trophy Room', stars: 20, hello: 'A trophy room! I polished everything. Also the cat.', does: 'trophies', button: 'Stickers' },
  { id: 'nook', name: 'Reading Nook', stars: 4, hello: "A cozy nook, just right for Dot's logs.", does: 'logs', button: 'Read' },
  { id: 'paint', name: 'Paint Shop', stars: 11, hello: 'The Paint Shop moved in! I sat on a wet chair.', does: 'paint', button: 'Paint' },
  { id: 'snacks', name: "Scrapjaw's Snack Bar", stars: 2, hello: 'Scrapjaw runs a snack bar now! Count the spoons.', does: 'snacks', button: 'Order' },
  { id: 'workshop', name: 'Workshop', stars: 1, hello: 'One star home, and the Workshop lights up! WOOHOO!', does: 'workshop', button: 'Build' },
  { id: 'door', name: 'Front Door', stars: 0, hello: 'Welcome to the Spark Station! Bring stars home to light it.', does: 'welcome', button: 'Ask me' },
];

/** What Scrapjaw says when you order (game 1's first boss. He's much better now). */
export const SNACK_JOKES: string[] = [
  "TODAY'S SOUP IS BOLT. TOMORROW'S SOUP IS NUT.",
  'I ONLY EAT SNACKS NOW. AND ONE SPOON. IT WAS AN ACCIDENT.',
  'THE CRISPS ARE CRUNCHY. THE BOWL IS ALSO CRUNCHY. I CHECKED.',
  'WHY DID THE ROBOT EAT A LAMP? HE WANTED A LIGHT SNACK.',
  'YOUR SANDWICH IS READY. IT IS MOSTLY STILL A SANDWICH.',
  'I GIVE THIS CAKE FIVE STARS. THEN I GIVE THEM BACK.',
  'WE ARE OUT OF FORKS. DO NOT ASK ME WHY. BURP.',
  'A COOKIE FOR THE DROID. HE SAYS HE IS A BYTE HUNGRY.',
];
