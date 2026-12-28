import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Goat is fine.',
  '“Smile!” says Duck.',
  'That is not a smile.',
  '“Mud!” says Pig.',
  '“Dance!” says Bee.',
  '“I. AM. FINE.”',
  'Goat is grumpy.',
  '{name} sits.',
  '“Grumpy is okay.”',
  'Quiet. Quiet.',
  '“Banana?”',
  'Better.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Goat. There’s a little grey cloud over Goat’s head. Goat is grumpy today. But Goat says, “I’m fine.”',
  'Duck sees Goat. “You look grumpy, Goat! Why don’t you smile?”',
  'So Goat smiles. It’s not a real smile. The grey cloud gets darker.',
  'Pig says, “Jump in the mud! It’s fun!” So Goat jumps. Now Goat is all muddy. Goat doesn’t like mud.',
  'Bee says, “Dance, Goat!” So Goat dances. It’s a very small dance. It doesn’t help.',
  '“Are you fine now, Goat?” they all ask. “I AM FINE,” says Goat. The cloud goes rumble!',
  'Goat is not fine. Goat is very grumpy. When Goat gets more grumpy, the cloud gets bigger!',
  '{name} doesn’t tell Goat to smile. {name} doesn’t tell Goat to dance. {name} just sits down next to Goat.',
  '“It’s okay to be grumpy, Goat,” says {name}. “You don’t have to be fine.”',
  'They just sit. Nobody talks. The cloud rains a little bit.',
  'Then Goat says, “Do you want some banana?” They share it. That feels nice.',
  'Now the cloud is very small. Goat is a little bit grumpy. And Goat is a little bit fine.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Goat. Goat lives in the garden behind the laundromat on Pickle Street. Goat likes things neat. Goat is fine.',
  'Duck waddles out of her puddle. “Goat!” says Duck. “You look grumpy. Why don’t you smile?”',
  'So Goat smiles. It is not a good smile. “Better?” asks Duck. “Yes,” says Goat. The grey cloud gets darker.',
  'Pig pops up from the mud patch. “Jump in the mud, Goat! Mud fixes everything.” Goat jumps. Goat does not like mud.',
  'Bee buzzes down from the bean poles. “Dance, Goat! Dancing is the best!” Goat dances. It is a very small dance.',
  '“Are you fine now, Goat?” ask Duck and Pig and Bee. “I. AM. FINE,” says Goat. Rumble, says the cloud.',
  'Goat is not fine. Goat is grumpy. Goat is as grumpy as a goat can be. That is a very big cloud.',
  '{name} does not say “smile.” {name} does not say “jump” or “dance.” {name} sits down next to Goat.',
  '“It’s okay to be grumpy, Goat,” says {name}. “You don’t have to be fine.” Goat says nothing at all.',
  'Goat is quiet. {name} is quiet. Duck opens her beak. {name} holds up one finger. Shh. Duck closes her beak.',
  'Then Goat says, “Banana?” Goat saves things for later. Goat saved this. They share it, grumpily.',
  'That is better. The cloud is small and pale now. Goat is fine. Mostly. Nobody mentions the sock.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Goat. Goat lives in the vegetable garden behind the laundromat on Pickle Street. Goat likes things neat: tomatoes in a row, bucket upside down. Goat is fine. Really.',
  'Duck waddles out of her puddle by the water tap. She looks at Goat for a long time. “Goat!” says Duck. “You look grumpy. Why don’t you just smile?”',
  'So Goat smiles. It is not a good smile. It has too many teeth. “Better?” asks Duck. “Yes,” says Goat. The little grey cloud over Goat gets a little darker.',
  'Pig pops up from the mud patch by the compost bin. “Jump in the mud, Goat! Mud fixes everything.” Goat jumps in the mud. Goat is not a mud goat. Goat is a neat goat.',
  'Bee buzzes down from the bean poles. “Dance, Goat! Dancing is the best thing in the world!” Goat dances. It is a very small dance. It is mostly one muddy hoof.',
  '“Are you fine now, Goat?” ask Duck and Pig and Bee, all together. “I. AM. FINE,” says Goat. Rumble, says the cloud. A raindrop lands on the beans.',
  'Goat is not fine. Goat is grumpy, and muddy, and that makes Goat grumpier. Goat is as grumpy as a goat can be. The cloud is now as big as the laundromat.',
  '{name} does not say “smile.” {name} does not say “jump” or “dance” or “cheer up.” {name} just sits down on the upside-down bucket next to Goat.',
  '“It’s okay to be grumpy, Goat,” says {name}. “You don’t have to be fine. I can sit here.” Goat says nothing at all. Goat looks at the tomatoes.',
  'Goat is quiet. {name} is quiet. The dryers hum inside the laundromat. Duck opens her beak. Duck is not good at quiet. {name} holds up one finger. Shh.',
  'Then Goat says one word. “Banana?” Goat always saves things for later, and this banana was saved. Goat peels it. {name} and Goat share it, grumpily, one bite each.',
  'That is better. The cloud is small and pale now, and a bit of sun is poking out. Goat is fine. Mostly. Nobody mentions the sock.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Goat. Goat lives in the vegetable garden behind the laundromat on Pickle Street. Goat likes things neat: tomatoes in a row, bucket upside down, gate shut just so. Goat is fine. Really.',
  'Duck waddles out of her puddle by the water tap. She looks at Goat for a long time. Then she looks at the grey cloud. “Goat!” says Duck. “You look grumpy. Why don’t you just smile?”',
  'So Goat smiles. It is not a good smile. It has far too many teeth in it. “Better?” asks Duck. “Yes,” says Goat. The little grey cloud over Goat gets a little bit darker.',
  'Pig pops up from the mud patch by the compost bin. “Jump in the mud, Goat! Mud fixes everything. Mud fixed my Tuesday.” Goat jumps in the mud. Goat is not a mud goat. Goat is a neat goat.',
  'Bee buzzes down from the bean poles. “Dance, Goat! Dancing is the best thing in the whole wide world!” Goat dances. It is a very small dance. It is mostly one muddy hoof, moving once.',
  '“Are you fine now, Goat?” ask Duck and Pig and Bee, all together, very hopefully. “I. AM. FINE,” says Goat. Rumble, says the cloud. A fat raindrop lands on the runner beans.',
  'Goat is not fine. Goat is grumpy. And now Goat is muddy, which makes Goat even grumpier. Goat is as grumpy as a goat can be. The cloud is as big as the laundromat. It is a lot of cloud.',
  '{name} does not say “smile.” {name} does not say “jump” or “dance” or “cheer up, Goat.” {name} just sits down on the old upside-down bucket, the neat one, next to Goat.',
  '“It’s okay to be grumpy, Goat,” says {name}. “You don’t have to be fine. I can just sit here with you.” Goat says nothing at all. Goat looks very hard at the tomatoes.',
  'Goat is quiet. {name} is quiet. The dryers hum inside the laundromat. Duck opens her beak to say something cheerful. Duck is not good at quiet. {name} holds up one finger. Shh. Duck closes her beak.',
  'After a long while, Goat says one word. “Banana?” Goat always saves things for later, and this banana was saved. Goat peels it slowly. {name} and Goat share it, grumpily, one bite each.',
  'That is better. The cloud is small and pale now, and a bit of sun is poking out of one side. Goat is fine. Mostly. Duck and Pig and Bee are very polite. Nobody mentions the sock.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is Goat. Goat lives in the vegetable garden behind the laundromat on Pickle Street. Goat likes things neat: tomatoes in a row, bucket upside down, the wobbly blue gate shut just so. Goat is fine. Goat would like everyone to know that. Really.',
  'Duck waddles out of her puddle by the dripping water tap. She looks at Goat for a long time. Then she looks up at the small grey cloud over Goat’s head. “Goat!” says Duck. “You look grumpy. Why don’t you just smile?”',
  'So Goat smiles. It is not a good smile. It has far too many teeth in it, and the eyes are not joining in. “Better?” asks Duck. “Yes,” says Goat. The little grey cloud over Goat gets a little bit darker.',
  'Pig pops up from the mud patch by the compost bin. “Jump in the mud, Goat! Mud fixes everything. Mud fixed my whole Tuesday.” Goat jumps in the mud. Splot. Goat is not a mud goat. Goat is a neat goat. This is now a problem.',
  'Bee buzzes down from the tall bean poles. “Dance, Goat! Dancing is the very best thing in the whole wide world!” Goat dances. It is a very small dance. It is mostly one muddy hoof, moving once, and then stopping.',
  '“Are you fine now, Goat?” ask Duck and Pig and Bee, all together, very hopefully. Goat takes a deep breath. “I. AM. FINE,” says Goat. Rumble, says the cloud. A fat raindrop lands on the runner beans. Plip.',
  'Goat is not fine. Goat is grumpy. And now Goat is muddy, and mud is not neat, which makes Goat even grumpier. The cloud is as big as the laundromat. It is, everyone agrees, quite a lot of cloud.',
  '{name} does not say “smile.” {name} does not say “jump” or “dance” or “cheer up, Goat, it can’t be that bad.” {name} just sits down on the old upside-down bucket, the neat one, right next to Goat.',
  '“It’s okay to be grumpy, Goat,” says {name}. “You don’t have to be fine. You don’t have to smile. I can just sit here with you for a while.” Goat says nothing at all. Goat looks very hard at the tomatoes.',
  'Goat is quiet. {name} is quiet. The dryers hum and tumble inside the laundromat. Duck opens her beak to say something cheerful. Duck is not good at quiet. {name} holds up one finger. Shh. Duck closes her beak. It is hard for Duck.',
  'After a long, long while, Goat says one word. “Banana?” Goat always saves things for later, and this banana was saved, tucked neatly behind the watering can. Goat peels it slowly. {name} and Goat share it, grumpily, one bite each.',
  'That is better. The cloud is small and pale now, and a bit of sun is poking out of one side. Goat is fine. Mostly. Duck and Pig and Bee are being very, very polite about it. Nobody mentions the sock.',
];

export default {
  id: 'goat-is-fine-really',
  title: 'Goat Is Fine. Really.',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'deadpan',
  touches: ['grumpy-heart', 'feelings-as-colors'],
  blurb:
    'Goat is fine. Totally fine. Duck says smile, Pig says jump in the mud, Bee says dance, and the little grey cloud over Goat just gets bigger. Then {name} sits down and says the one thing nobody else did.',
  lesson:
    'It’s okay to be grumpy, and sometimes sitting quietly with a friend helps more than cheering them up.',
  artStyle:
    'Dry, deadpan picture-book art in flat gouache with crisp edges and lots of empty cream space, so the jokes live in the pictures: small eye movements, a long pause, a sideways glance. A tidy vegetable garden behind a pale-mint laundromat on Pickle Street, with tomato cages in a perfect row, tall runner-bean poles, a compost bin, a dripping water tap, a wobbly blue gate and an upside-down metal bucket. Goat is a stocky off-white goat with small curved horns and heavy-lidded eyes, very neat until the mud, and a bright pink laundromat sock stuck on one horn on every single page, never mentioned until the last line. A little grey cloud floats over Goat and grows darker and bigger page by page, then shrinks to pale and lets out a slice of sun. Duck is a white duck who always looks about to talk, Pig a round pink pig, Bee a small stripy bee. Muted sage, oatmeal and slate palette with pops of tomato red and that pink sock.',
  scenes: [
    'Goat standing stiffly by a perfect row of tomatoes, a pink sock on one horn, a small grey cloud over Goat.',
    'Duck waddling from a puddle by the water tap, staring at Goat and at the cloud.',
    'Goat’s too-many-teeth smile; the cloud a shade darker.',
    'Pig in the mud patch by the compost bin; Goat standing in mud, now muddy, expression unchanged.',
    'Bee buzzing by the bean poles; Goat lifting exactly one muddy hoof.',
    'Duck, Pig and Bee leaning in hopefully; Goat stiff; a raindrop hitting the beans.',
    'Goat very grumpy and muddy under a cloud as big as the laundromat.',
    'The child sitting on the neat upside-down bucket next to Goat.',
    'The child and Goat side by side, Goat staring at the tomatoes.',
    'Duck opening her beak; the child holding up one finger, shh; laundromat dryers glowing inside.',
    'Goat offering a banana from behind the watering can; the two sharing it, grumpily.',
    'A small pale cloud with sun peeking; Duck, Pig and Bee carefully not looking at the pink sock.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'Look at Goat. What does {name} think: is Goat fine, or is Goat not fine?',
      options: [
        {
          icon: '👍',
          label: 'Goat is fine',
          line: '{name} thinks Goat is fine. Hmm. Let’s see.',
        },
        {
          icon: '🌧️',
          label: 'Goat is not fine',
          line: '{name} thinks Goat is not fine. Hmm. Let’s see.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} go over to grumpy Goat: walk over slowly, or tiptoe very quietly?',
      options: [
        {
          icon: '🚶',
          label: 'Walk slowly',
          line: '{name} walks over to Goat, slowly.',
        },
        {
          icon: '🤫',
          label: 'Tiptoe quietly',
          line: '{name} tiptoes over to Goat, very quietly.',
        },
      ],
    },
  ],
} satisfies StarterStory;
