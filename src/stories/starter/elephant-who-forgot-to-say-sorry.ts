import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Stomp, stomp, Ellie!',
  'Squish! The castle.',
  'Splash! Wet Zebra.',
  'No playing today.',
  'Lonely Ellie.',
  '{name} asks, “Why?”',
  'Oh! The castle.',
  'Say sorry.',
  'Sorry, Monkey.',
  'Sorry, Zebra.',
  'Play time! Splash!',
  'Sorry fixes things.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Ellie is a big, bouncy elephant. People say that elephants never forget.',
  'Ellie runs to the water. Squish! She steps on Monkey’s sandcastle! She doesn’t even stop.',
  'Then she sprays water with her trunk. Splash! Zebra gets all wet. Ellie laughs and runs away.',
  'Later, Ellie wants to play. But Monkey and Zebra don’t want to play with her.',
  '“Why won’t anyone play with me?” asks Ellie. She is sad.',
  '{name}, Lumi and Dream sit with her. “Let’s think,” says {name}. “What did you do today?”',
  'Ellie thinks. “Oh no! I stepped on Monkey’s castle! And I got Zebra wet! I didn’t mean to.”',
  '“They still feel sad about it,” says {name}. “When you say sorry, it helps.”',
  'It’s hard to say sorry. Ellie takes a big breath. “I’m sorry, Monkey.”',
  '“I’m sorry, Zebra.” Zebra smiles. Monkey smiles too!',
  'Ellie helps them build a new castle. It’s giant! Then they all play together.',
  '“Elephants never forget,” says Ellie. “Now I’ll never forget to say sorry!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Ellie the elephant is big and bouncy. Elephants never forget anything, everyone says.',
  'Racing to the water hole, Ellie stomps right on Monkey’s sandcastle. Squish! She doesn’t stop.',
  'Then she sprays water with her trunk and soaks Zebra by mistake. Ellie giggles and runs off.',
  'Later, Ellie wants to play tag. But Monkey turns away. Zebra says, “Not today.”',
  'Ellie sits under a tree. “Why won’t anyone play with me?” She feels lonely.',
  '{name}, Lumi and Dream sit with her. “Let’s think back,” says {name}. “What happened today?”',
  'Ellie thinks. “Oh! I squished Monkey’s castle and soaked Zebra. But they were accidents!”',
  '“Even accidents can hurt feelings,” says {name}. “Saying sorry helps fix them.”',
  'Ellie’s tummy flutters. Saying sorry feels hard. She takes a breath. “Monkey, I’m sorry I squashed your castle.”',
  'Then, “Zebra, I’m sorry I soaked you.” Zebra smiles. Monkey smiles too.',
  'Ellie carries water in her trunk, and they build a giant castle together. Then they all play tag!',
  '“Elephants never forget,” laughs Ellie. “And I’ll never forget to say sorry again.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Ellie the elephant is big and bouncy and loves to play. Everybody says that elephants never forget anything. Ellie can remember every song she’s ever heard.',
  'One hot morning, Ellie races down to the water hole, stomp, stomp, stomp. On the way, she steps right on Monkey’s sandcastle. Squish! But she doesn’t even stop.',
  'At the water hole, she fills her trunk and sprays a big fountain into the air. It lands right on Zebra. Splash! Ellie giggles and runs off to play.',
  'Later, Ellie wants to play tag. “Who wants to play?” she calls. But Monkey turns his back. Zebra says, “Not today, Ellie.” Nobody wants to play with her.',
  'Ellie sits down under a big baobab tree, all on her own. “Why won’t anyone play with me?” she wonders. She feels confused and very lonely.',
  '{name}, Lumi the fox and Dream the bunny come and sit beside her. “Let’s think back,” says {name} gently. “What happened today, before they stopped playing?”',
  'Ellie thinks hard. Then her ears droop. “Oh! I squished Monkey’s sandcastle, and I soaked Zebra. And I just ran off. But they were accidents!”',
  '“Even accidents can hurt someone’s feelings,” says {name}. “When that happens, saying sorry helps to fix things. It’s a little word with a big job.”',
  'Ellie’s tummy flutters. Saying sorry feels hard. But she takes a big breath, walks over to Monkey and says, “Monkey, I’m sorry I squashed your sandcastle.”',
  'Then she walks over to Zebra. “Zebra, I’m sorry I soaked you, and that I laughed.” Zebra smiles. Monkey smiles too. And the stone in Ellie’s tummy disappears.',
  'Then Ellie carries water in her trunk to make the sand just right, and together they build a giant sandcastle, bigger than ever. After that, they all play tag!',
  '“Elephants never forget,” laughs Ellie, as they all splash in the water hole. “And from now on, I’ll never, ever forget to say sorry.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Ellie the elephant is big and bouncy and loves to play more than anything. Everybody says that elephants never forget anything, and it’s true: Ellie can remember every song she has ever heard.',
  'One hot morning, Ellie races down to the water hole, stomp, stomp, stomp, flapping her ears. On the way, she steps right on top of Monkey’s sandcastle. Squish! But she doesn’t even stop.',
  'At the water hole, she fills her trunk to the brim and sprays a big, sparkly fountain into the air. It lands right on top of Zebra. Splash! Ellie giggles and runs off to play somewhere else.',
  'Later, Ellie wants to play tag. “Who wants to play with me?” she calls. But Monkey turns his back and folds his arms. Zebra says, “Not today, Ellie.” Nobody wants to play with her at all.',
  'Ellie sits down under a big baobab tree, all on her own. “Why won’t anyone play with me?” she wonders, scuffing the dust with her foot. She feels confused and very lonely.',
  '{name}, Lumi the fox and Dream the bunny come and sit down beside her. “Let’s think back,” says {name} gently. “What happened this morning, before they stopped wanting to play?”',
  'Ellie thinks very hard, remembering. Then her big ears droop. “Oh! I squished Monkey’s sandcastle, and I soaked Zebra. And I just ran off and laughed. But they were accidents!”',
  '“Even accidents can hurt someone’s feelings,” says {name}. “When that happens, saying sorry helps to fix things. It’s only a little word, but it has a really big job.”',
  'Ellie’s tummy flutters with nerves. Saying sorry feels hard. But she takes a big breath, walks over to Monkey and says, “Monkey, I’m sorry I squashed your sandcastle. I didn’t look.”',
  'Then she walks over to Zebra. “Zebra, I’m sorry I soaked you, and I’m sorry I laughed.” Zebra smiles. Monkey smiles too. And the heavy feeling in Ellie’s tummy floats away.',
  'Then Ellie carries water in her trunk to make the sand just right for building, and together they build a giant sandcastle, bigger than ever before. After that, they all play tag!',
  '“Elephants never forget,” laughs Ellie, as they all splash together in the water hole. “And from now on, I’ll never, ever forget to say sorry.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Ellie the elephant is big and bouncy and loves to play more than anything in the world. Everybody says that elephants never forget anything, and it’s true: Ellie can remember every song, every birthday and every joke she has ever heard.',
  'One hot morning, Ellie races down to the water hole, stomp, stomp, stomp, flapping her ears with excitement. On the way, without looking, she steps right on top of Monkey’s beautiful sandcastle. Squish! But she doesn’t even stop.',
  'At the water hole, she fills her trunk right to the brim and sprays a big, sparkly fountain high into the air. It comes down right on top of Zebra, who was having a quiet nap. Splash! Ellie giggles and runs off to play somewhere else.',
  'Later that afternoon, Ellie wants to play tag. “Who wants to play with me?” she calls out. But Monkey turns his back and folds his arms. Zebra says, “Not today, Ellie,” and walks away. Nobody wants to play with her at all.',
  'Ellie sits down under the big baobab tree, all on her own, scuffing the dust with her foot. “Why won’t anyone play with me?” she wonders. She can remember everything, but she can’t work this out. She feels confused and very lonely.',
  '{name}, Lumi the fox and Dream the bunny come and sit down beside her in the shade. “Let’s think back together,” says {name} gently. “What happened this morning, before everyone stopped wanting to play?”',
  'Ellie thinks very hard, remembering the whole morning. Then her big ears droop down. “Oh! I squished Monkey’s sandcastle, and I soaked Zebra. And I just ran off and laughed. But they were accidents! I didn’t mean to!”',
  '“Even accidents can hurt someone’s feelings,” says {name}. “It doesn’t mean you’re bad. When it happens, saying sorry helps to fix things. It’s only a little word, but it has a really big job to do.”',
  'Ellie’s tummy flutters with nerves. Saying sorry feels surprisingly hard, even for a big elephant. But she takes a deep breath, walks over to Monkey and says, “Monkey, I’m sorry I squashed your sandcastle. I wasn’t looking.”',
  'Then she walks over to Zebra. “Zebra, I’m sorry I soaked you, and I’m sorry I laughed about it.” Zebra smiles. Monkey smiles too. And the heavy, uncomfortable feeling in Ellie’s tummy floats away like a bubble.',
  'Then Ellie carries water in her trunk to make the sand just right for building, and together they build a giant sandcastle, with towers and tunnels, bigger than any castle before. After that, they all play tag until sunset!',
  '“Elephants never forget,” laughs Ellie, as they all splash together in the cool water hole, “and I’m going to remember this most of all. From now on, I’ll never, ever forget to say sorry.”',
];

export default {
  id: 'elephant-who-forgot-to-say-sorry',
  title: 'The Elephant Who Forgot to Say Sorry',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'Ellie the elephant can remember everything. But racing to the water hole, she squishes Monkey’s sandcastle and soaks Zebra, and runs off giggling. Later, nobody wants to play with her.',
  lesson: 'Even accidents can hurt feelings. Saying sorry is a little word that does a big job.',
  artStyle:
    'Warm, sunny feelings picture-book art in soft watercolor and colored pencil: an African savanna with a big baobab tree and a sparkling water hole, a bouncy young elephant named Ellie with big flappy ears, a squished sandcastle and a cross little monkey, a soaked zebra with dripping stripes, Ellie alone in the shade, the friends sitting with her, Ellie nervously saying sorry, everyone building a giant sandcastle with towers and tunnels, splashing together at sunset. Warm ochre, savanna gold, water blue and soft elephant grey. Lumi is a small orange fox with a glowing tail, Dream a white bunny. Honest, kind and hopeful.',
  scenes: [
    'Ellie the bouncy young elephant on the savanna, flapping her big ears.',
    'Ellie stomping on Monkey’s sandcastle without noticing. Squish!',
    'Ellie spraying a fountain that soaks a napping Zebra; Ellie giggling.',
    'Monkey turning his back and Zebra walking away when Ellie asks to play.',
    'Ellie alone under a baobab tree, scuffing the dust, confused and lonely.',
    'The child, Lumi the orange fox and Dream the white bunny sitting with Ellie in the shade.',
    'Ellie remembering, ears drooping, picturing the squished castle and wet Zebra.',
    'The child gently explaining that sorry is a little word with a big job.',
    'Ellie nervously saying sorry to Monkey.',
    'Ellie saying sorry to Zebra; both smiling.',
    'Ellie carrying water in her trunk as they build a giant sandcastle together.',
    'Everyone splashing in the water hole at sunset, laughing.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'How should {name} help Ellie remember: walk back along Ellie’s footprints, or sit quietly and think?',
      options: [
        {
          icon: '👣',
          label: 'Follow the footprints',
          line: '{name} and Ellie walk back along the big footprints, all the way to the water hole.',
        },
        {
          icon: '🤔',
          label: 'Sit quietly and think',
          line: '{name} and Ellie sit quietly and think back to the morning.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'What should {name} find for the top of the new sandcastle: a leaf flag, or a shiny pebble?',
      options: [
        {
          icon: '🍃',
          label: 'A leaf flag',
          line: '{name} finds a big green leaf to be the flag on top. It flutters in the breeze.',
        },
        {
          icon: '🪨',
          label: 'A shiny pebble',
          line: '{name} finds a shiny pebble to go on top. It sparkles in the sun.',
        },
      ],
    },
  ],
} satisfies StarterStory;
