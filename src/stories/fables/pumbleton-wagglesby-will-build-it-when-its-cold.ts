import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Long dog! Hi, {name}!',
  'Snow! Brrr-wibbleflap!',
  'A house! Tomorrow!',
  'Zaza’s rock house.',
  'Sun! Stretch, stretch!',
  'Too long! Too much!',
  'Splash! Snooze!',
  'Leaves. Later-later!',
  'Gloop! Float away!',
  'Snow! Brrr-wibbleflap!',
  'Warm, warm, warm.',
  'The Brrr-Note!',
  'Oh! Right!',
  'Bonk-a-bonk-a-bonk!',
  'Both ways!',
  'Snug! Night, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Pumbleton is a very long dog. He has no house yet. His sign says HOUSE (SOON). Hi, {name}!',
  'Then the snow comes down. He’s so cold! He curls up in a little ball. Brrr-wibbleflap!',
  '“I’ll build a house tomorrow!” he says. “It will have a room to snore in. And a slide!”',
  'Zaza is a bird. She has a house on a rock in the river. “Build your house now!” she tells him.',
  'Then the sun comes out. Now it’s warm. Pumbleton stretches out. He gets long, longer, LONGEST!',
  '“A house this long is too much work,” he says. “And I’m not cold now!” So he doesn’t build it.',
  'Now it’s summer. {name} brings Pumbleton some wood for his house. But he just takes a nap on it!',
  'Now the leaves fall, and it rains. He still has no house! The sign says HOUSE (LATER).',
  'It rains so much that the river goes up and up. Gloop-a-gloop! Zaza’s house floats away!',
  'Here comes the snow again! The two friends have no house. Brrr-wibbleflap!',
  '{name} lets them sit by the warm stove. “When it’s sunny, I forget about the cold,” says Pumbleton.',
  'So {name} draws a picture of Pumbleton in the snow, all cold. “Look at this, and you won’t forget!”',
  'The sun comes out again. “I don’t need a house!” he says. Then he sees the picture. “Oh! Yes, I do!”',
  'Bonk-a-bonk! {name} and Zaza help him build it. It’s a long, long house for a long, long dog.',
  'Zaza builds a new house too. It’s up on a hill. Now the river can’t get it!',
  'The snow comes back. But Pumbleton is warm in his house! The sign says HOUSE (DONE)! Goodnight, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Wigglebottom Lane lives Pumbleton, the longest dog in Flumm. His sign says HOUSE (SOON). Hello, {name}!',
  'Then down comes the snow, flinky and flonky. Pumbleton curls up as small as a bun. Brrr-wibbleflap!',
  '“Tomorrow I’ll build it! A door and a floor, a snore room, a slide, a bone-shaped tub, and more!”',
  'Zaza the kingfisher polishes her house on the River Rock. “Safest house in Flumm! Build yours now, Pumbleton!”',
  'Then out comes the sun, big and blinky-bright. Pumbleton stretches long… and longer… and LONGEST!',
  '“A house for a dog this long? A thousand planks? Too much! And it’s warm!” The sign now says HOUSE (MAYBE).',
  'Summer is splishy and sploshy and snoozy. {name} brings a wagon of planks. Pumbleton naps on them. “Pish-posh-wosh!”',
  'Then leaves go twirly and rain goes plinkity-plonk. The sign now says HOUSE (LATER). Later-later-lollop!',
  'The rain fills the river. Gloop-a-gloop! The water rises over the River Rock, and Zaza’s house floats away!',
  'Then snow again! Pumbleton is a bun. Zaza is a pom-pom. Brrr-wibbleflap! “I only looked one way,” sniffs Zaza.',
  'By the stove, they thaw out, drip-drip. “I only looked at one season,” says Pumbleton. “In the sun, I forget.”',
  '{name} draws Pumbleton shivering, with a frosty nose. “This is the Brrr-Note. In spring, we’ll remember.”',
  'Spring sun! Pumbleton stretches. “Who needs a—” Then {name} pins up the Brrr-Note. “Oh! Build while it’s sunny!”',
  'Bonk-a-bonk! Saw-a-saw! {name} and Zaza help. They build a house as long as a noodle, just right for Pumbleton.',
  'Zaza builds a new nest high on the hill, next door. “This time,” says Zaza, “I looked BOTH ways.”',
  'Snow comes back, flinky and flonky. Pumbleton stretches out long and warm inside. HOUSE (DONE!). Goodnight, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Wigglebottom Lane, on the planet Flumm, lives Pumbleton Wagglesby, the longest of dogs, with ears to his toes. His sign says HOUSE (SOON). And next door lives {name}.',
  'Then down comes the snow, all flinky and flonky, it nips at his nose and it nibbles his donkey-long ears. He curls up as small as a bun. Brrr-wibbleflap!',
  '“Tomorrow I’ll build it! A door and a floor, a snore room, a slide and a bone-shaped tub, and a tickle-tower too, with a roof made of plum!”',
  'Zaza the kingfisher polishes her house, which sits on the River Rock. “The safest house in Flumm!” she says. “No cat can climb it! Build yours now, Pumbleton!”',
  'But then out comes the sun, big and blinky and bright, and Pumbleton stretches to the left and the right. He’s long, he is longer, he is LONGEST, as long as a train!',
  '“A house for a dog who’s as long as a train? A thousand planks? Bonk-a-bonk all day? Too much! And anyway, it’s warm.” He changes his sign: HOUSE (MAYBE).',
  'Summer is splishy and sploshy and snoozy and fun. {name} brings a wagon of planks. Pumbleton naps on them. “Winter comes back!” calls Zaza. “Pish-posh-wosh!”',
  'Then leaves go twirly and wind goes whooshy, and rain goes plinkity-plonk. Pumbleton just plays in the leaves. His sign now says HOUSE (LATER). Later-later-lollop!',
  'Rain fills the river. Gloop-a-gloop-a-gloop! It rises and rises, right over the River Rock, and Zaza’s safe house floats off like a boat! “But no cat could reach it!”',
  'Then snow comes again. Pumbleton is a shivery bun. Zaza is a shivery pom-pom. Brrr-wibbleflap! “I watched for cats,” sniffs Zaza. “I never once looked at the river.”',
  'By the stove, they thaw out, drip, drip, drop. “And I only looked at one season,” sighs Pumbleton. “When it’s cold, I want a house. In the sun, I forget.”',
  '{name} draws a picture of Pumbleton shivering, with a frosty nose and droopy ears. Under it, in big letters: REMEMBER ME! “This is the Brrr-Note,” says {name}.',
  'Spring sun! Pumbleton stretches out. “Who needs a—” Then {name} pins the Brrr-Note to the sunny spot. “Oh!” says Pumbleton. “Build while it’s sunny, because the cold comes back!”',
  'Bonk-a-bonk! Saw-a-saw! Paint-a-splodge! {name} hammers, Zaza holds nails. They build a house as long as a noodle, with a wiggle in the middle, just right for Pumbleton.',
  'Zaza builds a new nest next door, high on the hill, far from the river. “This time,” says Zaza, “I looked for cats, AND for water. I looked BOTH ways.”',
  'Snow comes back, flinky and flonky. And Pumbleton? He stretches out long and warm in his house. The sign says HOUSE (DONE!). Snuggle-wibbleflap. Goodnight, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Wigglebottom Lane, on the planet Flumm, lives Pumbleton Wagglesby, the longest of dogs, with ears to his toes and a polka-dot bandana. His sign says HOUSE (SOON). Next door lives {name}.',
  'Then down comes the snow, all flinky and flonky, it nips at his nose and his ears, long and donkey-ish. He curls up as small as a bun, and he shivers and shakes. Brrr-wibbleflap!',
  '“Tomorrow I’ll build it! A door and a floor, a snore room, a slide and a bone-shaped tub, and more! A tickle-tower, a sniffing-room too, and a roof made of plums for the view!”',
  'Zaza Dazzlewing the kingfisher polishes her house on the River Rock. “The safest house in Flumm!” she says. “No cat can climb it, no fox can come! Build yours now, Pumbleton!”',
  'But then out comes the sun, big and blinky and bright, and Pumbleton stretches to the left and the right. He’s long, he is longer, he is LONGEST of all, as long as a train, as long as a wall!',
  '“A house for a dog who’s as long as a train? A thousand planks? Bonk-a-bonk all day in the heat? Too much! And anyway, it’s warm.” So he changes his sign: HOUSE (MAYBE).',
  'Summer is splishy and sploshy and snoozy and fun. {name} brings a wagon of planks, and Pumbleton naps on top of them. “Winter comes back!” calls Zaza. “Pish-posh-wosh!” says Pumbleton.',
  'Then leaves go twirly and wind goes whooshy, and rain goes plinkity-plinkity-plonk. Pumbleton just jumps in the leaf piles. His sign now says HOUSE (LATER). Later-later-lollop!',
  'All that rain fills the river. Gloop-a-gloop-a-gloop! It rises and rises, right over the River Rock, and Zaza’s safe little house floats off like a boat! “But no cat could ever reach it!”',
  'Then the snow comes again. Pumbleton is a shivery bun. Zaza is a shivery blue pom-pom. Brrr-wibbleflap! “I watched for cats all day long,” sniffs Zaza. “I never once looked at the river.”',
  'By the warm stove, they thaw out, drip, drip, drop. “And I only looked at one season,” sighs Pumbleton. “When it’s cold, I want a house. When the sun comes out, I forget all about it.”',
  '{name} draws a picture of Pumbleton shivering, with a frosty nose and droopy, icicle ears. Underneath, in big wobbly letters: REMEMBER ME! “This is the Brrr-Note,” says {name}. “Keep it safe till spring.”',
  'Spring sun! Pumbleton stretches out long. “Who needs a—” Then {name} pins the Brrr-Note right on the sunny spot. “Oh!” says Pumbleton. “Build while the sun shines, because the cold always comes back!”',
  'Bonk-a-bonk! Saw-a-saw! Paint-a-splodge-a-splodge! {name} hammers. Zaza holds the nails in her beak. They build a house as long as a noodle, with a wiggle in the middle, just right for Pumbleton.',
  'Zaza builds a new nest next door, high on the hill, far away from the river. “This time,” says Zaza, “I looked out for cats, AND for water. I looked BOTH ways. Every way, actually.”',
  'Snow comes back, all flinky and flonky. And Pumbleton? He stretches out long and warm in his wiggly house, no curling needed. The sign says HOUSE (DONE!). Snuggle-wibbleflap. Goodnight, {name}!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Wigglebottom Lane, on the planet Flumm, lives Pumbleton Wagglesby, the longest of dogs, with ears to his toes, a tail that wags loop-the-loops, and a polka-dot bandana. His sign says HOUSE (SOON). Next door lives {name}.',
  'Then down comes the snow, all flinky and flonky, it nips at his nose and his ears, long and donkey-ish, and tickles his toes. He curls up as small as a bun, and he shivers and shakes. Brrr-wibbleflap!',
  '“Tomorrow I’ll build it! A door and a floor, a snore room, a slide and a bone-shaped tub, and more! A tickle-tower, a sniffing-room too, a puddle for splashing, and a roof made of plums for the view!”',
  'Zaza Dazzlewing the kingfisher, bright as a blue marble, polishes her house on top of the River Rock. “The safest house in Flumm!” she says. “No cat can climb it, no fox can come! Build yours now, Pumbleton!”',
  'But then out comes the sun, big and blinky and bright, and Pumbleton stretches to the left and the right. He’s long, he is longer, he is LONGEST of all, as long as a train, as long as a wall, as long as a parade!',
  '“A house for a dog who’s as long as a train? A thousand planks? A ladder? Bonk-a-bonk all day in the heat? Too much! And anyway, it’s lovely and warm.” So he changes his sign: HOUSE (MAYBE).',
  'Summer is splishy and sploshy and snoozy and fun, with fizzle-pond paddles and plumberry buns. {name} brings a wagon of planks, and Pumbleton naps on top of them. “Winter comes back!” calls Zaza. “Pish-posh-wosh!”',
  'Then leaves go twirly and wind goes whooshy, and rain goes plinkity-plinkity-plonk. Pumbleton just leaps into the crunchiest leaf piles. His sign now says HOUSE (LATER). Later-later-lollop, said the long dog. Later!',
  'All that rain fills the river. Gloop-a-gloop-a-gloop! It rises and rises, right over the River Rock, and Zaza’s safe little house lifts off and floats away like a boat! “But no cat could ever reach it!” she squawks.',
  'Then the snow comes again. Pumbleton is a shivery bun. Zaza is a shivery blue pom-pom. Brrr-wibbleflap! “I watched for cats all day long,” sniffs Zaza. “I never once looked at the river. Not once.”',
  'By the warm stove, they thaw out, drip, drip, drop, and the steam comes off their fur and feathers. “And I only looked at one season,” sighs Pumbleton. “When it’s cold, I want a house. When the sun comes out, I forget.”',
  '{name} draws a picture of Pumbleton shivering, with a frosty pink nose and droopy, icicle ears. Underneath, in big wobbly letters: REMEMBER ME! “This is the Brrr-Note,” says {name}. “I’ll keep it safe until spring.”',
  'Spring sun! Pumbleton stretches out long on his favourite sunny spot. “Who needs a—” Then {name} pins up the Brrr-Note, right under the long nose. “Oh!” says Pumbleton. “Build while the sun shines, because the cold always comes back!”',
  'Bonk-a-bonk! Saw-a-saw! Paint-a-splodge-a-splodge! {name} hammers. Zaza holds the nails in her beak and hums. Together they build a house as long as a noodle, with a wiggle in the middle, just right for a very long dog.',
  'Zaza builds a new nest right next door, high on the hill, far away from the river. “This time,” says Zaza, “I looked out for cats, AND for water, AND for wind. I looked BOTH ways. Actually, I looked every way.”',
  'Snow comes back, all flinky and flonky. And Pumbleton? He stretches out long and warm in his wiggly house, with no need to curl up at all. The sign on the door says HOUSE (DONE!). Snuggle-wibbleflap. Goodnight, {name}!',
];

export default {
  id: 'pumbleton-wagglesby-will-build-it-when-its-cold',
  title: 'Pumbleton Wagglesby Will Build It When It’s Cold (Brrr!)',
  mood: 'daytime',
  genre: 'fablesEffort',
  voice: 'nonsense-bounce',
  touches: ['shout-along', 'draw-your-way'],
  source: { tale: 'The Dog’s House', origin: 'Aesop’s Fables (Townsend no. 242)' },
  blurb:
    'In the snow, Pumbleton the very long dog curls up small and plans a house with a snore room and a plum roof. In the sun, he stretches out and says “Pish-posh-wosh!” Meanwhile his kingfisher neighbour is VERY sure her rock house is safe. Shout along with {name}: Brrr-wibbleflap!',
  lesson:
    'Get ready while things are easy: build your house while the sun shines, because the cold always comes back. And look out for trouble from every side.',
  artStyle:
    'Loose, bouncy ink line with bright gouache washes and swirly hand-lettered sound words, on the round, hilly planet Flumm, which has two small moons and curly trees. The seasons change the palette: snowy blue and white, lemon-and-lime summer, tangerine autumn with plinking rain, fresh spring pinks. Pumbleton Wagglesby is an extremely long, low, tan sausage-shaped dog with ears that flop all the way to his toes, a red polka-dot bandana and a tail that wags in loop-the-loops; when cold he curls into a tiny round bun, when warm he stretches across the whole page (and sometimes off it). His wooden sign beside his sunny spot changes every season: HOUSE (SOON), (MAYBE), (LATER), (DONE!). Zaza Dazzlewing is a small, shiny, electric-blue kingfisher with an orange tummy and a big beak, always polishing her tidy little round house on top of the River Rock. The child is the next-door neighbour with a wagon and a red crayon. The finished house is long and wiggly with a bend in the middle.',
  scenes: [
    'Wigglebottom Lane on planet Flumm: Pumbleton stretched across the page, ears to his toes, beside his sign HOUSE (SOON); the child waving from next door.',
    'Snow falling; Pumbleton curled into a tiny shivering bun with icicles on his ears; a big BRRR-WIBBLEFLAP! in wobbly letters.',
    'Pumbleton’s dream bubble: a crazy house with a slide, a bone-shaped tub, a tickle-tower and a roof made of plums.',
    'Zaza the kingfisher polishing her tidy round house on the River Rock, wagging a wing at Pumbleton.',
    'Summer sun: Pumbleton stretching longer and longer, past a train, past a wall, right off the edge of the page.',
    'Pumbleton counting imaginary planks and fainting dramatically in the heat; repainting his sign HOUSE (MAYBE).',
    'Summer fun: splashing in the fizzle-pond; the child pulling a wagon of planks; Pumbleton asleep on top of them; Zaza shouting from her rock.',
    'Autumn: Pumbleton leaping into leaf piles in the rain; sign reads HOUSE (LATER).',
    'The river rising over the River Rock; Zaza’s little round house floating away like a boat, Zaza flapping in shock.',
    'Winter again: Pumbleton a shivery bun, Zaza a puffed-up blue pom-pom, side by side under a bare curly bush.',
    'Warm inside by the stove: the two thawing out with steam rising, drips on the floor.',
    'The child drawing the Brrr-Note: a picture of Pumbleton shivering with a frosty nose, REMEMBER ME! in big letters.',
    'Spring sun: Pumbleton stretched on his sunny spot, mouth open mid-“Who needs a—”, the child pinning the Brrr-Note right under his nose.',
    'Building day: the child hammering, Zaza holding nails in her beak, a long wiggly house taking shape.',
    'Zaza’s new nest high on the hill next door, Zaza peering in every direction with a little telescope.',
    'Snowy night: Pumbleton stretched out full length inside his long wiggly house, warm and smiling; the sign reads HOUSE (DONE!); Zaza’s light on next door.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'What should {name} say to Pumbleton: “Build it now!” or “Want my hammer?”',
      options: [
        {
          icon: '🏠',
          label: 'Build it now!',
          line: '“Build it now!” says {name}. Pumbleton just yawns, “Tomorrow-ish.”',
        },
        {
          icon: '🔨',
          label: 'Want my hammer?',
          line: '“Want my hammer?” asks {name}. Pumbleton just yawns, “Tomorrow-ish.”',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Where should {name} take the two shivery friends: the warm kitchen, or the cosy shed?',
      options: [
        {
          icon: '🍲',
          label: 'The warm kitchen',
          line: '{name} hurries them into the warm kitchen, right next to the stove.',
        },
        {
          icon: '🛖',
          label: 'The cosy shed',
          line: '{name} hurries them into the cosy shed, right next to the little stove.',
        },
      ],
    },
  ],
} satisfies StarterStory;
