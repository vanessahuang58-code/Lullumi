// Reads a story and writes its "Book DNA": what it is about, how it feels from start to
// finish, how busy and bright its pictures should be, and who is in it. Words are
// counted from the title, blurb, lesson, picture notes (scenes and artStyle) and the
// 4-5 year old text, with the title and scenes counting most.
import { regions } from './regions.ts';

/** Word weights: each tag's share, adding up to 1. */
export type Shares = Record<string, number>;

/** What the matcher reads from a story. */
export interface BookText {
  readonly id: string;
  readonly title: string;
  readonly blurb: string;
  readonly lesson?: string;
  /** "bedtime" or "day". */
  readonly mood: string;
  /** The story's own notes on how its pictures look; may be empty. */
  readonly artStyle: string;
  /** One picture note per page. */
  readonly scenes: readonly string[];
  readonly text: string;
  readonly genre?: string;
}

/** A story's Book DNA: what it is about, how it feels, and how its pictures should look. */
export interface BookDna {
  readonly id: string;
  readonly title: string;
  readonly shelf: string;
  readonly mood: string;
  readonly series: string | null;
  /** Youngest and oldest reader. */
  readonly ages: readonly [number, number];
  readonly topics: Shares;
  readonly emotions: Shares;
  readonly journey: { readonly opening: Shares; readonly ending: Shares };
  /** 1-5 each, nightShare 0-1. */
  readonly look: {
    readonly energy: number;
    readonly detail: number;
    readonly brightness: number;
    readonly nightShare: number;
  };
  readonly palette: { readonly temp: 'w' | 'c'; readonly strength: number };
  /** a animals, h people, c creatures, o things that come alive, r robots. */
  readonly characters: readonly string[];
  readonly mediums: readonly string[];
  readonly region: string | null;
}

/** Topic words. A tag is found when any of its word stems appears. */
const topicWords: Record<string, readonly string[]> = {
  space: ['space', 'planet', 'rocket', 'astronaut', 'galaxy', 'comet', 'orbit', 'alien', 'nebula'],
  sky: ['sky', 'cloud', 'rainbow', 'balloon', 'kite', 'sunset', 'sunrise'],
  night: ['night', 'moonlight', 'midnight', 'dark', 'lantern', 'starlight', 'dusk'],
  moon: ['moon'],
  star: ['star '],
  bedtime: [
    'bedtime',
    'pajama',
    'pyjama',
    'sleep',
    'yawn',
    'goodnight',
    'blanket',
    'pillow',
    'tuck',
    'nap',
    'lullaby',
    'dream',
  ],
  dream: ['dream'],
  ocean: [
    'ocean',
    'sea ',
    'beach',
    'wave',
    'shell',
    'harbor',
    'harbour',
    'island',
    'tide',
    'coral',
  ],
  'sea-creature': [
    'whale',
    'fish',
    'octopus',
    'squid',
    'jellyfish',
    'turtle',
    'seal',
    'crab',
    'dolphin',
    'shark',
    'axolotl',
  ],
  mermaid: ['mermaid'],
  river: ['river', 'pond', 'lake', 'stream', 'canal', 'boat', 'raft'],
  boat: ['boat', 'ship', 'canoe', 'sail'],
  forest: ['forest', 'woods', 'tree', 'oak', 'pine', 'mushroom', 'woodland'],
  jungle: ['jungle', 'rainforest', 'vine', 'monkey', 'toucan', 'sloth', 'parrot'],
  garden: ['garden', 'flower', 'seed', 'bloom', 'petal', 'tulip', 'daisy', 'rose'],
  farm: [
    'farm',
    'barn',
    'cow',
    'pig',
    'sheep',
    'hen',
    'chicken',
    'goat',
    'tractor',
    'donkey',
    'haystack',
  ],
  snow: ['snow', 'ice', 'frost', 'igloo', 'penguin', 'sled'],
  winter: ['winter', 'snow', 'mitten', 'scarf', 'cold'],
  summer: ['summer', 'sunny', 'picnic', 'swim'],
  spring: ['spring', 'blossom', 'egg'],
  autumn: ['autumn', 'fall leaves', 'leaves', 'pumpkin', 'harvest'],
  weather: ['rain', 'storm', 'wind', 'thunder', 'puddle', 'umbrella', 'fog', 'weather'],
  mountain: ['mountain', 'hill', 'peak', 'cliff', 'valley', 'cave'],
  desert: ['desert', 'camel', 'cactus', 'dune', 'sand'],
  city: [
    'city',
    'town',
    'street',
    'shop',
    'bus',
    'market',
    'cafe',
    'bakery',
    'neighbo',
    'apartment',
  ],
  village: ['village', 'cottage'],
  market: ['market', 'stall', 'bazaar', 'fair'],
  home: ['house', 'home', 'bedroom', 'kitchen', 'bath', 'sofa', 'living room', 'backyard'],
  kitchen: ['kitchen', 'cook', 'bake', 'oven', 'recipe', 'pot ', 'soup'],
  food: [
    'cake',
    'cookie',
    'pizza',
    'soup',
    'bread',
    'taco',
    'pancake',
    'dumpling',
    'noodle',
    'banana',
    'apple',
    'honey',
    'cheese',
    'sandwich',
    'snack',
    'candy',
    'ice cream',
    'rice',
  ],
  candy: ['candy', 'sweets', 'lollipop', 'chocolate'],
  school: ['school', 'teacher', 'class', 'homework', 'lesson', 'playground'],
  castle: ['castle', 'tower', 'palace', 'throne', 'kingdom', 'drawbridge'],
  king: ['king', 'queen', 'prince'],
  princess: ['princess', 'tiara', 'ball gown', 'rapunzel', 'cinderella'],
  fairy: ['fairy', 'fairies', 'pixie', 'elf', 'wand', 'unicorn'],
  unicorn: ['unicorn'],
  magic: ['magic', 'spell', 'wizard', 'witch', 'enchant', 'wish', 'sparkle', 'glow'],
  wish: ['wish'],
  dragon: ['dragon'],
  monster: ['monster', 'troll', 'giant', 'ogre', 'yeti'],
  creature: ['creature', 'beast', 'monster', 'dragon', 'yeti', 'blob'],
  robot: ['robot', 'machine', 'gadget', 'gear', 'bolt'],
  invention: ['invent', 'machine', 'build', 'gadget', 'experiment', 'contraption'],
  science: ['science', 'experiment', 'fact', 'measure', 'magnet', 'telescope'],
  learn: ['learn', 'count', 'letter', 'number', 'alphabet', 'shape', 'color', 'colour'],
  shape: ['circle', 'square', 'triangle', 'shape'],
  vehicle: [
    'car',
    'truck',
    'train',
    'bus',
    'plane',
    'bike',
    'bicycle',
    'race',
    'tractor',
    'rocket',
  ],
  train: ['train'],
  dinosaur: ['dinosaur', 't. rex', 'dino'],
  animal: [
    'animal',
    'bear',
    'fox',
    'rabbit',
    'bunny',
    'cat',
    'dog',
    'puppy',
    'kitten',
    'mouse',
    'owl',
    'lion',
    'elephant',
    'tiger',
    'wolf',
    'pup',
    'raccoon',
    'badger',
    'hedgehog',
    'squirrel',
    'frog',
    'duck',
    'goose',
    'zebra',
    'giraffe',
    'hippo',
    'panda',
    'koala',
    'sloth',
    'otter',
    'beaver',
    'deer',
  ],
  bird: [
    'bird',
    'owl',
    'duck',
    'goose',
    'hen',
    'crow',
    'robin',
    'parrot',
    'toucan',
    'penguin',
    'flamingo',
    'swan',
    'magpie',
    'crane',
  ],
  bug: [
    'bug',
    'bee',
    'ant',
    'beetle',
    'butterfly',
    'caterpillar',
    'firefly',
    'fireflies',
    'ladybug',
    'moth',
    'spider',
    'snail',
    'worm',
  ],
  pet: ['pet', 'puppy', 'kitten', 'goldfish', 'hamster'],
  toy: ['toy', 'teddy', 'doll', 'block', 'puppet', 'plush', 'stuffed'],
  music: ['music', 'song', 'sing', 'drum', 'band', 'dance', 'piano', 'guitar', 'trumpet', 'violin'],
  dance: ['dance', 'dancing', 'twirl'],
  sport: ['race', 'ball', 'soccer', 'football', 'game', 'swim', 'skate', 'team'],
  game: ['game', 'hide-and-seek', 'puzzle', 'play'],
  pirate: ['pirate', 'treasure', 'captain', 'parrot', 'map'],
  map: ['map', 'compass'],
  superhero: ['hero', 'cape', 'rescue', 'superpower', 'squad'],
  holiday: [
    'christmas',
    'halloween',
    'easter',
    'birthday',
    'new year',
    'holiday',
    'diwali',
    'hanukkah',
    'thanksgiving',
    'valentine',
  ],
  halloween: ['halloween', 'pumpkin', 'costume', 'ghost', 'haunted'],
  festival: [
    'festival',
    'parade',
    'celebrat',
    'fiesta',
    'carnival',
    'feast',
    'lantern',
    'fireworks',
  ],
  birthday: ['birthday', 'party', 'candles', 'present'],
  party: ['party'],
  family: [
    'mum',
    'mom',
    'dad',
    'grandma',
    'grandpa',
    'granny',
    'sister',
    'brother',
    'baby',
    'family',
    'aunt',
    'uncle',
    'cousin',
    'abuela',
    'nana',
  ],
  friendship: ['friend', 'together', 'share', 'sharing'],
  feelings: [
    'feel',
    'scared',
    'worried',
    'sad',
    'angry',
    'mad',
    'cry',
    'nervous',
    'grumpy',
    'lonely',
    'jealous',
    'shy',
    'proud',
    'brave',
  ],
  mystery: ['mystery', 'clue', 'detective', 'case', 'missing', 'vanish', 'footprint', 'magnifying'],
  legend: ['legend', 'long ago', 'once upon', 'ancient', 'fable', 'tale'],
  fable: ['fable', 'moral'],
  history: ['long ago', 'ancient', 'history', 'renaissance', 'king', 'queen', 'pyramid'],
  theatre: ['theatre', 'theater', 'stage', 'show', 'curtain', 'puppet'],
  art: ['paint', 'crayon', 'draw', 'art', 'color', 'colour', 'brush'],
  camping: ['camping', 'tent', 'campfire', 'marshmallow'],
  lantern: ['lantern'],
  flying: ['fly', 'flying', 'wings', 'float', 'soar'],
  joke: ['joke', 'giggle', 'silly', 'funny', 'laugh'],
  rhyme: ['rhyme'],
  tiny: ['tiny', 'little', 'small'],
  travel: ['journey', 'trip', 'travel', 'road', 'voyage', 'adventure', 'explore'],
  adventure: ['adventure', 'quest', 'explore', 'expedition', 'journey'],
  object: ['sock', 'spoon', 'lamp', 'clock', 'shoe', 'hat', 'button', 'pencil', 'chair', 'cup'],
};

/** Feeling words, for the emotional profile and how it changes. */
const moodWords: Record<string, readonly string[]> = {
  sleepy: [
    'sleep',
    'yawn',
    'drowsy',
    'snooze',
    'tuck',
    'goodnight',
    'dream',
    'nap',
    'snore',
    'quiet',
    'hush',
    'whisper',
    'soft',
  ],
  calm: ['calm', 'slow', 'gentle', 'still', 'breathe', 'peace', 'quiet', 'soft'],
  cozy: ['cozy', 'cosy', 'warm', 'snug', 'blanket', 'hug', 'cuddle', 'cocoa', 'home'],
  silly: [
    'silly',
    'giggle',
    'laugh',
    'oops',
    'wobbl',
    'bonk',
    'splat',
    'ridiculous',
    'funny',
    'boing',
    'whoops',
  ],
  playful: ['play', 'bounce', 'hop', 'game', 'fun', 'twirl', 'skip', 'race'],
  wonder: [
    'wonder',
    'amazing',
    'sparkle',
    'glow',
    'shimmer',
    'magic',
    'beautiful',
    'gasp',
    'twinkle',
  ],
  magical: [
    'magic',
    'spell',
    'enchant',
    'wish',
    'fairy',
    'wizard',
    'witch',
    'princess',
    'castle',
    'mermaid',
    'unicorn',
  ],
  brave: ['brave', 'courage', 'scared', 'afraid', 'bold', 'rescue', 'try'],
  exciting: ['race', 'rush', 'zoom', 'chase', 'hurry', 'quick', 'crash', 'roar', 'whoosh'],
  mysterious: ['mystery', 'clue', 'secret', 'strange', 'vanish', 'missing', 'hidden', 'shadow'],
  tender: ['love', 'kind', 'gentle', 'care', 'hug', 'friend', 'together', 'thank'],
  sad: ['sad', 'cry', 'tear', 'miss', 'lonely', 'lost', 'sigh', 'sorry', 'worried'],
  festive: [
    'party',
    'parade',
    'festival',
    'celebrat',
    'feast',
    'dance',
    'fireworks',
    'christmas',
    'holiday',
  ],
  curious: ['why', 'how', 'wonder', 'discover', 'learn', 'explore', 'find out', 'notice'],
  grand: [
    'king',
    'queen',
    'legend',
    'great',
    'enormous',
    'giant',
    'ancient',
    'mighty',
    'renaissance',
  ],
  cute: ['tiny', 'little', 'baby', 'fluffy', 'round'],
  nostalgic: ['long ago', 'once upon', 'old', 'grandma', 'grandpa', 'remember'],
  cool: [],
  dreamy: ['dream', 'float', 'cloud', 'drift'],
  spooky: ['ghost', 'haunted', 'spooky', 'creak'],
};

/** Each shelf's usual feelings, energy and readers. */
interface Shelf {
  readonly moods: Readonly<Record<string, number>>;
  readonly energy: number;
  readonly ages: readonly [number, number];
}

const shelves: Readonly<Record<string, Shelf>> = {
  funny: { moods: { silly: 3, playful: 2 }, energy: 4, ages: [3, 8] },
  sleepy: { moods: { sleepy: 3, calm: 2, cozy: 2 }, energy: 1, ages: [2, 6] },
  magic: { moods: { magical: 3, wonder: 3 }, energy: 3, ages: [3, 8] },
  fairytales: { moods: { magical: 2, wonder: 2, nostalgic: 1, grand: 1 }, energy: 3, ages: [4, 8] },
  sparkle: { moods: { magical: 3, cute: 2, playful: 1 }, energy: 3, ages: [3, 7] },
  adventure: { moods: { exciting: 3, brave: 3, curious: 1 }, energy: 4, ages: [4, 8] },
  heroes: { moods: { brave: 3, exciting: 2, tender: 1 }, energy: 4, ages: [4, 8] },
  robots: { moods: { curious: 3, playful: 2 }, energy: 3, ages: [4, 8] },
  feelings: { moods: { tender: 3, sad: 1, brave: 1 }, energy: 2, ages: [3, 8] },
  seasons: { moods: { festive: 3, cozy: 2 }, energy: 3, ages: [3, 8] },
  cultures: { moods: { festive: 3, curious: 1, tender: 1 }, energy: 3, ages: [3, 8] },
  mysteries: { moods: { mysterious: 3, curious: 3 }, energy: 3, ages: [5, 8] },
  learn: { moods: { curious: 3, calm: 1 }, energy: 2, ages: [4, 8] },
  friends: { moods: { tender: 3, cozy: 2, wonder: 1 }, energy: 2, ages: [2, 8] },
  fables: { moods: { nostalgic: 1, curious: 1, silly: 1 }, energy: 3, ages: [4, 8] },
};

/** The shelf a book's feelings and topics come from: every fables shelf counts as one. */
export const shelfKey = (genre: string | undefined) =>
  genre?.startsWith('fables') ? 'fables' : genre;

const clamp15 = (n: number) => Math.max(1, Math.min(5, n));

const lower = (s: string) => s.toLowerCase().replace(/[’']/g, "'");

/** Place words as whole words, so "holi" doesn't match "holiday" or "tet" "stethoscope". */
const regionPatterns = Object.fromEntries(
  Object.entries(regions).map(([r, words]) => [
    r,
    new RegExp(`(?:^|[^\\p{L}])(${words.join('|')})(?!\\p{L})`, 'u'),
  ]),
);

const patterns = new Map<string, RegExp>();
/** A stem of 4 letters or fewer must be a whole word (plurals allowed); longer stems match word starts. */
function pattern(stem: string) {
  let re = patterns.get(stem);
  if (!re) {
    const word = stem.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    re = new RegExp(word.length <= 4 ? `\\b${word}(s|es)?\\b` : `\\b${word}`, 'g');
    patterns.set(stem, re);
  }
  return re;
}

function count(text: string, stems: readonly string[]) {
  let n = 0;
  for (const stem of stems) n += text.match(pattern(stem))?.length ?? 0;
  return n;
}

/** Turns counts into weights that add up to 1, keeping the strongest `keep`. */
function normalise(counts: Readonly<Record<string, number>>, keep: number): Shares {
  const top = Object.entries(counts)
    .filter(([, n]) => n > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, keep);
  const total = top.reduce((sum, [, n]) => sum + n, 0) || 1;
  return Object.fromEntries(top.map(([k, n]) => [k, Math.round((n / total) * 100) / 100]));
}

function weightedText(book: BookText) {
  // Title x4, scenes and blurb x2, everything else x1.
  const title = lower(book.title);
  const parts = [
    title,
    title,
    title,
    title,
    lower(book.blurb),
    lower(book.blurb),
    lower(book.lesson ?? ''),
  ];
  for (const s of book.scenes) parts.push(lower(s), lower(s));
  parts.push(lower(book.text));
  return ` ${parts.join(' ')} `;
}

function moodCounts(text: string): Record<string, number> {
  return Object.fromEntries(Object.entries(moodWords).map(([m, w]) => [m, count(text, w)]));
}

/** The Book DNA profile for one story. */
export function bookDna(book: BookText, seriesOf: (book: BookText) => string | null): BookDna {
  const all = weightedText(book);
  const art = lower(book.artStyle);
  const key = shelfKey(book.genre);
  const shelf = key === undefined ? null : (shelves[key] ?? null);

  const topics = normalise(
    Object.fromEntries(Object.entries(topicWords).map(([t, w]) => [t, count(all, w)])),
    10,
  );

  // Feelings: shelf baseline + words + bedtime/daytime.
  const moods = moodCounts(all);
  for (const [m, n] of Object.entries(shelf?.moods ?? {})) moods[m] = (moods[m] ?? 0) + n * 4;
  if (book.mood === 'bedtime') {
    moods.sleepy += 8;
    moods.calm += 6;
    moods.cozy += 4;
  } else {
    moods.playful += 3;
  }
  const emotions = normalise(moods, 6);

  // How the feeling moves: first third of the pages against the last third.
  const third = Math.max(1, Math.floor(book.scenes.length / 3));
  const opening = normalise(moodCounts(lower(book.scenes.slice(0, third).join(' '))), 3);
  const ending = normalise(moodCounts(lower(book.scenes.slice(-third).join(' '))), 3);

  // Look: night pages make pictures darker; loud words and busy scenes raise energy.
  const nightScenes = book.scenes.filter((s: string) =>
    /\b(night|moon|dark|stars?|starlight|lanterns?|dusk|bedtime|asleep)\b/i.test(s),
  ).length;
  const nightShare = nightScenes / book.scenes.length;
  const exclaim = (book.text.match(/!/g) ?? []).length / Math.max(1, book.scenes.length);
  let energy = shelf?.energy ?? (book.mood === 'bedtime' ? 1.5 : 3.5);
  energy += Math.min(1, exclaim / 3) - (book.mood === 'bedtime' ? 0.5 : 0);
  energy = clamp15(energy);
  const busyWords = count(lower(book.scenes.join(' ')), [
    'crowd',
    'everyone',
    'busy',
    'parade',
    'market',
    'party',
    'lots of',
    'dozens',
    'hundreds',
    'tiny details',
  ]);
  const detail = clamp15(
    2 + busyWords / 3 + (book.scenes.join(' ').length / book.scenes.length > 220 ? 1 : 0),
  );
  const brightness = clamp15(4.5 - nightShare * 3 - (book.mood === 'bedtime' ? 0.7 : 0));

  const palette: BookDna['palette'] = {
    temp:
      count(art, ['warm', 'golden', 'honey', 'amber', 'orange', 'candle', 'sunny', 'peach']) >=
      count(art, ['blue', 'indigo', 'teal', 'silver', 'cool', 'navy', 'violet', 'icy'])
        ? 'w'
        : 'c',
    strength: clamp15(
      3 +
        (count(art, ['bright', 'bold', 'vivid', 'saturated', 'candy', 'neon', 'primary']) > 0
          ? 1.5
          : 0) -
        (count(art, ['soft', 'muted', 'pastel', 'hushed', 'gentle', 'faded', 'dim']) > 0 ? 1.2 : 0),
    ),
  };

  const characters: string[] = [];
  if (count(all, topicWords.animal) + count(all, topicWords.bird) + count(all, topicWords.bug) > 2)
    characters.push('a');
  characters.push('h'); // the child is always the hero
  if (
    count(all, [
      'dragon',
      'monster',
      'creature',
      'yeti',
      'giant',
      'troll',
      'alien',
      'blob',
      'unicorn',
      'star pup',
    ]) > 1
  )
    characters.push('c');
  if (
    count(lower(book.title + ' ' + book.blurb), [
      'sock',
      'cake',
      'spoon',
      'lamp',
      'pizza',
      'taco',
      'bread',
      'pancake',
      'cloud',
      'moon who',
      'balloon',
      'bubble',
      'croissant',
      'macaron',
      'sushi',
      'pretzel',
      'churro',
      'mochi',
      'dumpling',
      'cheese',
      'bagel',
      'avocado',
      'banana',
      'pineapple',
      'meatball',
    ]) > 0
  )
    characters.push('o');
  if (count(all, ['robot', 'droid']) > 1) characters.push('r');

  // Medium hints from the story's own picture notes.
  const mediums = Object.keys(mediumWords).filter((m) => art.includes(m));

  const place = lower(`${book.title} ${book.blurb} ${book.scenes[0] ?? ''}`);
  const region = Object.entries(regionPatterns).find(([, re]) => re.test(place))?.[0] ?? null;

  return {
    id: book.id,
    title: book.title,
    shelf: book.genre ?? 'starter',
    mood: book.mood,
    series: seriesOf(book),
    ages: shelf?.ages ?? (book.mood === 'bedtime' ? [2, 6] : [3, 8]),
    topics,
    emotions,
    journey: { opening, ending },
    look: {
      energy: round(energy),
      detail: round(detail),
      brightness: round(brightness),
      nightShare: round(nightShare),
    },
    palette,
    characters,
    mediums,
    region,
  };
}

/** Medium words in a story's picture notes, and the words a style uses for the same medium. */
export const mediumWords: Readonly<Record<string, readonly string[]>> = {
  watercolo: ['watercolour', 'wash', 'wet'],
  gouache: ['gouache', 'matte', 'chalky'],
  crayon: ['crayon', 'wax'],
  pencil: ['pencil', 'graphite'],
  ink: ['ink', 'pen'],
  paper: ['paper', 'card', 'collage'],
  collage: ['collage', 'paper'],
  clay: ['clay', 'plasticine', 'dough'],
  felt: ['felt', 'stitch', 'wool'],
  knit: ['knit', 'wool', 'yarn'],
  chalk: ['chalk', 'pastel'],
  pastel: ['pastel'],
  oil: ['oil'],
  linocut: ['lino', 'carved', 'woodblock', 'print'],
  woodcut: ['woodblock', 'woodcut', 'engrav'],
  comic: ['comic', 'panel', 'speech bubble'],
  cartoon: ['cartoon'],
  glow: ['glow', 'light'],
  lantern: ['lantern'],
  galaxy: ['galaxy', 'nebula', 'star'],
  stained: ['stained', 'glass'],
  embroider: ['embroider', 'stitch'],
  print: ['print'],
  charcoal: ['charcoal'],
  sketch: ['sketch', 'pencil'],
  neon: ['neon', 'glow'],
  mosaic: ['mosaic', 'tile'],
};

const round = (n: number) => Math.round(n * 10) / 10;
