import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“She can make gold!” Oh no!',
  'A room of straw. Uh-oh.',
  'Pop! A little man! Spin!',
  'More straw! Spin!',
  '“Guess my name!”',
  'Bob? Fred? No!',
  'Muffinpants? No!',
  'He says his name!',
  '“Rumpelstiltskin!” says {name}.',
  'Stomp! His hat falls off!',
  'Lonely? Be our friend!',
  'Spin, spin! Hooray!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'A man tells the king something that isn’t true. “My daughter Marigold can turn straw into gold!” But she can’t! Marigold is {name} and Lumi’s friend.',
  'The king wants lots of gold. He locks Marigold in a room full of straw. {name} and Lumi climb in the window to be with her.',
  'POP! A little man in a pointy hat is there! “Give me your necklace, and I’ll help,” he says. He spins the straw on a magic wheel. Now it’s gold!',
  'But the king wants more! He gives Marigold even more straw. The little man comes back. This time she gives him her ring, and he makes more gold.',
  'The king still wants more! But Marigold has nothing left to give. “Then guess my name in three days,” says the little man. “If you can’t, you have to come and live on my mountain forever!”',
  'On day one, she guesses. “Is your name Bob? Fred? Sparkle?” “No, no, NO!” he laughs.',
  'On day two, she guesses funny names. “Is it Muffinpants? Twinkletoes?” “NO!” He laughs and laughs.',
  'That night, {name} and Lumi follow his footprints into the woods. He is dancing by a fire. He shouts, “Nobody knows my name is Rumpelstiltskin!” Now they know!',
  'They tell Marigold. On day three, she smiles. “Is your name… Rumpelstiltskin?”',
  'She’s right! The little man stomps so hard that his hat falls off. Then he sits down and cries. “I’m lonely,” he says. “Nobody ever asked my name before.”',
  '“Stay and be our friend,” says Marigold. And the king isn’t greedy now. He shares his gold with the whole town.',
  'Now Rumpelstiltskin has a school where he teaches spinning. Everyone knows his name, and he has lots of friends!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'A miller by the Moon River likes to boast. One day he tells the king, “My daughter Marigold can spin straw into gold!” But she can’t! {name} and Lumi are her friends.',
  'The greedy king locks Marigold in a room full of straw and a spinning wheel. “Spin all this into gold by morning!” {name} and Lumi climb in through the window to keep her company.',
  'POP! A little man in a pointy hat appears. “What will you give me if I spin it for you?” Marigold gives him her necklace. Whirr, whirr, whirr! By morning, the straw is gold!',
  'But the king wants more. He puts Marigold in a bigger room with more straw. The little man comes back, and she gives him her ring. Whirr, whirr! Gold again!',
  'The king wants even more! Marigold has nothing left to give. “Then guess my name in three days,” says the little man, “or you must come to my mountain and spin for me forever!”',
  'On the first day, Marigold guesses and guesses. “Is your name Bob? Fred? Sparkle?” “No, no, NO!” he laughs, and he pops away again.',
  'On the second day, she tries funny names. “Is it Twinkletoes? Muffinpants? Spindlewhiskers?” “NO!” he giggles. “You’ll never guess!”',
  'That night, {name} and Lumi follow his glittery footprints into the woods. He is dancing around a little fire, chanting, “Nobody knows that Rumpelstiltskin is me!”',
  'On the third day, the little man rubs his hands. “Well? What is my name?” Marigold smiles. “Is your name… Rumpelstiltskin?”',
  'His mouth drops open. He stomps his foot so hard that his hat falls off. Then he sits down and sniffles. “Nobody ever asked my name before. I’m lonely.”',
  '“Then stay and be our friend,” says Marigold. She gets her necklace and ring back, and the king learns that friends matter more than gold. He shares it with the whole town.',
  'Now Rumpelstiltskin runs a spinning school by the Moon River, and everyone in town knows his name. They even sing it at his birthday!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'A miller by the Moon River likes to boast and tell tall tales. One day he tells the king, “My daughter Marigold can spin straw into gold!” But of course she can’t! {name} and Lumi are her best friends, and they are very worried.',
  'The greedy king locks Marigold in a room full of straw, with a spinning wheel in the middle. “Spin all of this into gold by morning!” he says. {name} and Lumi climb in through the window to keep her company.',
  'POP! A little man in a tall pointy hat appears in a puff of stardust. “What will you give me if I spin it for you?” Marigold gives him her necklace. Whirr, whirr, whirr goes the wheel! By morning, the straw is gold!',
  'But the king wants more. He puts Marigold in a bigger room with even more straw. The little man pops in again, and this time she gives him her ring. Whirr, whirr! Gold again, glittering everywhere!',
  'The king wants even more! Marigold has nothing left to give. The little man grins. “Then guess my name in three days,” he says, “or you must come away to my mountain and spin for me forever!”',
  'On the first day, Marigold guesses every name she knows. “Is your name Bob? Fred? Sparkle? Bartholomew?” “No, no, NO!” he laughs, and pops away in a puff of stardust.',
  'On the second day, she tries the silliest names anyone can think of. “Is it Twinkletoes? Muffinpants? Spindlewhiskers?” “NO!” he giggles, spinning on one foot. “You’ll never, ever guess!”',
  'That night, {name} and Lumi follow his glittery stardust footprints deep into the woods. The little man is dancing around a tiny fire, chanting, “Tomorrow she’ll come, my mountain she’ll see, for nobody knows that Rumpelstiltskin is me!”',
  'On the third day, the little man rubs his hands together. “Well? What is my name?” Marigold looks at {name}, who gives a tiny wink. She smiles. “Is your name… Rumpelstiltskin?”',
  'His mouth drops open. He stomps his foot so hard that his pointy hat falls off. Then, all of a sudden, he sits down on the floor and sniffles. “Nobody ever asked my name before,” he says. “I just wanted a friend. I’m lonely.”',
  '“Then stay here and be our friend,” says Marigold kindly. He gives back her necklace and ring, and the king, seeing all this, learns that friends matter more than gold. He shares his gold with the whole town.',
  'Now Rumpelstiltskin runs a spinning school by the Moon River, and he is never lonely. Everyone in town knows his name, and they even sing it at his birthday party, every syllable of it. Well, almost.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'A miller by the Moon River likes to boast and tell tall tales. One day he tells the king, “My daughter Marigold can spin straw into gold!” But of course she can’t! {name} and Lumi are her best friends, and they are very, very worried.',
  'The greedy king locks Marigold in a room full of straw, with a spinning wheel in the middle. “Spin all of this into gold by morning!” he orders. {name} and Lumi climb in through the window to keep her company.',
  'POP! A little man in a tall pointy hat appears in a puff of stardust. “What will you give me if I spin it for you?” Marigold gives him her necklace. Whirr, whirr, whirr goes the wheel! By morning, every bit of straw is gold!',
  'But the king wants more. He puts Marigold in a bigger room with even more straw. The little man pops in again, and this time she gives him her ring. Whirr, whirr! Gold again, glittering from floor to ceiling!',
  'The king wants even more! Marigold has nothing left to give. The little man grins a sly grin. “Then guess my name in three days,” he says, “or you must come away to my mountain and spin for me forever!”',
  'On the first day, Marigold guesses every name she knows. “Is your name Bob? Fred? Sparkle? Bartholomew?” “No, no, NO!” he laughs, and pops away in a puff of stardust.',
  'On the second day, she tries the silliest names anyone can think of. “Is it Twinkletoes? Muffinpants? Spindlewhiskers? Sir Noodlenose?” “NO!” he giggles, spinning on one foot. “You’ll never, ever guess!”',
  'That night, {name} and Lumi follow his glittery stardust footprints deep into the woods. The little man is dancing around a tiny fire, chanting, “Tomorrow she’ll come, my mountain she’ll see, for nobody knows that Rumpelstiltskin is me!”',
  'On the third day, the little man rubs his hands together. “Well? What is my name?” Marigold looks at {name}, who gives her a tiny wink. She smiles. “Is your name… Rumpelstiltskin?”',
  'His mouth drops open. He stomps his foot so hard that his pointy hat falls off. Then, all of a sudden, he sits down on the floor and sniffles. “Nobody ever asked my name before,” he says. “I just wanted a friend. I’m so lonely up on my mountain.”',
  '“Then stay here and be our friend,” says Marigold kindly. He gives back her necklace and ring, and the king, seeing all this, learns that friends matter more than gold. He shares his gold with the whole town.',
  'Now Rumpelstiltskin runs a spinning school by the Moon River, and he is never lonely. Everyone in town knows his name, and they even sing it at his birthday party, every syllable of it. Well, almost.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'A miller by the Moon River likes to boast and tell tall tales. One day he tells the king, “My daughter Marigold can spin straw into gold!” But of course she can’t! {name} and Lumi are her best friends, and they are very, very worried about what the king will do.',
  'The greedy king locks Marigold in a room full of straw, with a spinning wheel in the middle. “Spin all of this into gold by morning,” he orders, “or you’ll stay in this tower forever!” {name} and Lumi climb in through the window to keep her company.',
  'POP! A little man in a tall pointy hat appears in a puff of stardust. “What will you give me if I spin it for you?” Marigold gives him her necklace. Whirr, whirr, whirr goes the wheel, all night long! By morning, every bit of straw is gold!',
  'But the king wants more. He puts Marigold in a bigger room with even more straw. The little man pops in again, and this time she gives him her ring. Whirr, whirr, whirr! Gold again, glittering from floor to ceiling!',
  'The king wants even more! Marigold has nothing left to give. The little man grins a sly grin. “Then guess my name in three days,” he says, “or you must come away to my mountain and spin for me forever and ever!”',
  'On the first day, Marigold guesses every name she knows. “Is your name Bob? Fred? Sparkle? Bartholomew? Clementine?” “No, no, NO!” he laughs, and pops away in a puff of stardust.',
  'On the second day, she tries the silliest names anyone can think of. “Is it Twinkletoes? Muffinpants? Spindlewhiskers? Sir Noodlenose the Third?” “NO!” he giggles, spinning on one foot. “You’ll never, ever, ever guess!”',
  'That night, {name} and Lumi follow his glittery stardust footprints deep into the woods. The little man is dancing around a tiny fire, kicking up his heels and chanting, “Tomorrow she’ll come, my mountain she’ll see, for nobody knows that Rumpelstiltskin is me!”',
  'On the third day, the little man rubs his hands together. “Well? What is my name?” Marigold looks at {name}, who gives her a tiny wink. She takes a deep breath and smiles. “Is your name… Rumpelstiltskin?”',
  'His mouth drops open. He stomps his foot so hard that his pointy hat falls off and rolls across the floor. Then, all of a sudden, he sits down and sniffles. “Nobody ever asked my name before,” he says. “I just wanted a friend. I’m so lonely up on my mountain.”',
  '“Then stay here and be our friend,” says Marigold kindly. He gives back her necklace and ring, and the king, seeing all this, finally learns that friends matter far more than gold. He shares his gold with the whole town and builds a new playground.',
  'Now Rumpelstiltskin runs a spinning school by the Moon River, and he is never lonely again. Everyone in town knows his name, and they even sing it at his birthday party, every single syllable of it. Well, almost.',
];

export default {
  id: 'rumpelstiltskin-and-the-stardust-wheel',
  title: 'Rumpelstiltskin and the Stardust Wheel',
  mood: 'daytime',
  genre: 'fairytales',
  source: { tale: 'Rumpelstiltskin', origin: 'The Brothers Grimm, Germany, 1812' },
  blurb:
    'A boastful miller, a greedy king and a room full of straw! A little man spins it into gold, but then Marigold must guess his name. {name} and Lumi follow his footprints into the woods.',
  lesson:
    'Don’t boast or tell fibs, and remember that friends matter more than gold. Sometimes a grumpy person just needs someone to ask their name.',
  artStyle:
    'Soft painterly storybook art with a gentle galaxy glow: a tower room heaped with straw and a wooden spinning wheel, piles of glittering gold thread, a little man in a tall pointy hat with stardust puffs, a girl with marigold-orange hair, a boastful miller, a pompous king in a big crown, a starlit wood with a tiny campfire and glittery footprints, warm and funny, never scary. Lumi is a small orange fox with a softly glowing tail.',
  scenes: [
    'The miller boasting to the king; Marigold, the child and Lumi looking alarmed.',
    'Marigold in a room full of straw; the child and Lumi climbing in the window.',
    'POP! A little man in a pointy hat spinning straw into gold all night.',
    'A bigger room of straw; the little man taking Marigold’s ring; gold everywhere.',
    'The little man grinning slyly: “Guess my name!”',
    'Marigold guessing names; the little man laughing, “No!”',
    'Marigold trying silly names; the little man spinning on one foot.',
    'The child and Lumi peeking from bushes; the little man dancing around a fire, singing.',
    'Marigold smiling: “Is your name… Rumpelstiltskin?” The child winking.',
    'The little man’s hat falling off; then him sitting and sniffling.',
    'Marigold inviting him to stay; the king sharing gold with the town.',
    'Rumpelstiltskin teaching a spinning class; a birthday party with a banner.',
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
      ask: 'How should {name} help Marigold feel braver in the straw room: give her a hug, or tell her a funny joke?',
      options: [
        {
          icon: '🤗',
          label: 'Give a hug',
          line: '{name} gives Marigold a big hug. Then, suddenly, there’s a funny little sound…',
        },
        {
          icon: '😄',
          label: 'Funny joke',
          line: '{name} tells a funny joke, and Marigold giggles. Then, suddenly, there’s a funny little sound…',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} remember the little man’s long name: say it over and over, or clap it out?',
      options: [
        {
          icon: '🎵',
          label: 'Say it',
          line: '{name} says it softly all the way back: “Rum-pel-stilts-kin!”',
        },
        {
          icon: '👏',
          label: 'Clap it out',
          line: '{name} claps it out all the way back: “Rum-pel-stilts-kin!” Clap, clap, clap, clap!',
        },
      ],
    },
  ],
} satisfies StarterStory;
