import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, Wimsy! Hi, {name}!',
  'Hello, frog! SNERK!',
  'Tug-a-tug-a-tangle-O!',
  'Bump! Bump! Bump!',
  'SPLASH? No! Tug-a-tug!',
  'Ooh! Red string!',
  'Up, up! Tug-a-tug-a-tangle-O!',
  'Dangle, dangle.',
  'Swap, {name}?',
  'Down, down, down.',
  '“Sorry, Wimsy.”',
  'Up goes the kite!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Wimsy’s a mouse, and she lives by a pond. She bakes buns for {name}. Of her friends, she’s so fond!',
  'Along hops a frog. He has string that is red. “Let’s be friends!” says the frog, and he nods his green head.',
  'He ties up his toe to her tail, nice and tight. Now where the frog goes, she must go, day and night!',
  'Hop! goes the frog. He won’t wait. He won’t slow! And poor little Wimsy goes bump, bump! “Oh, no!”',
  'The frog wants to swim, so he jumps in with glee. But Wimsy can’t swim! She holds on to a reed.',
  'A hawk’s in the sky. She sees string, and it’s red! “I want it to put in my nest, for my bed!”',
  'Swoop! Up goes the string, with the frog AND the mouse! They’re tied to it, so they go up to her house!',
  'She hangs them both up in her nest, way up there. “You look so pretty!” They swing in the air.',
  '{name} sees them there, and thinks up a good thing. “I’ve got a kite tail! It’s better than string!”',
  '“Let’s swap!” says {name}. The hawk says, “Oh, yes!” She puts them both down, so soft, from her nest.',
  '“I tricked you,” says Frog. “Then I got stuck too. I’m so sorry, Wimsy.” She says, “Here’s a bun for you.”',
  'They tie the red string to the kite. Up it goes! They all hold on now, and the soft wind blows!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'By Puddlewhistle Pond lived Wimsy the mouse, who baked buns to share in her snug, dry house.',
  'Then Ribbleton Frog came a-hopping along, with a ball of red string and a SNERK in his song. (A SNERK is his laugh.)',
  '“A friendship knot!” Toe to tail, good and tight. Tug-a-tug-a-tangle-O! Where one goes, the other must go!',
  'Hop over a log, hop under a gate, poor Wimsy bumped after him. “Frog, please wait!”',
  'At the edge of the pond he snerked, “Splash time!” and leapt. But Wimsy held a reed. Tug-a-tug-a-tangle-O! Poor Wimsy can’t swim, and that’s why she won’t go!',
  'High in the sky flew a hawk who could not see far. “Red string! For my nest! What a find you are!”',
  'Swoop! Up went the string, and the mouse, AND the frog. Tug-a-tug-a-tangle-O! Where one goes, the other must go! They’re tied to the string, so up they both go!',
  'She hung them in her nest on the windmill top. “Two dangly beads! Lovely!” The frog said, “Stop!”',
  '{name} saw it all from the top of the hill, and had an idea: a kite tail, longer still!',
  '“A swap?” asked {name}, holding up the kite’s ribbon tail. “Ooh!” said the hawk, and lowered them down, gentle as a sail.',
  '“I tied up a trick,” said the frog, “and the trick tied up me. I’m sorry.” Wimsy shared a bun. “Friends? We’ll see.”',
  'Now the red string ties the kite, and up it goes! Tug-a-tug-a-tangle-O! Everyone holds on, and everyone goes!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'By Puddlewhistle Pond lived Wimsy the mouse, who baked buns to share in her snug, dry house. Up on the hill, with a kite on a string, sat {name}, watching everything.',
  'Then Ribbleton Frog came a-hopping along, with a ball of red string and a SNERK in his song. “Let’s be friends!” said the frog. (A SNERK means a trick!)',
  '“A friendship knot!” And he tied it up tight, his toe to her tail, snerking with delight. Tug-a-tug-a-tangle-O! Where one goes, the other must go!',
  'Over a log and under a gate, he hopped and he hopped, and he would not wait. Bumpety-bump went the little brown mouse, a long way now from her snug, dry house.',
  'At the edge of the pond, he snerked, “Now for the trick! A splash for the mouse!” and he leapt in quick. But Wimsy grabbed a reed and held on. Tug-a-tug-a-tangle-O!',
  'High in the sky, with her feathers all fluffed, flew Madame Squintwhistle, whose nest was stuffed with ribbons and laces. She squinted. “Oh, my! A lovely red string!” And down she did fly.',
  'Swoop! Up went the string, and the mouse, AND the frog! “Not me!” cried Ribbleton. “I’m the one doing the trick!” Tug-a-tug-a-tangle-O! Where one goes, the other must go!',
  'She hung them up high in her windmill nest. “Two dangly beads! They look the best!” The frog swung left. The mouse swung right. Neither one liked it, not one bit.',
  '{name} saw it all from the top of the hill. The hawk loved string? Then here was a thrill: the kite had a ribbon tail, rainbow and long. {name} ran to the windmill, humming a song.',
  '“A swap?” called {name}, holding the tail up high. “Ooh!” said the hawk. “That’s the best string in the sky!” And she lowered the mouse and the frog in a basket, gently, gently down.',
  '“I tied up a trick,” said the frog, “and the trick tied up me. I’m sorry, Wimsy.” He untied the knot. Wimsy gave him a bun. “Friends,” she said. “Real ones this time.”',
  'Now the red string ties a kite to a frog and a mouse, and up goes the kite, way over the windmill house. Tug-a-tug-a-tangle-O! Where one goes, the others go!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'By Puddlewhistle Pond lived Wimsy the mouse, who baked buns to share in her snug, dry house. And high on the hill, with a kite on a string, sat {name}, who could see simply everything.',
  'Then Ribbleton Frog came a-hopping along, with a ball of red string and a SNERK in his song. “Let’s be friends!” said the frog. “We’ll go everywhere!” (SNERK! That means trick. Little mouse, beware!)',
  '“A friendship knot!” And he tied it up tight, his toe to her tail, snerking with delight. His plan? Pull her into the pond, SPLASH! Tug-a-tug-a-tangle-O! Where one goes, the other must go!',
  'Over a log and under a gate, he hopped and he hopped, and he never would wait. Bumpety-bump went the little brown mouse, a long, long way from her snug, dry house.',
  'At the edge of the pond, he snerked, “Now for the trick! A splash for the mouse!” and he leapt in quick. But Wimsy grabbed a reed, and she held on tight. Tug-a-tug-a-tangle-O! What a tug-of-war fight!',
  'High in the sky, with her feathers all fluffed, flew Madame Squintwhistle, whose nest was stuffed with ribbons and laces and shoestrings galore. She squinted. “Red string! I must have more!”',
  'Swoop! Up went the string, and the mouse, AND the frog! “Not me!” cried Ribbleton. “I’m the one doing the trick!” Tug-a-tug-a-tangle-O! Where one goes, the other must go!',
  'She hung them up high in her windmill nest. “Two dangly beads! Of all my things, the best!” The frog swung left. The mouse swung right. Ribbleton did not snerk. He held on tight.',
  '{name} saw it all from the top of the hill. The hawk loved string? Then here was a thrill: the kite had a ribbon tail, rainbow and long! {name} ran to the windmill, as quick as a song.',
  '“A swap?” called {name}, holding the tail up high. “Ooh!” said the hawk. “The best string in the sky!” She set down the mouse and the frog in a basket, gently, gently, gently down.',
  '“I tied up a trick,” said the frog, “and the trick tied up me. I’m sorry, Wimsy, truly.” He untied the knot. Wimsy thought, then shared a warm bun. “Friends,” she said. “Real ones this time.”',
  'Now the red string ties a kite to a frog and a mouse, and up goes the kite, high over the windmill house, while the hawk hums along in her rainbow nest. Tug-a-tug-a-tangle-O! Where one goes, the others go!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'By Puddlewhistle Pond, where the bulrushes sway, lived Wimsy the mouse, baking buns every day, with a spotty hanky on her head. And high on the hill, with a kite on a string, sat {name}, who could see just about everything.',
  'Then Ribbleton Frog came a-hopping along, in a stripy swimsuit, with a SNERK in his song and a ball of red string. “Let’s be friends! We’ll go everywhere!” (He snerked. A snerk means a trick. Little mouse, beware!)',
  '“A friendship knot!” And he tied it up tight, his toe to her tail, snerking with delight. His secret plan? Tug her into the pond, SPLASH! Tug-a-tug-a-tangle-O! Where one goes, the other must go!',
  'Over a log and under a gate, through puddles and nettles, he never would wait. Bumpety-bump went the little brown mouse, her hanky askew, a long way from her snug, dry house.',
  'At the edge of the pond, he snerked, “Now for the trick! A splash for the mouse!” and he leapt in, quick. But Wimsy grabbed hold of a reed, and she held on tight. Tug-a-tug-a-tangle-O! What a tug-of-war fight!',
  'High in the sky, with her feathers all fluffed, flew Madame Squintwhistle, whose nest was stuffed with ribbons and laces and shoestrings galore. She could not see far, but she squinted. “Red string! I simply must have more!”',
  'Swoop! Up went the string, and the mouse, AND the frog! “Not me!” cried Ribbleton, kicking his legs. “I’m the one doing the trick!” Tug-a-tug-a-tangle-O! Where one goes, the other must go!',
  'She hung them up high in her windmill nest. “Two dangly beads! Of all my things, the very best!” The frog swung left. The mouse swung right. Ribbleton did not snerk once. He just held on tight.',
  '{name} saw it all from the top of the hill. The hawk loved string? Then here was a thrill: the kite had a ribbon tail, rainbow and long, the longest string ever! {name} ran to the windmill, as quick as a song.',
  '“Would you like a swap?” called {name}, holding the tail up high. “Ooooh!” said the hawk. “The best string in the sky!” And she set down the mouse and the frog in a picnic basket, gently, gently, gently down.',
  '“I tied up a trick,” said the frog, “and the trick tied up me. I wanted you dangling, and look who was dangling. I’m sorry, Wimsy, truly.” He untied the knot. Wimsy thought, then shared a warm bun. “Friends,” she said. “Real ones.”',
  'Now the red string ties a kite to a frog and a mouse, and up goes the kite, high over the windmill house, while the hawk hums along in her rainbow-ribbon nest. Tug-a-tug-a-tangle-O! Where one goes, the others go!',
];

export default {
  id: 'ribbleton-snerkworth-ties-a-friendship-knot',
  title: 'Ribbleton Snerkworth Ties a Friendship Knot (SNERK!)',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'rhyme-chant',
  touches: ['shout-along', 'kind-heroes'],
  source: { tale: 'The Mouse, the Frog, and the Hawk', origin: 'Aesop’s Fables (Townsend no. 91)' },
  blurb:
    'Ribbleton the frog snerks before every trick, and today he has tied a “friendship knot” from his toe to a mouse’s tail. Then a squinty hawk who collects string swoops by. Shout along with {name}: Tug-a-tug-a-tangle-O!',
  lesson:
    'If you set a trick for someone else, it can catch you too, so play fair with your friends.',
  artStyle:
    'Bright, bouncy cut-paper collage with crayon scribble textures and torn-edge shapes, in pond greens, poppy red, sky blue and sunny yellow, with the red string always a bold unbroken line running through every picture. Puddlewhistle Pond has tall bulrushes, lily pads and a wooden windmill on a hill. Wimsy Crumbtuck is a tiny brown field mouse with a spotty red hanky tied on her head and a little wicker basket of round seed buns. Ribbleton Snerkworth is a big-mouthed green frog in a red-and-white stripy swimsuit, with a ball of red string clipped to his swimsuit strap; every time he snerks, a little SNERK! bubble pops out of his nose. Madame Squintwhistle is a large fluffy brown hawk who squints with one eye half-shut, and her nest on top of the windmill is crammed with colourful ribbons, shoelaces and bits of wool. The child appears on the hill flying a diamond kite with a long rainbow ribbon tail.',
  scenes: [
    'Puddlewhistle Pond: Wimsy outside her snug dry hole with a basket of buns; far up on the hill the child flying a diamond kite with a rainbow tail.',
    'Ribbleton hopping up in his stripy swimsuit, ball of red string, a SNERK! bubble popping from his nose; Wimsy offering him a bun.',
    'Ribbleton tying a big red bow from his toe to Wimsy’s tail, grinning; a thought bubble shows a giant splash.',
    'Ribbleton leaping over a log and under a gate, Wimsy bumping along behind on the string, hanky askew.',
    'Tug-of-war at the pond edge: Ribbleton mid-air over the water, Wimsy clinging to a bent bulrush, the red string stretched tight.',
    'Madame Squintwhistle high in the sky, squinting, spotting the red string; her ribbon-stuffed nest on the windmill below.',
    'Swoop! The hawk flying up with the red string in her claws, Wimsy and Ribbleton dangling from each end, the frog kicking.',
    'The windmill nest: frog and mouse hanging like two beads among ribbons and shoelaces; the hawk admiring them proudly.',
    'The child on the hill noticing, holding up the kite with its long rainbow ribbon tail, then running towards the windmill.',
    'The child offering the rainbow tail; the delighted hawk lowering Wimsy and Ribbleton down in a picnic basket.',
    'Ribbleton untying the knot, looking sorry, no SNERK bubble; Wimsy handing him a warm bun.',
    'The kite flying high on the red string, held by the child, the frog and the mouse together; the hawk humming in her rainbow-ribbon nest.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'What should {name} call down from the hill: “Watch that knot!” or “Be careful, Wimsy!”?',
      options: [
        {
          icon: '🪢',
          label: 'Watch that knot!',
          line: '“Watch that knot!” calls {name}. But the wind blows the words away.',
        },
        {
          icon: '🐭',
          label: 'Be careful, Wimsy!',
          line: '“Be careful, Wimsy!” calls {name}. But the wind blows the words away.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} get the hawk’s attention: wave the kite, or whistle?',
      options: [
        {
          icon: '🪁',
          label: 'Wave the kite',
          line: '{name} waves the kite, and the hawk turns to look.',
        },
        { icon: '🎶', label: 'Whistle', line: '{name} whistles, and the hawk turns to look.' },
      ],
    },
  ],
} satisfies StarterStory;
