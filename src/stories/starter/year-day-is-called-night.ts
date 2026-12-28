import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'The future.',
  'Sunny. “Good night.”',
  'Shoe hats.',
  'Pajama breakfast.',
  '“Lovely night.” Bump.',
  '“Good morning?” Oh.',
  '“Good night,” says {name}.',
  'Dark. “Good day!”',
  'Yawn. Yawn.',
  'Hmm.',
  '“Breakfast time!” Zzz.',
  'Shoe hat. Grandpa too.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi walked through a magic door. It took them to the future! At first, it looked just like home.',
  'The sun was shining. But everyone said, “Good night!” That’s funny. In the future, they mixed up all the words!',
  'Shoes were called hats. So people put shoes on their heads! Lumi put on four.',
  'Breakfast was called bedtime. So everyone ate breakfast in pajamas.',
  '“Lovely night! Lovely night!” said the mayor. Lumi’s eyes were under a shoe. Bump! Lumi walked into the mayor.',
  '{name} said, “Good morning!” Oh! Everyone stopped and looked at {name}. Those were the wrong words here!',
  'Now {name} had a shoe on top, just like everyone else. “Good night!” said {name}. Everyone smiled. Those were the right words.',
  'Then the sun went down, and it got dark. “Good day!” said everyone. And nobody went to bed. They called it day!',
  'So nobody got any sleep. Everyone was very, very tired. Even the mayor yawned and yawned.',
  '{name} thought hard. “Here, breakfast is called bedtime. So maybe bedtime is called… breakfast!”',
  '“BREAKFAST TIME!” said {name}. It worked! Everyone went right to bed. Now they could sleep.',
  'Then {name} went home. The next day, {name} wore a shoe like a hat at breakfast. “Good night!” said {name}. So Grandpa put a shoe on his head too!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} and Lumi went through a door marked LATER. It led to the future. The future looked mostly fine.',
  'The sun was shining. “Good night,” said a man walking a goldfish. “Good night,” said everyone else.',
  'In the future, shoes were called hats. So everyone wore shoes on their heads. Lumi wore four. Lumi likes rules.',
  'Breakfast was called bedtime. So everyone ate breakfast in pajamas. Nobody explained this. Nobody seemed to think they should.',
  'Mayor Plinth said everything twice. “Lovely night,” he said. “Lovely night.” It was noon. Lumi, who could not see, walked into the mayor.',
  '{name} said, “Good morning.” Everyone stopped. Nobody said anything for quite a long time. Somewhere, a bird coughed.',
  '“Good night,” said {name}, with a shoe on top. Everyone went back to normal. Normal for them.',
  'Then the sun went down. “Good day!” said everyone. Nobody went to bed. You do not sleep in the day.',
  'Everyone got very, very tired. The mayor yawned twice. Lumi held both eyes open with two paws. It was the rule.',
  '{name} thought about it. Breakfast was called bedtime. So bedtime, of course, must be called something else.',
  '“Breakfast time!” said {name}. “Breakfast time! Breakfast time!” said the mayor. Everyone went straight to bed. Lumi was first.',
  'The next morning, at home, {name} wore a shoe to breakfast. “Good night,” said {name}. Grandpa said nothing. Then Grandpa put on a shoe too.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} and Lumi went through a small green door marked LATER. It led to the future. The future had flying buses and very tidy hedges. It looked mostly fine.',
  'The sun was shining. It was a bright, warm, blue-sky day. “Good night,” said a man walking a goldfish in a bowl on wheels. “Good night,” said everyone else.',
  'In the future, shoes were called hats. So everyone wore shoes on their heads. Lumi wore four, one for each paw. Lumi likes rules very much. Lumi could not see.',
  'Breakfast was called bedtime. So everyone ate breakfast in pajamas, with their shoes on their heads. Nobody explained this. Nobody seemed to think they should.',
  'Mayor Plinth said everything twice. “Lovely night,” he said, looking at the bright sun. “Lovely night.” It was noon. Lumi, who still could not see, walked straight into the mayor.',
  '{name} said, “Good morning.” Everyone stopped. The flying buses stopped. Nobody said anything for quite a long time. Somewhere, a bird coughed politely.',
  '“Good night,” said {name}, with a shoe on top. Everyone nodded and went back to normal. Normal for them. The man with the goldfish tipped his shoe.',
  'Then, at last, the sun went down and the stars came out. “Good day!” said everyone, cheerfully. Nobody went to bed. You do not sleep in the day. Everyone knows that.',
  'Everyone got very, very tired. The mayor yawned twice. The goldfish yawned once. Lumi held both eyes open with two paws, because it was the rule.',
  '{name} thought about it. Breakfast was called bedtime. Day was called night. So bedtime, if you thought about it the future way, must be called something else entirely.',
  '“Breakfast time!” said {name}. “Breakfast time! Breakfast time!” said the mayor, twice, as usual. Everyone put on pajamas and went straight to bed. Lumi was first.',
  'The next morning, at home, {name} wore a shoe to breakfast. “Good night,” said {name}. Grandpa said nothing. He buttered his toast. Then Grandpa put on a shoe too.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} and Lumi went through a small green door marked LATER. It led to the future. The future had flying buses, very tidy hedges and a lot of silver. It looked mostly fine.',
  'The sun was shining. It was a bright, warm, blue-sky day, the kind that makes you squint. “Good night,” said a man walking a goldfish in a bowl on wheels. “Good night,” said everyone else.',
  'In the future, shoes were called hats. So everyone wore shoes on their heads. Lumi wore four, one for each paw. Lumi likes rules very much. Lumi could not see anything at all.',
  'Breakfast was called bedtime. So everyone ate breakfast in pajamas, with their shoes on their heads, at long silver tables in the street. Nobody explained this. Nobody seemed to think they should.',
  'Mayor Plinth said everything twice. “Lovely night,” he said, squinting at the bright sun. “Lovely night.” It was noon. Lumi, who still could not see, walked straight into the mayor. Twice.',
  '{name} said, “Good morning.” Everyone stopped. The flying buses stopped. The goldfish stopped. Nobody said anything for quite a long time. Somewhere, a bird coughed politely.',
  '“Good night,” said {name}, with a shoe on top. Everyone nodded and went back to normal. Normal for them. The man with the goldfish tipped his shoe. Lumi tipped all four.',
  'Then, at last, the sun went down and the stars came out. “Good day!” said everyone, cheerfully. Nobody went to bed. You do not sleep in the day. Everyone knows that. Even the goldfish.',
  'Everyone got very, very tired. The mayor yawned twice. The goldfish yawned once. A flying bus parked itself on a hedge. Lumi held both eyes open with two paws, because it was the rule.',
  '{name} thought about it. Breakfast was called bedtime. Day was called night. Shoes were called hats. So bedtime, if you thought about it the future way, must be called something else entirely.',
  '“Breakfast time!” said {name}. “Breakfast time! Breakfast time!” said the mayor, twice, as usual. Everyone put on pajamas, took off their hats, which were shoes, and went straight to bed. Lumi was first.',
  'The next morning, at home, {name} wore a shoe to breakfast. “Good night,” said {name}. Grandpa said nothing. He buttered his toast. He poured his tea. Then Grandpa put on a shoe too.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  '{name} and Lumi went through a small green door marked LATER, behind the coats. It led to the future. The future had flying buses, very tidy hedges and a great deal of silver. It looked mostly fine. That was the first surprise.',
  'The sun was shining. It was a bright, warm, blue-sky day, the kind that makes you squint and want lemonade. “Good night,” said a man walking a goldfish in a bowl on wheels. “Good night,” said everyone else, smiling.',
  'In the future, shoes were called hats. So everyone wore shoes on their heads, laces neatly tied under their chins. Lumi wore four, one for each paw. Lumi likes rules very much. Lumi could not see anything at all.',
  'Breakfast was called bedtime. So everyone ate breakfast in pajamas, with their shoes on their heads, at long silver tables in the middle of the street. Nobody explained this. Nobody seemed to think they should.',
  'Mayor Plinth said everything twice. “Lovely night,” he said, squinting up at the bright sun. “Lovely night.” It was exactly noon. Lumi, who still could not see, walked straight into the mayor. Twice. He did not mention it.',
  '{name} said, “Good morning.” Everyone stopped. The flying buses stopped. The goldfish stopped. Nobody said anything for quite a long time, possibly a whole minute. Somewhere, far away, a bird coughed politely.',
  '“Good night,” said {name}, with a shoe on top. Everyone nodded and went back to normal. Normal for them. The man with the goldfish tipped his shoe. Lumi tipped all four, and fell over a little.',
  'Then, at last, the sun went down and the stars came out. “Good day!” said everyone, cheerfully. Nobody went to bed. You do not sleep in the day. Everyone knows that. Even the goldfish knew that.',
  'Everyone got very, very tired. The mayor yawned twice. The goldfish yawned once, which is a lot for a goldfish. A flying bus parked itself gently on a hedge. Lumi held both eyes open with two paws, because it was the rule.',
  '{name} thought about it carefully. Breakfast was called bedtime. Day was called night. Shoes were called hats. So bedtime, if you thought about it the future way, which was the only way here, must be called something else entirely.',
  '“Breakfast time!” said {name}. “Breakfast time! Breakfast time!” said the mayor, twice, as usual. Everyone put on pajamas, took off their hats, which were shoes, and went straight to bed. Lumi was first. Lumi was snoring.',
  'The next morning, at home, {name} wore a shoe to breakfast. “Good night,” said {name}. Grandpa said nothing. He buttered his toast. He poured his tea. He read one page of his newspaper. Then Grandpa put on a shoe too.',
];

export default {
  id: 'year-day-is-called-night',
  title: 'The Year When Day Was Called Night',
  mood: 'daytime',
  genre: 'funny',
  voice: 'deadpan',
  touches: ['silly-future'],
  blurb:
    'In the future, day is called night, shoes are called hats and breakfast is called bedtime. {name} and Lumi try very hard to fit in.',
  lesson: 'Every place has its own rules, and a clever, kind guest can learn them.',
  artStyle:
    'Flat, crisp mid-century-modern shapes in muted gouache with dry, slightly textured edges and lots of calm empty space, so the pictures can do the joking. A neat future town of rounded silver buildings, flying buses shaped like loaves, perfectly square hedges and long silver tables in the street. Everyone wears shoes on their heads, laces tied under the chin, and eats breakfast in striped pajamas under a blazing noon sun. Mayor Plinth is tall and thin with a sash and a polished brown shoe on his head; a man walks a goldfish in a bowl on wheels. Lumi is a small orange fox with a white-tipped tail and a stack of four sneakers on top. Palette of mint, mustard, silver and sky blue, then deep navy for the night.',
  scenes: [
    '{name} and Lumi stepping through a small green door marked LATER.',
    'A blazing sunny street; a man walking a goldfish says goodnight.',
    'Everyone with shoes on their heads; Lumi with four, eyes covered.',
    'Long silver tables in the street; pajama breakfast at noon.',
    'Mayor Plinth beaming at the sun; Lumi bumping into him.',
    'Everyone frozen and staring at {name}; a small bird coughing.',
    '{name} with a shoe on top; the town back to normal.',
    'Stars out; everyone wide awake, waving cheerfully.',
    'A whole town yawning; Lumi holding eyes open with two paws.',
    '{name} thinking hard under the stars.',
    'Everyone in pajamas marching off to bed; Lumi already snoring.',
    'Grandpa at the breakfast table with a shoe on his head.',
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
      ask: 'How should {name} say hello in the future: a wave, or a bow?',
      options: [
        {
          icon: '👋',
          label: 'A wave',
          line: '{name} waves. A lady waves back with her foot.',
        },
        {
          icon: '🙇',
          label: 'A bow',
          line: '{name} bows. A man bows back. He keeps going for quite a while.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What should {name} wear on top to fit in: a rain boot, or a sneaker?',
      options: [
        {
          icon: '🥾',
          label: 'A rain boot',
          line: '{name} puts a yellow rain boot on top, like a very tall hat.',
        },
        {
          icon: '👟',
          label: 'A sneaker',
          line: '{name} puts a sneaker on top. The laces hang down like ribbons.',
        },
      ],
    },
  ],
} satisfies StarterStory;
