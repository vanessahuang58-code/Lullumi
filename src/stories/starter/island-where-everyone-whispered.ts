import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Shh. A quiet day.',
  'No cars. No lights.',
  'Hic!',
  'Hic! To-kek!',
  'Hic! Hic! Hic!',
  'Hold it… HIC!',
  'Shh, Lumi!',
  '{name} sees a butterfly.',
  'Slow clouds. Slow breaths.',
  'All quiet.',
  'So many stars!',
  'To-kek? Hic. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi are on the island of Bali with Wayan. One day each year, everyone here is quiet all day. It’s called the Day of Silence. That day is today!',
  'No cars drive. No lights go on. Everyone stays home and whispers.',
  'Shh. It’s so quiet. Then… HIC! Lumi has the hiccups!',
  'Lumi puts two paws over that noisy mouth. Hic! A little lizard on the wall calls back: “To-kek!”',
  'Hic! To-kek! Hic! To-kek! They wake up the cat. They wake up the rooster!',
  'Lumi takes a big breath and holds it, to stop the hiccups. But then… HIC! That’s the biggest one yet!',
  'A guard walks by to make sure everyone is quiet. Shh, Lumi!',
  'Then a butterfly floats by, very slowly. Lumi watches it. And there are no hiccups! {name} sees it.',
  '“You have to be calm,” whispers {name}. So they all lie down and watch the clouds go by, very slowly. The hiccups stop!',
  '“That’s what this day is for,” whispers Wayan. “We rest, and we are still.”',
  'At night, there are no lights on the island. So they can see more stars than ever!',
  'They fall asleep. The lizard says, “To-kek?” And Lumi says, very softly, “…hic.” Goodnight, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On the island of Bali, there is one day each year when everyone is quiet. It’s Nyepi, the Day of Silence.',
  'No cars drive. No lights go on. Even the airport closes! Wayan’s family stays home, resting and whispering.',
  'The palm trees rustle. A bird chirps. And then… “HIC!” Lumi has the hiccups!',
  'Lumi covers both paws over Lumi’s mouth. “Hic!” From the wall, a gecko answers: “To-kek!”',
  'Hic! To-kek! Hic! To-kek! The cat wakes up. The rooster crows. Wayan’s little sister giggles.',
  'Lumi holds a giant breath, with puffy cheeks, for as long as possible. Then… HIC! The biggest one yet!',
  'A village guard walks slowly past the gate, checking that everyone is having a quiet day. Shh, Lumi!',
  'Then {name} notices something. When Lumi watched a butterfly float slowly by, there were no hiccups at all!',
  'So they all lie on a mat and watch the clouds drift by, breathing slowly. In… and out. The hiccups are gone!',
  '“That’s what Nyepi is for,” whispers Wayan. “Being still.” The afternoon is calm and slow.',
  'At night, there are no lights on the whole island. And the sky is full of more stars than {name} has ever seen.',
  'As they drift off to sleep, the gecko asks, “To-kek?” And Lumi answers, very softly: “…hic.” Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On the island of Bali, in Indonesia, there is one day each year when the whole island goes quiet. It’s called Nyepi, the Day of Silence, and it’s the Balinese New Year.',
  'For one whole day, no cars drive, no shops open, and no lights go on. Even the airport closes! Wayan’s family stays home to rest and think, talking only in whispers.',
  'It is so quiet that {name} can hear the palm leaves rustling and a little bird chirping far away. And then… “HIC!” Lumi has the hiccups!',
  'Lumi clamps both paws over Lumi’s mouth. “Hic!” From high up on the wall, a big gecko answers back: “To-KEK!”',
  'Hic! To-kek! Hic! To-kek! The sleepy cat opens one eye. The rooster next door crows. Wayan’s little sister has to giggle into a pillow.',
  'Lumi takes the biggest breath ever and holds it, with puffy round cheeks, for as long as possible. Then… HIC! It’s the loudest one yet!',
  'Outside, a village guard walks slowly past the gate, making sure everyone is having a calm, quiet day. Wayan’s eyes go wide. Shh, Lumi!',
  'Then {name} remembers something small. Earlier, when Lumi watched a butterfly float slowly across the garden, there weren’t any hiccups at all.',
  'So they all lie down on a woven mat and watch the clouds drift slowly over the palm trees, breathing in… and out… very slowly. One by one, the hiccups fade away.',
  '“That’s what Nyepi is for,” whispers Wayan. “Being still, and letting the busy feelings float away.” The afternoon passes, slow and calm.',
  'When night comes, there isn’t a single light on the whole island. And above them, the sky is so full of stars that it looks like spilled sugar.',
  'As everyone drifts off to sleep, the gecko on the wall asks, “To-kek?” And Lumi answers, very, very softly: “…hic.” Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On the island of Bali, in Indonesia, there is one day each year when the whole island goes quiet. It’s called Nyepi, the Day of Silence, and it’s the start of the Balinese New Year. Wayan has invited {name} and Lumi to spend it with his family.',
  'For one whole day, from sunrise to sunrise, no cars drive, no shops open, no music plays and no lights go on. Even the airport closes, and planes don’t fly! Families stay home to rest and think about the year ahead, talking only in whispers.',
  'It is so quiet that {name} can hear the palm leaves rustling and a little bird chirping far away. The whole world seems to be holding its breath. And then… “HIC!” Lumi has the hiccups!',
  'Lumi clamps both paws tight over Lumi’s mouth. “Hic!” From high up on the wall, a big spotted gecko answers right back in its croaky voice: “To-KEK!”',
  'Hic! To-kek! Hic! To-kek! The sleepy cat opens one eye. The rooster next door starts crowing. Wayan’s little sister has to giggle into a pillow so she doesn’t laugh out loud.',
  'Lumi takes the biggest breath ever and holds it, with round puffy cheeks, for as long as a fox possibly can. Then… HIC! It’s the loudest hiccup of the whole day!',
  'Outside, a village guard walks slowly past the gate in his checked sarong, making sure everyone is having a calm, quiet day. Wayan’s eyes go very wide. Shh, Lumi!',
  'Then {name} remembers something small. Earlier, when Lumi was watching a butterfly float slowly across the garden, there hadn’t been a single hiccup for a long, long time.',
  'So they all lie down on a woven mat and watch the white clouds drift slowly over the palm trees, breathing in… and out… very slowly. One by one, the hiccups fade away, until they’re gone.',
  '“That’s what Nyepi is for,” whispers Wayan. “Being still, and letting the busy feelings float away like clouds.” The rest of the afternoon passes slowly and calmly, with quiet games and whispered stories.',
  'When night comes, there isn’t a single light switched on anywhere on the island. And above them, the sky is so full of stars that it looks like someone has spilled a whole jar of sugar across it.',
  'As everyone drifts off to sleep on the mat, the gecko on the wall asks one more time, “To-kek?” And Lumi answers, very, very softly: “…hic.” Wayan smiles in the dark. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'On the island of Bali, in Indonesia, there is one day each year when the whole island goes quiet. It’s called Nyepi, the Day of Silence, and it marks the start of the Balinese New Year. Wayan has invited {name} and Lumi to spend this very special day with his family.',
  'For one whole day, from sunrise to sunrise, no cars drive, no shops open, no music plays and no lights go on. Even the airport closes, and the planes stay on the ground! Families stay home to rest, think about the year ahead and start fresh, talking only in whispers.',
  'It is so quiet that {name} can hear the palm leaves rustling, the water trickling in the rice fields and a little bird chirping far away. The whole world seems to be holding its breath. And then… “HIC!” Lumi has the hiccups!',
  'Lumi clamps both paws tight over Lumi’s mouth and looks around in horror. “Hic!” From high up on the wall, a big spotted gecko answers right back in its croaky voice, the way geckos in Bali do: “To-KEK!”',
  'Hic! To-kek! Hic! To-kek! The sleepy cat opens one eye. The rooster next door decides it must be morning and starts crowing. Wayan’s little sister has to giggle into a pillow so she doesn’t laugh out loud.',
  'Lumi takes the biggest breath ever and holds it, with round, puffy cheeks and watering eyes, for as long as a fox possibly can. Then… HIC! It’s the loudest hiccup of the whole day!',
  'Outside, a village guard in a black-and-white checked sarong walks slowly past the gate, making sure everyone is having a calm, quiet day. Wayan’s eyes go very wide, and he puts a finger to his lips. Shh, Lumi!',
  'Then {name} remembers something small. Earlier, when Lumi was lying in the garden watching a yellow butterfly float slowly from flower to flower, there hadn’t been a single hiccup for a long, long time.',
  'So they all lie down together on a woven mat and watch the white clouds drift slowly over the palm trees, breathing in… and out… very slowly, the way the clouds move. One by one, the hiccups fade away, until they’re gone.',
  '“That’s what Nyepi is for,” whispers Wayan. “Being still, and letting the busy feelings float away like clouds.” The rest of the afternoon passes slowly and calmly, with quiet games, a simple meal and whispered stories.',
  'When night comes, there isn’t a single light switched on anywhere on the whole island. And above them, without any streetlights or windows to dim it, the sky is so full of stars that it looks like someone has spilled a whole jar of sugar across it.',
  'As everyone drifts off to sleep on the mat under the stars, the gecko on the wall asks one more time, “To-kek?” And Lumi answers, very, very softly: “…hic.” Wayan smiles in the dark. Tomorrow the island will wake up, fresh and new. Goodnight, {name}.',
];

export default {
  id: 'island-where-everyone-whispered',
  title: 'The Island Where Everyone Whispered',
  mood: 'bedtime',
  genre: 'cultures',
  blurb:
    'On Nyepi, the Day of Silence, the whole island of Bali goes quiet: no cars, no lights, only whispers. It’s the perfect day to be still, until Lumi gets the hiccups!',
  lesson: 'Being still is a gift; when you slow down and breathe, busy feelings float away.',
  artStyle:
    'Calm, gentle Balinese-inspired picture-book art in soft watercolor: a family compound in Bali with carved stone gates, palm trees and green rice fields on a hushed, empty day, a big spotted gecko on a warm wall, a fox with puffed cheeks holding a breath, a village guard in a black-and-white checked sarong walking past a gate, a family lying on a woven mat watching white clouds drift over palm trees, then a deep night sky crowded with countless stars and the Milky Way over a dark, lightless island. Low contrast, peaceful and sleepy. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'A quiet Balinese family home with palm trees and rice fields.',
    'Empty roads; the family whispering at home.',
    'Lumi hiccuping in the quiet garden.',
    'A big gecko on the wall answering “To-kek!”',
    'The cat, the rooster and Wayan’s giggling little sister.',
    'Lumi holding a giant breath with puffy cheeks.',
    'A village guard walking past the gate; Wayan saying shh.',
    'Lumi watching a yellow butterfly float slowly.',
    'Everyone lying on a mat watching the clouds.',
    'A calm, slow afternoon of whispered stories.',
    'A night sky crowded with stars over the dark island.',
    'Everyone asleep under the stars; the gecko on the wall.',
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
      ask: 'What quiet thing should {name} do on the Day of Silence: draw a picture, or make a flower chain?',
      options: [
        {
          icon: '🖍️',
          label: 'Draw a picture',
          line: '{name} draws a quiet picture of the palm trees. Shh. So peaceful.',
        },
        {
          icon: '🌸',
          label: 'Make a flower chain',
          line: '{name} threads a chain of white flowers. Shh. So peaceful.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help Lumi’s hiccups: a sip of water, or counting to ten?',
      options: [
        {
          icon: '💧',
          label: 'A sip of water',
          line: '{name} gives Lumi a sip of water. Gulp… hic! Not yet.',
        },
        {
          icon: '🔟',
          label: 'Count to ten',
          line: '{name} whispers, “One, two, three…” Hic! Not yet.',
        },
      ],
    },
  ],
} satisfies StarterStory;
