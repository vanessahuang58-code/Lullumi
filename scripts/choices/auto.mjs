// Works out a simple drawing for an answer at a story's choice moment, from its
// words and emoji: the child big in the middle of the book's own place, posed
// for the action (waving, hugging, cheering, pointing, hushing), with the thing
// the answer names beside them, or the story's own friend when it names none,
// and a touch in the air (music notes, hearts, bubbles, leaves...).
// Hand-made specs in ./specs.mjs win over these.
import { animals } from '../covers/characters.mjs';
import { objects, props } from '../covers/objects.mjs';

/** Emoji an answer is picked by, to the drawing that shows it. */
const emojiThings = {
  '🏮': 'paperLantern',
  '🔦': 'lantern',
  '⭐': 'star',
  '🌟': 'star',
  '✨': 'star',
  '🌙': 'bigMoon',
  '🔍': 'magnifier',
  '🛏️': 'bed',
  '🌼': 'flower',
  '🌸': 'flower',
  '🌻': 'flower',
  '🌷': 'flower',
  '🫧': 'bubble',
  '💛': 'heart',
  '❤️': 'heart',
  '💙': 'heart',
  '🤍': 'heart',
  '💜': 'heart',
  '💚': 'heart',
  '☕': 'teacup',
  '🍵': 'teacup',
  '🫖': 'teapot',
  '☁️': 'cloudFriend',
  '🧦': 'sock',
  '🍪': 'cookieJar',
  '🍯': 'hive',
  '🖍️': 'crayon',
  '✏️': 'crayon',
  '🥕': 'carrot',
  '🌈': 'rainbow',
  '🥁': 'drum',
  '🌳': 'tree',
  '🌲': 'tree',
  '🧀': 'cheese',
  '🥣': 'soup',
  '🍲': 'pot',
  '⛵': 'boat',
  '🚣': 'boat',
  '🪜': 'ladder',
  '🛒': 'shoppingCart',
  '💡': 'nightLight',
  '🎩': 'hat',
  '🥪': 'sandwich',
  '🍞': 'sandwich',
  '🎈': 'balloon',
  '🧹': 'broom',
  '📖': 'book',
  '📚': 'book',
  '🏠': 'house',
  '🍰': 'cake',
  '🎂': 'cake',
  '🥧': 'cake',
  '🧁': 'cupcake',
  '🥞': 'pancakes',
  '🪁': 'kite',
  '👟': 'shoe',
  '🥾': 'shoe',
  '🏰': 'castle',
  '💧': 'raindrop',
  '💦': 'raindrop',
  '☂️': 'umbrella',
  '🌂': 'umbrella',
  '🍕': 'pizza',
  '🚀': 'rocket',
  '🚂': 'train',
  '🚗': 'car',
  '🍦': 'icecream',
  '🍿': 'popcorn',
  '🎃': 'pumpkin',
  '🌱': 'seed',
  '🥚': 'egg',
  '🗺️': 'map',
  '🖌️': 'paintbrush',
  '🎨': 'paintbrush',
  '🧩': 'puzzle',
  '⚽': 'soccer',
  '🍝': 'spaghetti',
  '🥔': 'potato',
  '🍂': 'leaf',
  '🍃': 'leaf',
  '🌿': 'leaf',
  '🍁': 'leaf',
  '🪶': 'leaf',
  '🍀': 'leaf',
  '🐚': 'seashell',
  '💎': 'gem',
  '🌋': 'volcano',
  '🏝️': 'island',
  '⏰': 'clock',
  '🕰️': 'clock',
  '🪞': 'mirror',
  '🛁': 'bathtub',
  '🚩': 'flag',
  '🎒': 'backpack',
  '👖': 'pants',
  '🛸': 'ufo',
  '🧱': 'blocks',
  '🎠': 'carousel',
  '🎄': 'xmasTree',
  '🧳': 'suitcase',
  '📦': 'suitcase',
  '🍼': 'bottle',
  '🫙': 'jar',
  '🪣': 'jar',
  '🌾': 'wheat',
  '🪑': 'table',
  '🛋️': 'pillowFort',
  '🧸': 'bear',
  '🐸': 'frog',
  '🦆': 'duck',
  '🐦': 'bird',
  '🦘': 'kangaroo',
  '🐢': 'turtle',
  '🦉': 'owl',
  '🐰': 'bunny',
  '🐇': 'bunny',
  '🐭': 'mouse',
  '🐁': 'mouse',
  '🐑': 'sheep',
  '🦊': 'fox',
  '🦁': 'lion',
  '🐶': 'pup',
  '🐕': 'pup',
  '🐱': 'cat',
  '🐈': 'cat',
  '🐻': 'bear',
  '🦄': 'unicorn',
  '🐉': 'dragon',
  '🦕': 'dino',
  '🦖': 'dino',
  '🐝': 'bee',
  '🦋': 'butterfly',
  '🐧': 'penguin',
  '🐘': 'elephant',
  '🦒': 'giraffe',
  '🐒': 'monkey',
  '🐵': 'monkey',
  '🐴': 'horse',
  '🐎': 'horse',
  '🐮': 'cow',
  '🐄': 'cow',
  '🐐': 'goat',
  '🦔': 'hedgehog',
  '🐿️': 'squirrel',
  '🦦': 'otter',
  '🐋': 'whale',
  '🐳': 'whale',
  '🐙': 'octopus',
  '🤖': 'robot',
  '⛄': 'snowman',
  '☃️': 'snowman',
  '👻': 'ghost',
  '🧜': 'mermaid',
  '🐟': 'fish',
  '🐠': 'fish',
  '🐌': 'snail',
  '🐍': 'snake',
  '🐷': 'pig',
  '🐖': 'pig',
  '🐓': 'rooster',
  '🐔': 'hen',
  '🦅': 'eagle',
  '🐊': 'crocodile',
  '🦙': 'llama',
  '🐜': 'ant',
  '🦗': 'grasshopper',
  '🐞': 'beetle',
  '🦀': 'crab',
  '🦢': 'swan',
  '🦩': 'flamingo',
  '🐼': 'bear',
  '🐨': 'bear',
  '🦝': 'raccoon',
  '🐺': 'wolf',
  '🦌': 'reindeer',
  '🐯': 'tiger',
  '🐅': 'tiger',
  '🦓': 'zebra',
  '🦛': 'hippo',
  '🐫': 'camel',
  '🦥': 'sloth',
  '🦚': 'peacock',
  '🪿': 'goose',
  '🦇': 'moth',
  '🪲': 'beetle',
};

/** Characters drawn by their own function rather than as an animal preset. */
const specialKinds = new Set([
  'whale',
  'fish',
  'octopus',
  'robot',
  'snowman',
  'mermaid',
  'butterfly',
  'snail',
  'snake',
  'ghost',
]);

/** Can the cover toolkit draw this kind? */
const drawable = (kind) => Boolean(objects[kind] || animals[kind] || specialKinds.has(kind));

/** Words in an answer that name something drawable, longest first so "teacup" beats "cup". */
const wordThings = [...Object.keys(objects), ...Object.keys(animals), ...specialKinds]
  .filter((kind) => /^[a-z]+$/.test(kind) && kind.length > 2)
  .sort((a, b) => b.length - a.length);

/** The thing an answer is about, if the toolkit can draw it. */
function thingOf({ icon, label }) {
  const byIcon = emojiThings[icon] ?? emojiThings[icon.replace(/\uFE0F/g, '')];
  if (byIcon && drawable(byIcon)) return byIcon;
  const words = label.toLowerCase();
  return wordThings.find((kind) => new RegExp(`\\b${kind}s?\\b`).test(words));
}

/** How the child stands for an answer, from its emoji and words. */
const poses = [
  { pose: 'wave', mouth: 'open', test: /👋|🖐|\b(wave|hello|hi|bye|goodbye|goodnight)\b/ },
  { pose: 'hug', mouth: 'smile', test: /🤗|🫂|\b(hug|cuddle|snuggle|squeeze)/ },
  {
    pose: 'hug',
    mouth: 'smile',
    test: /🤲|🧺|🎁|\b(hold|carry|give|share|offer|bring|hands?|pocket|basket|keep)\b/,
  },
  {
    pose: 'up',
    mouth: 'open',
    test: /👏|🙌|💃|🕺|🎉|📣|🦘|🏃|💪|\b(clap|cheer|dance|jump|hop|shout|loud|yell|roar|hooray|run|race|stretch|reach|climb|fly)/,
  },
  {
    pose: 'point',
    mouth: 'open',
    test: /🔍|👉|👀|🔭|\b(look|point|search|find|peek|spot|check|count|follow)/,
  },
  {
    pose: 'down',
    mouth: 'o',
    test: /🤫|🙊|🌬️|\b(whisper|quiet|hush|shh|soft|gentl|tiptoe|blow|breath)/,
  },
  { pose: 'up', mouth: 'open', test: /🎵|🎶|🎤|\b(sing|song|hum|tune|la la)/ },
];

/** A little something in the air for an answer, from its emoji and words. */
const airs = [
  {
    prop: 'notes',
    test: /🎵|🎶|🎤|🥁|🎺|🔔|📯|\b(sing|song|hum|tune|music|drum|bell|whistle|play)/,
  },
  { prop: 'hearts', test: /🤗|💛|❤️|💙|🤍|😘|\b(hug|love|kiss|cuddle|thank|sorry|kind)/ },
  { prop: 'bubbles', test: /🫧|\b(bubble|bath|splash|swim)/ },
  { prop: 'leaves', test: /🍃|🌬️|🌿|🍂|🪶|\b(wind|blow|breeze|leaf|leaves|feather)/ },
  { prop: 'confetti', test: /🎉|👏|🙌|💃|\b(party|cheer|clap|dance|celebrat|hooray)/ },
  { prop: 'rain', test: /☔|🌧|💧|\b(rain|puddle)/ },
  { prop: 'snow', test: /❄️|⛄|\b(snow|frost)/ },
  { prop: 'zzz', test: /😴|🛏️|\b(sleep|nap|bed|yawn|snore)/ },
  { prop: 'fireflies', test: /🏮|🔦|💡|\b(lantern|light|glow|torch)/ },
  { prop: 'stars', test: /⭐|🌟|✨|🌙|\b(star|wish|moon)/ },
  { prop: 'petals', test: /🌼|🌸|🌻|🌷|\b(flower|petal|bloom)/ },
];

/** The book's place when it has no drawn cover (its pages are painted). */
const placeOf = (story) =>
  story.mood === 'bedtime'
    ? { sky: 'night', ground: 'hills', moon: [480, 110, 40] }
    : { sky: 'sunny', ground: 'meadow', sun: [490, 110, 40] };

/**
 * The part of the 600x800 cover a card shows: closer in, so the child and what
 * they do fill it, with less empty sky.
 */
export const closeUp = (svg) => svg.replace('viewBox="0 0 600 800"', 'viewBox="60 160 480 640"');

/**
 * Paints an answer's emoji, big and softly glowing, into a drawing at (x, y),
 * under the paper texture so it sits in the picture like the rest.
 */
export function withEmoji(svg, emoji) {
  if (!emoji) return svg;
  const { icon, x, y } = emoji;
  const glyph = icon.replace(/[&<>]/g, '');
  const art = `<radialGradient id="emoji-glow"><stop offset="0" stop-color="#fff8e6" stop-opacity="0.75"/><stop offset="1" stop-color="#fff8e6" stop-opacity="0"/></radialGradient><circle cx="${x}" cy="${y}" r="120" fill="url(#emoji-glow)"/><text x="${x}" y="${y}" font-family="Noto Color Emoji" font-size="150" text-anchor="middle" dominant-baseline="central">${glyph}</text>`;
  const overlays = '<rect width="600" height="800" fill="url(#light)"/>';
  if (!svg.includes(overlays)) throw new Error('withEmoji: the cover layout changed');
  return svg.replace(overlays, art + overlays);
}

/** The spec of the drawing for one answer (index 0 or 1) of one choice moment. */
export function autoSpec(story, coverSpec, answer, index) {
  // The answer's own emoji and words say most; its story line only when they don't.
  const said = `${answer.icon} ${answer.label}`.toLowerCase();
  const text = `${said} ${answer.line}`.toLowerCase();
  const match = (list) =>
    list.find(({ test }) => test.test(said)) ?? list.find(({ test }) => test.test(text));
  const { pose, mouth } = match(poses) ?? { pose: index === 0 ? 'wave' : 'up', mouth: 'smile' };
  const place = coverSpec
    ? {
        sky: coverSpec.sky,
        ground: coverSpec.ground,
        moon: coverSpec.moon,
        sun: coverSpec.sun,
        wall: coverSpec.wall,
        noStars: coverSpec.noStars,
      }
    : placeOf(story);
  const thing = thingOf(answer);
  const air = match(airs)?.prop;
  const bedtime = story.mood === 'bedtime';
  // The child stands to one side, facing what they do; the second answer mirrors the first.
  const left = index === 0;
  const childX = left ? 215 : 385;
  const child = {
    kind: 'child',
    x: childX,
    y: 520,
    s: 1.3,
    pose,
    mouth,
    pajamas: bedtime,
  };
  const besideX = left ? 460 : 140;
  const subjects = [];
  if (thing) {
    const animal = Boolean(animals[thing]) || specialKinds.has(thing);
    const held = pose === 'hug' && !animal;
    subjects.push(
      held
        ? { kind: thing, x: childX, y: 615, s: 0.36, float: true }
        : { kind: thing, x: besideX, y: animal ? 600 : 560, s: animal ? 0.72 : 0.62 },
    );
  }
  // Held things go in front of the child's hands; others stand behind.
  const front = subjects.filter((s) => s.float);
  const back = subjects.filter((s) => !s.float);
  return {
    ...place,
    subjects: [child, ...back],
    front,
    props: air && props[air] ? [air] : ['sparkles'],
    noHalo: true,
    // Nothing the toolkit draws: the answer's own emoji stands beside the child instead.
    emoji: thing ? undefined : { icon: answer.icon, x: besideX, y: 520 },
  };
}
