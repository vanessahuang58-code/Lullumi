import { sampleSettings, type Habitat, type Setting } from './ingredients';
import type { StoryKind } from './types';

/** A hand-written place: [id, where, see, hear, smell, food, time, habitat, kinds, words]. */
type Row = readonly [
  string,
  string,
  string,
  string,
  string,
  string,
  Setting['time'],
  Habitat,
  string,
  string,
];

const all = 'silly mystery teamwork galaxy bedtime';

/**
 * Places written for the mixer, so every animal has a home to be met in and
 * galaxy and bedtime stories have places of their own. More come from
 * `settings-sample.csv`.
 */
// prettier-ignore
const rows: readonly Row[] = [
  // Ocean and water
  ['tide-pools', 'by the tide pools', 'starfish and tiny crabs in the rock pools', 'waves swishing in and out', 'salty sea air', 'seaweed crackers', 'day', 'ocean', all, 'tide pool rock pool shore'],
  ['kelp-forest', 'deep in a kelp forest under the sea', 'tall green kelp swaying like trees', 'bubbles popping up and up', 'cool salty water', 'sea grapes', 'both', 'ocean', all, 'kelp underwater sea ocean'],
  ['sunken-ship', 'beside an old sunken ship', 'a mossy wheel and a treasure chest', 'the creak of old wood', 'salt and seaweed', 'sea biscuits', 'day', 'ocean', 'mystery teamwork silly galaxy', 'ship shipwreck treasure pirate'],
  ['moonlit-sea', 'on a moonlit sea', 'a silver path of moonlight on the water', 'waves whispering hush, hush', 'cool night air', 'warm cocoa in a flask', 'night', 'ocean', 'bedtime mystery galaxy', 'sea ocean boat moonlight waves'],
  ['sandy-beach', 'on a sunny beach', 'sandcastles and striped umbrellas', 'seagulls and laughing waves', 'sunscreen and salt', 'cold watermelon', 'day', 'ocean', 'silly teamwork mystery', 'beach sand sandcastle seaside'],
  ['iceberg-bay', 'in a bay full of icebergs', 'white icebergs like floating castles', 'ice clinking like glasses', 'cold clean air', 'hot fish soup', 'both', 'ocean', all, 'iceberg arctic polar'],
  ['lily-pond', 'at a lily pond', 'big round lily pads and pink flowers', 'frogs going ribbit', 'wet grass and mud', 'sweet berries', 'both', 'water', all, 'pond lily frog'],
  ['river-bend', 'at a bend in the river', 'smooth stones and a little wooden bridge', 'water burbling over rocks', 'fresh green reeds', 'a picnic of sandwiches', 'day', 'water', all, 'river stream creek bridge'],
  ['swamp-lanterns', 'in a misty swamp full of glowing lanterns', 'twisty trees with lanterns in their roots', 'frogs singing in the mist', 'warm mud and moss', 'cornbread', 'night', 'water', 'mystery bedtime teamwork', 'swamp marsh bayou'],
  // Land
  ['woodland-glade', 'in a sunny woodland glade', 'mushrooms, ferns and a hollow log', 'woodpeckers tapping', 'pine needles', 'acorn cookies', 'day', 'forest', all, 'woods forest glade'],
  ['treehouse', 'in a treehouse high in an old oak', 'a rope ladder and a window full of leaves', 'leaves rustling', 'fresh bark and rain', 'apple slices', 'both', 'forest', all, 'treehouse tree'],
  ['jungle-river', 'on a jungle river', 'giant leaves and bright flowers', 'parrots squawking and monkeys chattering', 'warm rain and blossoms', 'mango slices', 'day', 'jungle', all, 'jungle rainforest'],
  ['waterfall-cave', 'behind a jungle waterfall', 'a curtain of water and glittering stones', 'a roaring rush of water', 'cool wet rock', 'coconut', 'day', 'jungle', 'mystery teamwork galaxy silly', 'waterfall cave'],
  ['savanna-tree', 'under a big acacia tree on the savanna', 'tall gold grass that goes on forever', 'the wind sighing through the grass', 'warm dust and sunshine', 'sweet roasted corn', 'day', 'savanna', all, 'savanna safari africa grassland'],
  ['watering-hole', 'at the watering hole', 'animals of every size lined up for a drink', 'splashing and slurping', 'cool water and dry grass', 'baobab fruit', 'both', 'savanna', all, 'safari waterhole'],
  ['desert-dunes', 'among the rolling sand dunes', 'dunes like waves of gold', 'the wind whistling over the sand', 'warm sand', 'sweet dates', 'both', 'desert', all, 'desert dune sand'],
  ['snowy-mountain', 'high on a snowy mountain', 'sparkling snow and a tiny cabin', 'snow squeaking under boots', 'cold pine air', 'hot cocoa with marshmallows', 'both', 'snow', all, 'snow mountain ski'],
  ['northern-lights', 'under the northern lights', 'green and purple lights dancing in the sky', 'the hush of snow', 'icy air', 'warm cinnamon buns', 'night', 'snow', 'bedtime mystery galaxy', 'aurora northern lights arctic'],
  ['red-barn', 'at the red barn on the farm', 'hay bales and a creaky weathervane', 'roosters crowing and cows mooing', 'fresh hay', 'warm milk and fresh eggs', 'day', 'farm', all, 'farm barn'],
  ['backyard-garden', 'in the backyard garden', 'tomato vines, sunflowers and a wobbly bird bath', 'bees buzzing', 'flowers and wet soil', 'strawberries', 'day', 'garden', all, 'garden backyard yard'],
  ['bug-meadow', 'in a meadow full of tiny creatures', 'ladybugs on every leaf', 'crickets chirping', 'clover and sunshine', 'honey on toast', 'both', 'garden', all, 'meadow bugs insects'],
  ['eucalyptus-island', 'on an island of eucalyptus trees', 'koalas napping in the branches', 'kookaburras laughing', 'minty eucalyptus leaves', 'fresh pineapple', 'day', 'island', all, 'island australia eucalyptus'],
  ['volcano-island', 'on a sleepy volcano island', 'black sand and a puff of steam', 'a gentle rumble far below', 'warm stones', 'grilled pineapple', 'day', 'island', 'silly mystery teamwork galaxy', 'volcano island'],
  ['dino-valley', 'in a valley where dinosaurs roam', 'giant ferns and huge footprints', 'a far-off happy roar', 'swampy green plants', 'giant berries', 'day', 'long-ago', 'silly mystery teamwork galaxy', 'dinosaur dino prehistoric'],
  // Town and home
  ['town-square', 'in the town square', 'a fountain, a clock tower and market stalls', 'the clock tower bonging', 'fresh bread from the bakery', 'warm pretzels', 'day', 'town', all, 'town square market city'],
  ['toy-shop', 'in the toy shop on the corner', 'shelves of toys from floor to ceiling', 'a music box tinkling', 'new paint and wood', 'lollipops', 'both', 'town', 'silly mystery teamwork bedtime', 'toy shop store'],
  ['school-playground', 'on the school playground', 'swings, slides and a big painted map', 'the bell ringing', 'cut grass', 'orange slices', 'day', 'town', 'silly teamwork mystery', 'school playground park'],
  ['bedroom', 'in a cozy bedroom', 'a soft bed, a night-light and a shelf of books', 'the clock going tick-tock', 'clean pajamas', 'warm milk', 'night', 'home', 'bedtime silly mystery', 'bedroom bed room'],
  ['kitchen', 'in the kitchen', 'pots, pans and a fridge covered in drawings', 'a kettle starting to sing', 'something baking in the oven', 'warm muffins', 'both', 'home', 'silly mystery teamwork', 'kitchen cooking baking'],
  ['bathtub', 'in a very bubbly bath', 'bubbles piled up like clouds', 'drips and splashes', 'bubble bath', 'a bedtime snack after', 'night', 'home', 'silly bedtime', 'bath bubbles bathtub'],
  // Sky and space
  ['cloud-island', 'on an island made of clouds', 'puffy cloud hills and cloud sheep', 'a soft wind going whoo', 'clean rain', 'cloud candy', 'both', 'sky', all, 'cloud clouds sky'],
  ['rainbow-bridge', 'on a rainbow bridge in the sky', 'every color under their feet', 'wind chimes far away', 'fresh rain', 'rainbow fruit salad', 'day', 'sky', 'silly teamwork galaxy mystery', 'rainbow bridge'],
  ['moon-garden', 'in the moon garden', 'silver flowers that glow in the dark', 'a soft hum like a lullaby', 'night flowers', 'mooncakes', 'night', 'space', 'bedtime galaxy mystery', 'moon garden'],
  ['star-harbour', 'at the Star Harbour, where rocket ships dock', 'rockets shaped like teapots and fish', 'engines purring and stars pinging', 'warm metal and toast', 'space pancakes', 'both', 'space', 'galaxy teamwork silly mystery', 'rocket spaceship space harbour'],
  ['planet-bubblegum', 'on a pink planet that bounces', 'bouncy pink hills and three suns', 'boing, boing, boing', 'strawberry air', 'bubblegum berries', 'day', 'space', 'galaxy silly teamwork', 'planet alien'],
  ['ringed-planet', 'on the rings of a giant planet', 'icy rings that sparkle like sugar', 'a crisp crunch with every step', 'cold minty air', 'frozen fruit pops', 'both', 'space', 'galaxy teamwork mystery', 'planet rings saturn'],
  ['star-nursery', 'in a nursery where baby stars are born', 'glowing clouds and tiny new stars', 'a sleepy twinkling hum', 'warm lavender', 'starlight milk', 'night', 'space', 'galaxy bedtime mystery', 'star stars nebula'],
  ['milky-way', 'on the Milky Way, sailing in a little boat', 'a river of stars stretching forever', 'the stars humming softly', 'cool, sweet air', 'star-shaped cookies', 'night', 'space', 'galaxy bedtime', 'milky way galaxy'],
  ['comet-station', 'at a station on a speeding comet', 'a glowing tail of sparkles', 'a long gentle whoosh', 'icy dust', 'comet cookies', 'both', 'space', 'galaxy mystery teamwork', 'comet asteroid meteor'],
  ['moon-crater', 'in a crater on the moon', 'gray dust and a big blue Earth in the sky', 'nothing at all, just quiet', '', 'moon-cheese crackers', 'night', 'space', 'galaxy bedtime silly mystery', 'moon crater astronaut'],
  ['dream-meadow', 'in the dream meadow, just past the edge of sleep', 'soft purple grass and floating lanterns', 'a lullaby carried on the breeze', 'lavender and clean sheets', 'warm honey milk', 'night', 'sky', 'bedtime galaxy', 'dream dreams sleep'],
];

const handPlaces: readonly Setting[] = rows.map(
  ([id, at, see, hear, smell, food, time, habitat, kinds, words]) => ({
    id: `place:${id}`,
    at,
    see,
    hear,
    smell,
    food,
    time,
    habitat,
    fits: kinds.split(' ') as StoryKind[],
    words: words.split(' '),
  }),
);

/** Every place a mixed story can happen. */
export const places: readonly Setting[] = [...handPlaces, ...sampleSettings];
