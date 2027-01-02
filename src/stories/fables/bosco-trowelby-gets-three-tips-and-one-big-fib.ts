import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Brick, brick, {name}!',
  'Monday. Tweedle-oo!',
  'Tuesday. Click! Shut.',
  'Wednesday. No song.',
  'Thursday. Still no song.',
  'Friday. Three tips!',
  'Tip one!',
  'Tip two!',
  'Tip three!',
  'A pumpkin egg? WAAH!',
  'Birds have no pockets!',
  'Saturday. Door off!',
  'Sunday. Tweedle-oo!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Bosco is a big hippo. His job is to make walls out of bricks. {name} helps him.',
  'On Monday, a little bird named Melisande sits on his wall. She sings a pretty song. Tweedle-oo! “I want to hear that every night!” says Bosco.',
  'On Tuesday, Bosco makes a little house out of bricks. The bird hops in to look. Click! He shuts the door!',
  'On Wednesday, Bosco waits for a song. But the bird won’t sing. She doesn’t like it when the door is shut.',
  'On Thursday, he gives her seeds and a soft pillow. She still won’t sing. Now Bosco is grumpy!',
  'On Friday, the bird says, “Let me out! Then I’ll give you three good tips. They’re better than a song.”',
  'Bosco opens the door. “Tip one,” she says. “If something can’t be true, don’t believe it.”',
  '“Tip two,” she says. “If something is already gone, don’t cry about it.”',
  'She flies to the top of a tall tree. “Tip three. If you can’t reach something, don’t chase it.”',
  'Then she plays a trick on him! “I have a gold egg in my pocket. It’s as big as a pumpkin!” “WAAH!” cries Bosco. He wants it! He climbs up to get it. PLOP! He falls down.',
  '{name} laughs. “Birds don’t have pockets! It can’t be true. That was tip one! You forgot all three tips!”',
  'Bosco laughs too. On Saturday, he takes the door off the little house. Now nobody can shut it.',
  'On Sunday, the bird comes back, all by herself. Tweedle-oo! She sings for him because she wants to!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Bosco Trowelby is a big hippo who builds walls. He measures everything in bricks. {name} hands Bosco the bricks.',
  'On Monday evening, a nightingale lands on the wall and sings. Tweedle-oo! “A hundred bricks long!” sighs Bosco. “I want it every night.”',
  'On Tuesday, Bosco builds a little brick house with a round window and a door. Melisande hops in to look. Click! He shuts the door.',
  'On Wednesday, Bosco waits. Melisande does not sing. Not one note. “Songs don’t fit behind doors,” she says.',
  'On Thursday, he brings her seeds and a velvet cushion. Still no song. “Not even half a brick of song!” grumbles Bosco.',
  'On Friday, Melisande says, “Open the door, and I’ll give you three tips. They’re worth more than a hundred songs.”',
  'Bosco opens the door. Melisande hops onto the step. “Tip one: never believe something that can’t possibly be true.”',
  'She flutters to the wall. “Tip two: never cry over something that’s already gone.”',
  'She flies to the top of the tall pear tree. “Tip three: never chase what you can’t reach.”',
  'Then she cries, “Oh! I had a gold egg as big as a pumpkin in my pocket!” Bosco wails, “WAAH!” He piles up bricks to climb. PLOP!',
  '{name} counts on three fingers. “A pumpkin? Birds don’t have pockets! You’re crying. And you’re climbing. That’s all three tips, Bosco!”',
  'Bosco laughs at himself. On Saturday, he takes the door off the little house and makes it a perch.',
  'On Sunday evening, Melisande comes back by herself. Tweedle-oo! “A hundred and one bricks long,” says Bosco. “Free songs are longer.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Bosco Trowelby is a big grey hippo with a dusty apron who builds walls all over Mortarhill. He measures everything in bricks. {name} is the helper who passes Bosco bricks, one, two, three.',
  'On Monday evening, a little brown nightingale lands on the wall and sings. Tweedle-oo! “That song is a hundred bricks long,” sighs Bosco. “I want to hear it every single night.”',
  'On Tuesday, Bosco builds a little brick house with a round window and a blue door. Melisande the nightingale hops inside to look. Click! Bosco shuts the door.',
  'On Wednesday evening, Bosco sits and waits. Melisande does not sing. Not one note. “Songs don’t fit behind doors,” she says quietly.',
  'On Thursday, he brings her sunflower seeds and a velvet cushion. Still no song. Bosco stomps. “Not even half a brick of song! This is a terrible house!”',
  'On Friday, Melisande says, “Open the door, and I will give you three tips. Each one is worth more than a hundred songs.” Bosco grumbles. But he opens it.',
  'Melisande hops onto the doorstep. “Tip number one: never believe something that can’t possibly be true.” Bosco nods. Easy.',
  'She flutters up onto the wall. “Tip number two: never cry over something that’s already gone.” Bosco nods again. Very easy.',
  'She flies to the top of the tall pear tree. “Tip number three: never chase what you can’t reach.” Bosco yawns. These tips are too easy.',
  'Then Melisande cries, “Oh dear! I had a golden egg as big as a pumpkin in my pocket!” “WAAH!” wails Bosco. He piles up bricks to climb the tree. Wobble, wobble, PLOP!',
  '{name} counts on three fingers. “A pumpkin egg? Birds don’t even have pockets! Now you’re crying about it. And you’re climbing for it. That’s all three tips, Bosco!”',
  'Bosco sits in the sand and laughs until his belly shakes. On Saturday, he takes the blue door off the little house and turns it into a perch.',
  'On Sunday evening, Melisande comes back all by herself and sings. Tweedle-oo! “A hundred and one bricks long,” says Bosco softly. “Free songs are longer.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Bosco Trowelby is a big grey hippo with a dusty apron who builds walls all over Mortarhill. He measures everything in bricks, even clouds. {name} is the helper who passes Bosco bricks, one, two, three.',
  'On Monday evening, a little brown nightingale lands on the new wall and sings. Tweedle-oo! “That song is a hundred bricks long,” sighs Bosco. “I want to hear it every single night.”',
  'On Tuesday, Bosco builds a little brick house with a round window and a bright blue door. Melisande the nightingale hops inside to look around. Click! Bosco shuts the door.',
  'On Wednesday evening, Bosco sits on a bucket and waits. Melisande does not sing. Not one note. Not one tweedle. “Songs don’t fit behind doors,” she says quietly.',
  'On Thursday, he brings her sunflower seeds and a velvet cushion with tassels. Still no song. Bosco stomps his big feet. “Not even half a brick of song! This is a terrible house!”',
  'On Friday, Melisande says, “Open the door, and I will give you three tips. Each one is worth more than a hundred songs.” Bosco grumbles and mutters. But he opens it.',
  'Melisande hops onto the doorstep. “Tip number one: never believe something that can’t possibly be true.” Bosco nods. That seems easy enough for a sensible hippo.',
  'She flutters up onto the wall. “Tip number two: never cry over something that’s already gone.” Bosco nods again. Very easy. Hardly worth a brick.',
  'She flies to the very top of the tall pear tree. “Tip number three: never chase what you can’t reach.” Bosco yawns a huge hippo yawn. These tips are far too easy.',
  'Then Melisande cries, “Oh dear! I had a golden egg as big as a pumpkin in my pocket!” “WAAH!” wails Bosco. He piles up bricks to climb the tree. Wobble, wobble, PLOP!',
  '{name} counts on three fingers. “A pumpkin-sized egg? Birds don’t even have pockets! Now you’re crying about it. And you’re climbing for it. That’s all three tips, Bosco!”',
  'Bosco sits in the sand pile and laughs until his whole belly shakes. On Saturday, he takes the blue door off the little house and turns it into a perch for anyone.',
  'On Sunday evening, Melisande comes back all by herself and sings from the perch. Tweedle-oo! “A hundred and one bricks long,” says Bosco softly. “Free songs are longer.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Bosco Trowelby is a big grey hippo with a dusty apron and a trowel behind his belt who builds walls all over Mortarhill. He measures everything in bricks, even clouds. {name} is the trusty helper who passes Bosco the bricks, one, two, three, and counts them out loud.',
  'On Monday evening, a little brown nightingale lands on the new wall and sings. Tweedle-oo! The notes ripple across the rooftops. “That song is a hundred bricks long,” sighs Bosco. “I want to hear it every single night.”',
  'On Tuesday, Bosco builds a little brick house with a round window and a bright blue door. Melisande the nightingale hops inside to look around, curious about the round window. Click! Bosco shuts the door and smiles.',
  'On Wednesday evening, Bosco sits on an upturned bucket, folds his arms and waits for the music. Melisande does not sing. Not one note, not one tweedle. “Songs don’t fit behind doors,” she says quietly.',
  'On Thursday, he brings her sunflower seeds and a velvet cushion with tassels. Still no song, not even a hum. Bosco stomps his big feet until the bricks rattle. “Not even half a brick of song! This is a terrible house!”',
  'On Friday, Melisande says, “Open the door, and I will give you three tips. Each one is worth more than a hundred songs.” Bosco grumbles and mutters and huffs. But he opens it.',
  'Melisande hops out onto the doorstep and fluffs her feathers. “Tip number one: never believe something that can’t possibly be true.” Bosco nods. That seems easy enough for a sensible hippo.',
  'She flutters up onto the wall, a little higher. “Tip number two: never cry over something that’s already gone.” Bosco nods again. Very easy. Hardly worth a single brick.',
  'She flies to the very top of the tall pear tree, far out of reach. “Tip number three: never chase what you can’t reach.” Bosco yawns a huge hippo yawn. These tips are far too easy.',
  'Then Melisande cries, “Oh dear! I had a golden egg as big as a pumpkin in my pocket, and now you’ll never have it!” “WAAH!” wails Bosco. He piles up bricks, higher and higher, to climb the tree. Wobble, wobble, PLOP!',
  '{name} counts on three fingers. “A pumpkin-sized egg, in a bird no bigger than a brick? Birds don’t even have pockets! Now you’re crying about it. And you’re climbing for it. That’s all three tips, Bosco!”',
  'Bosco sits in the sand pile and laughs until his whole belly shakes. On Saturday, he takes the blue door off the little house and turns it into an open perch, for any bird who likes.',
  'On Sunday evening, Melisande comes back all by herself and sings from the perch. Tweedle-oo! “A hundred and one bricks long,” says Bosco softly, measuring with his eyes closed. “Free songs are longer.”',
];

export default {
  id: 'bosco-trowelby-gets-three-tips-and-one-big-fib',
  title: 'Bosco Trowelby Gets Three Tips (and One Big Fib)',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'counting-days',
  touches: ['grumpy-heart', 'counting-along'],
  source: {
    tale: 'The Laborer and the Nightingale (three pieces of advice)',
    origin: 'Aesopic tradition',
  },
  blurb:
    'Bosco the hippo measures everything in bricks, and the nightingale’s song is a hundred bricks long, so he builds her a little house with a door. No song on Wednesday, none on Thursday. On Friday she trades three tips for her freedom, and on the same day Bosco forgets every one.',
  lesson: 'Don’t believe something that can’t be true, and don’t cry over what’s already gone.',
  artStyle:
    'Warm ink-and-wash with terracotta brick textures stamped in, on creamy paper, in rosy brick reds, mortar greys, pear-tree greens and a dusky violet evening sky over the little hill town of Mortarhill. Bosco Trowelby is a big, round grey hippo with a dusty canvas apron, a trowel tucked in his belt, tiny ears and very expressive eyebrows; he often holds up a brick to measure things. Melisande is a small, plain brown nightingale with a cream chest, bright black eyes and a confident tilt of the head; musical notes drawn as loops of gold ink float from her beak when she sings. The little brick house has a round window and a bright blue door with a brass latch. The tall pear tree stands beside the wall, with a sand pile beneath it. The child wears dungarees with a toy trowel in the pocket. Cosy, funny, with lots of little bricks to count.',
  scenes: [
    'Bosco the hippo laying bricks on a wall in Mortarhill, holding one up to measure a cloud; the child passing him bricks from a barrow.',
    'Monday evening: Melisande singing on the wall, gold note-loops drifting over rooftops; Bosco listening, eyes shining.',
    'Tuesday: a little brick house with a round window and blue door; Melisande hopping in; Bosco’s paw on the latch. Click!',
    'Wednesday evening: Bosco on an upturned bucket, waiting; Melisande silent behind the round window.',
    'Thursday: sunflower seeds and a tasselled velvet cushion inside the little house; Bosco stomping; still no notes.',
    'Friday: the blue door swinging open; the child watching hopefully; Melisande stepping out.',
    'Melisande on the doorstep holding up one wing-feather like a finger: tip one.',
    'Melisande on top of the wall: tip two; Bosco nodding, unimpressed.',
    'Melisande at the top of the tall pear tree: tip three; Bosco mid-yawn.',
    'Bosco wailing and stacking a wobbly tower of bricks against the tree; the tower tipping; Bosco landing PLOP in the sand pile.',
    'The child holding up three fingers and laughing; a picture-bubble of a bird with a giant pumpkin crossed out.',
    'Saturday: Bosco chuckling, lifting the blue door off its hinges; the little house becoming an open perch.',
    'Sunday evening: Melisande singing from the open perch, gold notes everywhere; Bosco listening with his eyes closed; the child beside him.',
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
      ask: 'Melisande won’t sing. What should {name} do: open the round window, or sit quietly with her?',
      options: [
        {
          icon: '🪟',
          label: 'Open the window',
          line: '{name} opens the round window, just a crack.',
        },
        {
          icon: '🤫',
          label: 'Sit quietly',
          line: '{name} sits quietly by the little house.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How many tips did Melisande give? Can {name} count them on fingers, or count them in bricks?',
      options: [
        {
          icon: '✋',
          label: 'Count on fingers',
          line: '{name} counts the tips on fingers: one, two, three.',
        },
        {
          icon: '🧱',
          label: 'Count in bricks',
          line: '{name} lines up three bricks, one for each tip.',
        },
      ],
    },
  ],
} satisfies StarterStory;
