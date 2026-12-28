import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Dusk, {name}. Shh.',
  'Ding! Hello, Thorley.',
  'Oh, woe!',
  'Oops! SPLASH!',
  'Worst. Day. Ever!',
  'Hold on, Thorley!',
  'Only knee-deep, Thorley.',
  'Ribbit. Hush.',
  'Frogs sing anyway.',
  'Soggy moss…',
  'Look, {name}! Glow!',
  'Lights for frogs!',
  'Glow, glow, glow.',
  'Small damp tail!',
  'Ding… ribbit… shh.',
  'Goodnight, brave {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hush, {name}. The sun is going down over the pond. Soon it will be dark.',
  'Here comes Thorley the donkey. Ding goes the bell on his tail. He has baskets of moss, a soft green plant. This moss glows! He uses it to light the path at night.',
  'Thorley makes a big fuss about little things. A tiny prickle sticks to him. “Oh, woe!” he says. “It’s The Terrible Prickle Disaster!”',
  'He is so busy making a fuss that he doesn’t look where he is going. He slips. SPLASH! He falls into the pond!',
  '“Help!” cries Thorley. “This is The Worst Thing That Has Ever Happened to a Donkey!”',
  '{name} runs to the pond to help. “Hold on, Thorley!”',
  'But look! The water isn’t deep at all. It only comes up to his knees! Then some frogs peek out. Ribbit?',
  'An old frog named Plinka looks at Thorley. “All this fuss,” she says, “just because you got a little wet?”',
  '“We are frogs,” she says. “We get wet every day, dear. And we still sing!”',
  'Thorley gets quiet. “But my moss got wet too,” he says. “What if it won’t glow? Then the path will be dark.”',
  'Then {name} sees something. The wet moss isn’t dark. It is glowing brighter than before!',
  '“This moss loves water!” say the frogs. “The water makes it glow. And we get lost in the dark. Now we can see!”',
  'So Thorley puts some glowing moss on every lily pad. Glow, glow, glow! Now the frogs won’t get lost.',
  'A drop of water falls off his tail. He doesn’t make a big fuss this time. “It’s just A Small Wet Tail,” says Thorley, and he laughs. Ding!',
  'The whole pond shines, like stars on the ground. Thorley lies down on some warm hay. The frogs sing softly.',
  'You are brave like the frogs, {name}. A little splash is just a little splash. Goodnight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hush, {name}. Can you see the sun slipping down over Lantern Fen, pink as a sleepy cheek?',
  'Here comes Thorley Brayfield the donkey, bell on his tail. Ding! He carries baskets of glow-moss to light the path.',
  'Thorley gives every little trouble a great big name. A burr! “The Terrible Prickle Disaster!” A gnat! “The Buzzing Invasion!”',
  'He is so busy naming troubles that he forgets to watch his hooves. Slip… slide… SPLASH! Right into Lily Pond.',
  '“Oh, woe! The Most Enormous Catastrophe in the History of Donkeys!” Thorley wails, and his baskets bob about like boats.',
  'You run to the edge, {name}, quick and kind, with the moon peeping over your shoulder. “Hold on, Thorley!”',
  'But look closer. The water only reaches his knees. And out of the reeds come many small, blinking eyes.',
  'It is Madame Plinka Croakwell, the oldest frog, in a shawl of duckweed. “All this fuss, dear, for a little wet?”',
  '“We live in the wet every day and every night. Rain drums on our heads. And still, we sing.”',
  'Thorley goes quiet. No big name this time. “My moss is soggy,” he says softly. “The path will be dark.”',
  'But you notice something, {name}. The soggy moss is not dark at all. It is glowing brighter, green and gold!',
  '“Glow-moss loves water!” the frogs croak. “And we always get lost in the dark. Now we can see our lily pads!”',
  'So Thorley climbs out, drip-drip, and sets a glowing tuft on every lily pad and stepping stone. Glow, glow, glow.',
  'A drop slides off his tail. Thorley smiles. “A Small Damp Tail,” he says. A small name for a small trouble. Ding!',
  'Now the fen shines like a sky on the ground. Thorley lies down on warm hay, and the frogs sing low and slow.',
  'And you, {name}, are brave like the frogs and loved like the moon. Small splashes are small. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hush, {name}. Can you see the sun slipping down over Lantern Fen, pink as a sleepy cheek? The reeds whisper. The water lies still as glass. Something is coming.',
  'Here comes Thorley Brayfield the donkey, in a patchwork blanket, with a little brass bell tied to his tail. Ding! Every evening he carries baskets of glow-moss to light the path.',
  'Thorley has a habit. He gives every little trouble a great big name. A burr in his fur? “The Terrible Prickle Disaster!” A gnat on his nose? “The Buzzing Invasion of Tuesday!”',
  'He is so busy naming troubles that he forgets to watch his hooves. The path narrows by Lily Pond. Slip… slide… SPLASH! In goes Thorley, baskets and all.',
  '“Oh, woe!” Thorley wails. “This is the Most Enormous Catastrophe in the History of Donkeys!” His baskets bob around him like little boats, and his bell goes ding, ding, ding.',
  'You run to the edge, {name}, quick and kind, with the moon peeping over your shoulder. “Hold on, Thorley!” you call. “We’re coming to help!”',
  'But look a little closer. The water only comes up to Thorley’s knees. He could stand up any time he likes. And out of the reeds come lots of small, blinking eyes.',
  'It is Madame Plinka Croakwell, the oldest frog in the fen, in a shawl of duckweed. She looks Thorley up and down. “All this fuss, dear,” she says, “for a little wet?”',
  '“We frogs live in the wet every day and every night. Rain drums on our heads. Cold mud squishes between our toes. And still, every evening, we sing.”',
  'Thorley goes quiet. This time he doesn’t give his trouble a big name. “My moss is soggy,” he says in a small, true voice. “Now the path will be dark.”',
  'But you notice something, {name}. Inside the dripping baskets, the soggy moss is not dark at all. It is glowing brighter than ever, green and gold, like a little lantern.',
  '“Glow-moss loves water!” the frogs croak, hopping with joy. “And every night we lose our lily pads in the dark. Now, at last, we can see where we are going!”',
  'So Thorley stands up, drip-drip, and climbs out. Then, step by careful step, he sets a glowing tuft on every lily pad and every stepping stone. Glow, glow, glow.',
  'A last drop slides off his tail. Thorley smiles. “A Small Damp Tail,” he says. A small name for a small trouble, at last. The frogs clap. Ding!',
  'Now the whole fen shines like a sky laid down on the ground. Thorley lies on warm hay by the water, and the frogs sing low and slow, ribbit, ribbit, hush.',
  'And you, {name}, are brave like the frogs and loved like the moon. When a small trouble splashes, you can stand right up in it. Goodnight, little one. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hush, {name}. Can you see the sun slipping down over Lantern Fen, pink as a sleepy cheek? The reeds whisper secrets. The pond lies still as glass. And something is coming down the path.',
  'Here comes Thorley Brayfield the donkey, in a patchwork blanket, with a little brass bell tied to his tail. Ding! Every evening he carries two baskets of glow-moss to light the path.',
  'Thorley has a habit. He gives every little trouble a great, grand name. A burr in his fur? “The Terrible Prickle Disaster!” A gnat on his nose? “The Dreadful Buzzing Invasion of Tuesday!”',
  'He is so busy naming his troubles that he forgets to watch his hooves. The path grows narrow beside Lily Pond. Slip… slide… SPLASH! In tumbles Thorley, baskets, bell and all.',
  '“Oh, woe! Oh, misery!” Thorley wails. “This is the Most Enormous Catastrophe in the Entire History of Donkeys!” His baskets bob around him like little boats, and his bell goes ding, ding, ding.',
  'You run to the edge, {name}, quick and kind, with the moon peeping over your shoulder like a friend. “Hold on, Thorley!” you call across the water. “We’re coming to help!”',
  'But look a little closer. The water only comes up to Thorley’s knees. He could stand up any time he likes. And out of the reeds, one by one, come lots of small, blinking eyes.',
  'It is Madame Plinka Croakwell, the oldest frog in the fen, wrapped in a shawl of duckweed. She looks Thorley up and down, very slowly. “All this fuss, dear,” she says, “for a little wet?”',
  '“We frogs live in the wet every day and every night. Rain drums on our heads. Cold mud squishes between our toes. The wind blows our lily pads away. And still, every evening, we sing.”',
  'Thorley goes quiet. This time he doesn’t give his trouble a big, grand name. “My moss is soggy,” he says in a small, true voice. “Now the path will be dark for everyone.”',
  'But you notice something, {name}. Inside the dripping baskets, the soggy moss is not dark at all. It is glowing brighter than ever before, green and gold, like the moon’s own little lamp.',
  '“Glow-moss loves water!” the frogs croak, hopping with delight. “And every single night we lose our lily pads in the dark. Now, at long last, we can see exactly where we are going!”',
  'So Thorley stands up, drip-drip-drip, and climbs out onto the bank. Then, step by careful step, he sets a glowing tuft on every lily pad and every stepping stone. Glow, glow, glow.',
  'A last drop slides off the end of his tail. Thorley looks at it and smiles. “A Small Damp Tail,” he says. A small name for a small trouble, at last. The frogs clap. Ding!',
  'Now the whole fen shines like a starry sky laid down on the ground. Thorley lies on warm hay beside the water, and the frogs sing low and slow, ribbit, ribbit, hush, hush.',
  'And you, {name}, are brave like the frogs and loved like the moon. When a small trouble splashes, you can stand right up in it and look for the glow. Goodnight, little one. Goodnight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hush, {name}. Can you see the sun slipping down over Lantern Fen, pink as a sleepy cheek? The reeds whisper secrets to each other. The pond lies still as glass. And something is coming down the path, ding, ding.',
  'Here comes Thorley Brayfield the donkey, in a patchwork blanket stitched with moons, with a little brass bell tied to his tail. Every evening he carries two baskets of glow-moss to light the winding path for night travellers.',
  'Thorley has a habit. He gives every little trouble a great, grand, gloomy name. A burr in his fur? “The Terrible Prickle Disaster!” A gnat on his nose? “The Dreadful Buzzing Invasion of Tuesday Evening!” Oh, woe.',
  'He is so busy naming his troubles that he forgets to watch his hooves. The path grows narrow and slippery beside Lily Pond. Slip… slide… wobble… SPLASH! In tumbles Thorley, baskets, blanket, bell and all.',
  '“Oh, woe! Oh, misery!” Thorley wails at the sky. “This is the Most Enormous Catastrophe in the Entire History of Donkeys!” His baskets bob around him like little boats, and his bell goes ding, ding, ding, ding.',
  'You run to the edge, {name}, quick and kind, with the moon peeping over your shoulder like an old friend. “Hold on, Thorley!” you call across the dark water. “Don’t worry. We’re coming to help you!”',
  'But look a little closer. The water only comes up to Thorley’s knobbly knees. He could stand up any time he likes. And out of the reeds, one by one, come lots and lots of small, blinking eyes.',
  'It is Madame Plinka Croakwell, the oldest and wisest frog in the fen, wrapped in a shawl of bright duckweed. She looks Thorley up and down, very slowly. “All this fuss, dear,” she says, “for a little wet?”',
  '“We frogs live in the wet every day and every night,” she says. “Rain drums on our heads. Cold mud squishes between our toes. The wind blows our lily pads away. And still, every single evening, we sing.”',
  'Thorley goes very quiet. This time he doesn’t give his trouble a big, grand, gloomy name. “My moss is soggy,” he says in a small, true voice. “Now the path will be dark for everyone, and that’s my fault.”',
  'But you notice something, {name}. Inside the dripping baskets, the soggy moss is not dark at all. It is glowing brighter than ever before, green and gold and shimmering, like the moon’s own little lamp.',
  '“Glow-moss loves water!” the frogs croak, hopping with delight. “And every single night we lose our lily pads in the dark and bump into each other. Now, at long last, we can see exactly where we are going!”',
  'So Thorley stands up, drip-drip-drip, and climbs out onto the bank. Then, step by careful step, he sets a glowing tuft on every lily pad, every stepping stone and every sleepy reed. Glow, glow, glow.',
  'A last drop slides off the very end of his tail. Thorley looks at it, and then he smiles. “A Small Damp Tail,” he says. A small name for a small trouble, at last. The frogs clap. Ding!',
  'Now the whole fen shines like a starry sky laid down gently on the ground. Thorley lies on warm, sweet hay beside the water, and the frogs sing low and slow around him, ribbit, ribbit, hush, hush.',
  'And you, {name}, are brave like the frogs and loved like the moon. When a small trouble splashes, you can stand right up in it and look for the glow. Goodnight, little one. Goodnight, Lantern Fen. Goodnight.',
];

export default {
  id: 'thorley-brayfield-and-the-great-soggy-catastrophe',
  title: 'Thorley Brayfield and the Great Soggy Catastrophe',
  mood: 'bedtime',
  genre: 'fablesEffort',
  voice: 'tender-lyrical',
  touches: ['oops-to-wow', 'slow-down'],
  source: { tale: 'The Ass and the Frogs', origin: 'Aesop’s Fables (Townsend no. 170)' },
  blurb:
    'Thorley the donkey gives every tiny trouble an enormous name, so a knee-deep splash becomes the Most Enormous Catastrophe in the History of Donkeys. The frogs, who live in the wet, are not impressed. Then {name} spots what soggy glow-moss does in the dark.',
  lesson:
    'Don’t make a big fuss over a small trouble: stand up, be brave like the frogs, and look for the glow.',
  artStyle:
    'Soft, glowing bedtime watercolor with gentle ink lines and grainy paper texture: Lantern Fen at dusk, a pink-to-indigo sky with a large calm moon, silvery reeds, a round pond full of lily pads and flat stepping stones. Palette of dusky rose, deep teal, moss green and warm lamplit gold that grows brighter as the fen fills with glowing moss. Thorley Brayfield is a shaggy, mouse-grey donkey with a cream muzzle, long expressive ears, a patchwork blanket stitched with little yellow moons, two woven baskets slung either side and a small brass bell tied with red ribbon near the end of his tail. Madame Plinka Croakwell is a plump, elderly olive-green frog with heavy golden eyelids and a shawl of bright green duckweed around her shoulders. The other frogs are small, round and speckled, with big golden eyes. Glow-moss is drawn as fluffy green-gold tufts that shine much brighter when wet. The child appears in pajamas and a cardigan. Tender, hushed and quietly funny.',
  scenes: [
    'Lantern Fen at sunset: pink sky, still pond, whispering reeds; the child on the path looking toward the sound of a bell.',
    'Thorley the grey donkey in his moon-stitched patchwork blanket, two baskets of dim moss, a brass bell on his tail.',
    'Thorley staring dramatically at a single tiny burr in his fur and a single gnat on his nose, as if they were dragons.',
    'Thorley mid-slip on the narrow muddy path, hooves in the air, one basket flying: SPLASH into Lily Pond.',
    'Thorley wailing at the sky in the pond, baskets bobbing beside him like little boats, his bell ringing.',
    'The child hurrying to the bank, arms out, the moon peeping over the child’s shoulder.',
    'A close look: the water only reaches Thorley’s knees; dozens of small golden eyes blinking out of the reeds.',
    'Madame Plinka Croakwell in her duckweed shawl on a lily pad, looking Thorley up and down, one eyebrow raised.',
    'A dreamy picture of frog life: rain drumming on frog heads, toes in mud, lily pads blowing away, the frogs still singing.',
    'Thorley quiet, ears drooping, peering into a dark, dripping basket.',
    'The child pointing: the soggy moss in the baskets glowing brilliant green and gold, lighting everyone’s faces.',
    'The frogs hopping for joy; a tiny inset of two frogs bumping into each other in the dark, before.',
    'Thorley out of the pond, placing glowing tufts on lily pads and stepping stones, a winding trail of light.',
    'A last drop sliding off Thorley’s tail; Thorley smiling at it; frogs clapping on their pads.',
    'The whole fen glowing like a starry sky on the ground; Thorley lying on warm hay; frogs singing on lit lily pads.',
    'Wide, hushed view of the glowing fen under the moon, Thorley asleep, the child waving goodnight.',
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
      ask: 'How should {name} help Thorley: hold out a long reed, or sing a calm song?',
      options: [
        {
          icon: '🌾',
          label: 'Hold out a reed',
          line: '{name} holds out a long, bendy reed.',
        },
        {
          icon: '🎵',
          label: 'Sing a calm song',
          line: '{name} sings a soft, calm song across the water.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'What does the glowing moss look like to {name}: a basket of stars, or a basket of fireflies?',
      options: [
        {
          icon: '⭐',
          label: 'A basket of stars',
          line: '“It looks like a basket of stars!” says {name}.',
        },
        {
          icon: '✨',
          label: 'A basket of fireflies',
          line: '“It looks like a basket of fireflies!” says {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
