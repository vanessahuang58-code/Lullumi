import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Press, pinch, half-moon!',
  'Hello, Songi! Hic!',
  'Too shy to dance.',
  '“Little by little!”',
  'Hic! A bounce!',
  'The big round moon.',
  'Hold hands. Circle!',
  '{name} holds out a hand.',
  'Bounce and wiggle!',
  'Everybody bounce!',
  'A rabbit on the moon!',
  'Goodnight, Songi.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is at Halmoni’s house in Korea. Halmoni means Grandma. Tomorrow is a big holiday, so the family is making little rice cakes. They look like half a moon.',
  'The rice cakes cook in hot steam. Out pops a very small one. This is Songi. Songi is shy. And when Songi feels shy, out come the hiccups. “Hic!”',
  '“Tonight we’ll all dance under the moon!” say the other rice cakes. But Songi hides. “I can’t. I’m too shy. Hic!”',
  '{name} has a friend here too. It’s Dream the bunny. “I get shy too,” says Dream. “So I say this little rhyme. Little by little, a bounce and a wiggle.”',
  'Songi tries to bounce. Nothing. Then, “Hic!” The hiccup makes Songi jump, just a tiny bit! “That was a bounce!” says {name}.',
  'Now it’s night. The moon comes up, and it’s so big and round! Everyone puts on bright, pretty clothes.',
  'They all hold hands and make a big circle. It’s time to dance! But Songi stops. The shy feeling is back.',
  '{name} bends down and says it to Songi softly. “Little by little, a bounce and a wiggle.” Songi takes a big breath. “Hic!”',
  'Songi goes into the circle. A little bounce. A little wiggle. Nobody laughs. They all cheer!',
  'The dance goes faster and faster! Hic! Bounce! Hic! Bounce! The hiccups help Songi jump so high! Songi bounces higher than everyone!',
  '“Look at the moon!” says Dream. “Do you see a rabbit up there? In Korea, people say it’s making rice cakes!”',
  'Now Songi is sleepy. Songi snuggles up in the basket with the other rice cakes. “Hic. Next year, I’ll go first.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s the night before Chuseok, the harvest festival in Korea. At Halmoni’s house, {name}’s whole family makes half-moon rice cakes together.',
  'The rice cakes steam on a bed of pine needles. Out pops the smallest one, shy and white. “Hic!” It hiccups when it’s nervous. It’s Songi.',
  '“Tonight we all dance in a circle under the full moon,” say the other rice cakes. Songi hides under a pine needle. “Hic! I’m too shy.”',
  '{name} and Dream the bunny find Songi. “When I feel shy,” says Dream, “I say a little rhyme. Little by little, a bounce and a wiggle.”',
  'Songi tries. Nothing. Then, “Hic!” The hiccup makes a tiny bounce. “That counts!” says {name}. “Little by little, a bounce and a wiggle!”',
  'The full moon rises over the roofs, the biggest, roundest moon of the year. Everyone wears hanbok, bright and swishy. Dream stares up and bumps into a lantern.',
  'In the yard, everyone holds hands in a big circle and sings. The rice cakes make a circle too. But Songi freezes. The shy feeling is back.',
  '{name} kneels down and says it softly. “Little by little, a bounce and a wiggle.” Songi takes a breath. “Hic!” A tiny bounce.',
  'Songi joins the circle. A little bounce. A little wiggle. Then a slightly bigger bounce. Nobody laughs. Everybody cheers!',
  'The circle spins faster and faster! Everybody bounce! Everybody wiggle! And Songi’s hiccups keep the beat. Hic-bounce! Hic-bounce! Highest of all!',
  'Dream points at the moon. “Look! In Korea they say a rabbit lives up there, making rice cakes. That’s my cousin!” Dream waves.',
  'Songi snuggles into the basket, sleepy and proud. “Hic,” says Songi, very softly. “Next year, I’ll go first.” The big moon smiles down.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s the night before Chuseok, the harvest festival in Korea. At Halmoni’s house, {name}’s whole family sits around a low table, pressing rice dough into little half-moons. Uncle’s look like lumpy potatoes.',
  'The rice cakes steam on a bed of pine needles, and the kitchen smells like a forest. Out pops the smallest one, shy and white. “Hic!” It hiccups whenever it’s nervous. Its name is Songi.',
  '“Tonight we all dance in a circle under the full moon!” cheer the other rice cakes, pink and green and yellow. Songi hides under a pine needle. “Hic! I’m too shy.”',
  '{name} and Dream the bunny find Songi under the needle. “When I feel shy,” says Dream, “I say a little rhyme. Little by little, a bounce and a wiggle. When I feel shy, I try just a little.”',
  'Songi tries. Nothing happens. Then, “Hic!” The hiccup makes a tiny bounce, right off the plate. “That counts!” says {name}. “Little by little, a bounce and a wiggle!”',
  'The full moon rises over the curved roofs, the biggest, roundest moon of the year. Everyone wears hanbok, bright and swishy, and makes a wish. Dream stares up so hard that Dream bumps into a lantern.',
  'In the yard, the grown-ups and children hold hands in a big circle and sing as they turn. On a tray, the rice cakes make a circle too. But Songi freezes. The shy feeling is back.',
  '{name} kneels down by the tray and says it softly. “Little by little, a bounce and a wiggle. When I feel shy, I try just a little.” Songi takes a breath. “Hic!” A tiny bounce.',
  'Songi joins the circle. A little bounce. A little wiggle. Then a slightly bigger bounce. Nobody laughs. Everybody cheers! Even Uncle’s lumpy rice cakes cheer.',
  'The circle spins faster and faster! Everybody bounce! Everybody wiggle! Can you bounce too? And Songi’s hiccups keep the beat. Hic-bounce! Hic-bounce! Songi bounces highest of all!',
  'Dream points at the moon. “Look! In Korea, they say a rabbit lives on the moon, pounding rice to make rice cakes. That’s my cousin!” Dream waves very hard, just in case.',
  'Songi snuggles into the basket of pine needles, sleepy and proud. “Hic,” says Songi, very softly. “Next year, I’ll go first.” And the big round moon smiles down on everyone.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s the night before Chuseok, the harvest festival in Korea, when families gather to give thanks. At Halmoni’s house, {name}’s whole family sits around a low table, pressing rice dough into little half-moons. Uncle’s look like lumpy potatoes.',
  'The rice cakes steam on a bed of pine needles, and the whole kitchen smells like a forest. Out pops the smallest one, shy and white. “Hic!” It hiccups whenever it’s nervous. Its name is Songi.',
  '“Tonight we all dance in a circle under the full moon!” cheer the other rice cakes, pink and green and yellow, filled with honey and sesame. Songi hides under a pine needle. “Hic! I’m too shy.”',
  '{name} and Dream the bunny find Songi under the needle. “When I feel shy,” says Dream, “I say a little rhyme. Little by little, a bounce and a wiggle. When I feel shy, I try just a little.”',
  'Songi tries. Nothing happens. Then, “Hic!” The hiccup makes a tiny bounce, right off the plate and back again. “That counts!” says {name}. “Little by little, a bounce and a wiggle!”',
  'The full moon rises over the curved roofs, the biggest, roundest moon of the whole year. Everyone wears hanbok, bright and swishy, and makes a quiet wish to the moon. Dream stares up so hard that Dream bumps into a lantern.',
  'In the yard, the grown-ups and children hold hands in a big circle and sing as they turn, round and round. On a tray, the rice cakes make a circle too. But Songi freezes. The shy feeling is back, big and wobbly.',
  '{name} kneels down by the tray and says it softly, just for Songi. “Little by little, a bounce and a wiggle. When I feel shy, I try just a little.” Songi takes a breath. “Hic!” A tiny bounce.',
  'Songi joins the circle. A little bounce. A little wiggle. Then a slightly bigger bounce. Nobody laughs. Everybody cheers! Even Uncle’s lumpy rice cakes cheer, and they are very lumpy.',
  'The circle spins faster and faster! Everybody bounce! Everybody wiggle! Can you bounce too? And Songi’s hiccups keep the beat like a little drum. Hic-bounce! Hic-bounce! Songi bounces highest of all!',
  'Dream points at the moon. “Look! In Korea, they say a rabbit lives on the moon, pounding rice to make rice cakes. Do you see the shape? That’s my cousin!” Dream waves very hard, just in case.',
  'Songi snuggles into the basket of pine needles, sleepy and proud. “Hic,” says Songi, very softly. “Little by little. Next year, I’ll go first.” And the big round moon smiles down on everyone.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s the night before Chuseok, the harvest festival in Korea, when families gather to give thanks for the year’s food and remember the grandparents who came before. At Halmoni’s house, {name}’s whole family sits around a low table, pressing rice dough into little half-moons. Uncle’s look like lumpy potatoes.',
  'The rice cakes steam on a bed of pine needles, and the whole kitchen smells like a forest after rain. Out pops the smallest one, shy and white. “Hic!” It hiccups whenever it’s nervous, which is often. Its name is Songi.',
  '“Tonight we all dance in a circle under the full moon!” cheer the other rice cakes, pink and green and yellow, filled with honey, sesame and sweet chestnut. Songi hides under a pine needle. “Hic! I’m too shy. I’ll just watch.”',
  '{name} and Dream the bunny find Songi under the needle. “When I feel shy,” says Dream, “I say a little rhyme to myself. Little by little, a bounce and a wiggle. When I feel shy, I try just a little.”',
  'Songi tries. Nothing happens. Then, “Hic!” The hiccup makes a tiny bounce, right off the plate and back again. “That counts!” says {name}, clapping. “Little by little, a bounce and a wiggle! You did a bounce already!”',
  'The full moon rises over the curved roofs, the biggest, roundest moon of the whole year. Everyone wears hanbok, bright and swishy, and makes a quiet wish to the moon. Dream stares up so hard, looking for something, that Dream bumps right into a lantern.',
  'In the yard, the grown-ups and children hold hands in a big circle and sing as they turn, round and round, the way people have danced at harvest time for hundreds of years. On a tray, the rice cakes make a circle too. But Songi freezes. The shy feeling is back, big and wobbly.',
  '{name} kneels down by the tray and says it softly, just for Songi. “Little by little, a bounce and a wiggle. When I feel shy, I try just a little.” Songi takes a deep breath, all the way to the edges. “Hic!” A tiny bounce.',
  'Songi joins the circle. A little bounce. A little wiggle. Then a slightly bigger bounce. Nobody laughs. Everybody cheers! Even Uncle’s lumpy rice cakes cheer, and they are so lumpy they can barely roll.',
  'The circle spins faster and faster! Everybody bounce! Everybody wiggle! Can you bounce too? And Songi’s hiccups keep the beat like a little drum. Hic-bounce! Hic-bounce! The shy little rice cake bounces highest of all!',
  'Dream points at the moon. “Look! In Korea, they say a rabbit lives on the moon, pounding rice to make rice cakes. Do you see the shape? That’s my cousin!” Dream waves very hard, just in case the cousin is looking.',
  'Songi snuggles into the basket of pine needles, sleepy and proud. “Hic,” says Songi, very softly. “Little by little. Next year, I’ll go first.” And the big round harvest moon smiles down on everyone, lumpy and smooth alike.',
];

export default {
  id: 'rice-cake-who-learned-to-bounce',
  title: 'The Rice Cake Who Learned to Bounce',
  mood: 'daytime',
  genre: 'cultures',
  voice: 'feelings-song',
  touches: ['silly-food', 'dance-break'],
  blurb:
    'At Chuseok, the Korean harvest festival, a shy little half-moon rice cake named Songi is too nervous to join the circle dance under the full moon. {name} and Dream teach it a little rhyme for brave bounces.',
  lesson: 'When you feel shy, you can try just a little, and little by little is enough.',
  artStyle:
    'Soft, rounded gouache and colored-pencil picture-book art with gentle texture and glowing moonlight, cozy and festive, like a family photo album at harvest time. A traditional Korean house with curved tiled roofs, a wooden-floored room with a low table, a bamboo steamer lined with pine needles, paper lanterns in the yard, and a huge round harvest moon. The rice cakes are small half-moons with dot faces, in pastel pink, green, yellow and white; Songi is the smallest, white and round-cheeked, with a little hiccup bubble that pops each time. Uncle’s rice cakes are lumpy and proud. The family wears hanbok in bright silk colors; Halmoni has a grey bun and a warm smile. Dream is a soft white bunny with long ears who keeps looking up at the moon. Palette: moon gold, pine green, silk pink and night indigo. Gentle, warm and celebratory.',
  scenes: [
    'The family at a low table pressing rice dough into half-moons; Uncle’s lumpy ones.',
    'A steamer of rice cakes on pine needles; tiny Songi hiccuping.',
    'The rice cakes cheering; Songi hiding under a pine needle.',
    'Dream the bunny singing the little song to Songi; the child beside them.',
    'Songi bouncing off the plate with a hiccup; the child clapping.',
    'The full moon over curved roofs; everyone in hanbok; Dream bumping a lantern.',
    'A circle of people holding hands in the yard; rice cakes in a circle on a tray; Songi frozen.',
    'The child kneeling by the tray, singing softly to Songi.',
    'Songi joining the rice-cake circle with a little bounce.',
    'Everyone bouncing and wiggling; Songi bouncing highest.',
    'Dream pointing at the moon, where a rabbit shape is pounding rice.',
    'Songi asleep in a basket of pine needles under the big moon.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'How should {name} help Songi practice first: a tiny bounce or a tiny wiggle?',
      options: [
        {
          icon: '⬆️',
          label: 'A tiny bounce',
          line: '“Let’s try a tiny bounce,” says {name}.',
        },
        {
          icon: '〰️',
          label: 'A tiny wiggle',
          line: '“Let’s try a tiny wiggle,” says {name}.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} help Songi join the dance?',
      options: [
        {
          icon: '🤝',
          label: 'Hold out a hand',
          line: '{name} holds out a finger for Songi to hold.',
        },
        {
          icon: '🐰',
          label: 'Bounce together',
          line: '{name} and Dream bounce right beside Songi.',
        },
      ],
    },
  ],
} satisfies StarterStory;
