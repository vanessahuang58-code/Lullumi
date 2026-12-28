import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Bell the fairy. Tiny wings.',
  'Everyone flies up! Not Bell.',
  'Boing! Hop! Plop!',
  'Bell is sad. Hug!',
  'Climb, climb!',
  'Hi, Inchy! Not yet!',
  'Help! Up and over!',
  'A warm sunbeam.',
  '“Look!” says {name}.',
  'Wings open! Fly!',
  'The festival! Hooray!',
  'Inchy flies too!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Bell is a little fairy. Her friends can all fly. But Bell’s wings are still small and crinkly, like a brand-new leaf. {name} and Dream are her friends.',
  'Today there’s a big party at the top of a very tall tree. All the fairies fly up to it. But Bell can’t fly yet.',
  'They try to help her get up there. Bell bounces on a mushroom. Boing! Plop! She rides on a grasshopper. Hop, hop! It goes round in circles!',
  'Bell sits down and cries. “Everyone can fly but me. What’s wrong with me?” “Nothing is wrong with you,” says Dream, and hugs her.',
  'Bell thinks. “If I can’t fly, I’ll climb!” So up the tree they go, step by step.',
  'On the way, they meet a caterpillar. His name is Inchy. “I can’t fly yet too,” says Inchy. “But one day I will!”',
  'They all climb together. Bell helps Inchy over a big bump. Inchy shows them a short way to go.',
  'They are almost at the top. They come out of the leaves, and the sun shines on them. It’s so warm!',
  '{name} looks at Bell. The warm sun is making her wings open, like a flower! “Bell! Look at your wings!”',
  'Now her wings are big and blue and smooth. She flaps them. She’s flying! Inchy rides on her back!',
  'She lands at the party. Everyone cheers! “My wings just needed more time,” says Bell.',
  'And Inchy? Later, he turns into a butterfly. Now he can fly too, and they fly together every day!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In the Bluebell Woods lives a little fairy named Bell. All her friends can fly, but Bell’s wings are still small and crinkly, like a brand-new leaf. {name} and Dream the bunny are her best friends.',
  'Today is the Petal Festival, way up at the top of the Great Oak. All the fairies flutter up, up, up. “Come on, Bell!” they call. But Bell can’t fly yet.',
  'They try everything. Bell bounces on a mushroom. Boing! Plop! She rides on a grasshopper. Hop, hop, hop, round and round in circles!',
  'Bell sits down on a root and cries. “Everyone else can fly. What’s wrong with me?” Dream gives her a big hug. “Nothing is wrong with you.”',
  'Bell wipes her eyes. “Then I’ll climb,” she says. So up the rough bark they go, step by step, {name} and Dream right beside her.',
  'Halfway up, they meet Inchy the caterpillar, inching slowly along. “Can’t fly yet either?” asks Inchy. “Not yet,” says Bell. “Me neither,” says Inchy. “But one day!”',
  'They all climb together. Bell helps Inchy over a big knobbly knot. Inchy shows them a secret shortcut through a hollow in the tree.',
  'Near the very top, they step out of the cool, shady leaves into a warm, golden sunbeam. It feels lovely and cozy.',
  '{name} looks at Bell and gasps. In the warm sun, Bell’s crinkly wings are slowly opening, like a leaf in spring. “Bell! Look at your wings!”',
  'Bell’s wings stretch out wide and smooth and shimmering blue. She flutters once, twice, and lifts off! Up she flies, with Inchy riding on her back.',
  'She lands right in the middle of the Petal Festival. All the fairies cheer. “You made it!” “I made it in my own time,” says Bell, smiling.',
  'Later that summer, Inchy wraps up in a cocoon and comes out a butterfly. Now Bell and Inchy fly together every day. Some things just need time.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In the Bluebell Woods, where the flowers ring like tiny bells, lives a little fairy named Bell. All her friends can fly, but Bell’s wings are still small and crinkly, like a brand-new leaf. {name} and Dream the bunny are her best friends.',
  'Today is the Petal Festival, way up at the very top of the Great Oak. All the fairies flutter up, up, up, laughing. “Come on, Bell!” they call down. But Bell can’t fly yet. Her wings just won’t open.',
  'They try everything. Bell bounces on a springy mushroom. Boing! Plop! She rides on a grasshopper’s back. Hop, hop, hop, round and round in circles, until everyone is dizzy!',
  'Bell sits down on a big root and cries. “Everyone else can fly. What’s wrong with me?” Dream gives her a big, soft bunny hug. “Nothing is wrong with you. Nothing at all.”',
  'Bell wipes her eyes and stands up tall. “Then I’ll climb,” she says. So up the rough, bumpy bark they go, step by step, {name} and Dream right beside her.',
  'Halfway up, they meet Inchy the caterpillar, inching slowly along a branch. “Can’t fly yet either?” asks Inchy. “Not yet,” says Bell. “Me neither,” says Inchy cheerfully. “But one day!”',
  'They all climb together. Bell helps Inchy over a big knobbly knot in the wood. Then Inchy shows them a secret shortcut through a hollow in the tree. Teamwork!',
  'Near the very top, they step out of the cool, shady leaves into a warm, golden sunbeam. It feels lovely and cozy, like a blanket fresh from the dryer.',
  '{name} looks at Bell and gasps. In the warm sun, Bell’s crinkly wings are slowly, slowly opening, like a leaf unfolding in spring. “Bell! They just needed sunshine! Look at your wings!”',
  'Bell’s wings stretch out wide and smooth and shimmering blue, like a summer sky. She flutters once, twice, three times, and lifts off! Up she flies, with Inchy riding on her back.',
  'She lands right in the middle of the Petal Festival. All the fairies cheer and throw petals. “You made it!” “I made it in my own time,” says Bell, smiling the biggest smile.',
  'Later that summer, Inchy wraps up in a cozy cocoon and comes out a beautiful butterfly. Now Bell and Inchy fly together every single day. Some things just need a little time.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In the Bluebell Woods, where the flowers ring like tiny bells, lives a little fairy named Bell. All her friends can fly, but Bell’s wings are still small and crinkly, like a brand-new leaf. {name} and Dream the bunny are her very best friends.',
  'Today is the Petal Festival, way up at the very top of the Great Oak. All the fairies flutter up, up, up, laughing. “Come on, Bell!” they call down. But Bell can’t fly yet. Her wings just won’t open, no matter how hard she tries.',
  'They try everything. Bell bounces on a springy mushroom. Boing! Plop! She rides on a grasshopper’s back. Hop, hop, hop, round and round in circles, until everyone is dizzy and giggling!',
  'Bell sits down on a big root and cries. “Everyone else can fly. What’s wrong with me?” Dream gives her a big, soft bunny hug. “Nothing is wrong with you. Nothing at all. You’re just you.”',
  'Bell wipes her eyes and stands up tall. “Then I’ll climb,” she says. So up the rough, bumpy bark they go, step by step, handhold by handhold, {name} and Dream right beside her.',
  'Halfway up, they meet Inchy the caterpillar, inching slowly along a branch. “Can’t fly yet either?” asks Inchy. “Not yet,” says Bell. “Me neither,” says Inchy cheerfully. “But one day!”',
  'They all climb together. Bell helps Inchy over a big knobbly knot in the wood. Then Inchy shows them a secret shortcut through a hollow in the tree. Teamwork makes the climb feel shorter!',
  'Near the very top, they step out of the cool, shady leaves into a warm, golden sunbeam. It feels lovely and cozy, like a blanket fresh from the dryer.',
  '{name} looks at Bell and gasps. In the warm sun, Bell’s crinkly wings are slowly, slowly opening, like a leaf unfolding in spring. “Bell! They just needed sunshine! Look at your wings!”',
  'Bell’s wings stretch out wide and smooth and shimmering blue, like a summer sky. She flutters once, twice, three times, and lifts off! Up she flies, with Inchy riding happily on her back.',
  'She lands right in the middle of the Petal Festival. All the fairies cheer and throw petals in the air. “You made it!” “I made it in my own time,” says Bell, smiling the biggest smile.',
  'Later that summer, Inchy wraps up in a cozy cocoon and comes out a beautiful orange butterfly. Now Bell and Inchy fly together every single day. Some things just need a little time.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In the Bluebell Woods, where the flowers ring like tiny bells in the breeze, lives a little fairy named Bell. All her friends can fly, but Bell’s wings are still small and crinkly, like a brand-new leaf. {name} and Dream the bunny are her very best friends.',
  'Today is the Petal Festival, way up at the very top of the Great Oak. All the fairies flutter up, up, up, laughing. “Come on, Bell!” they call down. But Bell can’t fly yet. Her wings just won’t open, no matter how hard she scrunches up her face and tries.',
  'They try everything. Bell bounces on a springy mushroom. Boing! Plop! She rides on a grasshopper’s back. Hop, hop, hop, round and round in circles, until everyone is dizzy and giggling in the grass!',
  'Bell sits down on a big root and cries. “Everyone else can fly. What’s wrong with me?” Dream gives her a big, soft bunny hug. “Nothing is wrong with you. Nothing at all. You’re just you, and you’re wonderful.”',
  'Bell wipes her eyes and stands up tall. “Then I’ll climb,” she says. So up the rough, bumpy bark they go, step by step, handhold by handhold, {name} and Dream right beside her the whole way.',
  'Halfway up, they meet Inchy the caterpillar, inching slowly along a branch. “Can’t fly yet either?” asks Inchy. “Not yet,” says Bell. “Me neither,” says Inchy cheerfully. “But one day! Everybody has their own day.”',
  'They all climb together. Bell helps Inchy over a big knobbly knot in the wood. Then Inchy shows them a secret shortcut through a hollow in the tree. Teamwork makes the long climb feel much shorter!',
  'Near the very top, they step out of the cool, shady leaves into a warm, golden sunbeam. It feels lovely and cozy, like a blanket fresh from the dryer, and everyone stops to rest in it.',
  '{name} looks at Bell and gasps. In the warm sun, Bell’s crinkly wings are slowly, slowly opening, like a leaf unfolding in spring. “Bell! They were in the shade all along! They just needed sunshine! Look at your wings!”',
  'Bell’s wings stretch out wide and smooth and shimmering blue, like a summer sky. She flutters once, twice, three times, and lifts off! Up she flies, with Inchy riding happily on her back, waving all his little feet.',
  'She lands right in the middle of the Petal Festival. All the fairies cheer and throw petals in the air. “You made it!” “I made it in my own time,” says Bell, smiling the biggest smile in the Bluebell Woods.',
  'Later that summer, Inchy wraps up in a cozy cocoon and comes out a beautiful orange butterfly. Now Bell and Inchy fly together every single day. Some things just need a little time, and a little sunshine.',
];

export default {
  id: 'fairy-who-couldnt-fly-yet',
  title: 'The Fairy Who Couldn’t Fly Yet',
  mood: 'daytime',
  genre: 'sparkle',
  blurb:
    'All the fairies fly up the Great Oak to the Petal Festival, but Bell’s wings are still small and crinkly. So {name}, Dream and Bell start to climb, and meet a caterpillar who can’t fly yet either.',
  lesson: 'Everyone grows in their own time. Keep going, help each other, and don’t give up.',
  artStyle:
    'Dreamy, sparkly picture-book art in glowing watercolor with a soft galaxy shimmer: a woodland of bluebells, a giant old oak tree with bumpy bark and a hollow, a tiny fairy with small crinkly wings that later open shimmering blue, springy spotted mushrooms, a grasshopper, a friendly green caterpillar and later an orange butterfly, a warm golden sunbeam through shady leaves, a treetop Petal Festival with flower garlands, gentle and hopeful, blues, greens and soft golds. Dream is a white bunny with a pink nose.',
  scenes: [
    'Bell the fairy with small crinkly wings, with the child and Dream among bluebells.',
    'Fairies flying up the Great Oak; Bell looking up from the ground.',
    'Bell bouncing on a mushroom and riding a grasshopper in circles.',
    'Bell crying on a root; Dream hugging her.',
    'Bell, the child and Dream climbing the bumpy bark.',
    'Meeting Inchy the caterpillar halfway up.',
    'Bell helping Inchy over a knot; Inchy showing a shortcut through a hollow.',
    'Everyone stepping into a warm golden sunbeam near the top.',
    'Bell’s wings slowly opening in the sun; the child gasping.',
    'Bell flying up with Inchy on her back.',
    'The Petal Festival; fairies cheering and throwing petals.',
    'Bell and Inchy, now a butterfly, flying together.',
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
      ask: 'What should {name} try first to get Bell up the tree: a leaf parachute, or a dandelion balloon?',
      options: [
        {
          icon: '🍃',
          label: 'Leaf parachute',
          line: '{name} makes a leaf parachute. It floats down, not up! “Next idea!” says {name}.',
        },
        {
          icon: '🌼',
          label: 'Dandelion balloon',
          line: '{name} ties on a dandelion balloon. It floats sideways! “Next idea!” says {name}.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} sing to make the climb go faster: a climbing chant, or a happy humming song?',
      options: [
        {
          icon: '🧗',
          label: 'Climbing chant',
          line: '“Step and reach, and step and reach!” chants {name}, and everyone climbs to the beat.',
        },
        {
          icon: '🎵',
          label: 'Humming song',
          line: '{name} hums a happy song, and everyone hums along as they climb.',
        },
      ],
    },
  ],
} satisfies StarterStory;
