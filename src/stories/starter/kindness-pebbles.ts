import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Nova’s boat tipped.',
  'PLOP!',
  'Round to Nova!',
  'Round to Luna!',
  'Round to Toad!',
  'Round to Swan!',
  'Oh no! {name}’s hat!',
  'Little pebble?',
  'Beaver swims!',
  'The hat! The pebble!',
  'Back to {name}!',
  'PLOP! Again!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Nova the cat made a boat out of paper. She puts it in the pond. Oh no! It tips over. Nova is sad.',
  '{name} was kind to Nova. Now {name} drops a pebble in the pond. A pebble is a little stone. PLOP! It makes a ring that gets bigger and bigger.',
  'Little pebble, where did you go? Round to Nova! {name} was kind to her, so now she’s kind, too. She lets out a big, happy sigh. It blows Luna’s kite out of a tree!',
  'Little pebble, where did you go? Round to Luna! Now Luna the star pup is kind, too. She helps Toad get across the path.',
  'Little pebble, where did you go? Round to Toad! A baby swan is lost. Toad says, “Croak, croak!” The baby swan hears him and swims back to his mom.',
  'Little pebble, where did you go? Round to Swan! She’s the baby’s mom. Beaver’s stick is floating away, and she gets it for him. “Thank you!” says Beaver.',
  'Then the wind blows {name}’s yellow hat off. It lands in the pond! It floats away, and {name} can’t reach it.',
  'Look! Someone is swimming in the water. Who is it? Little pebble, little pebble, where did you go?',
  'It’s Beaver! Swan helped him, so now Beaver helps {name}. He pushes the hat back. Luna and Nova cheer!',
  'There’s something in the hat. It’s the pebble that {name} dropped in the pond! Beaver found it. “I think this is yours,” he says.',
  '{name} was kind first. Then everyone was kind. It went all the way around, and it came back to {name}!',
  '“Thank you, everyone!” says {name}. Then {name} drops the pebble in again. PLOP! Little pebble, where will you go next?',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At Puddingstone Pond, Nova’s paper boat tips over and sinks. Nova sighs the biggest, droopiest sigh. Nova is good at sighs.',
  '{name} drops a smooth grey kindness pebble in the pond. PLOP! A little ripple rolls round and round. That’s how kindness works, too. It starts small, and then it spreads.',
  '“Little pebble, little pebble, where did you go?” “PLOP! Round to Nova!” Nova sighs a happy sigh, so big it blows Luna’s kite out of the willow.',
  '“Little pebble, little pebble, where did you go?” “PLOP! Round to Luna!” Luna carries Toad across the bike path. “Hmph,” says Toad. “Too high.”',
  '“Little pebble, little pebble, where did you go?” “PLOP! Round to Toad!” Toad croaks his grumpiest croak, and a lost cygnet follows it home. The cygnet is a baby swan, and now it knows the way.',
  '“Little pebble, little pebble, where did you go?” “PLOP! Round to Swan!” Swan catches Beaver’s runaway stick. “Pardon me. Thank you,” says Beaver.',
  'Then a gust of wind blows {name}’s yellow sun hat right into the middle of the pond. It floats away. Nobody can reach it.',
  'But out on the water, something stirs. “Little pebble, little pebble, where did you go?”',
  'Beaver swims out. “Pardon me, hat.” Beaver pushes it back. The cygnet rides on top. Toad croaks the way. Luna and Nova cheer.',
  'The hat bumps the shore. Inside is a smooth grey pebble. “I believe this is yours,” says Beaver. It’s the kindness pebble!',
  '“Little pebble, little pebble, where did you go?” “All the way round the pond, and back to {name}!” One kind thing turned into another, and another, and another.',
  '{name} says thank you to everyone. Then {name} drops the pebble again. PLOP! Little pebble, where will you go next?',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At Puddingstone Pond, Nova’s paper boat tips over and sinks, glug, glug. Nova sighs the biggest, droopiest sigh you ever heard. Nova is very good at sighs.',
  'So {name} picks up a smooth grey pebble with a white stripe, like a smile. That’s a kindness pebble. {name} drops it in the pond. PLOP! A ripple rolls round and round.',
  '“Little pebble, little pebble, where did you go?” “PLOP! Round to Nova!” Nova sighs a happy sigh now, so big that it blows Luna’s kite right out of the willow tree.',
  '“Little pebble, little pebble, where did you go?” “PLOP! Round to Luna!” Luna carries Toad across the busy bike path, on the tip of her nose. “Hmph,” says Toad. “Too high.”',
  '“Little pebble, little pebble, where did you go?” “PLOP! Round to Toad!” Toad croaks his loudest, grumpiest croak, and a lost little cygnet hears it and paddles home to its family.',
  '“Little pebble, little pebble, where did you go?” “PLOP! Round to Swan!” Swan catches Beaver’s runaway stick with her beak. “Pardon me, and thank you,” says Beaver, to Swan, and to the stick.',
  'Then, WHOOMPF, a gust of wind snatches {name}’s yellow sun hat and drops it right in the middle of the pond. It spins and floats away. Nobody can reach it.',
  'But out on the water, something stirs. A ripple is coming back the other way. “Little pebble, little pebble, where did you go?”',
  'Beaver swims out. “Pardon me, hat,” says Beaver, and pushes it home. The cygnet rides on top. Swan glides beside. Toad croaks directions. Luna and Nova cheer from the bank.',
  'The yellow hat bumps the shore. Inside it is a smooth grey pebble with a white stripe, like a smile. “I found this on the bottom,” says Beaver. “I believe it is yours.”',
  '“Little pebble, little pebble, where did you go?” “I went PLOP, and round, and round, all the way round the pond… and back to {name}!”',
  '{name} says thank you to Beaver, Swan, Toad, Luna and Nova. Then {name} drops the pebble in again. PLOP! “Little pebble, little pebble, where will you go next?”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At Puddingstone Pond, Nova’s paper boat tips over and sinks, glug, glug, glug. Nova sighs the biggest, droopiest sigh you ever heard, right down to her tail. Nova is very good at sighs.',
  'So {name} picks up a smooth grey pebble with a white stripe across it, like a smile. That’s a kindness pebble. {name} drops it in the pond. PLOP! A ripple rolls out, round and round and round.',
  '“Little pebble, little pebble, where did you go?” “PLOP! Round to Nova!” Nova feels so much better that she sighs a happy sigh, so big that it blows Luna’s stuck kite right out of the willow tree.',
  '“Little pebble, little pebble, where did you go?” “PLOP! Round to Luna!” Luna carries Toad across the busy bike path, balanced on the tip of her nose. “Hmph,” says Toad, who grumbles about everything. “Too high.”',
  '“Little pebble, little pebble, where did you go?” “PLOP! Round to Toad!” Toad croaks his loudest, grumpiest croak, and a lost little cygnet hears it through the reeds and paddles home to its family.',
  '“Little pebble, little pebble, where did you go?” “PLOP! Round to Swan!” Swan catches Beaver’s runaway stick with her beak. “Pardon me, and thank you,” says Beaver, who is polite to everyone. Even sticks.',
  'Then, WHOOMPF, a gust of wind snatches {name}’s yellow sun hat and drops it right in the middle of the pond. It spins like a little boat and floats away. Nobody can reach it. Not even Luna.',
  'But out on the water, something stirs. The ripples are coming back the other way now, toward the shore, toward {name}. “Little pebble, little pebble, where did you go?”',
  'Beaver swims out. “Pardon me, hat,” says Beaver, and pushes it home. The cygnet rides on top. Swan glides beside. Toad croaks grumpy directions. Luna and Nova cheer from the muddy bank.',
  'The yellow hat bumps gently against the shore. Inside it is a smooth grey pebble with a white stripe, like a smile. “I found this on the bottom of the pond,” says Beaver. “I believe it is yours.”',
  '“Little pebble, little pebble, where did you go?” “I went PLOP, and round, and round, all the way round Puddingstone Pond, from friend to friend… and back to {name}!”',
  '{name} says thank you to Beaver, Swan, Toad, Luna and Nova, one by one. Then {name} drops the pebble in again. PLOP! “Little pebble, little pebble, where will you go next?”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'At Puddingstone Pond, Nova’s paper boat tips over and sinks, glug, glug, glug. Nova sighs the biggest, droopiest sigh you ever heard, all the way down to the tip of her tail. Nova is very good at sighs. It is her special talent.',
  'So {name} picks up a smooth grey pebble with a white stripe across it, like a smile. When you do a kind thing, you drop one in, and that makes it a kindness pebble. {name} drops it in. PLOP! A ripple rolls out, round and round.',
  '“Little pebble, little pebble, where did you go?” “PLOP! Round to Nova!” Nova feels so much better that she sighs a happy sigh, so big and so long that it blows Luna’s stuck kite right out of the willow tree.',
  '“Little pebble, little pebble, where did you go?” “PLOP! Round to Luna!” Luna carries Toad across the busy bike path, balanced on the very tip of her nose. “Hmph,” says Toad, who grumbles about absolutely everything. “Too high. Too windy.”',
  '“Little pebble, little pebble, where did you go?” “PLOP! Round to Toad!” Toad croaks his loudest, grumpiest croak, the one that rattles the reeds, and a lost little cygnet hears it and follows the sound home to its family.',
  '“Little pebble, little pebble, where did you go?” “PLOP! Round to Swan!” Swan catches Beaver’s runaway stick with her beak. “Pardon me, and thank you very much,” says Beaver, who is polite to everyone. Even to sticks. Especially to sticks.',
  'Then, WHOOMPF, a gust of wind snatches {name}’s yellow sun hat and drops it right in the middle of the pond. It spins like a little boat and floats away, further and further. Nobody can reach it. Not even Luna, with her long legs.',
  'But out on the water, something stirs. The ripples are coming back the other way now, rolling toward the shore, toward {name}, one after another. Listen. “Little pebble, little pebble, where did you go?”',
  'Beaver swims out. “Pardon me, hat,” says Beaver, and begins to push it home. The cygnet climbs on top for a ride. Swan glides beside. Toad croaks grumpy directions: “Left! No, other left!” Luna and Nova cheer from the muddy bank.',
  'The yellow hat bumps gently against the shore. Inside it, sitting in the middle like an egg in a nest, is a smooth grey pebble with a white stripe, like a smile. “I found this on the bottom of the pond,” says Beaver. “I believe it is yours.”',
  '“Little pebble, little pebble, where did you go?” “I went PLOP, and round, and round, all the way round Puddingstone Pond, from friend to friend to friend to friend… and then all the way back to {name}!”',
  '{name} says thank you to Beaver, Swan, Toad, Luna and Nova, one by one, a kind word for each. Toad says, “Hmph. You’re welcome.” Then {name} drops the pebble in again. PLOP! “Little pebble, little pebble, where will you go next?”',
];

export default {
  id: 'kindness-pebbles',
  title: 'The Kindness Pebbles',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'repeat-predict',
  touches: ['shout-along', 'big-little-moments'],
  blurb:
    'One kind word, one pebble, one PLOP! At Puddingstone Pond, {name}’s kindness ripples from Nova to Luna to a grumpy toad to a very polite beaver… and then, when {name} needs help, it comes all the way back.',
  lesson: 'Kindness spreads like ripples on a pond, and it often comes back to you.',
  artStyle:
    'Bright, layered cut-paper and printed-texture collage, with ripples drawn as rings of cut tissue paper spreading across every page so children can follow the kindness round the pond. Puddingstone Pond has a big weeping willow, a busy bike path with a red-and-white sign, tall reeds, a muddy bank and lily pads. The kindness pebble is a smooth grey pebble with a white stripe like a smile. Nova is a sleek grey cat with a dramatic droopy-sigh face, Luna a small grey wolf pup with a glowing gold star on her head and a kind grin, Toad a lumpy brown toad with a permanent frown, a fluffy grey cygnet and its two white swan parents, and Beaver a round brown beaver with a polite little bow. The child wears a bright yellow sun hat that blows away. Spring greens, pond blues, paper-white ripples and sunny yellow. Joyful and connected.',
  scenes: [
    'Puddingstone Pond: Nova’s paper boat sinking, Nova sighing hugely; the child kneeling nearby.',
    'The child dropping a grey pebble with a white smile-stripe; PLOP; the first ripple spreading.',
    'Nova’s happy sigh blowing Luna’s kite free from the weeping willow.',
    'Luna carrying grumpy Toad across the bike path on the tip of her nose.',
    'Toad croaking a huge croak; a little grey cygnet paddling through the reeds toward its swan family.',
    'Swan catching a runaway stick; Beaver bowing politely to Swan and to the stick.',
    'Wind whisking the child’s yellow sun hat into the middle of the pond.',
    'Paper ripples rolling back toward the shore; everyone turning to look.',
    'Beaver pushing the hat home, the cygnet riding on top, Swan beside, Toad pointing, Luna and Nova cheering.',
    'The hat at the shore with the smile-striped pebble inside like an egg in a nest.',
    'Ripples circling all the way round the pond back to the child.',
    'The child thanking everyone and dropping the pebble again; a new ripple beginning.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'What kind thing should {name} say to Nova: “Your boat was brave,” or “Let’s make a new one”?',
      options: [
        {
          icon: '⛵',
          label: 'Your boat was brave',
          line: '“Your boat was so brave,” says {name}. Nova sits up, just a little.',
        },
        {
          icon: '📄',
          label: 'Let’s make a new one',
          line: '“Let’s make a new boat together,” says {name}. Nova sits up, just a little.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} ask for help with the floating hat: call “Help, please!” or wave both arms?',
      options: [
        {
          icon: '📣',
          label: 'Call “Help, please!”',
          line: '“Help, please!” calls {name}, across the pond.',
        },
        {
          icon: '🙌',
          label: 'Wave both arms',
          line: '{name} waves both arms, high and wide, across the pond.',
        },
      ],
    },
  ],
} satisfies StarterStory;
