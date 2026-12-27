import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Bath time! “Arr!”',
  'The bath is a sea!',
  'Captain Duck! Jellyfish!',
  'A tiny mermaid!',
  'A pearl? Pop! Bubble.',
  '“Five more minutes!”',
  'Wonky duck. Tip!',
  'Under the duck… pearl!',
  'Thank you, {name}!',
  'Glug, glug. Bye, sea.',
  'Towel. Pajamas.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Uncle Ferdy takes care of {name} tonight. He loves to talk like a pirate. “Arr! It’s bath time, matey!”',
  '“Let’s pretend the bath is the sea,” says {name}. Splash! It’s magic! The bath turns into a real little sea, with waves!',
  'The rubber duck gets a tiny hat. Now he’s Captain Plunket! And the bubbles turn into soft little jellyfish.',
  'A tiny mermaid comes up out of the water. She’s as small as a toothbrush! “I lost my pearl!” she says. “It’s round and white and shiny.”',
  '{name} sees something round and shiny! Is it the pearl? Pop! No. It was just a bubble.',
  '“Five more minutes, and then you get out,” says Uncle Ferdy. {name} has to find the pearl soon!',
  'Captain Plunket keeps falling over. Bonk! He always falls to the same side. Why?',
  '{name} picks up the duck and looks under him. There’s a little hole. And the pearl is stuck in it! That’s why he fell over!',
  'The mermaid is so happy! She sings a song to say thank you. All the jellyfish glow.',
  'Now bath time is over. Uncle Ferdy lets the water out. Glug, glug. Bye-bye, mermaid. Bye-bye, sea.',
  '{name} gets a big, warm towel. Then {name} puts on pajamas with little boats on them.',
  '“Arr, sleep tight, matey,” says Uncle Ferdy. Then he uses his own soft voice. “Goodnight, {name}.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Uncle Ferdy is looking after {name} tonight. He does a pirate voice for everything. “Arr! Bath time, matey!”',
  '“Let’s pretend the bath is the sea,” says {name}. Splash! The water turns sea-green, and little waves roll from end to end.',
  'The rubber duck grows a tiny hat. “Captain Plunket, at your service!” The bubbles turn into soft jellyfish, wobbling gently.',
  'Then a mermaid no bigger than a toothbrush pops up. “I’m Princess Dimity,” she says, “and I’ve lost my pearl!”',
  '{name} spots something round and shiny on the water. Is it the pearl? Pop! No. It was just a bubble.',
  '“Five more minutes, then out,” says Uncle Ferdy. He has said five more minutes three times already. The water is getting cool.',
  'Captain Plunket keeps tipping over. Bonk. Always to the same side. “Arr, I be wonky,” says Uncle Ferdy, for the duck.',
  '{name} thinks. Why is the duck wonky? {name} turns Captain Plunket over. In the little hole underneath is the pearl!',
  'Princess Dimity hugs her pearl and sings a thank-you song. All the jellyfish glow pink, then gold.',
  'Then Uncle Ferdy pulls the plug. Glug, glug, glug. The sea goes home, and Dimity waves from the very last swirl.',
  'Here is a warm towel, wrapped round like a sail. Here are pajamas with little boats on them. Here is a yawn.',
  '“Arr, sleep tight, matey,” says Uncle Ferdy. Then he stops, and says it in his own quiet voice. “Goodnight, {name}.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Uncle Ferdy is looking after {name} tonight. He does a pirate voice for absolutely everything, even toothbrushes. “Arr! Bath time, matey! Into the water with ye!”',
  '“Let’s pretend the bath is the sea,” says {name}. Splash! The water turns sea-green, little waves roll from tap to toes, and the sponge floats past like an island.',
  'The yellow rubber duck grows a tiny captain’s hat. “Captain Plunket, at your service!” The bubbles turn into soft jellyfish, wobbling gently and tickling {name}’s knees.',
  'Then a mermaid no bigger than a toothbrush pops up through the foam. “I’m Princess Dimity,” she says, “and I’ve lost my pearl! I can’t go home without it.”',
  '{name} spots something round and shiny bobbing on the water. Is it the pearl? {name} reaches out very gently. Pop! No. It was just a bubble, pretending.',
  '“Five more minutes, then out,” says Uncle Ferdy. He has said five more minutes three times already, because he is having too much fun. The water is getting cool.',
  'Captain Plunket keeps tipping over. Bonk. Bonk. Always to the same side, like he’s leaning to listen. “Arr, I be wonky,” says Uncle Ferdy, in the duck’s voice.',
  '{name} thinks hard. Why would a duck be wonky? {name} turns Captain Plunket upside down. There, wedged in the little hole underneath, is a tiny white pearl!',
  'Princess Dimity hugs her pearl and sings a thank-you song, high and sweet. One by one, all the bubble jellyfish glow pink, then gold, then soft silver.',
  'Then Uncle Ferdy pulls the plug. Glug, glug, glug. The sea goes home down the drain to the big ocean, and Dimity waves from the very last swirl.',
  'Here is a warm towel, wrapped round like a sail. Here are pajamas with little boats on them, warm from the radiator. Here is a yawn, a big one.',
  '“Arr, sleep tight, matey,” says Uncle Ferdy, tucking the blanket. Then he stops, smiles, and says it again in his own quiet voice. “Goodnight, {name}.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Uncle Ferdy is looking after {name} tonight. He does a pirate voice for absolutely everything, even toothbrushes and socks. “Arr! Bath time, matey! Into the water with ye, and mind the soap!”',
  '“Let’s pretend the bath is the sea,” says {name}. Splash! The water turns sea-green, little waves roll from the taps to {name}’s toes, and the sponge floats past like a desert island.',
  'The yellow rubber duck grows a tiny captain’s hat with a feather. “Captain Plunket, at your service!” The bubbles turn into soft little jellyfish, wobbling gently and tickling {name}’s knees.',
  'Then a mermaid no bigger than a toothbrush pops up through the foam, her tail flicking. “I’m Princess Dimity,” she says, “and I’ve lost my pearl! I can’t go home to the ocean without it.”',
  '{name} spots something round and shiny bobbing on the water, just by the shampoo bottle. Is it the pearl? {name} reaches out very gently. Pop! No. It was just a bubble, pretending to be important.',
  '“Five more minutes, then out,” says Uncle Ferdy. He has already said five more minutes three times, because he is having far too much fun. The water is getting cool, and Dimity looks worried.',
  'Captain Plunket keeps tipping over. Bonk. Bonk. Always to the very same side, as if he’s leaning to hear a secret. “Arr, I be wonky today,” says Uncle Ferdy, in the duck’s voice.',
  '{name} thinks hard. Why would a duck be wonky on just one side? {name} turns Captain Plunket upside down and peeks. There, wedged in the little hole underneath, is a tiny white pearl!',
  'Princess Dimity hugs her pearl and sings a thank-you song, high and sweet as a teaspoon on a glass. One by one, all the bubble jellyfish glow pink, then gold, then soft, sleepy silver.',
  'Then Uncle Ferdy pulls the plug. Glug, glug, glug. Slowly, the little sea goes home down the drain to find the big ocean, and Dimity waves from the very last swirl.',
  'Here is a warm, fluffy towel, wrapped all the way round like a sail. Here are pajamas with little boats on them, warm from the radiator. Here is a yawn, a big, slow one.',
  '“Arr, sleep tight, matey,” says Uncle Ferdy, tucking the blanket in. Then he stops, smiles, and says it once more, in his own quiet voice. “Goodnight, {name}.” Captain Plunket dries on the shelf.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Uncle Ferdy is looking after {name} tonight. He does a pirate voice for absolutely everything, even toothbrushes, socks and the weather. “Arr! Bath time, matey! Into the water with ye, and mind the slippery soap!”',
  '“Let’s pretend the bath is the sea,” says {name}. Splash! The water turns a deep sea-green, little waves roll from the taps all the way down to {name}’s toes, and the sponge floats past like a desert island.',
  'The yellow rubber duck grows a tiny captain’s hat with a curly feather. “Captain Plunket, at your service!” The bubbles turn into soft little jellyfish, wobbling gently and tickling {name}’s knees as they drift by.',
  'Then a mermaid no bigger than a toothbrush pops up through the foam, her blue tail flicking. “I’m Princess Dimity,” she says, “and I’ve lost my pearl! I can’t go home to the ocean without it.”',
  '{name} spots something round and shiny bobbing on the water, just beside the shampoo bottle. Could it be the pearl? {name} reaches out very gently. Pop! No. It was just a bubble, pretending to be important.',
  '“Five more minutes, then out,” says Uncle Ferdy. He has already said five more minutes three times, because he is having far too much fun being a pirate. The water is getting cool, and Dimity looks worried.',
  'Captain Plunket keeps tipping over. Bonk. Bonk. Always to the very same side, as if he’s leaning over to hear a secret. “Arr, I be terrible wonky today,” says Uncle Ferdy, in the duck’s gruffest voice.',
  '{name} thinks hard about it. Why would a duck be wonky on just one side? {name} turns Captain Plunket upside down and peeks inside. There, wedged in the little hole underneath, is a tiny white pearl!',
  'Princess Dimity hugs her pearl and sings a thank-you song, high and sweet as a teaspoon tapped on a glass. One by one, all the bubble jellyfish glow pink, then gold, then a soft and sleepy silver.',
  'Then Uncle Ferdy pulls the plug. Glug, glug, glug. Slowly, the little sea goes home down the drain to find the big ocean, and Princess Dimity waves goodbye from the very last swirl.',
  'Here is a warm, fluffy towel, wrapped all the way round like a sail. Here are pajamas with little boats on them, still warm from the radiator. Here is a yawn, a big, slow, sleepy one.',
  '“Arr, sleep tight, matey,” says Uncle Ferdy, tucking the blanket in snug. Then he stops, smiles, and says it once more, in his own quiet voice. “Goodnight, {name}.” On the shelf, Captain Plunket dries, his little hat off.',
];

export default {
  id: 'mermaid-bathroom',
  title: 'The Bathtub That Became a Mermaid Sea',
  mood: 'bedtime',
  genre: 'sparkle',
  voice: 'family-talk',
  touches: ['tiny-world', 'pretend-turns-real'],
  blurb:
    'Uncle Ferdy, who says everything in a pirate voice, is in charge of bath time, and {name}’s tub becomes a sea where a tiny mermaid princess has lost her pearl.',
  lesson: 'Noticing small things helps you solve big problems, and then it’s time to rest.',
  artStyle:
    'Soft, glowing watercolor and wax crayon resist, so the bubbles shine white against sea-green washes, like a cozy bedtime book. A white clawfoot tub turns into a little green sea with rolling waves, a yellow sponge island and wobbly bubble jellyfish that glow pink, gold and silver. Captain Plunket is a classic yellow rubber duck with a tiny navy captain’s hat and a curly feather, always tipping to one side. Princess Dimity is a toothbrush-sized mermaid with a blue tail, a seashell crown and curly sea-foam hair. Uncle Ferdy is big and bearded, sleeves rolled up, with a towel over one shoulder like a pirate sash. Steam curls, tiles in seafoam and cream, a moon in the frosted window. Final pages fade to warm lamplight and pajamas with little boats. Gentle, funny, sleepy.',
  scenes: [
    'Uncle Ferdy in a pirate pose with a towel sash, the bath running.',
    'The bath turning into a little green sea with waves and a sponge island.',
    'The rubber duck in a captain’s hat; bubble jellyfish wobbling.',
    'Princess Dimity popping up through the foam, upset.',
    'A shiny round bubble popping in {name}’s hand.',
    'Uncle Ferdy holding up five fingers, again.',
    'Captain Plunket tipping over to one side.',
    '{name} turning the duck over; a tiny pearl in the hole underneath.',
    'Dimity singing, jellyfish glowing pink and gold.',
    'The water swirling down the drain; Dimity waving from the swirl.',
    '{name} wrapped in a towel like a sail; boat pajamas.',
    'Uncle Ferdy tucking {name} in; Captain Plunket drying on the shelf.',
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
      ask: 'Where should {name} look for the pearl first: under the bubbles, or by the shampoo?',
      options: [
        {
          icon: '🫧',
          label: 'Under the bubbles',
          line: '{name} peeks gently under the bubbles.',
        },
        {
          icon: '🧴',
          label: 'By the shampoo',
          line: '{name} peeks behind the shampoo bottle.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} say goodbye to the little sea: a wave, or one last bubble?',
      options: [
        {
          icon: '👋',
          label: 'A big wave',
          line: '{name} waves to the little sea. Bye-bye, waves.',
        },
        {
          icon: '🫧',
          label: 'One last bubble',
          line: '{name} blows one last bubble. It floats away.',
        },
      ],
    },
  ],
} satisfies StarterStory;
