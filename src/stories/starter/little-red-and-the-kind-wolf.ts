import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Little Red! A basket!',
  'Into the glowing woods.',
  'Rustle! A big wolf!',
  'Behind a tree! Peek!',
  'Oh! He has the scarf!',
  'Grandma’s house. Hmm…',
  'Big ears! Big eyes!',
  'Big teeth… to SMILE!',
  'Grandma! Hello!',
  '“Sorry,” says Red.',
  'Tea party! Yum!',
  'Wilder walks {name} home.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This girl is called Little Red, because she always wears a red cape. Her grandma is sick. So Red, {name} and Lumi pack a basket of food for her.',
  '“Stay on the path,” says Red’s mother. Off they go into the woods. The trees here glow blue, like little lights.',
  'Rustle, rustle! Two big yellow eyes look out at them. It’s a big gray wolf! Red is scared. They walk faster.',
  'The wolf follows them. When they look back, he hides behind a tree. Then he hides behind a tiny flower! They can still see him.',
  'Red drops her scarf by the river. The wolf picks it up in his big teeth. Gulp!',
  'They hurry to Grandma’s house. Someone is in Grandma’s bed, wearing Grandma’s nightcap. That’s a hat for sleeping. Is it Grandma?',
  '“Grandma, what big ears you have!” says Red. “They help me hear you!” says a deep voice. “And what big TEETH you have!”',
  '“They help me SMILE!” It’s the wolf! He has a big, silly grin. “Hi! I’m Wilder!”',
  'Then Grandma comes in from the garden. “You met Wilder! He helped me all week while I was sick.”',
  'Wilder gives Red her scarf. “I just wanted to give it back,” he says. “But everyone runs from me.” “I’m sorry,” says Red. “I saw your big teeth, and I was scared. But you’re kind!”',
  'They all eat soup and honey cake together. Grandma feels better. Wilder laughs the loudest!',
  'Now Wilder walks them home through the woods every night, and nobody runs away. Goodnight!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Little Red always wears her red cape. Today Grandma has a cold, so Red, {name} and Lumi pack a basket with soup, honey cake and star-mint tea.',
  '“Stay on the path,” says Red’s mother. So off they go along the path into the Starwood, where the trees glow soft and blue.',
  'Rustle, rustle! Two big yellow eyes peek out of the bushes. It’s a big gray wolf! Red squeaks, and they all walk a little faster.',
  'The wolf follows them. When they turn around, he hides behind a tree. Then behind a rock. Then behind a tiny, skinny flower. They can still see him.',
  'At the river, Red’s scarf slips off and falls on the grass. The wolf trots over and picks it up in his big, pointy teeth. Gulp!',
  'They hurry all the way to Grandma’s cottage. The door is open. Someone is lying in Grandma’s bed, wearing Grandma’s frilly nightcap…',
  '“Grandma, what big ears you have!” “All the better to hear you with,” says a deep voice. “What big eyes!” “All the better to see you with.” “And what BIG TEETH!”',
  '“All the better… to SMILE with!” The blanket falls back. It’s the wolf, with a big, goofy grin. “Hello! I’m Wilder! I was keeping Grandma’s bed warm.”',
  'Then Grandma comes in from the garden with a basket of herbs. “Oh, you’ve met Wilder! He has chopped my wood and made my soup all week while I was sick.”',
  'Wilder holds out Red’s scarf. “You dropped this. I tried to give it back, but everyone always runs away from me.” “I’m sorry,” says Red. “I was scared of your teeth, but you are kind.”',
  'They all have a cozy tea party with soup, honey cake and star-mint tea. Grandma feels better already, and Wilder laughs the loudest of all.',
  'Now Wilder walks Red, {name} and Lumi home through the Starwood every evening. And nobody runs away from him anymore. Goodnight, Wilder.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Little Red always wears her favorite red cape with a hood. Today her grandma has a cold, so Red, {name} and Lumi pack a basket with warm soup, honey cake and a jar of star-mint tea.',
  '“Stay on the path, and go straight to Grandma’s,” says Red’s mother. So off they go along the winding path into the Starwood, where the trees glow soft and blue even in the daytime.',
  'Rustle, rustle! Two big yellow eyes peek out of the bushes. It’s a big gray wolf with a bushy tail! Red squeaks, and they all walk a little faster, holding hands.',
  'The wolf follows them. When they turn around, he hides behind a tree. Then behind a rock. Then behind a tiny, skinny flower that doesn’t hide him at all. They can still see his tail.',
  'At the river, Red’s scarf slips off and flutters down onto the grass. The wolf trots over and picks it up very carefully in his big, pointy teeth. Gulp!',
  'They hurry all the way to Grandma’s cottage. The door is open. Inside, someone is lying in Grandma’s bed with the blanket pulled up high, wearing Grandma’s frilly nightcap…',
  '“Grandma, what big ears you have!” “All the better to hear you with,” says a deep voice. “What big eyes you have!” “All the better to see you with.” “And what BIG TEETH you have!”',
  '“All the better… to SMILE with!” The blanket falls back. It’s the wolf, with a big, goofy grin. “Hello! I’m Wilder! Grandma asked me to keep her bed warm. My ears get cold, so I borrowed her cap.”',
  'Then Grandma comes in from the garden with a basket of herbs. “Oh, you’ve met Wilder! He has chopped my firewood and made my soup every single day this week while I was sick.”',
  'Wilder holds out Red’s scarf. “You dropped this. I tried to give it back, but everyone always runs away from me.” Red’s cheeks go as red as her cape. “I’m sorry. I was scared of your teeth, but you are very kind.”',
  'They all have a cozy tea party with warm soup, honey cake and star-mint tea. Grandma feels better already, and Wilder laughs the loudest of all, a big, happy, howly laugh.',
  'Now Wilder walks Red, {name} and Lumi home through the glowing Starwood every evening. And nobody in the village runs away from him anymore. Goodnight, Wilder.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Little Red always wears her favorite red cape with a hood. Today her grandma has a sniffly cold, so Red, {name} and Lumi pack a basket with warm soup, honey cake and a jar of star-mint tea.',
  '“Stay on the path, and go straight to Grandma’s,” says Red’s mother. So off they go along the winding path into the Starwood, where the trees glow soft and blue even in the middle of the day.',
  'Rustle, rustle! Two big yellow eyes peek out of the bushes. It’s a big gray wolf with a bushy tail and very big paws! Red squeaks, and they all walk a little faster, holding hands.',
  'The wolf follows them. When they turn around, he hides behind a tree. Then behind a rock. Then behind a tiny, skinny flower that doesn’t hide him at all. They can still see his tail, wagging.',
  'At the river, Red’s scarf slips off her shoulders and flutters down onto the grass. The wolf trots over and picks it up very carefully in his big, pointy teeth. Gulp!',
  'They hurry all the way to Grandma’s cottage. The door is open. Inside, someone is lying in Grandma’s bed with the blanket pulled up high, wearing Grandma’s frilly nightcap and her glasses…',
  '“Grandma, what big ears you have!” “All the better to hear you with,” says a deep voice. “What big eyes you have!” “All the better to see you with.” “And what BIG TEETH you have!”',
  '“All the better… to SMILE with!” The blanket falls back. It’s the wolf, with a big, goofy grin. “Hello! I’m Wilder! Grandma asked me to keep her bed warm. My ears get cold, so I borrowed her cap.”',
  'Then Grandma comes in from the garden with a basket of herbs. “Oh, you’ve met Wilder! He has chopped my firewood and made my soup every single day this week while I was sick in bed.”',
  'Wilder holds out Red’s scarf. “You dropped this. I tried to give it back, but everyone always runs away from me.” Red’s cheeks go as red as her cape. “I’m sorry. I was scared of your teeth, but you are very, very kind.”',
  'They all have a cozy tea party with warm soup, honey cake and star-mint tea. Grandma feels better already, and Wilder laughs the loudest of all, a big, happy, howly laugh that makes the teacups rattle.',
  'Now Wilder walks Red, {name} and Lumi home through the glowing Starwood every evening. And nobody in the village runs away from him anymore. They wave. Goodnight, Wilder.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Little Red always wears her favorite red cape with a hood, which her grandma sewed for her. Today Grandma has a sniffly cold, so Red, {name} and Lumi pack a basket with warm soup, honey cake and a jar of star-mint tea.',
  '“Stay on the path, and go straight to Grandma’s,” says Red’s mother. So off they go along the winding path into the Starwood, where the trees glow soft and blue even in the middle of the day, and the moss sparkles.',
  'Rustle, rustle! Two big yellow eyes peek out of the bushes. It’s a big gray wolf with a bushy tail and very big paws! Red squeaks, and they all walk a little faster, holding hands tightly.',
  'The wolf follows them. When they turn around, he hides behind a tree. Then behind a rock. Then behind a tiny, skinny flower that doesn’t hide him at all. They can still see his tail, wagging happily.',
  'At the river, Red’s scarf slips off her shoulders and flutters down onto the grass without her noticing. The wolf trots over and picks it up very carefully in his big, pointy teeth. Gulp!',
  'They hurry all the way to Grandma’s cottage. The door is open. Inside, someone is lying in Grandma’s bed with the blanket pulled up high, wearing Grandma’s frilly nightcap and her round glasses…',
  '“Grandma, what big ears you have!” “All the better to hear you with,” says a deep voice. “What big eyes you have!” “All the better to see you with.” “And Grandma… what BIG TEETH you have!”',
  '“All the better… to SMILE with!” The blanket falls back. It’s the wolf, with a big, goofy grin. “Hello! I’m Wilder! Grandma asked me to keep her bed warm while she picked herbs. My ears get cold, so I borrowed her cap.”',
  'Then Grandma comes in from the garden with a basket of herbs. “Oh, you’ve met Wilder! He has chopped my firewood, fetched my water and made my soup every single day this week while I was sick in bed.”',
  'Wilder holds out Red’s scarf. “You dropped this by the river. I tried to give it back, but everyone always runs away from me.” Red’s cheeks go as red as her cape. “I’m sorry. I was scared of your teeth, but you are very, very kind.”',
  'They all have a cozy tea party with warm soup, honey cake and star-mint tea. Grandma feels better already, and Wilder laughs the loudest of all, a big, happy, howly laugh that makes the teacups rattle on their saucers.',
  'Now Wilder walks Red, {name} and Lumi home through the glowing Starwood every evening. And nobody in the village runs away from him anymore. They wave, and some of them bring him cake. Goodnight, Wilder.',
];

export default {
  id: 'little-red-and-the-kind-wolf',
  title: 'Little Red and the Kind Wolf',
  mood: 'daytime',
  genre: 'fairytales',
  source: {
    tale: 'Little Red Riding Hood',
    origin: 'Charles Perrault, France, 1697, and the Brothers Grimm, 1812',
  },
  blurb:
    'Little Red, {name} and Lumi carry a basket to Grandma through the glowing Starwood, and a big gray wolf keeps following them. What big teeth he has! But what are they for?',
  lesson: 'Don’t judge someone by how they look; get to know them first.',
  artStyle:
    'Soft painterly storybook art with a gentle galaxy glow: a forest of softly glowing blue trees and sparkling moss called the Starwood, a girl in a bright red hooded cape with a picnic basket, a big friendly gray wolf with a bushy tail and a goofy grin (never scary), a cozy cottage with a frilly nightcap on the wolf, a kind grandma with a basket of herbs, a tea party with soup and honey cake, warm and funny. Lumi is a small orange fox with a softly glowing tail.',
  scenes: [
    'Little Red, the child and Lumi packing a basket with soup, honey cake and tea.',
    'Walking the path into the glowing blue Starwood; Red’s mother waving.',
    'Two big yellow eyes peeking out of a bush.',
    'The wolf trying to hide behind a tiny skinny flower, tail showing.',
    'The wolf carefully picking up Red’s dropped scarf in his teeth.',
    'Someone in Grandma’s bed in a frilly nightcap; the friends peeking in.',
    '“What big ears you have!” The friends at the bedside.',
    'The wolf with a big goofy grin in the nightcap: “Hello! I’m Wilder!”',
    'Grandma coming in with herbs; firewood stacked neatly by the door.',
    'Wilder handing back the scarf; Red saying sorry.',
    'A cozy tea party; Wilder laughing; teacups rattling.',
    'Wilder walking everyone home through the glowing Starwood at dusk; villagers waving.',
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
      ask: 'What get-well treat should {name} add to Grandma’s basket: a bunch of flowers, or a drawing?',
      options: [
        {
          icon: '💐',
          label: 'Flowers',
          line: '{name} picks a bunch of glowing flowers from beside the path. Then something rustles…',
        },
        {
          icon: '🖍️',
          label: 'A drawing',
          line: '{name} tucks in a drawing of Grandma smiling. Then something rustles…',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} say to the wolf in the nightcap: “Hello, Wilder!”, or “Why were you following us?”',
      options: [
        {
          icon: '👋',
          label: 'Hello, Wilder!',
          line: '“Hello, Wilder!” says {name}, a little bit shy. Just then, the back door opens.',
        },
        {
          icon: '❓',
          label: 'Why follow us?',
          line: '“Why were you following us?” asks {name}. Just then, the back door opens.',
        },
      ],
    },
  ],
} satisfies StarterStory;
