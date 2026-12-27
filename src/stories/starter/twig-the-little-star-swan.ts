import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Crack, crack! Ducklings!',
  'One big egg. Hello, Twig!',
  '“You look different!”',
  'Trip! Big feet!',
  'Off we go, Twig!',
  'No eggs? No purr?',
  'Brr! A warm cottage.',
  'Spring! Fly, Twig!',
  'Swans! So pretty!',
  'Look! A swan! Twig!',
  '“Welcome!” “Sorry!”',
  'Goodnight, Twig. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Mama Duck has a nest by Star Lake. Her eggs hatch. Crack, crack! Out come five fluffy yellow ducklings! But there is one more egg, and it’s very big.',
  'Crack! The big egg opens. Out comes a big gray baby bird! He doesn’t look like the others. “Hello, Twig!” say {name} and Lumi.',
  'The ducklings stare at him. “You don’t look like us,” they say. “We say quack. You say honk!” Twig feels sad.',
  'Twig trips on his big feet. He is too big to swim in the tall grass with the ducklings. Mama Duck loves him, but Twig feels like he doesn’t fit in.',
  'One morning, Twig goes to look for a place where he fits in. {name} and Lumi don’t want him to go alone, so they go with him.',
  'They come to a farm. “Can you lay eggs?” asks a hen. No. “Can you purr?” asks a cat. No. “Then this isn’t the place for you,” they say.',
  'Then winter comes, and it’s very cold. A kind old woman lets them come in. They sit by her warm fire all winter long.',
  'At last, it’s spring! Twig has grown a lot. His wings are big and strong now. Up he flies, all the way back to Star Lake!',
  'There are beautiful white birds on the lake. They are swans, and they glow like stars. Twig is shy. “They won’t want me,” he says.',
  'Then Twig looks down at the water and sees himself. He isn’t gray now. He is a beautiful white swan! He was a baby swan all along!',
  '“Welcome!” say the swans. “You are one of us!” Then the ducklings swim over. “We’re sorry we were mean,” they say. “We think you’re wonderful.”',
  'Now Twig swims on the lake with the swans. And every day, he goes to see Mama Duck and the ducklings too. Goodnight, Twig.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In a nest by Star Lake, Mama Duck’s eggs begin to hatch. Crack, crack, crack! Out pop five fluffy yellow ducklings. But the biggest egg is still waiting.',
  'At last, CRACK! Out tumbles a big, gray, wobbly duckling with very big feet. {name} and Lumi are the first to say hello. “Welcome, Twig!”',
  'The other ducklings stare at him. “You don’t look like us,” they say. “And you honk instead of quack!” Twig feels very, very different.',
  'When the ducklings waddle in a line, Twig trips over his big feet. When they swim, he is too big for the reeds. Mama Duck loves him, but Twig feels like he doesn’t fit.',
  'One morning, Twig decides to go and find where he belongs. {name} and Lumi don’t want him to go alone, so they go with him.',
  'At a farm, the hen asks, “Can you lay eggs?” No. The cat asks, “Can you purr?” No. “Then you don’t belong here,” they say. Twig sighs.',
  'Then winter comes, and the pond freezes. A kind old woman sees them shivering and lets them sit by her warm, crackly fire all winter long.',
  'When spring comes at last, Twig stretches his wings. They feel big and strong! Up, up he flies, with {name} and Lumi waving below, all the way to Star Lake.',
  'On the lake glide beautiful white swans, glowing softly in the evening light. Twig lands at the edge, shy. “They won’t want someone like me,” he whispers.',
  'Then Twig looks down into the still water and sees… a beautiful white swan with a long neck. It’s him! He was never a duckling at all.',
  'The swans bow their necks and say, “Welcome! You’re one of us!” Then Mama Duck and the ducklings paddle over. “We’re sorry. You are wonderful, just the way you are.”',
  'Now Twig glides on Star Lake with the swans, and every evening he visits his duck family. Different is wonderful. Goodnight, Twig. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In a cozy nest by Star Lake, Mama Duck’s eggs begin to hatch. Crack, crack, crack! Out pop five fluffy yellow ducklings, peeping. But the biggest egg is still sitting there, waiting.',
  'At last, CRACK! Out tumbles a big, gray, wobbly duckling with a long neck and very big feet. {name} and Lumi are the very first to say hello. “Welcome to the world, Twig!”',
  'The other ducklings stare at him with round eyes. “You don’t look like us,” they say. “You’re so big. And you honk instead of quack!” Twig feels very, very different.',
  'When the ducklings waddle in a neat line, Twig trips over his big feet. When they swim through the reeds, he gets stuck. Mama Duck loves him dearly, but Twig feels like he just doesn’t fit.',
  'One misty morning, Twig decides to go and find where he belongs. {name} and Lumi don’t want him to go all alone, so they pack some snacks and go with him.',
  'At a farm, the hen asks, “Can you lay eggs?” No. The cat asks, “Can you purr?” No. “Then you don’t belong here,” they say, not unkindly, but Twig’s head droops.',
  'Then winter comes, and the ponds freeze hard. A kind old woman sees them shivering by her gate and lets them sit by her warm, crackly fire all winter long.',
  'When spring comes at last, Twig stretches his wings. They feel big and strong and new! Up, up he flies, with {name} and Lumi running and waving below, all the way to Star Lake.',
  'On the lake glide the most beautiful white swans, glowing softly in the evening light. Twig lands at the very edge, feeling shy. “They won’t want someone like me,” he whispers.',
  'Then Twig looks down into the still, starry water and sees… a beautiful white swan with a long, graceful neck. It’s him! He was never a duckling at all. He was a swan all along.',
  'The swans bow their necks to him and say, “Welcome, friend! You’re one of us!” Then Mama Duck and the ducklings paddle over. “We’re sorry we said you didn’t fit,” they say. “You are wonderful, just the way you are.”',
  'Now Twig glides on Star Lake with the swans, and every evening he flies over to visit his duck family. Different is wonderful. Goodnight, Twig. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In a cozy nest by Star Lake, Mama Duck’s eggs begin to hatch. Crack, crack, crack! Out pop five fluffy yellow ducklings, peeping and blinking. But the biggest egg is still sitting there, waiting.',
  'At last, CRACK! Out tumbles a big, gray, wobbly duckling with a long neck and very big feet. {name} and Lumi are the very first to say hello. “Welcome to the world, Twig!”',
  'The other ducklings stare at him with round eyes. “You don’t look like us,” they say. “You’re so big and gray. And you honk instead of quack!” Twig feels very, very different.',
  'When the ducklings waddle in a neat little line, Twig trips over his big feet. When they swim through the reeds, he gets stuck. Mama Duck loves him dearly, but Twig feels like he just doesn’t fit anywhere.',
  'One misty morning, Twig decides to go and find where he belongs. {name} and Lumi don’t want him to go all alone, so they pack some snacks and go with him down the river path.',
  'At a farm, the hen asks, “Can you lay eggs?” No. The cat asks, “Can you purr?” No. “Then you don’t belong here,” they say, not unkindly, but Twig’s long neck droops.',
  'Then winter comes, and the ponds freeze hard. A kind old woman sees them shivering by her gate and lets them sit by her warm, crackly fire all winter long, eating porridge.',
  'When spring comes at last, Twig stretches his wings. They feel big and strong and new! Up, up he flies, with {name} and Lumi running and waving below, all the way back to Star Lake.',
  'On the lake glide the most beautiful white swans, glowing softly in the evening light like lanterns. Twig lands at the very edge, feeling shy. “They won’t want someone like me,” he whispers.',
  'Then Twig looks down into the still, starry water and sees… a beautiful white swan with a long, graceful neck. It’s him! He was never a duckling at all. He was a swan all along.',
  'The swans bow their necks to him and say, “Welcome, friend! You’re one of us!” Then Mama Duck and the ducklings paddle over. “We’re sorry we said you didn’t fit,” they say. “You are wonderful, just the way you are.”',
  'Now Twig glides on Star Lake with the swans, and every evening he flies over to visit his duck family in their nest. Different is wonderful. Goodnight, Twig. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In a cozy nest of reeds by Star Lake, Mama Duck’s eggs begin to hatch. Crack, crack, crack! Out pop five fluffy yellow ducklings, peeping and blinking at the bright world. But the biggest egg is still sitting there, waiting.',
  'At last, CRACK! Out tumbles a big, gray, wobbly duckling with a long neck and very big feet. {name} and Lumi are the very first to say hello. “Welcome to the world, Twig!”',
  'The other ducklings stare at him with round eyes. “You don’t look like us,” they say. “You’re so big and gray and gangly. And you honk instead of quack!” Twig feels very, very different.',
  'When the ducklings waddle in a neat little line, Twig trips over his big feet. When they swim through the reeds, he gets stuck. Mama Duck loves him dearly, but Twig feels like he just doesn’t fit anywhere at all.',
  'One misty morning, Twig decides to go and find where he belongs. {name} and Lumi don’t want him to go all alone, so they pack some snacks and go with him down the winding river path.',
  'At a farm, the hen asks, “Can you lay eggs?” No. The cat asks, “Can you purr?” No. “Then you don’t belong here,” they say, not unkindly, but Twig’s long neck droops lower and lower.',
  'Then winter comes, and the ponds freeze hard and white. A kind old woman sees them shivering by her gate and lets them sit by her warm, crackly fire all winter long, eating porridge and listening to the wind.',
  'When spring comes at last, Twig stretches his wings. They feel big and strong and new! Up, up he flies, with {name} and Lumi running and waving below, all the way back to Star Lake.',
  'On the lake glide the most beautiful white swans, glowing softly in the evening light like floating lanterns. Twig lands at the very edge, feeling shy. “They won’t want someone like me,” he whispers.',
  'Then Twig looks down into the still, starry water and sees… a beautiful white swan with a long, graceful neck. It’s him! He was never a duckling at all. He was a swan all along, just growing in his own time.',
  'The swans bow their necks to him and say, “Welcome, friend! You’re one of us!” Then Mama Duck and the ducklings paddle over. “We’re sorry we said you didn’t fit,” they say. “You are wonderful, just the way you are.”',
  'Now Twig glides on Star Lake with the swans, and every evening he flies over to visit his duck family in their nest of reeds. Different is wonderful. Goodnight, Twig. Goodnight, {name}.',
];

export default {
  id: 'twig-the-little-star-swan',
  title: 'Twig, the Little Star Swan',
  mood: 'bedtime',
  genre: 'fairytales',
  source: { tale: 'The Ugly Duckling', origin: 'Hans Christian Andersen, Denmark, 1843' },
  blurb:
    'Twig is bigger and grayer than the other ducklings, and he honks instead of quacks. {name} and Lumi go with him to find where he belongs, all the way to glowing Star Lake.',
  lesson:
    'Being different is wonderful; everyone grows in their own time and finds where they belong.',
  artStyle:
    'Soft painterly storybook art with a gentle galaxy glow: a reedy nest by a starry lake, fluffy yellow ducklings and one big gangly gray duckling with big feet, a misty river path, a farmyard hen and cat, a frozen pond and a kind old woman’s cottage with a crackly fire, spring blossoms, elegant white swans softly glowing on Star Lake at dusk, a reflection in still starry water, tender and calm. Lumi is a small orange fox with a softly glowing tail.',
  scenes: [
    'Five fluffy yellow ducklings hatching in a nest by Star Lake; one big egg waiting.',
    'A big gray wobbly duckling hatching; the child and Lumi saying hello.',
    'The yellow ducklings staring at Twig; Twig honking.',
    'Twig tripping over his big feet behind a neat line of ducklings.',
    'Twig, the child and Lumi setting off down a misty river path.',
    'A hen and a cat questioning Twig at a farm.',
    'A kind old woman’s cottage in winter; everyone by the crackly fire.',
    'Spring; Twig flying high; the child and Lumi waving below.',
    'Beautiful glowing white swans on Star Lake; Twig shy at the edge.',
    'Twig seeing his reflection: a beautiful white swan.',
    'The swans bowing in welcome; Mama Duck and ducklings saying sorry.',
    'Twig gliding on Star Lake at night; visiting the duck nest.',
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
      ask: 'What should {name} give baby Twig as a welcome gift: a soft feather, or a smooth shiny pebble?',
      options: [
        {
          icon: '🪶',
          label: 'Soft feather',
          line: '{name} gives Twig a soft feather. He honks happily. But the other ducklings are watching…',
        },
        {
          icon: '🪨',
          label: 'Shiny pebble',
          line: '{name} gives Twig a smooth, shiny pebble. He honks happily. But the other ducklings are watching…',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} keep Twig cheerful all winter: tell him stories, or draw pictures on the frosty window?',
      options: [
        {
          icon: '📖',
          label: 'Tell stories',
          line: '{name} tells Twig a story every night by the fire. Slowly, the snow melts away.',
        },
        {
          icon: '🖼️',
          label: 'Frosty drawings',
          line: '{name} draws pictures on the frosty window for Twig. Slowly, the snow melts away.',
        },
      ],
    },
  ],
} satisfies StarterStory;
