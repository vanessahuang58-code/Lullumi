import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Two sisters. Two roses.',
  'Knock, knock! A bear!',
  'Play with the bear!',
  'Spring. Bye, bear!',
  'Stuck! Snip, snip!',
  'Stuck again! Snip!',
  'Whoosh! Hold on!',
  'A sad little man.',
  '“I took it,” he says.',
  'Flash! A prince!',
  'Sorry. Friends now.',
  'Two roses. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'On a snowy moon, there is a little house. Two sisters live there, Snow White and Rose Red. {name} and Lumi come to stay for the winter.',
  'One cold night, knock, knock! There is a big bear at the door. He is covered in snow. “Please, may I come in and get warm?”',
  'The bear is nice and gentle. He comes back every night, all winter long. They play on the rug, and he is like a giant teddy bear.',
  'Then spring comes, and the bear has to go. “Somebody took my magic stone,” he says. “It glows like a star. I have to find it.” They wave goodbye.',
  'One day, they see a grumpy little man in the woods. His long beard is stuck in a log! Rose Red cuts off the end to get him out. Snip! “My beard!” he shouts. He doesn’t say thank you.',
  'The next day, his beard is stuck in his fishing line. A big fish is pulling him in! Snip! They help him again. “My beard again!” he shouts. He still doesn’t say thank you.',
  'The next day, a big wind picks up the little man like a kite! They grab his boots and pull him down. “You messed up my coat!” he says.',
  'Then the little man sits on a rock and starts to cry. “Nobody was ever nice to me before,” he says. “You helped me three times. And I did something bad.”',
  'He pulls out a glowing stone. It’s the bear’s stone! “I took it from a prince,” he says. “Without his stone, a magic spell turned him into a bear.”',
  'Just then, the bear comes out of the trees. “I’m sorry,” says the little man, and he gives back the stone. Flash! The bear turns into a prince!',
  '“I forgive you,” the prince tells the little man. Then they all have a big dinner together. The little man smiles for the very first time.',
  'Now the prince comes to visit every winter. White roses and red roses grow next to the little house. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On a snowy little moon is a cottage with two rose bushes, one white and one red. Two sisters live there: gentle Snow White and lively Rose Red. {name} and Lumi have come to stay for the winter.',
  'One snowy night there is a knock at the door. Knock, knock! It’s a big black bear, covered in snow. “Please, may I warm up by your fire?” he asks politely.',
  'All winter long, the bear comes every evening. The girls brush the snow off his fur, and they all play and roll on the rug. He is as gentle as a giant teddy bear.',
  'When spring comes, the bear says goodbye. “I must go and look for my lost starlight stone.” As he leaves, Snow White sees a glint of gold under his fur.',
  'In the woods, they find a little man with a long white beard stuck in a log. “Don’t just stand there! Help me!” Rose Red snips his beard free. “You cut my beautiful beard!” he grumbles.',
  'The next day, they find him at the pond. His beard is tangled in his fishing line, and a big fish is pulling him in! Snip! “My beard again!” he huffs. He doesn’t say thank you.',
  'The next day, a big wind lifts the little man up by his beard like a kite! The girls grab his boots and pull him down. “You wrinkled my coat!” he grumbles.',
  'The little man sits down on a rock and starts to cry. “Nobody has ever helped me before,” he sniffles. “And I did something bad.”',
  'He pulls out a glowing stone. “I took this from a prince, because I was jealous. Without it, a spell turned him into a bear.”',
  'Just then, the bear walks out of the trees. The little man holds out the stone and says, “I’m sorry.” FLASH! The bear turns into a prince in a golden coat.',
  'Prince Bram smiles and forgives the little man. Then everyone goes to the castle for a big feast, and the little man smiles for the very first time.',
  'Now Prince Bram visits the cottage every winter, and the white roses and red roses bloom side by side. Goodnight, Snow White. Goodnight, Rose Red. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On a snowy little moon is a cottage with two rose bushes, one white and one red. Two sisters live there with their mother: gentle Snow White, who loves to read, and lively Rose Red, who loves to sing. {name} and Lumi have come to stay for the winter.',
  'One snowy night there is a knock at the door. Knock, knock, knock! It’s a big black bear, covered in snowflakes. “Please don’t be afraid,” he says politely. “May I warm up by your fire?”',
  'All winter long, the bear comes every evening. The girls brush the snow off his thick fur, and they all play games and roll around on the rug. He is as gentle as a giant teddy bear.',
  'When spring comes, the bear says goodbye. “I must go and look for my lost starlight stone.” As he squeezes through the door, Snow White sees a glint of gold under his fur.',
  'In the woods, they find a little man with a long white beard stuck in a fallen log. “Don’t just stand there! Help me!” Rose Red snips his beard free with her scissors. “You cut my beautiful beard!” he grumbles.',
  'The next day, they find him at the pond. His beard is tangled in his fishing line, and a big fish is pulling him into the water! Snip! “My beard again!” he huffs. He still doesn’t say thank you.',
  'The next day, a big gust of wind lifts the little man up by his beard like a kite! The girls grab his boots and pull him safely down. “You wrinkled my best coat!” he grumbles.',
  'The little man sits down on a rock, and suddenly he starts to cry. “Nobody has ever helped me before,” he sniffles. “And you helped me three times. But I did something very bad.”',
  'He pulls out a stone that glows like a little star. “I took this from a prince, because I was jealous of his castle. Without it, a spell turned him into a bear.”',
  'Just then, the bear walks out of the trees. The little man holds out the stone with shaking hands and says, “I’m sorry.” FLASH! The bear turns into a prince in a golden coat.',
  'Prince Bram smiles and forgives the little man. Then everyone goes to the castle for a big feast, and the little man, whose name is Thistle, smiles for the very first time in years.',
  'Now Prince Bram visits the cottage every winter, and the white roses and the red roses bloom side by side by the door. Goodnight, Snow White. Goodnight, Rose Red. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On a snowy little moon is a cottage with two rose bushes, one white and one red. Two sisters live there with their mother: gentle Snow White, who loves to read, and lively Rose Red, who loves to sing and run. {name} and Lumi have come to stay for the winter.',
  'One snowy night there is a knock at the door. Knock, knock, knock! It’s a big black bear, covered in snowflakes from nose to tail. “Please don’t be afraid,” he says politely. “May I warm up by your fire?”',
  'All winter long, the bear comes every evening. The girls brush the snow off his thick fur, and they all play games and roll around on the rug together. He is as gentle as a giant teddy bear.',
  'When spring comes, the bear says goodbye. “I must go and look for my lost starlight stone.” As he squeezes through the door, his fur catches on the latch, and Snow White sees a glint of gold underneath.',
  'In the woods, they find a little man with a long white beard stuck in a fallen log. “Don’t just stand there! Help me!” Rose Red snips his beard free with her little scissors. “You cut my beautiful beard!” he grumbles.',
  'The next day, they find him at the pond. His beard is tangled in his fishing line, and a big fish is pulling him into the water! Snip! “My beard again!” he huffs. He still doesn’t say thank you.',
  'The next day, a big gust of wind lifts the little man up by his long beard like a kite! The girls grab his boots and pull him safely down. “You wrinkled my best coat!” he grumbles.',
  'The little man sits down on a rock, and suddenly he starts to cry. “Nobody has ever helped me before,” he sniffles. “And you helped me three times, even when I was rude. But I did something very bad.”',
  'He pulls out a stone that glows like a little star. “I took this from a prince, because I was jealous of his castle. Without it, a spell turned him into a bear, and he’s been searching ever since.”',
  'Just then, the bear walks out of the trees. The little man holds out the stone with shaking hands and says, “I’m so sorry.” FLASH! The bear turns into a prince in a golden coat.',
  'Prince Bram smiles and forgives the little man. Then everyone goes to the castle for a big feast, and the little man, whose name is Thistle, smiles for the very first time in years.',
  'Now Prince Bram visits the cottage every winter, and the white roses and the red roses bloom side by side by the door. Goodnight, Snow White. Goodnight, Rose Red. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On a snowy little moon is a cottage with two rose bushes by the door, one white and one red. Two sisters live there with their mother: gentle Snow White, who loves to read by the fire, and lively Rose Red, who loves to sing and run in the meadows. {name} and Lumi have come to stay for the winter.',
  'One snowy night there is a knock at the door. Knock, knock, knock! It’s a big black bear, covered in snowflakes from nose to tail. “Please don’t be afraid,” he says politely. “I’m half frozen. May I warm up by your fire?”',
  'All winter long, the bear comes every evening. The girls brush the snow off his thick fur, and they all play games and roll around on the rug together, laughing. He is as gentle as a giant teddy bear.',
  'When spring comes, the bear says goodbye. “I must go and look for my lost starlight stone.” As he squeezes through the door, his fur catches on the latch, and Snow White sees a glint of gold shining underneath.',
  'In the woods, they find a little man with a long white beard stuck in a fallen log. “Don’t just stand there gawking! Help me!” Rose Red snips his beard free with her little scissors. “You cut my beautiful beard!” he grumbles.',
  'The next day, they find him at the pond. His beard is tangled in his fishing line, and a big fish is pulling him into the water! Snip! “My beard again!” he huffs, stomping off. He still doesn’t say thank you.',
  'The next day, a big gust of wind lifts the little man up by his long beard like a kite! The girls grab his boots and pull with all their might until he is safely down. “You wrinkled my best coat!” he grumbles.',
  'The little man sits down on a rock, and suddenly he starts to cry. “Nobody has ever helped me before,” he sniffles. “And you helped me three times, even when I was rude to you. But I did something very bad.”',
  'He pulls out a stone that glows like a little star. “I took this from a prince, because I was jealous of his castle. Without it, a spell turned him into a bear, and he has been searching for it ever since.”',
  'Just then, the bear walks slowly out of the trees. The little man holds out the stone with shaking hands and says, “I’m so sorry.” FLASH! The bear turns into a prince in a golden coat.',
  'Prince Bram smiles and forgives the little man, because the girls have shown him how much kindness can change. Then everyone goes to the castle for a big feast, and the little man, whose name is Thistle, smiles for the very first time in years.',
  'Now Prince Bram visits the cottage every winter, and the white roses and the red roses bloom side by side by the door. Goodnight, Snow White. Goodnight, Rose Red. Goodnight, {name}.',
];

export default {
  id: 'snow-white-and-rose-red-on-the-snowy-moon',
  title: 'Snow White and Rose Red on the Snowy Moon',
  mood: 'bedtime',
  genre: 'fairytales',
  source: { tale: 'Snow White and Rose Red', origin: 'The Brothers Grimm, Germany, 1837' },
  blurb:
    'Two sisters, a gentle bear who knocks on a snowy night, and a grumpy little man who never says thank you. {name} and Lumi learn how kindness can break a spell.',
  lesson:
    'Keep being kind, even to grumpy people; kindness can change hearts and set things right.',
  artStyle:
    'Soft painterly storybook art with a gentle galaxy glow: a snowy little moon with a cozy cottage, a white rose bush and a red rose bush by the door, a warm fireplace, two sisters (one in white with dark hair, one in red with curly hair), a huge gentle black bear with a glint of gold under his fur, a grumpy little man with an enormously long white beard, a pond, a windy meadow, a glowing starlight stone, a prince in a golden coat, cozy and calm. Lumi is a small orange fox with a softly glowing tail.',
  scenes: [
    'A cottage on a snowy moon with a white and a red rose bush; the two sisters, the child and Lumi.',
    'A snowy bear at the door, asking politely to come in.',
    'Everyone playing with the gentle bear on the rug by the fire.',
    'The bear leaving in spring; a glint of gold under his fur on the latch.',
    'A grumpy little man with his long beard stuck in a log; Rose Red with scissors.',
    'The little man’s beard tangled in a fishing line; a big fish pulling.',
    'The little man lifted by the wind like a kite; the girls holding his boots.',
    'The little man crying on a rock; Snow White sitting beside him.',
    'The little man holding out a glowing starlight stone.',
    'FLASH! The bear turning into a prince in a golden coat.',
    'A castle feast; the little man smiling for the first time.',
    'White and red roses blooming side by side; the cottage at night.',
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
      ask: 'How should {name} welcome the snowy bear: brush the snow off his fur, or bring him a warm blanket?',
      options: [
        {
          icon: '🪮',
          label: 'Brush his fur',
          line: '{name} brushes the snow off his fur. The bear sighs happily by the fire.',
        },
        {
          icon: '🛏️',
          label: 'Warm blanket',
          line: '{name} tucks a warm blanket around the bear. He sighs happily by the fire.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} say to the grumbling little man: “You’re welcome anyway!”, or “Are you okay?”',
      options: [
        {
          icon: '😊',
          label: 'You’re welcome!',
          line: '“You’re welcome anyway!” says {name} with a smile. The little man blinks.',
        },
        {
          icon: '💛',
          label: 'Are you okay?',
          line: '“Are you okay?” asks {name}. The little man blinks. Nobody has ever asked him that.',
        },
      ],
    },
  ],
} satisfies StarterStory;
