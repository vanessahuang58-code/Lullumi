import type { PrizeTheme } from '@/avatar/prizeItems';

/**
 * The books of each theme, by hand from their titles and blurbs: a book is here
 * when the theme is what it is about, not when it only mentions a pirate. Books
 * still waiting for their pictures are here too, ready for when they join the shelf.
 */
const books: Readonly<Record<PrizeTheme, readonly string[]>> = {
  halloween: [
    'haunted-house-pumpkin-street',
    'halloween-costume-came-alive',
    'sock-monster-who-wanted-a-pair',
    'house-that-whispered',
    'pumpkin-who-wanted-to-glow',
    'pumpkin-who-wanted-to-be-picked',
    'witch-who-sneezed-spells',
    'monster-who-was-scared-of-kids',
    'are-you-sure-youre-a-monster',
    'monster-next-door-bakes-muffins',
    'case-of-the-bat-who-slept-all-day',
  ],
  sea: [
    'mermaid-who-lost-her-voice',
    'captain-whiskers',
    'whale-with-the-hiccups',
    'pirate-ship-in-the-bathtub',
    'deep-sea-teacup-submarine',
    'seashell-that-held-the-sea',
    'kite-that-pulled-us-across-the-sea',
    'island-that-was-a-turtle',
    'octopus-who-did-too-much',
    'coral-reef-day',
    'pirate-who-couldnt-say-arrr',
    'mermaid-sleepover',
    'mermaid-bathroom',
    'whale-who-wanted-legs',
    'rainbow-reef-rescue-crew',
    'case-of-the-glowing-squid',
    'case-of-the-dolphin-whistle-code',
  ],
  space: [
    'cardboard-rocket',
    'dream-boat-on-the-milky-way',
    'hello-planets',
    'tiny-planet-couldnt-sleep',
    'great-galaxy-bubble',
    'rocket-that-forgot-how-to-land',
    'alien-who-came-for-pizza',
    'snail-who-rode-a-comet',
    'goodnight-spaceship',
    'cool-koala-rainy-rocket-day',
    'recess-on-the-moon',
    'backyard-camping-on-mars',
    'gingerbread-astronaut',
    'day-of-the-ice-cream-meteor',
  ],
  royal: [
    'princess-and-the-moon-pond-frog',
    'princess-and-the-star-pea',
    'twelve-princesses-who-danced-with-the-stars',
    'briar-rose-and-the-thirteenth-plate',
    'kaguya-the-moon-princess',
    'cinderella',
    'princess-poppys-bakery',
    'royal-tea-party-and-the-dragon',
    'princess-who-loved-muddy-boots',
    'king-orvil-thunderpudding-says-splendid',
    'prince-pemrose-is-perfectly-safe',
    'queen-ozzaline-has-fifteen-forks-in-her-hair',
  ],
  winter: [
    'christmas-star',
    'bear-who-couldnt-hibernate',
    'friendly-yeti-of-frosty-peak',
    'star-queen-and-the-frozen-garden',
    'sleepy-snow-globe',
    'lost-baby-penguin',
    'snowman-who-wanted-to-see-summer',
    'fridge-that-snowed',
    'reindeer-afraid-of-heights',
    'snow-white-and-rose-red-on-the-snowy-moon',
    'mother-holle-and-the-snow-quilts',
    'snowflake-fairy-ball',
    'maple-taffy-on-the-snow',
    'snowball-that-rolled-through-town',
    'how-to-catch-a-snow-sprite',
    'grumpy-snowman',
    'snow-day-fort-trouble',
  ],
};

const themes = new Map(
  Object.entries(books).flatMap(([theme, ids]) => ids.map((id) => [id, theme as PrizeTheme])),
);

/** The theme a book belongs to, if any. */
export const themeOf = (story: string): PrizeTheme | undefined => themes.get(story);

/** Every themed book's id. */
export const themedBooks: readonly string[] = [...themes.keys()];
