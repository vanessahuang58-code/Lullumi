/**
 * How a story is told (its voice) and the small things kids love right now
 * that it uses (its touches). Both are studied from popular picture books and
 * kids' shows, as techniques only: no names, characters, plots or sentences.
 */

/** The ways a story can be told. One per book, so books sound different; only `lumiverse` is shared. */
export const voices = {
  'pals-dialogue': 'Two pals talking: nearly all dialogue between opposite friends, comic timing.',
  'argues-with-reader':
    'The book or a character speaks to the reader: pleads, bargains, asks them to do things.',
  'rhyme-chant': 'Bouncy rhyming couplets with a refrain kids shout along.',
  'nonsense-bounce': 'Galloping rhyme with invented words and wild lists.',
  deadpan: 'Few words, flat calm tone; the joke is what the narrator does not say.',
  letters: 'Told in letters, notes, signs or postcards between characters.',
  'wry-first-person': 'A food, object or animal tells its own story with attitude, and changes.',
  'hushed-list': 'Soft, slow "Goodnight, ___" lines that get quieter and end in stillness.',
  'family-talk': 'Real family chatter; a pretend game turns into the adventure.',
  'repeat-predict': 'A repeating question and answer kids guess before the page turns.',
  cumulative: 'Each page adds one more thing and repeats the growing list.',
  'counting-days': 'Built on days of the week or counting, with a reveal at the end.',
  'silly-rules':
    'Everything you need to know about a creature, and the one thing it must never have.',
  'cool-and-calm': 'A laid-back hero stays calm through every mishap, with a short sung line.',
  'how-to': 'Instructions to the reader, step by step, that keep going funny-wrong.',
  'tender-lyrical': 'Warm, wonder-filled words to "you" that make the child feel big and loved.',
  'rescue-mission': 'Team roll call, roles and gadgets, a catchphrase, everyone helps safely.',
  'case-file': 'Detective narration: clues one by one, a wrong guess, real facts, case closed.',
  'sing-along': 'Verses with actions, call and response, a chorus that returns, a freeze.',
  'curious-why': 'Why after why, a small experiment, a real answer, one more why.',
  mischief: 'Mostly sounds and actions: a cheeky small one and a patient big one.',
  'feelings-song': 'A little rhyme for handling a feeling, repeated each time it returns.',
  'vehicle-friends': 'Friendly vehicles with beeps and honks who help and get helped back.',
  'sleepy-machines': 'Busy things finish work and tuck in one by one, ending in sleep.',
  lumiverse:
    'A warm storyteller with a wink opens on a strange true fact, keeps the magic to clear rules, and a new star blinks on at the end.',
} as const;

export type Voice = keyof typeof voices;

/**
 * Touches: small, popular ingredients kids love in books and shows today. A
 * story uses a few, never all.
 */
export const touches = {
  'talks-to-reader': 'The story speaks to the child and asks them to act: tap, shake, whisper.',
  'grumpy-heart': 'A grumpy character with a soft heart.',
  'objects-with-feelings': 'Everyday things come alive and have opinions.',
  'pretend-turns-real': 'A pretend game at home turns into a real adventure.',
  'rescue-team': 'A team with roles, gadgets and a catchphrase; no job too small.',
  'feelings-as-colors': 'Feelings shown as colors, weather or little creatures.',
  'shout-along': 'A line kids can shout every time it comes back.',
  'pile-up': 'Things keep piling up until they topple.',
  'small-outsmarts-big': 'The smallest one solves it with a clever, kind idea.',
  'silly-food': 'Food with personality, or a creature with silly food rules.',
  'love-game': 'A bedtime game of measuring love.',
  'you-can-be': 'Encourages the child about who they will become.',
  'oops-to-wow': 'A mistake turns into something wonderful.',
  'dance-break': 'Everyone stops for a dance or a song with moves.',
  'ask-why': 'A question answered with a real fact.',
  'animal-detectives': 'A case solved with real animal facts as clues.',
  'tiny-world': 'A tiny world inside a toy, a box or a house.',
  'kind-heroes': 'Heroes who save the day by helping, never fighting.',
  'cheeky-and-patient': 'A cheeky small friend and a patient big one.',
  'opposite-pals': 'Best friends who are complete opposites.',
  'vehicles-with-faces': 'Trucks, trains or vans with feelings and sounds.',
  'big-little-moments': 'An everyday family moment made epic.',
  'feelings-strategy': 'A simple trick for a big feeling (breathe, count, squeeze, ask).',
  'draw-your-way': 'Drawing or making your own way out of a problem.',
  'slow-down': 'Slowing down to notice small, quiet wonders.',
  'lost-lovey': 'A lost cuddly toy or blanket, and the search to find it.',
  'silly-future': 'A silly future or upside-down world with weird rules.',
  'star-on-stage': 'Singing or performing with friends, sparkles and all.',
  'counting-along': 'Counting things up or down as the story goes.',
  'collect-them': 'Finding, hatching or collecting little creatures.',
} as const;

export type Touch = keyof typeof touches;
