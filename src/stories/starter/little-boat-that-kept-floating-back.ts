import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Big moon. River lights.',
  'A little flower boat.',
  'Float away, boat!',
  'Oh! It comes back.',
  'Back again! Ribbit!',
  'Splash, Lumi!',
  'Why, little boat?',
  '{name} sees a fish.',
  'Crumbs for the fish!',
  'Float, float, float.',
  'Thank you, river.',
  'Quack! Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s a special night in Thailand. The moon is full. People put little boats on the river to say thank you for the water.',
  'Ploy and Grandma make a little boat. It has leaves, flowers and a tiny candle. {name} and Lumi help.',
  'They light the candle and put the boat on the river. “Thank you, river,” says Ploy. Float away, little boat!',
  'The boat goes out. But then it turns around and comes back. Bump!',
  'Ploy pushes it again. It comes back again! Now there’s a frog on it! Ribbit!',
  'Lumi goes into the water to push it. Splash! But the boat still comes back.',
  'All the other boats float away. “Doesn’t the river want my boat?” asks Ploy. She is sad.',
  '{name} looks closely. A little fish is eating the boat! When it takes a bite, it pushes the boat back!',
  'The boat is made of bread, and fish love bread! So they drop some crumbs in the water. The fish goes to eat those.',
  'Now the little boat floats away with all the other boats. Their candles twinkle on the river.',
  'They sit and watch. It’s so quiet. “Thank you, river,” whispers Ploy.',
  'Then they walk home. Three ducks follow Lumi. They want some crumbs too! Goodnight, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Tonight is Loy Krathong in Thailand. The moon is full, and everyone goes down to the river with little floating boats.',
  'Ploy and her grandma make a krathong, a little round boat with folded green leaves, flowers and a tiny candle.',
  'At the river, they light the candle. “Thank you, river, for all your water,” says Ploy, and she pushes it gently.',
  'The little boat bobs out onto the water… then turns around and floats right back. Bump!',
  'Ploy pushes it again. Out it goes… and back it comes, with a frog sitting on top! Ribbit!',
  'Lumi wades in to give it a push. Splash! Back it comes again, with the frog and a lily pad.',
  '“Doesn’t the river want my krathong?” whispers Ploy. All the other boats are floating away.',
  'Then {name} notices something small. A little fish is nibbling the edge of the boat and pushing it back!',
  '“Grandma made it out of bread, so fish can eat it,” says Ploy. They sprinkle crumbs, and the fish gobbles those instead.',
  'Now the little boat floats out to join hundreds of others, all twinkling down the river under the moon.',
  'They sit quietly on the bank. “Thank you, river,” whispers Ploy. Everything feels calm and still.',
  'Walking home, three little ducks follow Lumi, hoping for more crumbs. Quack! Goodnight, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Tonight is Loy Krathong, a festival in Thailand. The moon is round and full, and families walk down to the river carrying little boats that float, all glowing with candles.',
  'Ploy and her grandma make a krathong together: a little round boat with green banana leaves folded into points, purple orchids, a candle and a stick of sweet incense.',
  'At the river, they light the candle. “Thank you, river, for all your water,” Ploy says softly. “And please carry away my worries.” She gives the boat a gentle push.',
  'The little krathong bobs out across the dark water… then slowly turns around and floats right back to the bank. Bump!',
  'Ploy pushes it again, a bit harder. Out it goes… and back it comes, with a little green frog sitting on top, like a captain. Ribbit!',
  'Lumi wades into the shallow water to help. Splash! But the boat bobs back once more, now with the frog, a lily pad and a very wet fox.',
  '“Doesn’t the river want my krathong?” whispers Ploy, looking at all the other little lights drifting far away down the river.',
  'Then {name} kneels down and notices something small. A tiny silver fish is nibbling the edge of the boat, and every nibble nudges it back to shore!',
  '“Grandma made the bottom out of bread, so the fish can eat it and the river stays clean,” Ploy remembers. So they sprinkle bread crumbs on the water, and the fish gobbles those instead.',
  'Now the little krathong floats out to join hundreds of others, all twinkling down the river under the big, round moon. Far away, glowing lanterns drift up into the sky.',
  'They sit together quietly on the bank, watching the lights. “Thank you, river,” Ploy whispers again. The water is calm, the moon is bright, and their worries feel very small.',
  'As they walk home, three fluffy ducklings waddle behind Lumi, hoping for more crumbs. Quack, quack, quack! Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Tonight is Loy Krathong, a festival in Thailand on the night of the full moon in November. Families walk down to the rivers and lakes carrying little boats that float, each one glowing with a candle. Music drifts through the warm night air.',
  'Earlier, Ploy and her grandma made a krathong together at the kitchen table: a little round boat with green banana leaves folded into pointy petals all around, purple orchids, a white candle and a stick of sweet-smelling incense.',
  'At the river, Grandma lights the candle. Ploy holds the krathong carefully in both hands. “Thank you, river, for all your water,” she says softly. “And please carry away my worries.” She gives it a gentle push.',
  'The little krathong bobs out across the dark, shining water, its candle flickering… then it slowly turns all the way around and floats right back to the bank. Bump!',
  'Ploy pushes it again, a little harder this time. Out it goes… and back it comes, with a little green frog sitting on top, as proud as a sea captain. Ribbit!',
  'Lumi wades into the shallow water to give it a big push. Splash! But the boat bobs back once more, now carrying the frog, a lily pad and a very wet, very surprised fox.',
  '“Doesn’t the river want my krathong?” whispers Ploy, looking at all the other little lights drifting far away down the river, without hers.',
  'Then {name} kneels right down by the water and notices something small. A tiny silver fish is nibbling the edge of the boat, and with every nibble, it nudges the boat back toward the shore!',
  '“Grandma made the bottom out of bread this year, so the fish can eat it and the river stays clean,” Ploy remembers. So they sprinkle a handful of bread crumbs on the water, and the little fish happily gobbles those instead.',
  'At last, the little krathong floats out to join hundreds of others, all twinkling down the river under the big, round moon. Far away, glowing paper lanterns drift slowly up into the sky.',
  'They sit together quietly on the riverbank, watching the lights float away. “Thank you, river,” Ploy whispers again. The water is calm, the moon is bright, and their worries feel very, very small.',
  'As they walk home, three fluffy ducklings waddle along behind Lumi in a line, hoping for more crumbs. Quack, quack, quack! Ploy giggles sleepily. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Tonight is Loy Krathong, a festival in Thailand held on the night of the full moon, usually in November. Families walk down to the rivers, lakes and canals carrying little boats that float, each one glowing with a candle. Music drifts through the warm night air, and the whole riverbank sparkles.',
  'Earlier, Ploy and her grandma, whom she calls Yai, made a krathong together at the kitchen table. They folded green banana leaves into pointy petals all the way around a round base, then added purple orchids, a white candle and a stick of sweet-smelling incense.',
  'At the river, Yai lights the candle. Ploy holds the krathong carefully in both hands. “Thank you, river, for all your water,” she says softly, the way her family always does. “And please carry away my worries.” She gives it a gentle push.',
  'The little krathong bobs out across the dark, shining water, its candle flickering and its orchids nodding… then it slowly turns all the way around and floats right back to the bank. Bump!',
  'Ploy pushes it again, a little harder this time. Out it goes… and back it comes, with a little green frog sitting on top, as proud as the captain of a very small ship. Ribbit!',
  'Lumi wades into the shallow water to give it a really big push. Splash! But the boat bobs back once more, now carrying the frog, a floating lily pad and one very wet, very surprised fox.',
  '“Doesn’t the river want my krathong?” whispers Ploy, looking at all the other little lights drifting far away down the river without hers. Her chin wobbles in the candlelight.',
  'Then {name} kneels right down by the water and notices something small. A tiny silver fish is nibbling the edge of the krathong, and with every nibble, it nudges the little boat back toward the shore!',
  '“Yai made the bottom out of bread this year, so the fish can eat it and the river stays clean,” Ploy remembers. “The fish is just hungry!” So they sprinkle a handful of bread crumbs on the water, and the little fish happily gobbles those instead.',
  'At last, the little krathong floats out to join hundreds of others, all twinkling together down the river under the big, round moon. Far away, glowing paper lanterns drift slowly up into the sky, like stars going home.',
  'They sit together quietly on the riverbank, watching the lights float farther and farther away. “Thank you, river,” Ploy whispers once more. The water is calm, the moon is bright, and their worries feel very, very small.',
  'As they walk home, three fluffy ducklings waddle along behind Lumi in a neat little line, hoping for more crumbs. Quack, quack, quack! Ploy giggles sleepily and leans on Yai’s arm. Goodnight, {name}.',
];

export default {
  id: 'little-boat-that-kept-floating-back',
  title: 'The Little Boat That Kept Floating Back',
  mood: 'bedtime',
  genre: 'cultures',
  blurb:
    'On Loy Krathong night in Thailand, families float little flower boats down the river under the full moon. But Ploy’s little boat keeps turning around and floating back to shore. Why?',
  lesson:
    'Be thankful for the water and the world around you, and look closely: a puzzle often has a small, gentle answer.',
  artStyle:
    'Calm, glowing Thai-inspired picture-book art in soft watercolor with gentle lantern light: a wide river at night under a huge full moon, hundreds of little round flower boats made of folded green banana leaves, purple orchids and tiny candles drifting on dark shining water, families on a riverbank in warm candlelight, a frog sitting on a little boat like a captain, a tiny silver fish nibbling the boat’s edge, paper lanterns rising far away in the sky, ducklings following a fox home. Low contrast, peaceful and sleepy. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'Families walking to the river under the full moon with glowing boats.',
    'Ploy and Grandma making a flower boat at the kitchen table.',
    'Ploy setting the krathong on the water with its candle lit.',
    'The little boat turning around and floating back.',
    'A frog riding on the boat like a captain.',
    'Lumi wading in with a splash; the boat coming back again.',
    'Ploy watching the other lights float away without hers.',
    'The child kneeling; a tiny fish nibbling the boat.',
    'Sprinkling bread crumbs for the fish.',
    'Hundreds of little lights floating down the river; lanterns in the sky.',
    'Sitting quietly on the riverbank, watching the lights.',
    'Three ducklings following Lumi home.',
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
      ask: 'Which flower should {name} add to the little boat: a purple orchid, or a yellow marigold?',
      options: [
        {
          icon: '🪻',
          label: 'A purple orchid',
          line: '{name} tucks in a purple orchid. The little boat looks beautiful.',
        },
        {
          icon: '🌼',
          label: 'A yellow marigold',
          line: '{name} tucks in a yellow marigold. The little boat looks beautiful.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help Ploy feel calm: take a slow breath together, or look up at the moon?',
      options: [
        {
          icon: '🌬️',
          label: 'A slow breath',
          line: '{name} and Ploy breathe in slowly… and out slowly. That’s better.',
        },
        {
          icon: '🌕',
          label: 'Look at the moon',
          line: '{name} and Ploy look up at the big, round, quiet moon. That’s better.',
        },
      ],
    },
  ],
} satisfies StarterStory;
