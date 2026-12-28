import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'How to win, {name}!',
  'Gargle, gargle, gargle!',
  'Sing! HONK-SCRAAAWK!',
  'Copy Wrenna. Tweedle!',
  '“Grey as porridge!”',
  'Sticky, sticky sock!',
  'Up flies Peregrina.',
  'Flap, flap… flop.',
  'Swap, please!',
  'NO SWAPS. Stamp!',
  'Shy little Wrenna.',
  'Tail curtain!',
  'Honey for Wrenna.',
  'Shimmer. Sing. Shhh.',
  'We win, {name}!',
  'Step one: be you.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Sebastiano is a peacock. He made a book for {name}. It tells you how to win the Song Show!',
  'Step one: look good. He does! He eats honey to help him sing. Oops! Some drips on his tail.',
  'Step two: sing. “HONK-SCRAAAWK!” Oh dear! It sounds so bad that {name} covers both ears.',
  'Step three: copy the best singer. That’s Wrenna, a little bird. HONK! It doesn’t work. A leaf sticks to his tail.',
  'Step four: be mean. “You’re as grey as porridge!” he tells Peregrina, a big grey crane. That’s not kind.',
  'Step five: sing it again! HONK! His tail is so sticky that he picks up a sock!',
  'The big grey bird flies up to hang lights in the sky. “Step six: fly higher than her!” says Sebastiano.',
  'Flap, flap! But his tail is too heavy, with all that stuff on it. He can’t get up very high.',
  'Step seven: ask for a new gift! There’s an office for that.',
  'A yak works there. “Everyone has one gift,” she says. “Wrenna sings. Peregrina flies. You have a pretty tail. No trades!”',
  'It’s time for the show. Wrenna is shaking. “I can’t sing if they look at me!” {name} looks at the big tail. An idea!',
  'Sebastiano opens his tail very wide. Wrenna can hide behind it, and sing!',
  '{name} picks the sock and leaves off the tail. Sebastiano gives Wrenna the last of his honey.',
  'The lights shine. The tail shines too. And Wrenna sings! Nobody can see her, so she isn’t shy.',
  'They all win together! “I’m sorry I was mean,” Sebastiano tells the grey bird. “I just had to be me.”',
  'Here’s his new book! Step one: be you. Step two: find some friends, and let them be them.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This guide is by Sebastiano, the most gorgeous peacock. It will teach you to win the Song Show, with {name}.',
  'Step one: be gorgeous. Done! Sebastiano gargles honey first. Gargle, gargle. A little drips on his tail.',
  'Step two: sing beautifully. “HONK-SCRAAAWK!” The windows rattle. {name} puts the lid on the honey. “Hmm. Step three.”',
  'Step three: copy the best singer. Wrenna the nightingale sings from inside a bush. “HONK-tweedle-SCRAAAWK!” A leaf sticks.',
  'Step four: nobody else looks good. “Grey as porridge!” Sebastiano tells Peregrina the crane. She only says, “Hm.”',
  'Step five: practise! HONK! Gargle! His sticky tail picks up leaves, a bus ticket and one stripy sock.',
  'Peregrina flies up above the clouds to hang the star-lanterns. “Step six,” says Sebastiano. “Fly higher!”',
  'Flap, flap, FLAP! His sticky tail is too heavy. He gets as high as a wheelbarrow. “My wings fly,” calls Peregrina.',
  'Step seven: go to the Gift Office and ask for a swap! Up the hill stomps Sebastiano, with {name}.',
  'Big Bathilda the yak checks her book. “Wrenna has a voice. Peregrina has the sky. You have the tail. NO SWAPS.”',
  'Behind the stage, {name} spots Wrenna, shaking. “I can’t sing with everyone looking.” {name} looks at the big tail.',
  'This step is not in the guide. Sebastiano fans his tail like a curtain in front of Wrenna. “Sing to my tail.”',
  '{name} picks out the leaves and the sock. Then Sebastiano gives Wrenna his last spoon of honey.',
  'The curtain opens. Peregrina’s star-lanterns glow. The tail shimmers. Wrenna’s song floats out like silver rain. Shhh.',
  'They win together! “Sorry about the porridge,” says Sebastiano. “I only needed to be me.” Peregrina smiles.',
  'New guide! Step one: be you. Step two: find friends who are them. Step three: no honey before a show!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hello, reader. This guide is by Sebastiano Shimmerwick, the most gorgeous peacock on Hushberry Hill. It will teach you how to win the Starlight Song Show, with help from {name}.',
  'Step one: be gorgeous. Done! (Look at that tail!) Before every step, Sebastiano gargles a spoonful of honey. Gargle, gargle. A little drips onto his tail.',
  'Step two: sing beautifully. Sebastiano takes a deep breath. “HONK-SCRAAAWK!” The windows rattle. {name} quietly puts the lid on the honey. “Hmm. Perhaps step three.”',
  'Step three: copy the best singer. Wrenna the nightingale sings like silver rain, but only from deep inside a bush. “HONK-tweedle-SCRAAAWK.” A leaf sticks to his tail.',
  'Step four: make sure nobody else looks good. Here comes Peregrina, a tall grey crane in yellow wellies. “Grey as porridge!” sniffs Sebastiano. Peregrina only says, “Hm.”',
  'Step five: practise until perfect. HONK! Gargle. SCRAAAWK! Gargle. By teatime, his sticky tail has collected three leaves, a bus ticket, a feather duster and one stripy sock.',
  'Then Peregrina opens her wide grey wings and rises above the clouds to hang the star-lanterns for the show. “Step six,” says Sebastiano. “Fly higher than the crane.”',
  'Flap, flap, FLAP. His tail is heavy with honey, leaves and one stripy sock. He gets as high as a wheelbarrow. Peregrina calls, “Your tail is lovely. But my wings fly.”',
  'Step seven, when all else fails: go to the Gift Office on Hushberry Peak and ask for a swap. Up he stomps. {name} follows with the honey jar.',
  'There sits Big Bathilda, the Gift Keeper, a shaggy yak with a rubber stamp. “Wrenna has a voice. Peregrina has the sky. You have the tail.” Stamp! NO SWAPS.',
  'Sebastiano grumbles all the way down. Behind the stage, {name} spots Wrenna, shaking. “I can’t sing with everyone looking,” she whispers. {name} looks at the enormous tail.',
  'This step is not in the guide. Sebastiano stands in front of Wrenna and fans his tail out like a curtain. “Sing to my tail,” he says. “It’s a good listener.”',
  'First, {name} picks out the leaves, the ticket and the stripy sock. Then Sebastiano does something brave. He gives his last spoonful of honey to Wrenna, for her throat.',
  'The curtain opens. Peregrina’s star-lanterns glow. A hundred shimmery eyes catch the light. And from behind them floats Wrenna’s song, like silver rain. The hill goes quiet.',
  'They win, all three of them. “Sorry about the porridge,” says Sebastiano. “I tried to be everything. I only needed to be me.” Peregrina smiles. “Grey goes with everything.”',
  'The new guide. Step one: be you. Step two: find friends who are good at being them. Step three: never gargle honey before a show. (Whose sock is it?)',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hello, reader. This guide is by Sebastiano Shimmerwick, the most gorgeous peacock on Hushberry Hill. It will teach you how to win the Starlight Song Show. You need one tail, one jar of honey and {name}.',
  'Step one: be gorgeous. Done! (Look at that tail. A hundred shimmery eyes.) Before every step, Sebastiano gargles a spoonful of honey. Gargle, gargle. A little drips onto his tail.',
  'Step two: sing beautifully. Sebastiano takes a deep breath. “HONK-SCRAAAWK!” The windows rattle. A squirrel drops her acorn. {name} quietly puts the lid on the honey. “Hmm. Perhaps step three.”',
  'Step three: copy the best singer. That is Wrenna Nightcrumb, a small brown nightingale who sings like silver rain, but only from deep inside a bush. “HONK-tweedle-SCRAAAWK.” A leaf sticks to his tail.',
  'Step four: make sure nobody else looks good. Here comes Peregrina Highwhistle, a tall grey crane in yellow wellies. “Grey as porridge!” sniffs Sebastiano. “Nobody will look at you.” Peregrina only says, “Hm.”',
  'Step five: practise until perfect. HONK! Gargle. SCRAAAWK! Gargle. By teatime, his sticky tail has collected three leaves, a bus ticket, a feather duster and one stripy sock. Whose sock?',
  'Then Peregrina opens her wide grey wings and rises up above the clouds, to hang the star-lanterns for tonight’s show. Sebastiano frowns. “Step six,” he says. “Fly higher than the crane.”',
  'Flap, flap, FLAP. His tail is heavy with honey, leaves, a duster and one stripy sock. He gets as high as a wheelbarrow. Peregrina calls down, “Your tail is lovely. But my grey wings fly.”',
  'Step seven, when all else fails: go to the Gift Office on Hushberry Peak and ask for a swap. Sebastiano stomps up the path. {name} follows with the nearly empty honey jar.',
  'There sits Big Bathilda, the Gift Keeper, a shaggy yak with a rubber stamp. She checks her enormous book. “Wrenna has a voice. Peregrina has the sky. You have the tail.” Stamp! NO SWAPS.',
  'Sebastiano grumbles all the way down. Behind the stage, {name} spots Wrenna, shaking like a leaf. “I can’t sing with everyone looking,” she whispers. {name} looks at Wrenna. Then at the enormous tail.',
  'This step is not in the guide. Sebastiano stands in front of Wrenna and fans his tail out wide, like a curtain. “Sing to my tail,” he says. “Its hundred eyes are very good listeners.”',
  'First, {name} picks out the leaves, the bus ticket, the duster and the stripy sock. Then Sebastiano does something brave. He gives his last spoonful of honey to Wrenna, for her throat.',
  'The curtain opens. Up in the dark, Peregrina’s star-lanterns glow. A hundred shimmery eyes catch the light. And from behind them floats Wrenna’s song, like silver rain. The whole hill goes quiet.',
  'They win, all three of them. “I’m sorry about the porridge, Peregrina,” says Sebastiano. “I tried to be everything. I only needed to be me.” Peregrina smiles. “Grey goes with everything.”',
  'Here is the new guide. Step one: be you. Step two: find friends who are good at being them. Step three: never gargle honey before a show. (Big Bathilda would like her sock back.)',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hello, reader. This guide is by Sebastiano Shimmerwick, the most gorgeous peacock on Hushberry Hill. It will teach you how to win the Starlight Song Show. You will need one tail, one jar of honey, and {name}, to hold the jar.',
  'Step one: be gorgeous. Done! (Look at that tail. A hundred shimmery eyes.) Before every step, Sebastiano gargles a spoonful of honey for his voice. Gargle, gargle, gargle. A little drips onto his tail. He does not notice.',
  'Step two: sing beautifully. Sebastiano takes a deep breath. “HONK-SCRAAAWK!” The windows rattle. A squirrel drops her acorn. {name} quietly puts the lid back on the honey jar. “Hmm,” says Sebastiano. “Perhaps step three.”',
  'Step three: copy the best singer. That is Wrenna Nightcrumb, a small brown nightingale who sings like silver rain, but only from deep inside a bush, where nobody can see her. “HONK-tweedle-SCRAAAWK.” A leaf sticks to his honey tail.',
  'Step four: make sure nobody else looks good. Here comes Peregrina Highwhistle, a tall grey crane in yellow wellies. “Grey as porridge!” sniffs Sebastiano, fanning his tail. “Nobody will look at you.” Peregrina only says, “Hm.”',
  'Step five: practise until perfect. HONK! Gargle. SCRAAAWK! Gargle. By teatime, his sticky tail has collected three leaves, a bus ticket, a feather duster and one stripy sock. Nobody knows whose sock it is.',
  'Then Peregrina opens her wide grey wings and rises, up and up, above the clouds, to hang the star-lanterns for tonight’s show. Sebastiano frowns. “Step six,” he announces. “Fly higher than the crane.”',
  'Flap, flap, FLAP. His tail is heavy with honey, leaves, a bus ticket, a duster and one stripy sock. He gets exactly as high as a wheelbarrow. From the clouds, Peregrina calls down, “Your tail is lovely. But my grey wings fly.”',
  'Step seven, for when all else fails: go to the Gift Office at the top of Hushberry Peak and ask for a swap. Sebastiano stomps up the path. {name} follows with the honey jar, which is now nearly empty.',
  'Behind a huge desk sits Big Bathilda, the Gift Keeper, a shaggy yak with a rubber stamp. She checks her enormous book. “Wrenna has a voice. Peregrina has the sky. You have the tail. Nobody gets everything.” Stamp! NO SWAPS.',
  'Sebastiano grumbles all the way down. Then, behind the stage, {name} spots Wrenna, shaking like a leaf. “I can’t sing with everyone looking,” she whispers. {name} looks at Wrenna. Then at the enormous tail. Then back at Wrenna.',
  'This step is not in the guide. Sebastiano stands in front of Wrenna and fans his tail out wide, like a curtain. “Sing to my tail,” he says. “It has a hundred eyes, but they are very good listeners.”',
  'But first, {name} picks out the leaves, the bus ticket, the feather duster and the stripy sock. And Sebastiano does something brave. He does not gargle the last spoonful of honey. He gives it to Wrenna, for her throat.',
  'The curtain opens. Up in the dark, Peregrina’s star-lanterns glow. Down on the stage, a hundred shimmery eyes catch the light. And from behind them floats Wrenna’s song, like silver rain. The whole hill goes quiet.',
  'They win, all three of them. “Peregrina,” says Sebastiano, “I’m sorry about the porridge. I was trying to be everything. I only needed to be me, next to friends being them.” Peregrina smiles. “Grey goes with everything.”',
  'Here is the new guide, by Sebastiano Shimmerwick. Step one: be you. Step two: find friends who are good at being them. Step three: never gargle honey before a show. (Big Bathilda would like her sock back.)',
];

export default {
  id: 'how-to-be-everything-at-once',
  title: 'How to Be Everything at Once, by Sebastiano Shimmerwick',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'how-to',
  touches: ['star-on-stage', 'oops-to-wow'],
  source: {
    tale: 'The Peacock and Juno + The Peacock and the Crane',
    origin: 'Aesop’s Fables (two fables woven together)',
  },
  blurb:
    'A peacock writes a step-by-step guide to winning the Starlight Song Show. Step two goes HONK-SCRAAAWK. Step five sticks a sock to his tail. Step seven gets stamped NO SWAPS by a yak. Luckily {name} finds the step that was never in the guide.',
  lesson:
    'Everyone has their own gift: be happy being you, and never sneer at someone else’s feathers.',
  artStyle:
    'Bright, playful cut-paper collage with torn edges and patterned papers (old music sheets, stamps, wallpaper scraps), glued over flat gouache skies, with each guide step shown as a little paper label pinned to the page. Palette: peacock teal, emerald, gold, plum and a soft dusk pink, turning deep navy for the night show. Hushberry Hill is a rolling hill with an open-air stage under striped bunting; Hushberry Peak above has a tiny stone Gift Office with a crooked chimney. Sebastiano Shimmerwick is a proud peacock with a long neck, a small crest like a fan of pins and a huge tail with a hundred shimmery eyes, which grows stickier and messier page by page (three leaves, a bus ticket, a feather duster and one stripy red-and-white sock) until it is cleaned at page 13. Wrenna Nightcrumb is a small, plain brown nightingale with big shy eyes, usually peeping out of a bush. Peregrina Highwhistle is a tall, elegant grey crane in bright yellow wellies. Big Bathilda the Gift Keeper is an enormous shaggy brown yak behind a desk, with a rubber stamp and a book as big as a door; one of her feet is missing its stripy red-and-white sock. The child carries a honey jar that empties as the story goes.',
  scenes: [
    'A paper title label HOW TO WIN THE STARLIGHT SONG SHOW; Sebastiano posing with his tail fanned; the child holding a big honey jar.',
    'Sebastiano gargling honey with his head back; a drip landing on his tail.',
    'Sebastiano mid-HONK, windows rattling, a squirrel dropping an acorn, the child putting the lid on the jar.',
    'A bush with two shy eyes and silver notes floating out; Sebastiano trying to copy, a leaf stuck to his tail.',
    'Peregrina the grey crane walking past in yellow wellies; Sebastiano sniffing with his beak in the air.',
    'Sebastiano practising; his tail now carrying three leaves, a bus ticket, a feather duster and a stripy sock.',
    'Peregrina rising above the clouds with star-lanterns; Sebastiano below, frowning, starting to flap.',
    'Sebastiano hovering exactly as high as a wheelbarrow, tail drooping with junk; Peregrina calling down kindly.',
    'Sebastiano stomping up the steep path to the tiny Gift Office; the child behind with a nearly empty jar.',
    'Big Bathilda the yak at her huge desk stamping NO SWAPS; one hoof missing a sock.',
    'Backstage: Wrenna shaking behind a prop tree; the child looking from Wrenna to the huge tail.',
    'Sebastiano fanning his tail like a curtain in front of Wrenna, who peeks up at him.',
    'The child picking the leaves, ticket, duster and stripy sock out of the tail; Sebastiano handing Wrenna the last spoon of honey.',
    'Night show: star-lanterns glowing, a hundred tail eyes shimmering, silver music notes rising from behind them, the audience hushed.',
    'All three bowing together with a prize ribbon; Peregrina smiling; Sebastiano looking sheepish.',
    'The rewritten guide pinned up; Big Bathilda in the corner holding up the stripy sock.',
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
      ask: 'Sebastiano was rude to Peregrina! What should {name} say: “That wasn’t kind,” or “Grey is lovely”?',
      options: [
        {
          icon: '🙅',
          label: 'That wasn’t kind',
          line: '“That wasn’t kind,” says {name}. Sebastiano pretends not to hear.',
        },
        {
          icon: '🩶',
          label: 'Grey is lovely',
          line: '“Grey is lovely,” says {name}. Sebastiano pretends not to hear.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Sebastiano is very grumpy. What should {name} share on the way down: a berry bun, or a joke?',
      options: [
        {
          icon: '🫐',
          label: 'A berry bun',
          line: '{name} shares a berry bun. Sebastiano munches it, still grumpy.',
        },
        {
          icon: '😄',
          label: 'A joke',
          line: '{name} tells a joke. Sebastiano almost smiles, but not quite.',
        },
      ],
    },
  ],
} satisfies StarterStory;
