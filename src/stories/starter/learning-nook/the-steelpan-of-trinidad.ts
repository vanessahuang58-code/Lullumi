import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about the steelpan, guided by Nori the narwhal, who
// looks different from other whales because of her long tusk: Trinidad and
// Tobago are two Caribbean islands famous for Carnival; people made music
// from what they had, such as bamboo tubes (tamboo bamboo), biscuit tins and
// pots; in the 1930s and 1940s they found that dents in metal made different
// notes; pan makers turned empty oil drums into instruments, sinking the top
// into a bowl and tuning each dent to a note (pioneers include Winston
// "Spree" Simon and Ellie Mannette); tuners tap each note with hammers; pans
// are played with rubber-tipped sticks; small tenor pans play high notes and
// a bass player may play six whole drums; steel bands can have more than a
// hundred players and compete at Panorama during Carnival; the steelpan is
// the national instrument of Trinidad and Tobago.
//
// Facts checked against: Smithsonian Folkways, "Steelband"; National Library
// and Information System Authority of Trinidad and Tobago, "The Steelpan";
// Pan Trinbago, "History of the Steelband"; Britannica, "steel drum."

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Splash! Hi, {name}! I’m Nori!',
  'Sunny islands! Carnival!',
  'Bamboo! Tins! Pots!',
  'A dent! Ping!',
  'A big old drum!',
  'Tap, tap! Just right!',
  'Ping, pong, plink!',
  'Little pans! Big pans!',
  'A big, big band!',
  'Different is special, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Splash! Hi, {name}. I’m Nori the narwhal. I have a long tusk, so I look different. Let’s swim to a sunny island!',
  'Trinidad and Tobago are two islands with a big, happy party called Carnival.',
  'Long ago, people made music with bamboo, biscuit tins and pots. Bang, bong!',
  'They found that each dent in metal made a different note. Ping! Pong!',
  'They turned big old oil drums into instruments called steelpans!',
  'Pan makers tap each note with a hammer, until it sounds just right.',
  'You play a steelpan with soft sticks. It sounds like bells and raindrops!',
  'Little pans play high notes. Big pans play low notes.',
  'Lots of pans together make a steel band. They play at Carnival!',
  'An old drum became something special. Being different is special too, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Splash! Hi, {name}. I’m Nori the narwhal. I have a long, swirly tusk, so I look different from other whales. Sometimes that makes me shy. Today, let’s swim to some sunny islands and meet an instrument that’s different too!',
  'Trinidad and Tobago are two islands in the warm Caribbean Sea. Every year, they have a huge party called Carnival, with bright costumes, dancing and lots of music.',
  'Long ago, people there made music with whatever they had. They thumped bamboo tubes on the ground, and banged biscuit tins, paint cans and pots. Bang, bong, boom!',
  'Then people noticed something. When metal got a dent, the dent made a different note! Ping! Pong! Could you play a song on metal?',
  'Pan makers took big, empty oil drums. They hammered the top into a bowl shape and made lots of little bumps, each one a different note. They called it a steelpan!',
  'Pan makers are called tuners. They listen very carefully and tap each note with a hammer, again and again, until it sounds just right.',
  'You play a steelpan with two sticks with soft rubber tips. Ping, pong, plink! It sounds like bells, raindrops and sunshine all at once.',
  'Steelpans come in families. Small tenor pans play high, tinkly notes. Big bass pans play low, deep notes. One bass player might play six whole drums!',
  'Lots of pans together make a steel band. Some have more than a hundred players! At Carnival, steel bands play in a big contest called Panorama.',
  'Old oil drums became Trinidad and Tobago’s very own instrument. Something different became something special. Maybe my tusk is special too. Goodnight, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Splash! Hi, {name}. I’m Nori the narwhal. I have a long, swirly tusk, so I look different from other whales. Sometimes other fish stare, and that makes me shy. Today, let’s swim far south to some sunny islands and meet an instrument that started out different too!',
  'Trinidad and Tobago are two islands in the warm Caribbean Sea. Every year, they have a huge party called Carnival, with sparkly costumes, feathers, dancing in the streets and music everywhere you turn.',
  'Long ago, people there made music with whatever they had. They thumped long bamboo tubes on the ground, called tamboo bamboo, and banged biscuit tins, paint cans, dustbin lids and pots. Bang, bong, boom!',
  'In the 1930s and 1940s, people noticed something. When a piece of metal got a dent, the dent made a different note! Ping! Pong! Young musicians wondered, could you play a whole song on metal?',
  'Pan makers took big, empty oil drums. They hammered the top down into a bowl shape and shaped lots of little bumps, each one a different note. Musicians like Winston “Spree” Simon and Ellie Mannette helped invent it. They called it a steelpan, or pan!',
  'Pan makers who get the notes just right are called tuners. They listen very carefully and tap each note with a small hammer, again and again, a bit higher, a bit lower, until it sounds perfect.',
  'You play a steelpan with two sticks with soft rubber tips. Ping, pong, plink! It sounds like bells, raindrops and sunshine all at once. Good players move their sticks so fast, they blur!',
  'Steelpans come in families, like people. Small tenor pans play high, tinkly tunes. Middle pans play in between. Big bass pans play low, deep notes. One bass player might play six whole drums, spinning between them!',
  'Lots of pans together make a steel band, or steel orchestra. Some have more than a hundred players! At Carnival, steel bands play in a giant contest called Panorama, and everyone dances.',
  'Old oil drums became Trinidad and Tobago’s national instrument, played all over the world. Something different became something special. Maybe my tusk is special too. Goodnight, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Splash! Hi, {name}. I’m Nori the narwhal. I have a long, swirly tusk, so I look different from other whales. Sometimes other fish stare, and that makes me want to hide behind a rock. Today, let’s swim far south to some sunny islands and meet an instrument that started out different too!',
  'Trinidad and Tobago are two islands in the warm Caribbean Sea, near South America. Every year, they have a huge party called Carnival, with sparkly costumes, feathers, dancing in the streets and music everywhere you turn. Families plan their costumes all year!',
  'Long ago, people there made music with whatever they had. They thumped long bamboo tubes on the ground, called tamboo bamboo, and banged biscuit tins, paint cans, dustbin lids and cooking pots. Bang, bong, boom! Music doesn’t need fancy things.',
  'In the 1930s and 1940s, people noticed something. When a piece of metal got a dent, the dent made a different note, and a bigger dent made a lower note! Ping! Pong! Young musicians wondered, could you play a whole song on metal?',
  'Pan makers took big, empty oil drums. They sank the top down into a bowl shape and hammered out lots of little bumps, each one a different note. Musicians like Winston “Spree” Simon and Ellie Mannette helped invent and improve it. They called it a steelpan, or just pan!',
  'Pan makers who get the notes just right are called tuners. They listen very carefully and tap each note with a small hammer, again and again, a bit higher, a bit lower, until it sounds perfect. Some tuners spend their whole lives learning how.',
  'You play a steelpan with two sticks with soft rubber tips. Ping, pong, plink! It sounds like bells, raindrops and sunshine all at once. Good players move their sticks so fast, they blur, and they can play anything, from calypso to classical music!',
  'Steelpans come in families, like people. Small tenor pans play high, tinkly tunes. Middle pans play the in-between parts. Big bass pans play low, deep notes. One bass player might play six whole drums, spinning between them like a dancer!',
  'Lots of pans together make a steel band, or steel orchestra. Some have more than a hundred players! At Carnival, steel bands play in a giant contest called Panorama, and the whole crowd dances and sings along.',
  'Old oil drums became Trinidad and Tobago’s national instrument, played in schools and concert halls all over the world. Something different became something special. Maybe my tusk is special too. Goodnight, {name}!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Splash! Hi, {name}. I’m Nori the narwhal. I have a long, swirly tusk, so I look different from other whales. Sometimes other fish stare, and that makes me want to hide behind a rock. Today, let’s swim far south, out of my icy Arctic home, to some sunny islands and meet an instrument that started out different too!',
  'Trinidad and Tobago are two islands in the warm Caribbean Sea, just off the coast of South America. Every year, they have a huge party called Carnival, with sparkly costumes, feathers, dancing in the streets and music everywhere you turn. Families and friends plan their costumes all year!',
  'Long ago, people there made music with whatever they had. They thumped long bamboo tubes on the ground, called tamboo bamboo, and banged biscuit tins, paint cans, dustbin lids and cooking pots. Bang, bong, boom! Music doesn’t need fancy things, only people who want to play.',
  'In the 1930s and 1940s, people noticed something. When a piece of metal got a dent, the dent made a different note, and a bigger dent made a lower note! Ping! Pong! Young musicians wondered, could you play a whole melody on metal, not just a beat?',
  'Pan makers took big, empty oil drums, the kind used for ships and factories. They sank the top down into a bowl shape and hammered out lots of little bumps, each one a different note. Musicians like Winston “Spree” Simon and Ellie Mannette helped invent and improve it. They called it a steelpan, or just pan!',
  'Pan makers who get the notes just right are called tuners. They listen very carefully and tap each note with a small hammer, again and again, a bit higher, a bit lower, until it sounds perfect. Some tuners spend their whole lives learning how, and they can hear the tiniest wobble in a note.',
  'You play a steelpan with two sticks with soft rubber tips. Ping, pong, plink! It sounds like bells, raindrops and sunshine all at once. Good players move their sticks so fast, they blur, and they can play anything, from calypso and soca to classical music!',
  'Steelpans come in families, like people. Small tenor pans play high, tinkly tunes. Middle pans, like the double seconds and guitar pans, play the in-between parts. Big bass pans play low, deep notes. One bass player might play six whole drums, spinning between them like a dancer!',
  'Lots of pans together make a steel band, or steel orchestra. Some have more than a hundred players! At Carnival, steel bands play in a giant contest called Panorama, practising for months, and the whole crowd dances and sings along.',
  'Old oil drums became Trinidad and Tobago’s national instrument, played in schools and concert halls all over the world. Something different, made from things people threw away, became something special. Maybe my tusk is special too. Goodnight, {name}!',
];

export default {
  id: 'the-steelpan-of-trinidad',
  title: 'The Steelpan of Trinidad',
  mood: 'daytime',
  genre: 'learnMusic',
  blurb:
    'Nori the narwhal feels shy about looking different, so she and {name} swim to Trinidad and Tobago to meet an instrument that started out different too: music from bamboo and biscuit tins, dents that make notes, old oil drums hammered into steelpans, and steel bands of a hundred players at Carnival.',
  lesson:
    'True facts: Trinidad and Tobago are Caribbean islands famous for Carnival; people made music from bamboo tubes (tamboo bamboo), biscuit tins and pots; in the 1930s and 1940s they found that dents in metal made different notes; pan makers turned empty oil drums into steelpans by sinking the top into a bowl and tuning each dent to a note, with pioneers such as Winston “Spree” Simon and Ellie Mannette; tuners adjust notes with small hammers; pans are played with rubber-tipped sticks; tenor pans play high notes and bass players may use six drums; steel bands can have over a hundred players and compete at Panorama; the steelpan is the national instrument of Trinidad and Tobago. Also: being different can be special.',
  artStyle:
    'Sunny, shimmering Caribbean music picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, ending at a warm sunset), with a carnival-island palette: turquoise sea, palm green, steel silver, hibiscus pink and sunshine yellow, with a little wave-and-note border. Nori is a pale blue-grey narwhal with a long, swirly tusk and shy, kind eyes, swimming in the sea beside the shore. People are shown with warmth and dignity, smiling and making music together. The pages show Nori shy behind a rock, the two islands and a Carnival parade, kids thumping bamboo and banging biscuit tins, a dented tin going ping, an oil drum being hammered into a bowl, a tuner listening closely with a little hammer, a gleaming steelpan with rubber-tipped sticks, a family of small and big pans, a huge steel band at Panorama, and Nori smiling at sunset.',
  scenes: [
    'Nori the narwhal peeking out shyly from behind a rock in the sea, her swirly tusk shining; the child waving from a little boat.',
    'Two green islands in a turquoise sea, and a colourful Carnival parade with feathers and costumes on the shore.',
    'Children long ago making music with bamboo tubes thumped on the ground, biscuit tins and pots.',
    'A dented biscuit tin making a bright PING, little music notes popping out of each dent.',
    'A pan maker hammering the top of a big empty oil drum into a shiny bowl shape with little bumps.',
    'A tuner listening very closely, tapping one note with a small hammer, eyes closed.',
    'A gleaming steelpan with two rubber-tipped sticks, notes floating up like raindrops and sunshine.',
    'A family of steelpans: a small tenor pan and a bass player surrounded by six big drums.',
    'A huge steel band playing on a stage at Panorama, a crowd dancing and singing along.',
    'Nori smiling at sunset in the sea, tusk held high, while the child plays a little steelpan on the beach.',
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
      ask: 'What should {name} make music on first: long bamboo tubes, or an old biscuit tin?',
      options: [
        {
          icon: '🎋',
          label: 'Bamboo tubes',
          line: '{name} thumps the bamboo. Bong! Then taps a dented tin nearby. Ping! A brand-new note!',
        },
        {
          icon: '🥫',
          label: 'Biscuit tin',
          line: '{name} bangs the biscuit tin. Bang! Then taps a little dent. Ping! A brand-new note!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Which pan should {name} play in the steel band: a high, tinkly tenor pan, or the big, deep bass pans?',
      options: [
        {
          icon: '🔔',
          label: 'Tenor pan',
          line: '{name} plays the high, tinkly tenor pan. Plink, plink! Now the whole band joins in.',
        },
        {
          icon: '🛢️',
          label: 'Bass pans',
          line: '{name} spins between the big bass pans. Boom, bong! Now the whole band joins in.',
        },
      ],
    },
  ],
  voice: 'tender-lyrical',
  touches: ['oops-to-wow', 'dance-break', 'you-can-be'],
} satisfies StarterStory;
