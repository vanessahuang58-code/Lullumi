import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, Flicker! Hello, {name}!',
  'Dark? Eek!',
  'Hide, Flicker!',
  'To the lamp!',
  'To the lantern!',
  'Lost!',
  'So dark…',
  'Click. Lights off.',
  'Glow, Flicker!',
  'Goodnight, glow!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is in the garden at night. {name} meets Flicker, a tiny firefly.',
  'Flicker has a secret. She is scared of the dark!',
  'Tonight, all the fireflies will fly in a line and glow. It’s a parade! But Flicker hides under a leaf.',
  'When it gets dark, Flicker flies to the light by the door. She won’t let go of it.',
  'Then a man walks by with a lantern. It’s bright! So Flicker flies after it.',
  'The man goes in his house with the light. Now Flicker is lost in the dark woods!',
  '{name}, Lumi and Dream look for her with a flashlight. There she is! She is shaking.',
  '“I want to show you something,” says {name}. {name} turns the flashlight off. Click.',
  'Something glows in the dark. It’s Flicker! “You have your own light,” says {name}. “You can see it best in the dark!”',
  'Now Flicker isn’t scared. She goes first in the parade, and she glows and glows!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In the garden at dusk, {name} meets Flicker, the tiniest firefly in the meadow.',
  'Flicker has a secret. She is scared of the dark. “It’s so big and black,” she whispers.',
  'Tonight is the Glow Parade, when all the fireflies shine. But Flicker hides under a leaf.',
  'When the sun goes down, Flicker zooms to the bright porch lamp and won’t let go.',
  'Then a neighbor walks by with a lantern. Flicker follows it, away from the garden.',
  'The lantern goes inside. Now Flicker is lost in the dark woods, all alone!',
  '{name}, Lumi the fox and Dream the bunny search with a flashlight. “Flicker!” There she is, trembling.',
  '{name} has an idea. “Trust me,” says {name}, and turns the flashlight off. Click.',
  'In the dark, something glows. It’s Flicker’s own light! “The dark is where your light shows best,” says {name}.',
  'Flicker leads the whole Glow Parade home. Now she glows so proudly that they give her a tiny sleep mask!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In the garden at dusk, {name} meets Flicker. She’s the tiniest firefly in the whole meadow, no bigger than a grain of rice, with wings like little windows.',
  'Flicker has a secret. “I’m scared of the dark,” she whispers. “It’s so big and black, and I’m so small.” Lumi the fox nods. Lumi doesn’t love the dark either.',
  'Tonight is the Glow Parade, when every firefly in the meadow lights up at once. But Flicker hides under a dock leaf. “I’ll come when it’s light,” she says.',
  'When the sun goes down, Flicker zooms straight to the bright porch lamp and clings on tight. Moths bump into her. “Excuse me,” they grumble. “This is our lamp.”',
  'Then a neighbor walks past with a swinging lantern. Flicker follows it, because it’s brighter, out of the gate and down the lane, away from the garden.',
  'The neighbor goes inside and shuts the door. The lantern is gone. Now Flicker is lost in the dark woods, all alone, with only owls hooting.',
  '{name}, Lumi and Dream the bunny search with a flashlight. “Flicker! Where are you?” At last, they find her, trembling on a mushroom.',
  '{name} has an idea. “Do you trust me?” Flicker nods. So {name} turns the flashlight off. Click. Everything goes dark. Flicker squeaks.',
  'But in the darkness, something glows, soft and golden. It’s Flicker’s own light! “See?” says {name}. “The dark is where your light shows best.” Flicker glows brighter and brighter.',
  'Flicker leads the whole Glow Parade back through the woods to the garden. Now she’s so proud of her glow that she shines all night, so they give her a tiny sleep mask!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In the garden at dusk, {name} meets Flicker. She’s the tiniest firefly in the whole meadow, no bigger than a grain of rice, with wings like little stained-glass windows.',
  'Flicker has a secret. “I’m scared of the dark,” she whispers. “It’s so big and black, and I’m so very small.” Lumi the fox nods. Lumi doesn’t love the dark much either.',
  'Tonight is the Glow Parade, when every firefly in the meadow lights up at the very same moment. But Flicker hides under a big dock leaf. “I’ll come out when it’s light,” she says.',
  'When the sun goes down, Flicker zooms straight to the bright porch lamp and clings on tight. Moths bump into her from every side. “Excuse me,” they grumble. “This is our lamp.”',
  'Then a neighbor walks past with a swinging lantern. Flicker follows it, because it’s even brighter, out of the gate, down the lane and away from the garden.',
  'The neighbor goes into her cottage and shuts the door. The lantern is gone. Now Flicker is lost in the dark woods, all alone, with only owls hooting and branches creaking.',
  '{name}, Lumi and Dream the bunny search with a flashlight, its beam swinging between the trees. “Flicker! Where are you?” At last, they find her, trembling on top of a spotty mushroom.',
  '{name} has an idea. “Do you trust me?” Flicker nods a tiny nod. So {name} turns the flashlight off. Click. Everything goes dark. Flicker gives a little squeak.',
  'But in the darkness, something glows, soft and golden. It’s Flicker’s own light! “See?” says {name}. “The dark is where your light shows best.” Flicker glows brighter, and brighter, and brighter.',
  'Flicker leads the whole Glow Parade back through the woods to the garden, shining at the front. Now she’s so proud of her glow that she shines all night long, so they give her a tiny sleep mask!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In the garden at dusk, as the sky turns peach and lavender, {name} meets Flicker. She’s the tiniest firefly in the whole meadow, no bigger than a grain of rice, with wings like little stained-glass windows.',
  'Flicker has a secret. “I’m scared of the dark,” she whispers. “It’s so big and black, and I’m so very small.” Lumi the fox nods slowly. Lumi doesn’t love the dark much either, if Lumi is honest.',
  'Tonight is the Glow Parade, when every firefly in the meadow lights up at the very same moment, like a sky full of fallen stars. But Flicker hides under a big dock leaf. “I’ll come out when it’s light,” she says firmly.',
  'When the sun goes down, Flicker zooms straight to the bright porch lamp and clings on tight. Moths bump into her from every side, fluttering crossly. “Excuse me,” they grumble. “This is our lamp, actually.”',
  'Then a neighbor walks past with a swinging lantern. Flicker follows it, because it’s even brighter, out of the gate, down the winding lane and far away from the garden.',
  'The neighbor goes into her cottage and shuts the door with a click. The lantern is gone. Now Flicker is lost in the dark woods, all alone, with only owls hooting and old branches creaking overhead.',
  '{name}, Lumi and Dream the bunny search with a flashlight, its beam swinging between the tall trees. “Flicker! Where are you?” At last, they find her, trembling on top of a spotty red mushroom.',
  '{name} has an idea, a slightly scary one. “Do you trust me?” Flicker nods a tiny nod. So {name} turns the flashlight off. Click. Everything goes completely dark. Flicker gives a little squeak.',
  'But in the darkness, something begins to glow, soft and golden, like a tiny warm sun. It’s Flicker’s own light! “See?” says {name}. “The dark isn’t there to scare you. It’s where your light shows best.” Flicker glows brighter, and brighter, and brighter.',
  'Flicker leads the whole Glow Parade back through the woods to the garden, shining proudly at the very front. Now she loves her glow so much that she shines all night long and keeps everyone awake, so they give her a tiny sleep mask!',
];

export default {
  id: 'firefly-afraid-of-the-dark',
  title: 'The Firefly Who Was Afraid of the Dark',
  mood: 'bedtime',
  genre: 'feelings',
  blurb:
    'Flicker, the tiniest firefly, is scared of the dark. On the night of the Glow Parade, she follows every bright light she can find, until she gets lost in the woods.',
  lesson: 'The dark can feel big, but it’s where your own light shows best.',
  artStyle:
    'Soft, glowing night picture-book art in deep watercolor washes and luminous gold highlights: a cottage garden at dusk turning peach and lavender, a tiny firefly with stained-glass wings, a porch lamp crowded with grumpy moths, a neighbor’s swinging lantern down a winding lane, dark woods with hooting owls and a spotty red mushroom, a flashlight beam between trees, then total dark with one tiny golden glow, and a meadow full of fireflies like fallen stars. Deep blues, violet, moss green and warm gold. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Calm, cozy, never scary.',
  scenes: [
    'A cottage garden at dusk; the child meeting a tiny firefly with stained-glass wings; Lumi the orange fox nearby.',
    'Flicker whispering her secret on a leaf; the big dark sky beyond.',
    'Fireflies gathering for the Glow Parade; Flicker hiding under a big dock leaf.',
    'Flicker clinging to a bright porch lamp; grumpy moths bumping her.',
    'Flicker following a neighbor’s swinging lantern down a winding lane.',
    'Flicker alone in dark woods; owls and creaking branches, gently drawn.',
    'The child, Lumi and Dream the white bunny with a flashlight finding Flicker on a red mushroom.',
    'The child clicking the flashlight off; darkness.',
    'One tiny golden glow lighting up the dark; Flicker shining brighter; the friends smiling.',
    'Flicker leading a meadow of fireflies home; then wearing a tiny sleep mask.',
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
      ask: 'What should {name} tell Flicker about being scared: “Me too, sometimes,” or “I’ll stay close”?',
      options: [
        {
          icon: '🤝',
          label: 'Me too, sometimes',
          line: '“I get scared of the dark sometimes too,” says {name}. Flicker peeks out a little.',
        },
        {
          icon: '🫂',
          label: 'I’ll stay close',
          line: '“I’ll stay close,” says {name}. Flicker peeks out a little.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'How should {name} call for Flicker in the woods: sing a firefly song, or call her name softly?',
      options: [
        {
          icon: '🎵',
          label: 'Sing a song',
          line: '{name} sings a soft firefly song while searching between the trees.',
        },
        {
          icon: '🗣️',
          label: 'Call softly',
          line: '{name} calls her name softly while searching between the trees.',
        },
      ],
    },
  ],
} satisfies StarterStory;
