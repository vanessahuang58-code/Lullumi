import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'ZIBBLE-ZOO!',
  'Flumph! All dry.',
  'Hop, hop, {name}!',
  'BONG! Hugs!',
  'Not too close!',
  'BONK! Tink!',
  'A deep well.',
  'ZIBBLE-ZOO?',
  'STOP! Look first!',
  'Me first! BONG!',
  'Sploosh! Out?',
  'Heave-ho, {name}!',
  'Drip, drop.',
  'A pond!',
  'Wave, wave!',
  'Look… ZIBBLE-ZOO!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Wizzle is a frog. He just jumps! His brother Thurlow looks first. Hi, {name}!',
  'It’s so hot! There are two suns in the sky. All the water in the pond dries up. Flumph!',
  'So the frogs have to find a new pond. {name} and the frogs hop down to the river.',
  'Two pots float by. Clonkers is big, and he’s made of metal. Tabitha is little, and she’s made of clay.',
  '“Float next to me!” says Clonkers. “No, thank you,” says Tabitha. “If you bump me, I’ll break!”',
  'The frogs ride on the pots. Clonkers wants a hug. BONK! “Not so close, please!” says Tabitha.',
  'So now they don’t float so close. They float down to a well. That’s a deep hole with water in it, and a crank on top.',
  '“WATER!” yells Wizzle. “ZIBBLE-ZOO! Here I go!” He wants to jump right in!',
  '“STOP! Look first!” says Thurlow. “It’s so deep! How will we get out again?”',
  'But Clonkers doesn’t look. “ME FIRST!” he yells. And he jumps right in!',
  'SPLOOSH! “This is nice!” he says. “Um… but how do I get out?”',
  'They drop a rope down to him. {name} turns the crank, a big handle, to pull him up. Heave-ho!',
  'Up comes Clonkers! He’s full of water. “That was too deep,” he says. “Next time, I’ll look first.”',
  '“Look!” says Thurlow. “Clonkers is full of water. He can be our pond! And we can get out!”',
  'Now the frogs live in Clonkers. “Hi, Tabitha!” he says. She sits by him, but not too close.',
  'Wizzle looks first this time. It’s not too deep. ZIBBLE-ZOO! SPLASH! Now {name} is all wet!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On planet Plimbo, Wizzle jumps first: “ZIBBLE-ZOO!” His brother Thurlow measures first, with a knotty string.',
  'But two hot suns blaze and blaze. The pond goes to puddle, to dribble, to flumph! All dry.',
  '{name} and the frogs hippity-hop and plodge and plop all the way to the Wigglewash River.',
  'Two pots come bobbing by: Clonkers, big and brass, “BONG! Hugs!” and Tabitha, small and clay, painted with ladybugs.',
  '“Float by me, Tabby!” booms Clonkers. “I’ll keep you safe!” “No thanks,” says Tabitha. “If we bump, I crack!”',
  'The frogs hop aboard. Then Clonkers drifts close for a hug. BONK! Tink! “A hop apart, please!”',
  'They float a hop apart to Gloomwell Meadow, where an old stone well stands in the shadow.',
  'Deep, dark water way down! Plink! Plonk! “WATER!” yells Wizzle, all jumpy-jiggles. “ZIBBLE-ZOO! Here I go!”',
  '“STOP! Look before you leap!” cries Thurlow. “If this well dries up too, how do we get OUT?”',
  '“Pish-posh-floodle!” laughs Wizzle. But Clonkers yells, “ME FIRST! BONG-A-LONG-LEE!” and leaps right in!',
  'SPLOODLE-SPLOOSH! Clonkers bobs at the bottom. “Lovely! Um… how do I get out?” “Out… out…” echoes the well.',
  'The frogs drop the rope. Clonkers hooks on his handle. {name} winds the squeaky crank. Creak-a-squeak-a-heave-ho!',
  'Up comes Clonkers, drippy and full to the top. “Too deep for me! Next time, I’ll look first.”',
  '“You were right, Thurlow!” says Wizzle. Thurlow twirls his string. “Look! Clonkers is a pond we can hop in AND out of!”',
  'Clonkers gets a twig ladder. Tabitha sits a hop apart, full of daisies. Clonkers waves his lid. “Hi, Tabby!”',
  'Now Wizzle looks first. One, two, three… “ZIBBLE-ZOO!” SPLASH! All over {name}! KER-SPLUMPH!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On planet Plimbo, with two suns that shine, two frogs live in a pond that is perfectly fine. Wizzle jumps first: “ZIBBLE-ZOO!” Thurlow measures first, with his knotty string.',
  'But the two suns blaze, and they blaze, and they blaze. The pond goes to puddle, the puddle to dribble, the dribble to flumph. Not a drop left!',
  '“We need new water!” says Thurlow. So {name} and the frogs hippity-hop and plodge and plop, all the way to the Wigglewash River, where they come to a stop.',
  'Down the river bob two pots: Clonkers Clangworth, big and brass, who booms, “BONG! Hugs!” and Tabitha Crumbleby, small and clay, painted with ladybugs.',
  '“Float by me, Tabby! I’m strong! I’ll keep you safe!” booms Clonkers. “No thank you,” says Tabitha. “If we bump, you just go BONG, but I crack!”',
  'Wizzle hops into Clonkers. Thurlow climbs into Tabitha. Then Clonkers drifts closer for a hug, all huggy and wide… BONK! Tink! A teeny crack! “A hop apart, please!”',
  'So they float a hop apart, past the Wobbly Rocks, all the way to Gloomwell Meadow, where an old stone well stands in the shadow.',
  'They peep in. It’s deep and it’s dark, with water way down. Plink! Plonk! “WATER!” yells Wizzle, all jumpy-jiggles. “ZIBBLE-ZOO! Here I go!”',
  '“STOP! Look before you leap!” cries Thurlow. “If this well dries up, how do we get OUT?” His string says ninety-nine knots, and the walls are as slippy as soap.',
  '“Pish-posh-floodle!” laughs Wizzle. But then there’s a BONG and a shout: “ME FIRST! BONG-A-LONG-LEE!” Big Clonkers rolls to the edge and leaps right in!',
  'Down, down… SPLOODLE-SPLOOSH! Clonkers bobs at the bottom. “Lovely!” he booms. “Um… friends? How do I get… out?” The well echoes, “Out… out… out…”',
  'There’s a rope on a rusty, squeaky crank. The frogs drop the hook. Clonkers hooks on his handle. {name} winds and winds. Creak-a-squeak-a-heave-ho! “Gently!” calls Tabitha.',
  'Up comes Clonkers, a-drip and a-drop, full of cool water right up to the top. “That was a bit deep for me,” he says. “Next time, I’ll look first.”',
  '“You were right, Thurlow,” says Wizzle. Thurlow twirls his string. “Look! Clonkers is full! He’s a pond you can hop in AND hop out of!”',
  'They settle Clonkers in a sunny dip, with a twig for a ladder. Tabitha sits a hop apart, full of daisies. When Clonkers feels huggy, he waves his lid. “Hi, Tabby!”',
  'Now Wizzle looks first. He peeks and checks the ladder. One, two, three… “ZIBBLE-ZOO!” SPLASH! The biggest splash lands on {name}. KER-SPLUMPH!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On the planet of Plimbo, where two suns shine, two frogs live in a pond that is perfectly fine. Wizzle jumps first, in a stripy swim ring: “ZIBBLE-ZOO!” Thurlow measures first, with knots on a string.',
  'But the two suns blaze, and they blaze, and they blaze, through Sizzle-day, Frizzle-day, Fizzlewump-days. The pond goes to puddle, the puddle to dribble, the dribble to flumph. Not a drop left to nibble!',
  '“We need new water!” says Thurlow. “Quick!” So {name} and the frogs pack a bun and a stick. They hippity-hop, and they plodge and they plop, to the Wigglewash River. They come to a stop.',
  'Down the river come bobbing two pots in a row. Clonkers Clangworth is brass, as big as a stove, and booms, “BONG! Hugs!” Tabitha Crumbleby is small and clay, painted with ladybugs.',
  '“Float next to me, Tabby!” booms Clonkers. “I’m strong! I’ll keep you safe as we bobble along!” “No thank you,” says Tabitha. “If we two bump, you just go BONG, but I crack with a crump!”',
  'Wizzle jumps into Clonkers. Thurlow climbs into Tabitha. Then Clonkers drifts closer, all huggy and wide… BONK! Tink! A teeny crack wriggles down Tabitha’s side. “A hop apart, please!” cries Thurlow.',
  'So they float a hop apart, past the Wobbly Rocks and the Fizzwhistle Docks, till the river goes flat in Gloomwell Meadow, where an old stone well stands in a cool bit of shadow.',
  'They peep over the edge. It is deep. It is dark. There’s water way down! Plink! Plonk! “WATER!” yells Wizzle. He crouches. He wiggles. “ZIBBLE-ZOO! Here I go!” (He’s all jumpy-jiggles.)',
  '“STOP!” cries Thurlow. “Look before you leap! If this well dries up too, it’s so deep, deep, deep… how would we get OUT?” He lowers his string: ninety-nine knots, and walls as slippy as soap.',
  '“Pish-posh-floodle!” laughs Wizzle. “I’ll figure it out!” But before he can jump, there’s a BONG and a shout: “ME FIRST! BONG-A-LONG-LEE!” Big Clonkers rolls to the edge and leaps in.',
  'Down, down, down… SPLOODLE-SPLOOSH! Clonkers bobs at the bottom in the cool. “Lovely!” he booms. Then, “Um… friends? How do I get… out?” And the well echoes back: “Out… out… out…”',
  'There’s a rope on a crank, all rusty and squeaky. The frogs drop the hook down, wiggly and sneaky. Clonkers hooks on his handle. {name} winds and winds. Creak-a-squeak-a-heave-ho! “Gently!” calls Tabitha.',
  'Up comes Clonkers, a-drip and a-drop, full of cool water right up to the top. “That,” he says quietly, “was a bit deep for me. Next time I’ll look first. Possibly. No, definitely.”',
  'Wizzle gulps. “Thurlow, you were right. I’ll look first, too.” Then Thurlow blinks, and his string does a twirl. “Look! Clonkers is full! He’s a pond you can hop in AND hop out of!”',
  'They settle big Clonkers in a sunny green dip, with a twig for a ladder (for climbing out, tip!). Tabitha sits close, but a hop apart, full of daisies. When Clonkers feels huggy, he waves his lid. Flap-flap!',
  'Now Wizzle looks first. He peeks, he checks the ladder, he counts, one, two, three, and grins even gladder. Then “ZIBBLE-ZOO!” SPLASH! The biggest wet splash lands on {name}. KER-SPLUMPH!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On the planet of Plimbo, where two suns shine, two frog brothers live in a pond that is perfectly fine. Wizzle jumps first, in a stripy swim ring: “ZIBBLE-ZOO!” Thurlow measures first, with ninety-nine knots on a string.',
  'But the two suns blaze, and they blaze, and they blaze, through Sizzle-day, Frizzle-day, Fizzlewump-days. The pond goes to puddle, the puddle to dribble, the dribble to flumph. Not a single wet drop is left over to nibble!',
  '“We need some new water!” says Thurlow. “Quick, quick!” So {name} and the frogs pack a bun and a stick. They hop and they hippity, plodge and they plop, to the wide Wigglewash River. And there, they all stop.',
  'Down the river come bobbing two pots in a row. One is Clonkers Clangworth, brass, as big as a stove, whose lid flaps about when he booms, “BONG! Hugs!” One is Tabitha Crumbleby, small and clay, painted with ladybugs.',
  '“Float next to me, Tabby!” booms Clonkers. “I’m strong! I’ll keep you so safe as we bobble along!” “No thank you,” says Tabitha, politely but plump. “If we two bump, you just go BONG, but I crack with a crump!”',
  'Wizzle jumps into Clonkers (ZIBBLE-ZOO! SPLASH!). Thurlow climbs into Tabitha (measures, then dash). Then Clonkers drifts closer, all huggy and wide… BONK! Tink! A teeny crack wriggles down Tabitha’s side. “A hop apart, please!” cries Thurlow.',
  'So they float a hop apart, all the way down, past the Wobbly Rocks and the Fizzwhistle town, till the river goes flat in Gloomwell Meadow, where an old stone well stands in a cool bit of shadow.',
  'They peep over the edge. It is deep. It is dark. There’s water way down there! It echoes. Plink! Plonk! Hark! “WATER!” yells Wizzle. He crouches. He wiggles. “ZIBBLE-ZOO! Here I go!” (He is all jumpy-jiggles.)',
  '“STOP!” cries Thurlow. “Look before you leap! If this well dries up too, and it’s so deep, deep, deep… how would we ever get OUT?” He lowers his string: ninety-nine knots, and the walls are as slippy as soap on a swing.',
  '“Pish-posh-floodle!” laughs Wizzle. “I’ll figure it out!” But before he can jump, there’s a BONG and a shout: “ME FIRST!” cries big Clonkers. “BONG-A-LONG-LEE!” And he rolls to the edge, and he leaps, full of glee.',
  'Down, down, down… SPLOODLE-SPLOOSH! At the bottom goes Clonkers, bobbing about in the cool. “Lovely!” he booms. Then, much smaller, “Um… friends? How do I get… out?” And the well echoes back: “Out… out… out…”',
  'There’s a rope on a crank, all rusty and squeaky. The frogs drop the hook down, wiggly and sneaky. Clonkers hooks on his handle. {name} winds, and winds, and winds. Creak-a-squeak-a-heave-ho! “Gently!” calls Tabitha. “Mind the sides!”',
  'Up comes Clonkers, a-drip and a-drop, full of cool water right up to the top. “That,” he says quietly, “was a bit deep for me. Next time I’ll look first. Possibly. Probably. No, definitely.”',
  'Wizzle gulps. “Thurlow, you were right. I’ll look first, too.” Then Thurlow blinks, and his string does a twirl. “Clonkers is full! He’s a pond on the ground! A pond you can hop in AND hop out of! Hooray-a-roo-round!”',
  'So they settle big Clonkers in a sunny green dip, with a twig for a ladder (for climbing out, tip!). Tabitha sits close, but a hop apart, full of daisies. And when Clonkers feels huggy, he waves his lid instead. Flap-flap! “Hi, Tabby!”',
  'Now Wizzle looks first. He peeks, he checks the ladder, he counts, one, two, three, and he grins even gladder. Then “ZIBBLE-ZOO!” SPLASH! The whole pond goes flumph, and the biggest wet splash lands on {name}. KER-SPLUMPH!',
];

export default {
  id: 'wizzle-plopkins-jumps-first',
  title: 'Wizzle Plopkins Jumps First (ZIBBLE-ZOO!)',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'nonsense-bounce',
  touches: ['shout-along', 'oops-to-wow'],
  source: {
    tale: 'The Two Pots + The Two Frogs (the well)',
    origin: 'Aesop’s Fables (two fables woven together)',
  },
  blurb:
    'Wizzle the frog jumps into everything: ZIBBLE-ZOO! His brother Thurlow measures everything first. When their pond goes flumph, they float off with {name} in two pots (one brass and very huggy, one clay and rather cracky), and find a well that is deep, deep, deep. Guess who jumps in first? Not Wizzle.',
  lesson:
    'Look before you leap, and know how you’ll get out. And big friends are gentle with smaller ones.',
  artStyle:
    'Bright wax-crayon and watercolor-resist pictures with bold wobbly outlines and splattery splashes, full of bounce. Planet Plimbo has two suns in the sky, one tangerine and one bubblegum pink, a lime-green river with curly crayon waves, purple reeds, and a mossy grey stone well with a rusty crank and a coiled rope. Wizzle Plopkins: a lime-green frog with orange freckles, very long legs always mid-crouch, wearing a red-and-white stripy swim ring round his middle. Thurlow Plopkins: a darker olive frog, a little round, with a long knotted string looped over one shoulder like a measuring tape and a tiny pencil behind one ear. Clonkers Clangworth: a huge shiny brass cooking pot with two big loop handles, a lid that flaps like a mouth when he talks, and dents that look like dimples. Tabitha Crumbleby: a small terracotta clay pot painted with red ladybugs, one little chip on her rim, and later a hairline crack drawn as a tiny zigzag. Nonsense words (ZIBBLE-ZOO, SPLOODLE-SPLOOSH, BONG) are drawn in huge crayon letters. The child appears on every page, often holding the bun-and-stick bundle.',
  scenes: [
    'Plimbo Pond under two suns: Wizzle mid-leap in his stripy swim ring, Thurlow measuring the water with his knotted string; the child waving.',
    'The two suns blazing; three small pictures of the pond shrinking to a puddle, a dribble, and a dry cracked flumph.',
    'The child and the two frogs hippity-hopping along with a bun on a stick, arriving at the wide Wigglewash River.',
    'Two pots bobbing down the river: huge brass Clonkers with his lid flapping open in a BONG, little ladybug-painted Tabitha.',
    'Clonkers leaning in eagerly; Tabitha leaning politely away; the frogs watching from the bank.',
    'Wizzle splashing into Clonkers, Thurlow climbing carefully into Tabitha; BONK! and a tiny zigzag crack on Tabitha.',
    'The two pots floating a hop apart past the Wobbly Rocks into Gloomwell Meadow, the old stone well in the shade.',
    'Everyone peeping over the well edge; far below, dark water with PLINK and PLONK rings; Wizzle crouching to leap.',
    'Thurlow holding Wizzle back by the swim ring, lowering his knotted string down the slippery well wall.',
    'Big Clonkers rolling to the edge and leaping into the well, lid wide open, everyone’s mouths open too.',
    'A view down the well: tiny Clonkers bobbing at the bottom; the word OUT echoing up the walls, smaller and smaller.',
    'The child winding the squeaky crank, the frogs steadying the rope, Tabitha calling “Gently!”',
    'Clonkers hoisted up, dripping and full of water to the brim, looking sheepish.',
    'Thurlow twirling his string with a big idea; Wizzle hugging him; Clonkers full of water like a little pond.',
    'Clonkers settled in a sunny dip as a pond with a twig ladder; Tabitha a hop apart, full of daisies; Clonkers waving his lid.',
    'Wizzle peeking, checking the ladder and counting, then cannonballing in; a huge splash drenching the laughing child.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'What should huggy Clonkers do instead of bonking Tabitha, {name}: wave his lid, or hug a floating log?',
      options: [
        {
          icon: '👋',
          label: 'Wave his lid',
          line: 'Clonkers waves his lid instead. Flap-flap!',
        },
        {
          icon: '🪵',
          label: 'Hug a log',
          line: 'Clonkers hugs a floating log instead. BONG!',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'How should {name} help Clonkers: turn the squeaky crank, or call down a cheer first?',
      options: [
        {
          icon: '⚙️',
          label: 'Turn the crank',
          line: '{name} grabs the squeaky crank.',
        },
        {
          icon: '📣',
          label: 'Call down a cheer',
          line: '“Hold on, Clonkers!” {name} calls down.',
        },
      ],
    },
  ],
} satisfies StarterStory;
