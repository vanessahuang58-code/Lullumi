import type { PageTexts, StarterStory } from '../types';

// Told with a call-and-response refrain to howl along with ("I'm here! Where
// are you?" "We're here!"), as the story of how Storm, the smallest pup with
// the squeakiest howl, became the wolf who counts everyone.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Little Storm. Smallest pup!',
  'Her howl? “Owip!” A squeak!',
  'Hello, {name}!',
  'Up the mountain!',
  'Snow! Whoosh! Where is everyone?',
  'Owip! Nobody hears.',
  'Howl together! Owip-ooo!',
  'A bark horn! OWOOOO!',
  '“We’re here!” Mama!',
  'One! Two!',
  'Three, four, five… Grandpa?',
  'Follow the howl!',
  'Dig, dig! Grandpa!',
  'The smallest howl found him!',
  'Storm counts everyone.',
  'All here! Hooray, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Long ago, Storm was the smallest pup in the Howling Peaks.',
  'Her brothers howled, “OWOOOO!” Storm’s howl was a squeak: “Owip!”',
  '{name} is camping by the mountain and meets little Storm.',
  'The wolf pack goes up the mountain to see the first snow.',
  'Whoosh! The snow blows so hard nobody can see. Where is everyone?',
  'Storm howls, “Owip!” The wind blows it away.',
  '“Let’s howl together!” says {name}. “Owip-ooo!” A bit bigger.',
  '{name} rolls bark into a horn. Storm howls in it: “OWOOOO! I’m here!”',
  'Far away: “OWOOOO! We’re here!” It’s Mama!',
  'Then her brother answers. Storm counts: one, two!',
  'Three, four, five… but Grandpa doesn’t answer.',
  'Storm howls again. A tiny howl answers. Follow it!',
  'Grandpa is stuck in the snow! Everyone digs him out.',
  '“Who found me?” asks Grandpa. “The smallest howl!”',
  'Now Storm always counts everyone. It’s her job.',
  '“I’m here! Where are you?” “We’re here!” All here, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Long before Storm was big and brave, she was the smallest pup in the Howling Peaks. She was born on a wild, windy night. That’s how she got her name.',
  'Her big brothers could howl: “OWOOOO!” Storm’s howl came out as a squeak: “Owip!” She practiced on everything: the moon, the kettle, and one very confused goat.',
  '{name} is camping at the bottom of the mountain and hears a tiny “Owip!” behind a rock. Out pops a fluffy gray pup. “I’m practicing,” says Storm.',
  'Today the whole pack is climbing the mountain to see the first snow. Storm trots along at the back with {name}, practicing. “Owip!” “Meh,” says the goat.',
  'Then the wind roars and the snow flies sideways. Whoosh! Everything turns white. Storm can’t see Mama. She can’t see her brothers. Where is everyone?',
  'Storm lifts her nose and howls as loud as she can. “Owip!” The wind snatches it away. “Nobody can hear me,” she whispers. “My howl is too small.”',
  '“Let’s howl together,” says {name}. So they both howl. “Owip-ooo!” It’s a little bigger. But not big enough.',
  'Then {name} has an idea. {name} rolls a big piece of bark into a horn. Storm howls into it. “OWOOOO! I’m here! Where are you?”',
  'Far away, through the snow, comes an answer. “OWOOOO! We’re here!” It’s Mama!',
  'Then another howl: her big brother. “We’re here!” Storm counts. “One! Two!”',
  'One by one, the whole pack answers. Three, four, five, six. Storm counts every howl. But one howl is missing. Grandpa!',
  'Storm howls again, into the bark horn. And very faintly, from somewhere down the slope, comes a tired little “Owoo…”',
  'Storm and {name} follow the sound, and the pack follows them. There’s Grandpa, stuck in a snowdrift! Everyone digs together until he’s free.',
  'Grandpa shakes off the snow. “Who found me?” “The smallest howl in the Howling Peaks,” says Mama proudly.',
  'From that day on, Storm counts everyone, every time. Her howl grew big, too. “When I howl, my family answers from way over the mountain,” she says.',
  'Now, whenever friends get split up, Storm howls, “I’m here! Where are you?” And everyone howls back, “We’re here!” One, two, three… all here, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Long before Storm was big and brave, she was the very smallest pup in the Howling Peaks pack. She was born on a wild, windy, whistling night, and that is how she got her name.',
  'Her big brothers could howl like the wind itself: “OWOOOO!” But when Storm howled, it came out as a squeak: “Owip!” So she practiced on everything: the moon, the kettle, and one very confused mountain goat.',
  '{name} is camping at the bottom of the mountain and hears a tiny “Owip!” coming from behind a rock. Out pops a fluffy gray pup with snow on her nose. “I’m practicing,” says Storm, very seriously.',
  'Today the whole pack is climbing the mountain to see the first snow of winter. Storm trots along at the very back with {name}, practicing all the way. “Owip!” “Meh,” says the goat.',
  'Then the wind starts to roar, and the snow flies sideways. Whoosh! Everything turns white. Storm can’t see Mama. She can’t see her brothers. She can’t see anyone at all. Where is everyone?',
  'Storm lifts her little nose and howls as loud as she possibly can. “Owip!” The wind snatches it away like a leaf. “Nobody can hear me,” she whispers. “My howl is just too small.”',
  '“Then let’s howl together,” says {name}. So they both lift their heads and howl. “Owip-ooo!” It’s a little bit bigger. But it isn’t big enough.',
  'Then {name} has an idea. {name} peels a big curl of bark off a tree and rolls it into a horn. Storm howls into the narrow end. “OWOOOO! I’m here! Where are you?”',
  'Far away, through the swirling snow, comes an answer. “OWOOOO! We’re here!” It’s Mama!',
  'Then another howl, deep and strong: her big brother. “We’re here!” Storm’s tail wags. She counts. “One! Two!”',
  'One by one, the whole pack answers. Three, four, five, six. Storm counts every single howl. But one howl is missing, the deep, crackly one. Grandpa!',
  'Storm howls again, into the bark horn, as long as she can. And very faintly, from somewhere down the slope, comes a tired little “Owoo…”',
  'Storm and {name} follow the sound, step by step, and the pack follows them. There’s Grandpa, stuck up to his ears in a snowdrift! Everyone digs together, paws and hands, until he’s free.',
  'Grandpa shakes off the snow, all over everyone. “Who found me?” he asks. “The smallest howl in the Howling Peaks,” says Mama proudly, and licks Storm’s ear.',
  'From that day on, Storm counts everyone, every time. It is her job. And her howl grew big, too. “When I howl, my family answers from way over the mountain,” she says. “That’s how wolves say: I’m here!”',
  'Now, whenever friends get split up, Storm lifts her nose and howls, “I’m here! Where are you?” And everyone howls back, “We’re here!” One, two, three… all here, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Long before Storm was big and brave, she was the very smallest pup in the Howling Peaks pack, small enough to sleep in a boot. She was born on a wild, windy, whistling night, and that is how she got her name.',
  'Her big brothers could howl like the wind itself: “OWOOOO!” But when Storm howled, it came out as a squeak: “Owip!” So she practiced on everything she could find: the moon, the kettle, the echo, and one very confused mountain goat.',
  '{name} is camping at the bottom of the mountain and hears a tiny “Owip!” coming from behind a big rock. Out pops a fluffy gray pup with snow on her nose. “I’m practicing,” says Storm, very seriously. “Don’t laugh.”',
  'Today the whole pack is climbing the mountain to see the first snow of winter. Storm trots along at the very back with {name}, practicing all the way up the path. “Owip!” “Meh,” says the goat, who has followed them.',
  'Then the wind starts to roar, and the snow begins to fly sideways. Whoosh! Everything turns white, like being inside a pillow. Storm can’t see Mama. She can’t see her brothers. She can’t see anyone at all. Where is everyone?',
  'Storm lifts her little nose and howls as loud as she possibly can. “Owip!” The wind snatches it away like a leaf. “Nobody can hear me,” she whispers, ears drooping. “My howl is just too small.”',
  '“Then let’s howl together,” says {name}. So they both lift their heads and howl at the very same time. “Owip-ooo!” It’s a little bit bigger. But it still isn’t big enough.',
  'Then {name} has an idea. {name} peels a big curl of bark off a birch tree and rolls it into a horn, wide at one end and narrow at the other. Storm howls into the narrow end. “OWOOOO! I’m here! Where are you?”',
  'Far away, through the swirling snow, comes an answer, long and warm. “OWOOOO! We’re here!” It’s Mama!',
  'Then another howl, deep and strong: her biggest brother. “We’re here!” Storm’s tail wags so hard her whole body wiggles. She counts. “One! Two!”',
  'One by one, the whole pack answers through the snow. Three, four, five, six. Storm counts every single howl. But one howl is missing, the deep, crackly, old one. Grandpa!',
  'Storm howls again, into the bark horn, as long as her breath will last. And very faintly, from somewhere down the slope, comes a tired little “Owoo…”',
  'Storm and {name} follow the sound, step by careful step, and the whole pack follows them. There’s Grandpa, stuck up to his ears in a snowdrift! Everyone digs together, paws and hands, until he’s free.',
  'Grandpa shakes off the snow, all over everyone, the way grandpas do. “Who found me?” he asks. “The smallest howl in the Howling Peaks,” says Mama proudly, and licks Storm right on the ear.',
  'From that day on, Storm counts everyone, every time. It is her job, and she is very good at it. Her howl grew big, too. “When I howl, my family answers from way over the mountain,” she says. “That’s how wolves say: I’m here!”',
  'Now, whenever friends get split up, Storm lifts her nose and howls, “I’m here! Where are you?” And everyone howls back, “We’re here!” One, two, three… all here, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Long before Storm was big and brave, she was the very smallest pup in the Howling Peaks pack, small enough to sleep in a boot and fluffy enough to be mistaken for a mitten. She was born on a wild, windy, whistling night, and that is how she got her name.',
  'Her big brothers could howl like the wind itself: “OWOOOO!” But when Storm howled, it came out as a squeak: “Owip!” So she practiced on everything she could find: the moon, the kettle, her own echo, and one very confused mountain goat, who did not enjoy it.',
  '{name} is camping at the bottom of the mountain and hears a tiny “Owip!” coming from behind a big gray rock. Out pops a fluffy gray pup with snow on her nose and a very determined face. “I’m practicing,” says Storm, very seriously. “Please don’t laugh.”',
  'Today the whole pack is climbing the mountain to see the first snow of winter. Storm trots along at the very back with {name}, practicing all the way up the winding path. “Owip!” “Meh,” says the goat, who has followed them for reasons of his own.',
  'Then the wind starts to roar, and the snow begins to fly sideways. Whoosh! Everything turns white, like being inside a giant pillow. Storm can’t see Mama. She can’t see her brothers. She can’t see anyone at all, not even the goat. Where is everyone?',
  'Storm lifts her little nose and howls as loud as she possibly can. “Owip!” The wind snatches it away like a leaf and throws it down the mountain. “Nobody can hear me,” she whispers, ears drooping. “My howl is just too small.”',
  '“Then let’s howl together,” says {name}. So they both lift their heads and howl at the very same time. “Owip-ooo!” It’s a little bit bigger, and a little bit braver. But it still isn’t big enough to beat the wind.',
  'Then {name} has an idea. {name} peels a big curl of bark off a birch tree and rolls it into a horn, wide at one end and narrow at the other, the way you’d cup your hands to shout. Storm howls into the narrow end. “OWOOOO! I’m here! Where are you?”',
  'Far away, through the swirling snow, comes an answer, long and warm and wonderful. “OWOOOO! We’re here!” It’s Mama!',
  'Then another howl, deep and strong: her very biggest brother. “We’re here!” Storm’s tail wags so hard that her whole body wiggles from nose to toes. She counts. “One! Two!”',
  'One by one, the whole pack answers through the snow. Three, four, five, six. Storm counts every single howl, carefully, the way you count treasure. But one howl is missing: the deep, crackly, old one. Grandpa!',
  'Storm howls again, into the bark horn, for as long as her breath will last. And very faintly, from somewhere down the slope, comes a tired, crumbly little “Owoo…”',
  'Storm and {name} follow the sound, step by careful step, and the whole pack follows them in a line. There’s Grandpa, stuck right up to his ears in a snowdrift! Everyone digs together, paws and hands and one goat hoof, until he’s free.',
  'Grandpa shakes off the snow, all over everyone, the way grandpas always do. “Who found me?” he asks. “The smallest howl in the whole of the Howling Peaks,” says Mama proudly, and licks Storm right on the ear.',
  'From that day on, Storm counts everyone, every time, even when nobody is lost, even at breakfast. It is her job, and she is very good at it. Her howl grew big, too. “When I howl, my family answers from way over the mountain,” she says. “That’s how wolves say: I’m here! Where are you?”',
  'Now, whenever friends get split up, Storm lifts her nose and howls, “I’m here! Where are you?” And everyone howls back, “We’re here!” One, two, three… all here. Even the goat. All here, {name}!',
];

export default {
  id: 'im-here-where-are-you',
  title: 'I’m Here! Where Are You?',
  mood: 'daytime',
  genre: 'friends',
  blurb:
    'Long before Storm was a big, brave wolf, she was the smallest pup with the squeakiest howl. When a snowstorm scatters the pack, {name} helps her find a howl big enough to bring everyone home.',
  lesson:
    'Even the smallest voice matters, and we look after each other by making sure everyone is found.',
  artStyle:
    'Snowy mountain adventure art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode): tall blue-white peaks, birch trees with curling bark, a winding path, a soft whiteout snowstorm shown as gentle swirls (never frightening). Sound is drawn: howls as wavy lines, the tiny “Owip!” as a little squiggle, the bark horn’s big howl as wide rings. Little Storm is a tiny, very fluffy gray wolf pup with a pale chest and a determined face; the pack are bigger gray wolves; Grandpa has a frosty muzzle. A shaggy mountain goat follows along in the background with a deadpan face.',
  scenes: [
    'A tiny wolf pup in a boot, wind whistling outside the den; the pack around her.',
    'Big brothers howling grandly; little Storm squeaking; a confused goat.',
    'The child at a little tent finding Storm behind a rock.',
    'The pack climbing the mountain; Storm and the child at the back; the goat following.',
    'A soft white swirl of snow; Storm and the child alone.',
    'Storm’s tiny howl blowing away like a leaf.',
    'The child and Storm howling together.',
    'The child rolling birch bark into a horn; Storm howling into it, big rings of sound.',
    'Mama’s howl coming back through the snow.',
    'Storm wagging, counting on her paw.',
    'Storm counting six howls; a dotted outline where Grandpa should be.',
    'A faint little howl drawn from down the slope.',
    'The pack digging Grandpa out of a snowdrift together.',
    'Grandpa shaking snow on everyone; Mama licking Storm’s ear.',
    'Storm, a little bigger, counting the pack at breakfast.',
    'Grown-up Storm howling with the friends; everyone howling back.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'It’s too snowy to see! How should {name} keep little Storm safe: snuggle under a rock ledge, or tuck her inside a warm coat?',
      options: [
        {
          icon: '🪨',
          label: 'Under a rock',
          line: '{name} and Storm snuggle under a rock ledge, out of the wind.',
        },
        {
          icon: '🧥',
          label: 'Inside a coat',
          line: '{name} tucks Storm inside a warm coat, with just her nose poking out.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'Grandpa is free! What should {name} give him: a warm hug, or a scarf for his frosty ears?',
      options: [
        {
          icon: '🤗',
          label: 'A warm hug',
          line: '{name} gives Grandpa a big warm hug.',
        },
        {
          icon: '🧣',
          label: 'A scarf',
          line: '{name} wraps a scarf around Grandpa’s frosty ears.',
        },
      ],
    },
  ],
} satisfies StarterStory;
