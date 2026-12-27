import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Parade day! Hat?',
  'Hats, hats, hats!',
  'Too tall! Too small!',
  'Too full of bees!',
  'Too floppy! Too fishy!',
  'All the hats!',
  'Boom! Sway, sway!',
  'Wobble! {name} looks.',
  '“Fly!” says {name}.',
  'Plop! Plop! Plop!',
  'Hats on everyone!',
  'Tiny hat. Just right.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Today there’s a parade! Hildy the hippo wants to wear a hat in it. But which one? When Hildy worries, her little ears wiggle.',
  '{name} and Hildy go to the hat shop. The shop man is a tall bird. There are hats, hats, hats!',
  'Hildy tries one on. Bonk! It hits the door. Too tall! She tries the next one. It sits on her nose. Too small!',
  'The next hat has a beehive on it. Buzz, buzz! It’s too full of bees!',
  'The next one flops over her eyes. The next one has a fish in it!',
  '“I can’t pick one,” says Hildy. “So I’ll wear them ALL!” The bird puts all the hats on her head, one on top of the other. Up, up, up!',
  'Boom, boom! The parade starts. Hildy walks down the street with her tall pile of hats. It goes this way and that way!',
  'Whoosh! The wind blows, and the hats start to wobble! Then {name} looks at the people. The sun is in their eyes, and they have no hats!',
  '“Let the hats go!” says {name}. “The wind will take them to the people!” Hildy’s worried ears wiggle and wiggle. They push the hats up!',
  'The hats fly off! Plop! One lands on the mayor. Plop! One lands on a baby!',
  'Now everyone has a hat, and the sun isn’t in their eyes. “Hooray for Hildy!”',
  'Hildy keeps the tiniest hat. It has one little flower on it. It’s just right.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s parade day in Muddleby, and Hildy the hippo wants the perfect hat. She is so worried about it that her little ears wiggle. Wiggle, wiggle!',
  'So {name} and Hildy go to Mister Pompadoo’s Hat Shop. A heron hops between the shelves with a hat on his beak.',
  'The first hat bonks the top of the door. Too tall! The next one sits on her nose like a cherry. Too small!',
  'The next one is a flowery bonnet with a beehive on top. Buzz, buzz, buzz! Everybody shout: “Too full of bees!”',
  'The next one flops right over her eyes. Too floppy! The next one has a goldfish bowl on top. Too fishy!',
  '“I can’t choose,” sighs Hildy. “I’ll wear them ALL!” Mister Pompadoo, who can’t stand a crooked hat, stacks them perfectly straight. Up, up, up!',
  'Boom, boom, the parade begins! Down Puddle Street goes Hildy with a tower of hats. Sway to the left. Sway to the right.',
  'Then the wind blows. The tower wobbles. {name} sees the flags flapping toward the crowd, and everybody squinting in the hot sun.',
  '“Let the breeze take them!” says {name}. Hildy is so worried, her ears wiggle like fans, and off lift the hats, one, two, three!',
  'Plop! The tall hat lands on the tall mayor. Plop! The bee hat lands on the beekeeper. Plop! A floppy one shades a baby.',
  'Now the whole parade wears hats, and nobody is squinting. “Hats on a hippo! Hats on us all! Hooray for Hildy!”',
  'Hildy keeps the tiniest hat, with one daisy, between her ears. Just right! And Mister Pompadoo straightens his only hat left: a teacup.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s parade day in Muddleby, with drums and balloons and a brass band in red. And Hildy the hippo wants a hat. “The perfect hat,” says Hildy. “Not too this, not too that. Just right!” She frets so much her little ears wiggle.',
  'So {name} and Hildy go to Mister Pompadoo’s Hat Shop on Puddle Street. Mister Pompadoo, a fussy gray heron who cannot bear a crooked hat, hops between the shelves with a hat balanced on his beak.',
  'The first hat bonks the top of the door frame. Bonk! Too tall! The next one sits on the end of her nose like a cherry on a cake. Too small!',
  'The next one is a flowery bonnet with a beehive on top. Buzz, buzz, buzz! The bees wave hello. Everybody shout it: “Too full of bees!”',
  'The next one flops right down over her eyes, and Hildy walks into a hat stand. Too floppy! The next one has a goldfish bowl on top. Blub. Too fishy!',
  '“I can’t choose,” sighs Hildy. “Every hat is wrong, so I’ll wear them ALL!” Mister Pompadoo stacks them, perfectly straight, of course. Hat on hat on hat on hat, up, up, nearly to the ceiling!',
  'Boom, boom, the parade begins! Down Puddle Street goes Hildy with a tower of hats as tall as a lamp post. Sway to the left. Sway to the right. Oh, my!',
  'Then the wind blows, and the tower wobbles. {name} looks around. The flags are all flapping toward the crowd, and everybody in the crowd is squinting in the hot sun.',
  '“Let the breeze take them!” says {name}. Hildy is so worried that her ears are wiggling already, flap, flap, like fans, and off lift the hats, one, two, three, four!',
  'Plop! The tall hat lands on the tall mayor. Plop! The bee hat lands on the beekeeper, and the bees buzz happily home. Plop! A floppy one shades a sleepy baby.',
  'Now the whole parade is wearing hats, and nobody is squinting at all. “Hats on a hippo! Hats on us all!” the crowd sings. “Hip, hip, hooray for Hildy!”',
  'And Hildy keeps the tiniest hat, the one with a single daisy, perched between her ears. Too small? Not for her. It’s just right. And Mister Pompadoo, who has sold every hat, is wearing a teacup. Perfectly straight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s parade day in Muddleby, with drums and balloons and a brass band in red. And Hildy the hippo wants a hat to wear at the very front. “The perfect hat,” says Hildy. “Not too this, not too that. Just right!” When Hildy frets, her little ears wiggle, and today they won’t stop.',
  'So {name} and Hildy go to Mister Pompadoo’s Hat Shop on Puddle Street. Mister Pompadoo, a fussy gray heron who cannot bear a crooked hat, hops between the shelves with a hat balanced on his long beak.',
  'The first hat is a chimney of a hat. It bonks the top of the door frame. Bonk! Too tall! The next one sits on the end of her nose like a cherry on a cake. Too small!',
  'The next one is a flowery bonnet with a little beehive on top. Buzz, buzz, buzz! The bees wave their tiny legs hello. Everybody shout it: “Too full of bees!”',
  'The next one flops right down over her eyes, and Hildy walks straight into a hat stand. Too floppy! The next one has a goldfish bowl on top, with a goldfish inside. Blub. Too fishy!',
  '“I can’t choose,” sighs Hildy. “Every hat is wrong, so I’ll wear them ALL!” Mister Pompadoo stacks them, perfectly straight, of course. Hat on hat on hat on hat, up, up, until the top one tickles the ceiling.',
  'Boom, boom, the parade begins! Down Puddle Street goes Hildy with a tower of hats as tall as a lamp post. Sway to the left. Sway to the right. The brass band plays a little faster.',
  'Then the wind blows, and the whole tower wobbles. {name} looks around. The flags are all flapping toward the crowd, and everybody in the crowd is squinting and shading their eyes in the hot sun.',
  '“Let the breeze take them!” says {name}. Hildy is so worried that her ears are already wiggling, flap, flap, like two little fans, and off lift the hats, one, two, three, four, sailing over Puddle Street.',
  'Plop! The tall hat lands on the tall mayor. Plop! The bee hat lands on the beekeeper, and the bees buzz happily home. Plop! A floppy one shades a sleepy baby in a pram.',
  'Now the whole parade is wearing hats, the band, the bakers, the grannies, the dogs, and nobody is squinting at all. “Hats on a hippo! Hats on us all!” the crowd sings. “Hooray for Hildy!”',
  'And Hildy keeps the tiniest hat, the one with a single daisy, perched between her ears. Too small? Not for her. It’s just right. Mister Pompadoo has sold every hat, so he is wearing a teacup. Perfectly straight.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s parade day in Muddleby, with drums and balloons and a brass band in red, and Hildy the hippo is leading the whole parade. But she has no hat. “I need the perfect hat,” says Hildy. “Not too this, not too that. Just right!” When Hildy frets, her little ears wiggle, and today they will not stop.',
  'So {name} and Hildy go to Mister Pompadoo’s Hat Shop on Puddle Street, where the hats go up the walls like stairs. Mister Pompadoo, a fussy gray heron who cannot bear a crooked hat, hops between the shelves straightening things.',
  'The first hat is a chimney of a hat, black and shiny. It bonks the top of the door frame. Bonk! Too tall! The next one sits on the very end of her nose like a cherry on a cake. Too small!',
  'The next one is a flowery bonnet with a little beehive on top, humming like a kettle. Buzz, buzz, buzz! The bees wave their tiny legs hello. Everybody shout it as loud as you can: “Too full of bees!”',
  'The next one flops right down over her eyes, and Hildy walks straight into a hat stand, which falls into a hat box. Too floppy! The next one has a goldfish bowl on top, with a goldfish inside, blowing bubbles. Blub. Too fishy!',
  '“I can’t choose,” sighs Hildy. “Every single hat is wrong, so I’ll wear them ALL!” Mister Pompadoo stacks them for her, perfectly straight, of course. Hat on hat on hat on hat on hat, up, up, up, wobbling and bobbling, until the top one tickles the ceiling of the shop.',
  'Boom, boom, the parade begins! Down Puddle Street goes Hildy with a tower of hats as tall as a lamp post, past the bakery and the bandstand. Sway to the left. Sway to the right. The brass band plays a little faster, and a little more nervously.',
  'Then the wind blows, and the whole tower wobbles. {name} looks around carefully. The flags are all flapping in one direction, toward the crowd. And everybody in the crowd is squinting and shading their eyes in the hot, hot sun.',
  '“Let the breeze take them!” says {name}. “Everyone here needs a hat more than you need eleven!” Hildy is so worried that her ears are already wiggling, flap, flap, like two little fans, and off lift the hats, one, two, three, four, sailing over Puddle Street.',
  'Plop! The tall hat lands on the tall mayor. Plop! The bee hat lands on the beekeeper, and the bees buzz happily home. Plop! A floppy one shades a sleepy baby in a pram. And the goldfish lands, bowl and all, on the fishmonger.',
  'Now the whole parade is wearing hats, the band, the bakers, the grannies and even the dogs, and nobody is squinting at all. “Hats on a hippo! Hats on us all!” the crowd sings. “Hip, hip, hooray for Hildy, and for {name}!”',
  'And Hildy keeps the tiniest hat, the one with a single daisy, perched between her ears. Too small? Not for her. It’s exactly, perfectly right. As for Mister Pompadoo, he has sold every hat in the shop, so he is wearing a teacup, perfectly straight.',
];

export default {
  id: 'hats-on-a-hippo',
  title: 'Hats on a Hippo',
  mood: 'daytime',
  genre: 'funny',
  voice: 'nonsense-bounce',
  touches: ['pile-up'],
  blurb:
    'Hildy the hippo needs the perfect hat for the Muddleby parade, but every hat is too tall, too small or too full of bees. So she wears them all, and the tower of hats sways down Puddle Street, until {name} has a breezy idea.',
  lesson:
    'Sharing what you have can make everyone happier, and the right thing is often the small thing.',
  artStyle:
    'Cheerful, chunky gouache with thick brushy outlines and lots of pattern, like a busy town poster: a hilly little town of crooked pastel shops, striped awnings, a brass band in red coats, bunting zigzagging over Puddle Street. Hildy is a round lavender hippo with tiny wiggly ears, rosy cheeks and a blue spotted dress; Mister Pompadoo is a tall gray heron in round spectacles and a waistcoat. Every hat is its own character: a shiny black chimney hat, a thimble hat with one daisy, a flowery bonnet with a friendly beehive, a floppy green sun hat, a hat with a goldfish bowl. The hat tower is drawn huge and wobbly, with motion lines. Warm sunny yellows, pinks and teal. Bees are smiling dots, never scary.',
  scenes: [
    'Muddleby on parade morning: bunting, balloons, Hildy the hippo with no hat.',
    'Mister Pompadoo’s Hat Shop, hats up the walls, the heron with a hat on his beak.',
    'Hildy bonking a tall hat on the door frame; a tiny hat on her nose.',
    'A flowery bonnet with a friendly beehive, bees waving.',
    'A floppy hat over Hildy’s eyes; a hat with a goldfish bowl.',
    'Hildy wearing every hat in a towering stack to the ceiling.',
    'The parade on Puddle Street: the hat tower swaying, the band looking up.',
    'The child noticing flags flapping toward a squinting crowd.',
    'Hildy wiggling her ears as hats lift into the breeze.',
    'Hats landing on the mayor, the beekeeper and a baby in a pram.',
    'The whole crowd in hats, cheering.',
    'Hildy with the tiny daisy hat between her ears; the heron in a teacup.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'Which hat should {name} hand Hildy first: the tallest one, or the tiniest one?',
      options: [
        {
          icon: '🎩',
          label: 'The tallest hat',
          line: '{name} hands Hildy the tallest hat first. On it goes!',
        },
        {
          icon: '🌼',
          label: 'The tiniest hat',
          line: '{name} hands Hildy the tiniest hat first. On it goes!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'The hat tower is wobbling! What should {name} do: hold it steady, or feel which way the wind blows?',
      options: [
        {
          icon: '✋',
          label: 'Hold it steady',
          line: '{name} holds on tight, but the breeze is much stronger.',
        },
        {
          icon: '🌬️',
          label: 'Feel the wind',
          line: '{name} holds up a finger. The breeze blows right at the crowd.',
        },
      ],
    },
  ],
} satisfies StarterStory;
