import type { PageTexts, StarterStory } from '../types';

// Question and answer: Bramble asks “What if…?”, a friend answers, and the
// questions roll along (sometimes with Bramble rolling too) until the child
// asks a what-if of a very different kind.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Bramble asks, “What if…?”',
  'Her backpack is FULL.',
  '“What if it rains?” “Splash!” Hi, {name}!',
  '“What if we get lost?” “I’ll howl!”',
  '“A bear?” “Hello! It’s me!”',
  'A big what-if. Curl up! Roll!',
  'Blackberries on her spines!',
  'Snacks for everyone!',
  'A stream. Slippery!',
  'The rope! Hold on!',
  '{name} asks, “What if it’s wonderful?”',
  '“What if there’s a swing?”',
  'The Big Oak! A swing!',
  'Rain! Umbrella! Splash!',
  '“What if we come back?”',
  'See you tomorrow, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Bramble the hedgehog. She worries a lot. She always asks, “What if?” What if this? What if that?',
  'Today the friends are going for a walk to a big tree. Bramble has a rope, an umbrella and a sock in her bag. “What if we need them?”',
  '“Are you ready, {name}?” asks Lumi the fox. “What if it rains?” asks Bramble. “Then we’ll splash in the puddles!” says Lumi.',
  'Off they go. “What if we get lost?” asks Bramble. “Then I’ll howl,” says Luna the wolf pup. “You’ll hear me, and you’ll find me.”',
  '“What if there’s a bear?” asks Bramble. “There is a bear,” says Barnaby. “It’s me! Hello!” Bramble laughs a little.',
  'Now they’re on top of a hill. “What if the big tree is gone?” Bramble is so worried that she rolls up in a ball. Then the ball starts to roll!',
  'She rolls down the hill and right into a berry bush. She has pointy spines all over her back. Now there are berries stuck on them!',
  'Everyone runs down to her. “Are you okay?” “Yes! Look, I have snacks!” says Bramble. They all eat the berries off her back.',
  'Then they have to cross some water. They walk on the stones, but the stones are wet. “What if someone falls in?” asks Bramble.',
  'Bramble has a rope in her bag! They all hold on to it, and nobody falls in. “I’m glad you asked what if,” says Dream the bunny.',
  '“Can I ask a what if, too?” says {name}. “What if it’s wonderful?” Bramble stops. She never thought of that!',
  'So Bramble tries it. “What if the big tree is still there?” she says. “What if it has a swing?” says {name}.',
  'And there it is! The big tree is still there. And look! It does have a swing!',
  'They eat their lunch under the tree. Then it starts to rain! Everyone gets under Bramble’s umbrella. Then they splash in the puddles.',
  'Now it’s time to go home. Bramble still asks what if. But now she says, “What if we do this again tomorrow?”',
  '“What if we do?” says {name}. Now that’s a happy what if! See you tomorrow, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Bramble the hedgehog has a question. Bramble always has a question. It usually starts with “What if…?”',
  'Today the friends are hiking to the Big Oak for a picnic. Bramble packed her backpack: a rope, an umbrella, bandages, a whistle and a spare sock. “What if we need them?”',
  '“Ready, {name}?” asks Lumi. “What if it rains?” asks Bramble. “Then we’ll splash in the puddles,” says Lumi.',
  'Off they go. “What if we get lost?” asks Bramble. “Then I’ll howl,” says Luna, “and everyone will find me.”',
  '“What if there’s a bear?” asks Bramble. “There IS a bear,” says Barnaby. “It’s me. Hello.” Bramble giggles, just a little.',
  'At the top of a hill, Bramble thinks of a really big what-if. “What if the Big Oak isn’t there anymore?” It’s so big, she curls up into a tight, prickly ball. Then she starts to roll.',
  'Down the hill she rolls, bumpity-bump, right through a blackberry bush. When she uncurls, there are blackberries stuck all over her spines. “Oh,” says Bramble. “Snacks.”',
  'Everyone runs down after her. “Are you okay?” Bramble nods and shares the berries. A hedgehog has about five thousand spines. That is a lot of blackberries.',
  'Then they come to a stream. The stepping stones are slippery, and Dream wobbles. “What if someone falls in?” says Bramble. And this time, everyone looks at her backpack.',
  'Out comes the rope! Lumi ties one end to a tree. Luna holds the other end. Everyone crosses safely, holding on. “Good what-if, Bramble,” says Dream.',
  '{name} has an idea. “Bramble, can I ask a what-if too?” “Okay,” says Bramble. “What if… it’s wonderful?” Bramble blinks. She has never thought of that one.',
  '“What if the Big Oak is still there?” says Bramble slowly. “What if it’s even bigger?” “What if there’s a swing?” says {name}.',
  'Around the last corner, there it is: the Big Oak, as big as ever. And there IS a swing. And a bird’s nest. And the sun is coming out.',
  'They have their picnic. Then it does rain, just a little. Bramble opens her umbrella, and everyone squeezes under it. Then they splash in the puddles, just like Lumi said.',
  'On the way home, Bramble still asks what-ifs. She always will. But now some of them sound like this: “What if we do this again tomorrow?”',
  '“What if,” says {name}, “we do?” See you tomorrow, Bramble. See you tomorrow, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Bramble the hedgehog has a question. Bramble always has a question. Most of them start with the same two words: “What if…?”',
  'Today the friends are hiking all the way to the Big Oak for a picnic. Bramble packed her backpack: a rope, an umbrella, bandages, a whistle and a spare sock. “What if we need them?”',
  '“Ready, {name}?” asks Lumi, bouncing. “What if it rains?” asks Bramble. “Then we’ll splash in all the puddles,” says Lumi.',
  'Off they go. “What if we get lost?” asks Bramble. “Then I’ll howl my loudest howl,” says Luna, “and everyone will find me.”',
  '“What if there’s a bear?” asks Bramble, looking around. “There IS a bear,” says Barnaby, slowly. “It’s me. Hello.” Bramble giggles, just a little.',
  'At the top of a hill, Bramble thinks of a really big what-if. “What if the Big Oak isn’t there anymore?” It’s so big that she curls up into a tight, prickly ball, the way hedgehogs do. Then she starts to roll.',
  'Down the hill she rolls, bumpity-bump, faster and faster, right through a blackberry bush. When she uncurls, there are blackberries stuck all over her spines. “Oh,” says Bramble. “Snacks.”',
  'Everyone runs down after her. “Are you okay?” Bramble nods and shares the berries. A hedgehog has about five thousand spines. That is a lot of blackberries.',
  'Then they come to a stream. The stepping stones are wet and slippery, and Dream wobbles. “What if someone falls in?” says Bramble. And this time, everyone looks at her backpack.',
  'Out comes the rope! Lumi ties one end to a tree. Luna holds the other end tight. Everyone crosses safely, holding on, one by one. “Good what-if, Bramble,” says Dream.',
  '{name} has an idea. “Bramble, can I ask a what-if too?” “Okay,” says Bramble. “What if… it’s wonderful?” Bramble blinks. She has never thought of that one before.',
  '“What if the Big Oak is still there?” says Bramble slowly. “What if it’s even bigger than before?” “What if there’s a swing?” says {name}.',
  'Around the very last corner, there it is: the Big Oak, as big as ever. And there IS a swing. And a bird’s nest with three babies. And the sun is coming out.',
  'They have their picnic. Then it does rain, just a little. Bramble opens her umbrella, and everyone squeezes underneath it. Then they splash in the puddles, just like Lumi said.',
  'On the way home, Bramble still asks what-ifs. She always will; it’s just how she is. But now some of them sound like this: “What if we do this again tomorrow?”',
  '“What if,” says {name}, “we do?” See you tomorrow, Bramble. See you tomorrow, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Bramble the hedgehog has a question. Bramble always has a question. Most of them start with the same two little words, and they go round and round in her head: “What if…?”',
  'Today the friends are hiking all the way to the Big Oak for a picnic. Bramble packed her backpack very carefully: a rope, an umbrella, bandages, a whistle and a spare sock. “What if we need them?”',
  '“Ready, {name}?” asks Lumi, bouncing on the spot. “What if it rains?” asks Bramble. “Then we’ll splash in all the puddles,” says Lumi. “Every single one.”',
  'Off they go down the path. “What if we get lost?” asks Bramble. “Then I’ll howl my loudest howl,” says Luna, “and everyone will find me.”',
  '“What if there’s a bear?” asks Bramble, looking around at the trees. “There IS a bear,” says Barnaby, slowly. “It’s me. Hello.” Bramble giggles, just a little.',
  'At the top of a hill, Bramble thinks of a really, really big what-if. “What if the Big Oak isn’t there anymore?” It’s so big that she curls up into a tight, prickly ball, the way hedgehogs do. Then she starts to roll.',
  'Down the hill she rolls, bumpity-bump, faster and faster, right through the middle of a blackberry bush. When she uncurls, there are blackberries stuck all over her spines. “Oh,” says Bramble. “Snacks.”',
  'Everyone runs down after her. “Are you okay?” Bramble nods and shares the berries around. A hedgehog has about five thousand spines. That is a lot of blackberries, and everyone gets purple fingers.',
  'Then they come to a stream. The stepping stones are wet and slippery, and Dream wobbles on the first one. “What if someone falls in?” says Bramble. And this time, everyone looks at her backpack.',
  'Out comes the rope! Lumi ties one end to a tree. Luna holds the other end tight. Everyone crosses safely, holding on, one by one. “Good what-if, Bramble,” says Dream, giving her a careful hug.',
  '{name} has an idea. “Bramble, can I ask a what-if too?” “Okay,” says Bramble. “What if… it’s wonderful?” Bramble blinks. She has never, ever thought of that kind of what-if before.',
  '“What if the Big Oak is still there?” says Bramble slowly, trying it out. “What if it’s even bigger than before?” “What if there’s a swing?” says {name}. “What if there are birds?” says Luna.',
  'Around the very last corner, there it is: the Big Oak, as big as ever, bigger even. And there IS a swing. And a bird’s nest with three fluffy babies. And the sun is coming out.',
  'They have their picnic under the branches. Then it does rain, just a little. Bramble opens her umbrella, and everyone squeezes underneath it, giggling. Then they splash in the puddles, just like Lumi said.',
  'On the way home, Bramble still asks what-ifs. She always will; it’s just how her head works. But now some of them sound like this: “What if we do this again tomorrow?”',
  '“What if,” says {name}, “we do?” See you tomorrow, Bramble. See you tomorrow, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Bramble the hedgehog has a question. Bramble always has a question. Most of them start with the same two little words, and they go round and round in her head like leaves in the wind: “What if…?”',
  'Today the friends are hiking all the way to the Big Oak for a picnic. Bramble packed her backpack very, very carefully: a rope, an umbrella, bandages, a whistle and a spare sock. “What if we need them?”',
  '“Ready, {name}?” asks Lumi, bouncing on the spot. “What if it rains?” asks Bramble. “Then we’ll splash in all the puddles,” says Lumi. “Every single one, even the small ones.”',
  'Off they go down the winding path. “What if we get lost?” asks Bramble. “Then I’ll howl my loudest, longest howl,” says Luna, “and everyone will find me.”',
  '“What if there’s a bear?” asks Bramble, looking around at the shadowy trees. “There IS a bear,” says Barnaby, slowly. “It’s me. Hello.” Bramble giggles, just a little, behind her paw.',
  'At the top of a hill, Bramble thinks of a really, really big what-if. “What if the Big Oak isn’t there anymore?” It’s so big that she curls up into a tight, prickly ball, the way hedgehogs do when they’re worried. Then she starts to roll.',
  'Down the hill she rolls, bumpity-bump, faster and faster, right through the middle of a blackberry bush. When she uncurls, there are juicy blackberries stuck all over her spines. “Oh,” says Bramble. “Snacks.”',
  'Everyone runs down after her. “Are you okay?” Bramble nods and shares the berries around. A hedgehog has about five thousand spines. That is a lot of blackberries, and everyone ends up with purple fingers.',
  'Then they come to a stream. The stepping stones are wet and slippery, and Dream wobbles on the very first one. “What if someone falls in?” says Bramble. And this time, everyone turns and looks at her backpack.',
  'Out comes the rope! Lumi ties one end to a tree. Luna holds the other end tight. Everyone crosses safely, holding on, one by one, even Barnaby. “Good what-if, Bramble,” says Dream, giving her a very careful hug.',
  '{name} has an idea. “Bramble, can I ask a what-if too?” “Okay,” says Bramble. “What if… it’s wonderful?” Bramble blinks. She has never, ever thought of that kind of what-if before. Not even once.',
  '“What if the Big Oak is still there?” says Bramble slowly, trying it out like a new pair of shoes. “What if it’s even bigger than before?” “What if there’s a swing?” says {name}. “What if there are birds?” says Luna.',
  'Around the very last corner, there it is: the Big Oak, as big as ever, bigger even. And there IS a swing, hanging from a low branch. And a bird’s nest with three fluffy babies. And the sun is coming out.',
  'They have their picnic under the wide branches. Then it does rain, just a little. Bramble opens her umbrella, and everyone squeezes underneath it, giggling. Then they splash in the puddles, just like Lumi said they would.',
  'On the way home, Bramble still asks what-ifs. She always will; it’s just how her busy head works. But now some of them sound a little different, like this: “What if we do this again tomorrow?”',
  '“What if,” says {name}, “we do?” See you tomorrow, Bramble. See you tomorrow, {name}.',
];

export default {
  id: 'what-if-said-bramble',
  title: 'What If? Said Bramble',
  mood: 'daytime',
  genre: 'friends',
  blurb:
    'Bramble the hedgehog worries about everything: rain, getting lost, bears. On the hike to the Big Oak her backpack saves the day, and {name} teaches her a brand-new kind of what-if.',
  lesson: 'Worries are okay, and it helps to wonder what might go right, too.',
  artStyle:
    'Warm, gently funny countryside picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). Bramble is a small round hedgehog with a worried little face, soft brown spines and a much-too-big backpack with things poking out (rope, umbrella, sock). Each “What if…?” appears as a small thought cloud above her, growing bigger with bigger worries; answers appear in friends’ speech bubbles. A winding path, a hill, a blackberry bush, a stream with stepping stones, the huge Big Oak with a swing. Friends: Lumi (a small fox with a glowing tail), Luna (a grey wolf pup), Barnaby (a big bear in a striped nightcap), Dream (a white bunny).',
  scenes: [
    'Bramble with a thought cloud saying “What if…?”',
    'Bramble’s overstuffed backpack, everything labeled.',
    'The friends setting off; Lumi bouncing.',
    'Luna demonstrating a howl.',
    'Barnaby waving: “It’s me. Hello.”',
    'Bramble curling into a ball at the top of a hill.',
    'Bramble rolling through a blackberry bush.',
    'Bramble covered in blackberries, sharing them.',
    'A slippery stream; Dream wobbling.',
    'The rope tied to a tree; everyone crossing.',
    'The child asking a what-if; Bramble blinking.',
    'Happy what-if clouds: a swing, birds, a big tree.',
    'The Big Oak with a swing and a bird’s nest.',
    'Everyone under Bramble’s umbrella, then splashing.',
    'Walking home at sunset, Bramble smiling.',
    'Bramble waving goodbye.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'What should {name} bring on the hike: a snack, or a magnifying glass?',
      options: [
        {
          icon: '🍎',
          label: 'A snack',
          line: '{name} packs a crunchy apple, just in case.',
        },
        {
          icon: '🔍',
          label: 'A magnifying glass',
          line: '{name} packs a magnifying glass, for looking at bugs.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'What wonderful what-if should {name} ask next: “What if there’s a rainbow?” or “What if we see baby birds?”',
      options: [
        {
          icon: '🌈',
          label: 'A rainbow?',
          line: '“What if there’s a rainbow?” asks {name}. Bramble smiles.',
        },
        {
          icon: '🐣',
          label: 'Baby birds?',
          line: '“What if we see baby birds?” asks {name}. Bramble smiles.',
        },
      ],
    },
  ],
} satisfies StarterStory;
