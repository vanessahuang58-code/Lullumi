import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Where is Pomelo?',
  'FWOOMP! Big tail!',
  'Red flowers? Nope!',
  'Blue table? Nope!',
  'A curly tail! Gone!',
  'In the hedge? Nope!',
  'Two eyes, two ways!',
  'Zap! A tongue!',
  '{name}: “Tail down, please?”',
  'On the cake! Pink!',
  '“Hello, Pomelo.”',
  'Case closed! FWOOMP.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'There is a mystery at the garden party. Pomelo the chameleon was here, and now nobody can find him!',
  'Mrs. Fanshawe the peacock is giving the party. When she talks, her big tail opens up. FWOOMP! “Please find him, Detective {name}!”',
  'A chameleon is a small lizard who sits very still. So he is hard to find! {name} looks in the red flowers. Nope!',
  'Is he on the blue table? Nope! That is just a blue teapot. FWOOMP goes the big tail.',
  'Look! There is a curly tail on a green leaf! That is clue one. {name} looks again. Now it is gone!',
  '“He turned green to hide in the hedge!” says a guest. No. A chameleon’s color shows how he feels.',
  'Clue two! By the lemonade, two eyes peek out. One looks up and one looks down! Chameleons can do that.',
  'Clue three! Zap! A long, long tongue shoots out and grabs a fly. It came from near the cake!',
  '{name} wants to look at the cake. But the peacock’s big tail is in the way. “Could you put your tail down, please?”',
  'The tail goes down. And there is Pomelo, on top of the strawberry cake! He is as pink as the frosting.',
  '“There were so many people,” says Pomelo. “I felt shy, so I hid.” So everyone says a soft, quiet hello.',
  'The mystery is solved! Mrs. Fanshawe is so happy that her tail opens again. FWOOMP! Oops, it bumps the cake.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Case file: the garden party on Quincefield Lane has a problem. The guest of honor, Pomelo the chameleon, has vanished!',
  'Mrs. Fanshawe the peacock is the host. Every time she talks, she fans out her enormous tail. FWOOMP! “Find him, Detective {name}!”',
  'First stop: the red flowers. Look closely. Can you spot a chameleon? Nope! Just a ladybug, having her own little party.',
  'Next stop: the blue table. Look closely. Can you spot him? Nope! Just a blue teapot. FWOOMP goes Mrs. Fanshawe. “Hurry!”',
  'Clue number one: a curly tail, wrapped around a green leaf! True fact: chameleons curl their tails to hold on. Look again. Gone!',
  '“He turned green to hide in the hedge!” says a guest. Wrong guess! True fact: chameleons change color for their feelings, and to warm up or cool down.',
  'Clue number two: on the lemonade jug, two eyes, looking two different ways! True fact: a chameleon can move each eye on its own.',
  'Clue number three: zap! A long, sticky tongue shoots out and catches a fly, right over by the party cake!',
  'But Mrs. Fanshawe’s big tail is fanned out right in front of the cake. {name} asks, very kindly, “Could you fold your beautiful tail, please?”',
  'FWIP. The tail folds. And there, on top of the strawberry cake, sits Pomelo the chameleon, as pink as the frosting and twice as happy!',
  '“So many guests,” says Pomelo. “I got shy and went all brown. But the cake is quiet, and pink makes me happy.” Everyone says a soft hello.',
  'Case closed! Mrs. Fanshawe is so pleased that she fans out her tail. FWOOMP! And knocks the cake. Pomelo turns a surprised shade of orange.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Case file: the garden party at number nine Quincefield Lane has a big problem. The guest of honor, Pomelo the chameleon, has vanished, right before the cake!',
  'Mrs. Fanshawe the peacock is the host. Every time she talks, she fans out her enormous, shimmery tail. FWOOMP! “Find him, Detective {name}! And you too, the one holding this book!”',
  'First stop: the red flowers by the fence. Look closely. Can you spot a chameleon? Nope! Just a ladybug in a tiny hat, having her own little party.',
  'Next stop: the blue table with the sandwiches. Look closely. Can you spot him? Nope! Just a blue teapot, very still. FWOOMP goes Mrs. Fanshawe. “Hurry, please!”',
  'Clue number one: a curly tail, wrapped around a green leaf! True fact: chameleons curl their tails around branches to hold on, like an extra hand. Look again. Gone!',
  '“He turned green to hide in the hedge!” says a guest. Wrong guess! True fact: chameleons don’t change color to match things. They change to show feelings, and to warm up or cool down.',
  'Clue number two: on the lemonade jug, two eyes, looking two different ways at once! True fact: a chameleon can move each eye on its own. One eye is looking at {name}. The other is looking at the cake.',
  'Clue number three: zap! A long, sticky tongue shoots out faster than a blink and catches a fly, right over by the party cake! Every clue points to the cake.',
  'But Mrs. Fanshawe’s big tail is fanned out right in front of the cake, like a curtain. {name} asks, very kindly, “Could you fold your beautiful tail, please, just for a moment?”',
  'FWIP. The tail folds. And there, on top of the strawberry cake, sits Pomelo the chameleon, as pink as the frosting and twice as happy, with one eye on everybody.',
  '“So many guests,” says Pomelo quietly. “I got shy and went all brown. But the cake is quiet, and pink is my happy color.” So everyone says a soft, small hello.',
  'Case closed! Mrs. Fanshawe is so pleased that she fans out her tail. FWOOMP! And knocks the cake sideways. Pomelo turns a very surprised shade of orange.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Case file: the garden party at number nine Quincefield Lane has a big problem. The guest of honor, Pomelo the chameleon, has vanished, right before the cake, and nobody saw him go!',
  'Mrs. Fanshawe the peacock is the host. Every time she talks, she fans out her enormous, shimmery tail, whether anybody asks her to or not. FWOOMP! “Find him, Detective {name}! And you too, the one holding this book!”',
  'First stop: the red flowers by the fence. Look closely, very closely. Can you spot a chameleon? Nope! Just a ladybug in a tiny paper hat, having her own little party.',
  'Next stop: the blue table with the cucumber sandwiches. Look closely. Can you spot him? Nope! Just a blue teapot, being very still. FWOOMP goes Mrs. Fanshawe. “Hurry, please, the candles!”',
  'Clue number one: a curly tail, wrapped around a green leaf! True fact: chameleons curl their tails around branches to hold on, almost like an extra hand. But look again. Gone!',
  '“He turned green to hide in the hedge!” says a guest in a big hat. Wrong guess! True fact: chameleons don’t change color to match things. They change to show their feelings, and to warm up or cool down.',
  'Clue number two: on the lemonade jug, two eyes, looking two different ways at once! True fact: a chameleon can move each eye on its own. One eye is looking at {name}. The other is looking straight at the cake.',
  'Clue number three: zap! A long, sticky tongue shoots out faster than you can blink and catches a fly, right over by the party cake! Every single clue points to the cake.',
  'But Mrs. Fanshawe’s big tail is fanned out right in front of the cake, like a curtain at a puppet show. {name} asks, very kindly, “Could you fold your beautiful tail, please, just for a moment?”',
  'FWIP. The tail folds. And there, on top of the strawberry cake, between two candles, sits Pomelo the chameleon, as pink as the frosting and twice as happy, with one eye on everybody.',
  '“There were so many guests,” says Pomelo quietly. “I got shy and went all brown and gloomy. But the cake is quiet, and pink is my happy color.” So everyone says a soft, small hello.',
  'Case closed! Mrs. Fanshawe is so pleased that she fans out her tail, without thinking. FWOOMP! And knocks the cake sideways. Pomelo turns a very surprised shade of orange, then laughs.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Case file: the garden party at number nine Quincefield Lane has a big problem. The guest of honor, Pomelo the chameleon, has vanished, right before the cake, and nobody saw him go! Not even the gnome by the pond.',
  'Mrs. Fanshawe the peacock is the host. Every time she talks, she fans out her enormous, shimmery tail, whether anybody asks her to or not. FWOOMP! “Find him, Detective {name}! And you too, yes, you, the one holding this book!”',
  'First stop: the red flowers by the fence. Look closely, very, very closely. Can you spot a chameleon? Nope! Just a ladybug in a tiny paper hat, having her own little party with an aphid.',
  'Next stop: the blue table with the cucumber sandwiches cut into triangles. Look closely. Can you spot him? Nope! Just a blue teapot, being very still. FWOOMP goes Mrs. Fanshawe. “Hurry, please, the candles are melting!”',
  'Clue number one: a curly tail, wrapped around a green leaf! True fact: chameleons curl their tails around branches to hold on, almost like an extra hand. {name} tiptoes closer. But look again. Gone!',
  '“He turned green to hide in the hedge!” says a guest in a very big hat. Wrong guess! True fact: chameleons don’t change color to match things around them. They change to show their feelings, and to warm up or cool down.',
  'Clue number two: on the lemonade jug, two eyes, looking two different ways at once! True fact: a chameleon can move each eye on its own. One eye is looking at {name}. The other one is looking straight at the cake.',
  'Clue number three: zap! A long, sticky tongue shoots out faster than you can blink and catches a buzzing fly, right over by the party cake! Every single clue, all three of them, points to the cake.',
  'But Mrs. Fanshawe’s big tail is fanned out right in front of the cake, like the curtain at a puppet show. {name} asks, very kindly and very politely, “Could you fold your beautiful tail, please, just for a moment?”',
  'FWIP. The tail folds. And there, on top of the strawberry cake, between two candles, sits Pomelo the chameleon, as pink as the frosting and twice as happy, with one eye on {name} and one eye on everybody else.',
  '“There were so many guests,” says Pomelo quietly. “I got shy and went all brown and gloomy. But the cake is quiet up here, and pink is my happy color.” So everyone says a soft, small, chameleon-sized hello.',
  'Case closed! Mrs. Fanshawe is so pleased that she fans out her tail, completely without thinking. FWOOMP! And knocks the cake sideways. Pomelo turns a very surprised shade of orange, and then, for the first time all day, laughs.',
];

export default {
  id: 'case-of-the-vanishing-chameleon',
  title: 'The Case of the Vanishing Chameleon',
  mood: 'daytime',
  genre: 'mysteries',
  voice: 'case-file',
  touches: ['animal-detectives', 'ask-why'],
  blurb:
    'Pomelo the chameleon has vanished from the garden party on Quincefield Lane! Detective {name} searches flowers, tables and hedges, and you can help spot him, if a certain peacock’s tail would just get out of the way.',
  lesson: 'Shy friends sometimes hide, and a soft hello helps them feel brave.',
  artStyle:
    'Busy, joyful seek-and-find picture-book art in crisp ink lines and bright flat colors, every page packed with tiny details to spot: a sunny back garden with a white fence, red tulips, a long blue table with cucumber sandwiches and a blue teapot, a green hedge, a lemonade jug, bunting, a garden gnome by a little pond, and a tall strawberry cake with candles. Pomelo is a small, round-eyed chameleon with a curly tail and swiveling eyes, drawn in whatever color matches his mood (brown when shy, pink when happy, orange when surprised) and cleverly half-hidden on each page. Mrs. Fanshawe is a grand peacock with a huge shimmering tail that keeps fanning open and blocking things. Palette of strawberry pink, leaf green and cornflower blue.',
  scenes: [
    'A busy garden party with an empty seat labeled for Pomelo.',
    'Mrs. Fanshawe fanning her enormous tail. FWOOMP!',
    '{name} searching red tulips; a ladybug in a party hat.',
    'The blue table with a blue teapot and sandwiches.',
    'A curly tail wrapped around a green leaf, almost hidden.',
    'A guest in a big hat pointing at the hedge.',
    'Two chameleon eyes on the lemonade jug, looking two ways.',
    'A long tongue zapping a fly near the cake.',
    'Mrs. Fanshawe’s fanned tail hiding the cake; {name} asking kindly.',
    'Pomelo, bright pink, sitting on top of the strawberry cake.',
    'Everyone leaning in to say a soft hello to Pomelo.',
    'The tail fans again, the cake tips, Pomelo turns orange and laughs.',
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
      ask: 'Where should {name} look first: under the swing or in the birdbath?',
      options: [
        {
          icon: '🛝',
          label: 'Under the swing',
          line: '{name} looks under the swing. Nope! Just one lost sock.',
        },
        {
          icon: '🐦',
          label: 'In the birdbath',
          line: '{name} looks in the birdbath. Nope! Just a rubber duck.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'Should {name} call out loudly for Pomelo, or whisper?',
      options: [
        {
          icon: '📣',
          label: 'Call out loudly',
          line: '“POMELO!” calls {name}. Nothing. Shy friends don’t like shouting.',
        },
        {
          icon: '🤫',
          label: 'Whisper softly',
          line: '“Pomelo?” whispers {name}. Something blinks. Over there!',
        },
      ],
    },
  ],
} satisfies StarterStory;
