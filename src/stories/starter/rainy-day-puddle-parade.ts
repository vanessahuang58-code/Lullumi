import type { PageTexts, StarterStory } from './types';

/** Ages 4-5 at the hardest level and ages 6-7 at the easiest share these words. */
const fourToFiveChallenging: PageTexts = [
  'It’s raining. It rained all morning, and now it’s raining all afternoon. {name}, Lumi the fox and Dream the bunny press their noses to the window. “No park today,” sighs {name}.',
  'Then, tap, tap! A raindrop with a tiny smiling face knocks on the glass. “Haven’t you heard?” it says. “Today is the Puddle Parade! Get your boots on!”',
  'Outside, every puddle is busy. Frogs drum on lily pads. Ducks in tiny yellow raincoats march in a line. Snails carry little flags on their shells. Everyone is getting ready for the parade!',
  'And every time someone jumps in a puddle, it plays a note! Tiny puddles go plink. Middle puddles go plonk. Big puddles go BOOM-SPLOSH! {name} jumps from puddle to puddle and plays a whole song.',
  'The parade grows and grows. Worms wiggle-dance. A hedgehog twirls a tiny umbrella. Even the mail carrier joins in. Splash, splash, splash, all the way down the street, and the music gets louder and louder!',
  'Then they reach the Big Puddle. It’s as wide as the road and as deep as a bathtub. The parade stops. The frogs can swim, but the snails and the hedgehog can’t. And the sun is starting to peek out!',
  'Then {name} notices something. Dream’s umbrella has blown upside down, and it’s floating on the puddle, bobbing like a little boat. “Look!” says {name}. “Umbrellas can be boats!”',
  'So everyone flips their umbrellas upside down. The snails climb in. The hedgehog climbs in. The frogs push from behind. And a whole fleet of umbrella boats sails across the Big Puddle, singing!',
  'On the other side, the sun bursts out, and a giant rainbow stretches right over the street. It’s the grand finale! Everyone in the parade takes a big, splashy bow.',
  'One by one, the puddles dry up. Plink, plonk, goodbye! Back home, {name} pulls off a boot, and out hops a little frog, sitting in a tiny puddle, still drumming. “Same time next rainy day?”',
];

/** Ages 6-7 at the middle level and ages 8-9 at the easiest share these words. */
const sixToSevenHarder: PageTexts = [
  'It’s raining. It rained all morning, and now it’s raining all afternoon too. {name}, Lumi the fox and Dream the bunny press their noses to the window. “No park today,” sighs {name}, drawing a sad face in the fog.',
  'Then, tap, tap! A raindrop with a tiny smiling face knocks on the glass. “Haven’t you heard?” it says. “Today is the Puddle Parade! Quick, get your boots on!”',
  'Outside, every puddle is busy. Frogs drum on lily pads. Ducks in tiny yellow raincoats march in a wobbly line. Snails carry little flags on their shells. Everyone is getting ready for the parade!',
  'And every time someone jumps in a puddle, it plays a note! Tiny puddles go plink. Middle puddles go plonk. Big puddles go BOOM-SPLOSH! {name} jumps from puddle to puddle and plays a whole song.',
  'The parade grows and grows. Worms wiggle-dance. A hedgehog twirls a tiny umbrella. Even the mail carrier joins in. Splash, splash, splash, all the way down the street, and the music gets louder and louder!',
  'Then they reach the Big Puddle. It’s as wide as the road and as deep as a bathtub. The parade stops. The frogs can swim, but the snails and the hedgehog can’t. And the sun is starting to peek out!',
  'Then {name} notices something. Dream’s umbrella has blown upside down, and it’s floating on the puddle, bobbing like a little boat. “Look!” says {name}. “Umbrellas can be boats!”',
  'So everyone flips their umbrellas upside down. The snails climb in. The hedgehog climbs in. The frogs push from behind. And a whole fleet of umbrella boats sails across the Big Puddle, singing!',
  'On the other side, the sun bursts out, and a giant rainbow stretches right over the street. It’s the grand finale! Everyone in the parade takes a big, splashy bow, and the ducks quack hooray.',
  'One by one, the puddles dry up. Plink, plonk, goodbye! Back home, {name} pulls off a boot, and out hops a little frog, sitting in a tiny puddle, still drumming. “Same time next rainy day?” it asks.',
];

/** Ages 6-7 at the hardest level and ages 8-9 at the middle level share these words. */
const sixToSevenChallenging: PageTexts = [
  'It’s raining. It rained all morning, and now it’s raining all afternoon too, pitter-patter on the roof. {name}, Lumi the fox and Dream the bunny press their noses to the window. “No park today,” sighs {name}, drawing a sad face in the fog on the glass.',
  'Then, tap, tap, tap! A fat raindrop with a tiny smiling face knocks on the window. “Haven’t you heard?” it says in a drippy voice. “Today is the Puddle Parade! Quick, get your boots on, or you’ll miss it!”',
  'Outside, every single puddle is busy. Frogs drum on lily pads. Ducks in tiny yellow raincoats march in a wobbly line. Snails carry little flags on their shells, very slowly. Everyone is getting ready for the parade!',
  'And every time someone jumps in a puddle, it plays a musical note! Tiny puddles go plink. Middle-sized puddles go plonk. Big puddles go BOOM-SPLOSH! {name} jumps from puddle to puddle and plays a whole song, splish-splash.',
  'The parade grows and grows. Worms wiggle-dance in a row. A hedgehog twirls a tiny polka-dot umbrella. Even the mail carrier puts down the letters and joins in. Splash, splash, splash, all the way down the street, and the music gets louder and louder!',
  'Then they reach the Big Puddle. It’s as wide as the whole road and as deep as a bathtub. The parade stops. The frogs and ducks can swim, but the snails and the hedgehog can’t. And the sun is starting to peek out, which means the puddles won’t last!',
  'Then {name} notices something. Dream’s umbrella has blown upside down in the wind, and it’s floating on the puddle, bobbing gently like a little boat. “Look!” says {name}. “Umbrellas aren’t just umbrellas. They can be boats!”',
  'So everyone flips their umbrellas upside down. The snails climb in. The hedgehog climbs in. The frogs push from behind, kicking their long legs. And a whole fleet of colorful umbrella boats sails across the Big Puddle, singing!',
  'On the other side, the sun bursts out from behind the clouds, and a giant rainbow stretches right over the street. It’s the grand finale! Everyone in the parade takes a big, splashy bow, and the ducks quack hooray.',
  'One by one, the puddles dry up in the sunshine. Plink, plonk, goodbye! Back home, {name} pulls off a soggy boot, and out hops a little frog, sitting in a tiny puddle, still drumming. “Same time next rainy day?” it asks.',
];

export default {
  id: 'rainy-day-puddle-parade',
  title: 'The Rainy Day Puddle Parade',
  mood: 'daytime',
  genre: 'seasons',
  blurb:
    'It’s raining all day, and you can’t go to the park. Then a raindrop taps on the window with news: today is the Puddle Parade, where every puddle you jump in plays music!',
  lesson:
    'A rainy day can be full of fun if you look at it a new way, and so can an upside-down umbrella.',
  artStyle:
    'Splashy, joyful spring-rain picture-book art with wet watercolor, glossy puddle reflections and playful scale: a rainy window with a smiling raindrop, a street full of puddles, frogs drumming on lily pads, ducks in tiny yellow raincoats marching, snails with little flags, dancing worms, a hedgehog with a polka-dot umbrella, musical notes splashing up from puddles, a huge bathtub-deep puddle crossed by a fleet of upside-down umbrella boats, a giant rainbow over the street, a little frog in a rain boot. Rainy greys and blues brightened by yellows, reds and rainbow colors. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Cheerful, musical and silly.',
  scenes: [
    'A rainy window: the child, Lumi the orange fox and Dream the white bunny pressing their noses to the glass.',
    'A raindrop with a tiny smiling face knocking on the window.',
    'A street full of puddles: frogs drumming on lily pads, ducks in yellow raincoats, snails with little flags.',
    'The child jumping in puddles, each splash sending up musical notes.',
    'The parade growing down the street: dancing worms, a hedgehog with an umbrella, the mail carrier joining in.',
    'A huge bathtub-deep puddle across the road; the parade stopped; the sun starting to peek out.',
    'The child pointing at Dream’s upside-down umbrella floating like a boat.',
    'A fleet of upside-down umbrella boats carrying snails and a hedgehog, frogs pushing behind.',
    'A giant rainbow over the street; the whole parade taking a splashy bow.',
    'Back home: the child pulling off a boot as a little frog hops out of a tiny puddle inside.',
  ],
  text: {
    '2-3': {
      simple: [
        'Rain, rain.',
        'Tap, tap! Hello!',
        'Frogs! Ducks!',
        'Plink! Plonk!',
        'Splash, splash!',
        'A big puddle!',
        'A boat!',
        'Sail away!',
        'A rainbow!',
        'A frog, {name}!',
      ],
      harder: [
        'It’s raining all day.',
        'A raindrop says, “Come out!”',
        'It’s the Puddle Parade!',
        'Puddles play music! Plink!',
        'The parade grows and grows.',
        'Oh! A giant puddle!',
        '{name} sees an umbrella boat!',
        'They sail across. Hooray!',
        'A big rainbow!',
        'A frog in {name}’s boot!',
      ],
      challenging: [
        'Rain, rain, all day. No park today.',
        'A raindrop knocks. “It’s the Puddle Parade!”',
        'Frogs drum and ducks march in raincoats!',
        'Puddles play music! Plink, plonk, BOOM!',
        'Splash! The parade goes down the street.',
        'A giant puddle! The snails can’t swim!',
        '{name} sees an umbrella floating like a boat!',
        'Umbrella boats sail across the puddle!',
        'The sun comes out. A big rainbow!',
        'A little frog hops out of {name}’s boot!',
      ],
    },
    '4-5': {
      simple: [
        'It has rained all day long. {name}, Lumi and Dream look out the window. “We can’t go to the park,” says {name}.',
        'Tap, tap! A raindrop with a tiny face is at the window. “Come out!” it says. “It’s the Puddle Parade! Get your boots!”',
        'Outside, there’s a parade in the rain! Frogs play drums. Ducks march in yellow raincoats.',
        'The puddles play music when you jump in them! Little puddles go plink. Big puddles go BOOM-SPLOSH!',
        'The parade goes down the street. More animals come, even snails and a hedgehog! It gets louder!',
        'Then they come to a giant puddle. It’s very deep! The snails and the hedgehog can’t swim. How will they get across?',
        '{name} sees Dream’s umbrella. It’s upside down in the water, and it’s floating like a boat!',
        'So they all turn their umbrellas upside down. The snails and the hedgehog get in, and the frogs push. They sail across!',
        'The rain stops, and the sun comes out. Look! There’s a big rainbow!',
        '{name} goes home and takes off one boot. A little frog hops out! It wants to come back next time it rains.',
      ],
      harder: [
        'It rains all morning and all afternoon. {name}, Lumi and Dream look out the window. “No park today.”',
        'Tap, tap! A raindrop with a tiny face knocks on the glass. “Today is the Puddle Parade! Get your boots!”',
        'Outside, frogs drum on lily pads, ducks march in yellow raincoats, and snails carry little flags!',
        'Every puddle plays a note! Tiny ones go plink, middle ones plonk, and big ones BOOM-SPLOSH! {name} plays a song.',
        'The parade grows. Worms dance, a hedgehog twirls an umbrella, and the mail carrier joins in!',
        'Then they reach the Big Puddle, as deep as a bathtub. The snails and hedgehog can’t swim. And the sun is coming!',
        '{name} notices Dream’s umbrella. The wind blew it upside down, and now it’s floating like a boat. “Umbrellas can be boats!”',
        'Everyone flips their umbrellas. The snails and hedgehog climb in, the frogs push, and they sail across!',
        'The sun bursts out, and a giant rainbow stretches over the street. Everyone takes a splashy bow, and the whole street claps!',
        'The puddles dry up. At home, a little frog hops out of {name}’s boot. “Same time next rainy day?”',
      ],
      challenging: fourToFiveChallenging,
    },
    '6-7': {
      simple: fourToFiveChallenging,
      harder: sixToSevenHarder,
      challenging: sixToSevenChallenging,
    },
    '8-9': {
      simple: sixToSevenHarder,
      harder: sixToSevenChallenging,
      challenging: [
        'It’s raining. It rained all morning, and now it’s raining all afternoon too, pitter-patter, pitter-patter on the roof. {name}, Lumi the fox and Dream the bunny press their noses to the window until they’re squashed flat. “No park today,” sighs {name}, drawing a sad face in the fog on the glass.',
        'Then, tap, tap, tap! A fat raindrop with a tiny smiling face knocks on the window from the outside. “Haven’t you heard?” it says in a drippy, bubbly voice. “Today is the Puddle Parade! Quick, get your boots on, or you’ll miss the whole thing!”',
        'Outside, every single puddle is busy, busy, busy. Frogs drum on lily pads. Ducks in tiny yellow raincoats march in a wobbly line, quacking in time. Snails carry little flags on their shells, very slowly but very proudly. Everyone is getting ready for the parade!',
        'And every time someone jumps in a puddle, it plays a musical note! Tiny puddles go plink. Middle-sized puddles go plonk. Big puddles go BOOM-SPLOSH! {name} jumps from puddle to puddle, carefully choosing each one, and plays a whole song, splish-splash.',
        'The parade grows and grows, like a snowball rolling downhill. Worms wiggle-dance in a row. A hedgehog twirls a tiny polka-dot umbrella. Even the mail carrier puts down the letters and joins in. Splash, splash, splash, all the way down the street, and the music gets louder and louder!',
        'Then they reach the Big Puddle. It’s as wide as the whole road and as deep as a bathtub, with ripples all over it. The parade stops. The frogs and ducks can swim, but the snails and the hedgehog certainly can’t. And the sun is starting to peek out, which means the puddles won’t last much longer!',
        'Then {name} notices something small. Dream’s umbrella has blown upside down in the wind, and it’s floating on the puddle, bobbing gently like a little boat, with a leaf riding inside. “Look!” says {name}. “Umbrellas aren’t just umbrellas. They can be boats!”',
        'So everyone flips their umbrellas upside down. The snails climb in, one by one. The hedgehog climbs in, holding on tight. The frogs push from behind, kicking their long legs. And a whole fleet of colorful umbrella boats sails across the Big Puddle, everyone singing at the top of their voices!',
        'On the other side, the sun bursts out from behind the clouds, warm and golden, and a giant rainbow stretches right over the street from one end to the other. It’s the grand finale! Everyone in the parade takes a big, splashy bow, and the ducks quack hooray.',
        'One by one, the puddles dry up in the sunshine. Plink, plonk, goodbye! Back home, {name} pulls off a soggy boot, and out hops a little frog, sitting in a tiny leftover puddle, still drumming away happily. “Same time next rainy day?” it asks.',
      ],
    },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'What should {name} wear to the Puddle Parade: a sunny yellow raincoat, or a raincoat that looks like a frog?',
      options: [
        {
          icon: '🧥',
          label: 'A yellow raincoat',
          line: '{name} wears a sunny yellow raincoat. The ducks think {name} must be a very tall duck.',
        },
        {
          icon: '🐸',
          label: 'A frog raincoat',
          line: '{name} wears a green frog raincoat with googly eyes on the hood. The frogs croak hello.',
        },
      ],
    },
    {
      afterPage: 4,
      ask: 'Which puddle should {name} jump in next: the tiny plink puddle, or the great big BOOM puddle?',
      options: [
        {
          icon: '💧',
          label: 'The tiny puddle',
          line: '{name} hops in the tiny puddle. Plink! A single perfect note, like a bell.',
        },
        {
          icon: '💥',
          label: 'The BOOM puddle',
          line: '{name} leaps into the biggest puddle. BOOM-SPLOSH! Everyone gets splashed, and everyone cheers.',
        },
      ],
    },
  ],
} satisfies StarterStory;
