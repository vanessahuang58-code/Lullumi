import type { PageTexts, StarterStory } from '../types';

// Told with a call-and-response refrain to howl along with ("I'm here! Where
// are you?" "We're here!"), as the story of how Luna, the smallest pup with
// the squeakiest howl, became the wolf who counts everyone.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Little Luna. Smallest pup!',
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
  'Luna counts everyone.',
  'All here! Hooray, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Luna is a little wolf pup. She lives up in the mountains with her family. She’s the smallest one of all.',
  'Wolves howl when they want to talk to each other. Her brothers are loud. “OWOOOO!” But Luna is not. She goes “Owip!”',
  '{name} is camping by the mountain. {name} hears a little “Owip!” Out comes Luna! “I’m trying to howl,” she says.',
  'Today all the wolves walk up the mountain to see the first snow. {name} and Luna walk at the back.',
  'Whoosh! The wind blows the snow all around. Now everything is white! Luna can’t see her mom. She can’t see her brothers. Where did they go?',
  'Luna howls so that her family will find her. “Owip!” But the wind is too loud. “Nobody can hear me,” she says. “I’m too small.”',
  '“Let’s howl together!” says {name}. “Two of us are louder than one.” “Owip-ooo!” It’s louder, but it’s still not loud enough.',
  '{name} finds some bark from a tree and rolls it up to make a horn. A horn makes sounds louder! Luna howls into it. “OWOOOO! I’m here! Where are you?”',
  'They listen. Then they hear a howl from far away. “OWOOOO! We’re here!” It’s Mama!',
  'Then they hear another howl. “We’re here!” It’s her big brother! Luna counts the howls. “One! Two!”',
  'More wolves howl back. Luna counts three, four, five, six. But she doesn’t hear Grandpa. Where is he?',
  'Luna howls into the horn again. She listens very hard. Then she hears a small, tired “Owoo.” It’s Grandpa! He’s stuck in the deep snow. Everyone runs to dig him out!',
  'Dig, dig, dig! The wolves push the snow away. Grandpa is coming out! Now he’s safe, and everyone is happy.',
  '“Who found me?” asks Grandpa. “Luna did!” says Mama. “The smallest wolf of all found you!”',
  'Now Luna counts everyone in her family when they go for a walk. That way, nobody gets lost.',
  'And if she can’t see them, Luna howls, “I’m here! Where are you?” “We’re here!” they howl back. Everyone is here, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Luna is the smallest pup in her wolf family, way up in the Howling Peaks. But her howl is very, very small.',
  'Her big brothers can howl: “OWOOOO!” Luna’s howl comes out as a squeak: “Owip!” She practices on everything: the moon, the kettle, and one very confused goat.',
  '{name} is camping at the bottom of the mountain and hears a tiny “Owip!” behind a rock. Out pops a fluffy gray pup. “I’m practicing,” says Luna.',
  'Today the whole pack is climbing the mountain to see the first snow. Luna trots along at the back with {name}, practicing. “Owip!” “Meh,” says the goat.',
  'Then the wind roars and the snow flies sideways. Whoosh! Everything turns white. Luna can’t see Mama. She can’t see her brothers. Where is everyone?',
  'Luna lifts her nose and howls as loud as she can. “Owip!” The wind snatches it away. “Nobody can hear me,” she whispers. “My howl is too small.”',
  '“Let’s howl together,” says {name}. So they both howl. “Owip-ooo!” It’s a little bigger. But not big enough.',
  'Then {name} has an idea. {name} rolls a big piece of bark into a horn. Luna howls into it. “OWOOOO! I’m here! Where are you?”',
  'Far away, through the snow, comes an answer. “OWOOOO! We’re here!” It’s Mama!',
  'Then another howl: her big brother. “We’re here!” Luna counts. “One! Two!”',
  'One by one, the whole pack answers. Three, four, five, six. Luna counts every howl. But one howl is missing. Grandpa!',
  'Luna howls again, into the bark horn. And very faintly, from somewhere down the slope, comes a tired little “Owoo…”',
  'Luna and {name} follow the sound, and the pack follows them. There’s Grandpa, stuck in a snowdrift! Everyone digs together until he’s free.',
  'Grandpa shakes off the snow. “Who found me?” “The smallest howl in the Howling Peaks,” says Mama proudly.',
  'From that day on, Luna counts everyone, every time. Her howl grew big, too. “When I howl, my family answers from way over the mountain,” she says.',
  'Now, whenever friends get split up, Luna howls, “I’m here! Where are you?” And everyone howls back, “We’re here!” One, two, three… all here, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Luna is the very smallest pup in her wolf family, way up in the Howling Peaks. But her howl is very, very small.',
  'Her big brothers can howl like the wind itself: “OWOOOO!” But when Luna howls, it comes out as a squeak: “Owip!” So she practices on everything: the moon, the kettle, and one very confused mountain goat.',
  '{name} is camping at the bottom of the mountain and hears a tiny “Owip!” coming from behind a rock. Out pops a fluffy gray pup with snow on her nose. “I’m practicing,” says Luna, very seriously.',
  'Today the whole pack is climbing the mountain to see the first snow of winter. Luna trots along at the very back with {name}, practicing all the way. “Owip!” “Meh,” says the goat.',
  'Then the wind starts to roar, and the snow flies sideways. Whoosh! Everything turns white. Luna can’t see Mama. She can’t see her brothers. She can’t see anyone at all. Where is everyone?',
  'Luna lifts her little nose and howls as loud as she possibly can. “Owip!” The wind snatches it away like a leaf. “Nobody can hear me,” she whispers. “My howl is just too small.”',
  '“Then let’s howl together,” says {name}. So they both lift their heads and howl. “Owip-ooo!” It’s a little bit bigger. But it isn’t big enough.',
  'Then {name} has an idea. {name} finds a big curl of fallen bark and rolls it into a horn. Luna howls into the narrow end. “OWOOOO! I’m here! Where are you?”',
  'Far away, through the swirling snow, comes an answer. “OWOOOO! We’re here!” It’s Mama!',
  'Then another howl, deep and strong: her big brother. “We’re here!” Luna’s tail wags. She counts. “One! Two!”',
  'One by one, the whole pack answers. Three, four, five, six. Luna counts every single howl. But one howl is missing, the deep, crackly one. Grandpa!',
  'Luna howls again, into the bark horn, as long as she can. And very faintly, from somewhere down the slope, comes a tired little “Owoo…”',
  'Luna and {name} follow the sound, step by step, and the pack follows them. There’s Grandpa, stuck up to his ears in a snowdrift! Everyone digs together, paws and hands, until he’s free.',
  'Grandpa shakes off the snow, all over everyone. “Who found me?” he asks. “The smallest howl in the Howling Peaks,” says Mama proudly, and licks Luna’s ear.',
  'From that day on, Luna counts everyone, every time. It is her job. And her howl grew big, too. “When I howl, my family answers from way over the mountain,” she says. “That’s how wolves say: I’m here!”',
  'Now, whenever friends get split up, Luna lifts her nose and howls, “I’m here! Where are you?” And everyone howls back, “We’re here!” One, two, three… all here, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Luna is the very smallest pup in her wolf family, way up in the Howling Peaks, small enough to sleep in a boot. But her howl is very, very small.',
  'Her big brothers can howl like the wind itself: “OWOOOO!” But when Luna howls, it comes out as a squeak: “Owip!” So she practices on everything she can find: the moon, the kettle, the echo, and one very confused mountain goat.',
  '{name} is camping at the bottom of the mountain and hears a tiny “Owip!” coming from behind a big rock. Out pops a fluffy gray pup with snow on her nose. “I’m practicing,” says Luna, very seriously. “Don’t laugh.”',
  'Today the whole pack is climbing the mountain to see the first snow of winter. Luna trots along at the very back with {name}, practicing all the way up the path. “Owip!” “Meh,” says the goat, who has followed them.',
  'Then the wind starts to roar, and the snow begins to fly sideways. Whoosh! Everything turns white, like being inside a pillow. Luna can’t see Mama. She can’t see her brothers. She can’t see anyone at all. Where is everyone?',
  'Luna lifts her little nose and howls as loud as she possibly can. “Owip!” The wind snatches it away like a leaf. “Nobody can hear me,” she whispers, ears drooping. “My howl is just too small.”',
  '“Then let’s howl together,” says {name}. So they both lift their heads and howl at the very same time. “Owip-ooo!” It’s a little bit bigger. But it still isn’t big enough.',
  'Then {name} has an idea. {name} finds a big curl of fallen birch bark and rolls it into a horn, wide at one end and narrow at the other. Luna howls into the narrow end. “OWOOOO! I’m here! Where are you?”',
  'Far away, through the swirling snow, comes an answer, long and warm. “OWOOOO! We’re here!” It’s Mama!',
  'Then another howl, deep and strong: her biggest brother. “We’re here!” Luna’s tail wags so hard her whole body wiggles. She counts. “One! Two!”',
  'One by one, the whole pack answers through the snow. Three, four, five, six. Luna counts every single howl. But one howl is missing, the deep, crackly, old one. Grandpa!',
  'Luna howls again, into the bark horn, as long as her breath will last. And very faintly, from somewhere down the slope, comes a tired little “Owoo…”',
  'Luna and {name} follow the sound, step by careful step, and the whole pack follows them. There’s Grandpa, stuck up to his ears in a snowdrift! Everyone digs together, paws and hands, until he’s free.',
  'Grandpa shakes off the snow, all over everyone, the way grandpas do. “Who found me?” he asks. “The smallest howl in the Howling Peaks,” says Mama proudly, and licks Luna right on the ear.',
  'From that day on, Luna counts everyone, every time. It is her job, and she is very good at it. Her howl grew big, too. “When I howl, my family answers from way over the mountain,” she says. “That’s how wolves say: I’m here!”',
  'Now, whenever friends get split up, Luna lifts her nose and howls, “I’m here! Where are you?” And everyone howls back, “We’re here!” One, two, three… all here, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Luna is the very smallest pup in her wolf family, way up in the Howling Peaks, small enough to sleep in a boot and fluffy enough to be mistaken for a mitten. But her howl is very, very small.',
  'Her big brothers can howl like the wind itself: “OWOOOO!” But when Luna howls, it comes out as a squeak: “Owip!” So she practices on everything she can find: the moon, the kettle, her own echo, and one very confused mountain goat, who does not enjoy it.',
  '{name} is camping at the bottom of the mountain and hears a tiny “Owip!” coming from behind a big gray rock. Out pops a fluffy gray pup with snow on her nose and a very determined face. “I’m practicing,” says Luna, very seriously. “Please don’t laugh.”',
  'Today the whole pack is climbing the mountain to see the first snow of winter. Luna trots along at the very back with {name}, practicing all the way up the winding path. “Owip!” “Meh,” says the goat, who has followed them for reasons of his own.',
  'Then the wind starts to roar, and the snow begins to fly sideways. Whoosh! Everything turns white, like being inside a giant pillow. Luna can’t see Mama. She can’t see her brothers. She can’t see anyone at all, not even the goat. Where is everyone?',
  'Luna lifts her little nose and howls as loud as she possibly can. “Owip!” The wind snatches it away like a leaf and throws it down the mountain. “Nobody can hear me,” she whispers, ears drooping. “My howl is just too small.”',
  '“Then let’s howl together,” says {name}. So they both lift their heads and howl at the very same time. “Owip-ooo!” It’s a little bit bigger, and a little bit braver. But it still isn’t big enough to beat the wind.',
  'Then {name} has an idea. {name} finds a big curl of fallen birch bark and rolls it into a horn, wide at one end and narrow at the other, the way you’d cup your hands to shout. Luna howls into the narrow end. “OWOOOO! I’m here! Where are you?”',
  'Far away, through the swirling snow, comes an answer, long and warm and wonderful. “OWOOOO! We’re here!” It’s Mama!',
  'Then another howl, deep and strong: her very biggest brother. “We’re here!” Luna’s tail wags so hard that her whole body wiggles from nose to toes. She counts. “One! Two!”',
  'One by one, the whole pack answers through the snow. Three, four, five, six. Luna counts every single howl, carefully, the way you count treasure. But one howl is missing: the deep, crackly, old one. Grandpa!',
  'Luna howls again, into the bark horn, for as long as her breath will last. And very faintly, from somewhere down the slope, comes a tired, crumbly little “Owoo…”',
  'Luna and {name} follow the sound, step by careful step, and the whole pack follows them in a line. There’s Grandpa, stuck right up to his ears in a snowdrift! Everyone digs together, paws and hands and one goat hoof, until he’s free.',
  'Grandpa shakes off the snow, all over everyone, the way grandpas always do. “Who found me?” he asks. “The smallest howl in the whole of the Howling Peaks,” says Mama proudly, and licks Luna right on the ear.',
  'From that day on, Luna counts everyone, every time, even when nobody is lost, even at breakfast. It is her job, and she is very good at it. Her howl grew big, too. “When I howl, my family answers from way over the mountain,” she says. “That’s how wolves say: I’m here! Where are you?”',
  'Now, whenever friends get split up, Luna lifts her nose and howls, “I’m here! Where are you?” And everyone howls back, “We’re here!” One, two, three… all here. Even the goat. All here, {name}!',
];

export default {
  id: 'im-here-where-are-you',
  title: 'I’m Here! Where Are You?',
  mood: 'daytime',
  genre: 'friends',
  blurb:
    'Luna is the smallest pup in her wolf family, with the squeakiest howl. When a snowstorm scatters the pack, {name} helps her find a howl big enough to bring everyone home.',
  lesson:
    'Even the smallest voice matters, and we look after each other by making sure everyone is found.',
  artStyle:
    'Snowy mountain adventure art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode): tall blue-white peaks, birch trees with curling bark, a winding path, a soft whiteout snowstorm shown as gentle swirls (never frightening). Sound is drawn: howls as wavy lines, the tiny “Owip!” as a little squiggle, the bark horn’s big howl as wide rings. Little Luna is a tiny, very fluffy grey wolf pup with a glowing gold star on her head and a determined face; the pack are bigger gray wolves; Grandpa has a frosty muzzle. A shaggy mountain goat follows along in the background with a deadpan face.',
  scenes: [
    'A tiny wolf pup in a boot, wind whistling outside the den; the pack around her.',
    'Big brothers howling grandly; little Luna squeaking; a confused goat.',
    'The child at a little tent finding Luna behind a rock.',
    'The pack climbing the mountain; Luna and the child at the back; the goat following.',
    'A soft white swirl of snow; Luna and the child alone.',
    'Luna’s tiny howl blowing away like a leaf.',
    'The child and Luna howling together.',
    'The child rolling birch bark into a horn; Luna howling into it, big rings of sound.',
    'Mama’s howl coming back through the snow.',
    'Luna wagging, counting on her paw.',
    'Luna counting six howls; a dotted outline where Grandpa should be.',
    'A faint little howl drawn from down the slope.',
    'The pack digging Grandpa out of a snowdrift together.',
    'Grandpa shaking snow on everyone; Mama licking Luna’s ear.',
    'Luna, a little bigger, counting the pack at breakfast.',
    'Grown-up Luna howling with the friends; everyone howling back.',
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
      ask: 'It’s too snowy to see! How should {name} keep little Luna safe: snuggle under a rock ledge, or tuck her inside a warm coat?',
      options: [
        {
          icon: '🪨',
          label: 'Under a rock',
          line: '{name} and Luna snuggle under a rock ledge, out of the wind.',
        },
        {
          icon: '🧥',
          label: 'Inside a coat',
          line: '{name} tucks Luna inside a warm coat, with just her nose poking out.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'Grandpa is cold and tired! What should {name} get ready for him: a warm hug, or a scarf for his frosty ears?',
      options: [
        {
          icon: '🤗',
          label: 'A warm hug',
          line: '{name} gets a big warm hug ready for Grandpa.',
        },
        {
          icon: '🧣',
          label: 'A scarf',
          line: '{name} gets a soft scarf ready for Grandpa’s frosty ears.',
        },
      ],
    },
  ],
} satisfies StarterStory;
