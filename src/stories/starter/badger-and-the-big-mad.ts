import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Build, {name}!',
  'Crash! Grr!',
  'Puff! Fluffy!',
  'Bigger! Grr!',
  'Bounce, bounce!',
  'Huge Bix!',
  'Stuck on a tree!',
  'Slow breath…',
  'Pfffft!',
  'Zoom, Bix!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}, Lumi and Bix the badger build a very tall tower out of blocks.',
  'Bump! Dream hops by and knocks it over by mistake. CRASH! Bix gets so mad!',
  'Grrr! When Bix gets mad, he puffs up with air. His fur gets big and round!',
  'Bix stomps his feet and huffs. Each huff fills him with more air. He gets bigger!',
  'Now Bix is as round as a ball. When he stomps, he bounces! Boing, boing!',
  'He is still mad. So he puffs up as big as a house!',
  'BOING! Bix bounces into a big tree and gets stuck. “Help!” A zoo cart stops by the tree. A tall giraffe looks out.',
  '“You puff up when you breathe fast,” says {name}. “Breathe slowly, like me. In… and out.”',
  'Bix breathes out slowly. Pfffft! The air comes out. Bix gets smaller and smaller, and floats down.',
  'But the last bit of air comes out fast! Bix zooms around like a balloon. Wheee!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name}, Lumi the fox and Bix the badger build the tallest block tower in the park.',
  'Then Dream the bunny hops past and bumps it. CRASH! Bix gets very, very mad.',
  '“GRRR!” Bix’s fur puffs up, round and fluffy, like a dandelion clock.',
  'Bix stomps his feet and huffs. Every huff fills him with more air, and he puffs up bigger and bigger!',
  'Now Bix is as round as a ball. When he stomps, he bounces. Boing! Boing!',
  'He gets so mad that he puffs up as big as a house and bounces right across the park!',
  'BOING! Bix bounces into the biggest oak tree and gets stuck in the branches. “Grr… help!” A zoo cart stops under the tree, and a tall giraffe looks up at Bix.',
  '{name} notices that Bix gets bigger with every fast huff. “Breathe slowly, Bix. Smell a flower… blow out a candle.”',
  'Bix breathes in slowly, then out slowly. Pfffft! He shrinks, and shrinks, and floats gently down.',
  'But his very last breath comes out too fast. Bix zooms around the park like a balloon. Wheee!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name}, Lumi the fox and Bix the badger are building the tallest block tower in the whole park. It has towers, windows and a little flag on top. It took all morning!',
  'Then Dream the bunny hops past, chasing a butterfly, and bumps it. CRASH! The tower tumbles down. Bix stamps his foot. He feels a big, hot MAD feeling rising up inside.',
  '“GRRRR!” says Bix. And his stripy fur puffs up all over, round and fluffy, like a dandelion clock. Dream says sorry, but Bix is too mad to hear.',
  'Bix stomps his feet and huffs fast through his nose. Huff! Huff! Huff! And with every huff, he puffs up bigger and rounder, like a balloon being blown up.',
  'Soon Bix is as round as a beach ball. When he stomps, he doesn’t stomp anymore. He bounces! BOING! BOING! Lumi and Dream have to jump out of the way.',
  'Bix gets so mad about bouncing that he huffs even harder. Now he’s as big as a house! He bounces right across the park, over the pond and past the ice cream van.',
  'BOING! Bix bounces into the biggest oak tree and gets stuck in its branches, like a giant fuzzy ball. “Grrr… somebody help!” he says, in a smaller voice. A zoo cart stops under the tree, and a tall giraffe looks up at Bix.',
  '{name} notices something. Every fast, angry huff makes Bix bigger. “Bix, breathe slowly, like me,” {name} calls. “Smell a flower… now blow out a birthday candle.”',
  'Bix breathes in slowly, smelling the flower. Then he breathes out slowly, blowing the candle. Pfffft! He shrinks a little, then more, then floats gently down to the grass.',
  'He feels much calmer, and he and Dream build a new tower together. But his very last breath comes out too fast. FWOOSH! Bix zooms around the park like a let-go balloon. Wheee!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name}, Lumi the fox and Bix the badger are building the tallest block tower in the whole park. It has turrets, little windows and a tiny flag on top. It took all morning, and it’s nearly perfect!',
  'Then Dream the bunny hops past, chasing a butterfly, and bumps it with her tail. CRASH! The tower tumbles down. Bix stamps his foot. He feels a big, hot MAD feeling rising up from his toes.',
  '“GRRRR!” says Bix. And his stripy fur puffs up all over, round and fluffy, like a dandelion clock. Dream says sorry, again and again, but Bix is far too mad to hear her.',
  'Bix stomps his feet and huffs fast through his nose. Huff! Huff! Huff! And with every huff, he puffs up bigger and rounder, exactly like a balloon being blown up at a party.',
  'Soon Bix is as round as a beach ball. When he stomps, he doesn’t stomp anymore. He bounces! BOING! BOING! Lumi and Dream have to dive out of the way of the bouncing badger.',
  'Bix gets even madder about bouncing, so he huffs even harder. Now he’s as big as a house! He bounces right across the park, over the duck pond and past the ice cream van, whose driver drops a cone.',
  'BOING! Bix bounces straight into the biggest oak tree and gets stuck in its branches, like a giant fuzzy ball. “Grrr… somebody help me,” he says, in a much smaller voice. A zoo cart stops under the tree, and a tall giraffe looks up at Bix.',
  '{name} notices something important. Every fast, angry huff makes Bix bigger. “Bix, try breathing slowly, like me,” {name} calls up. “Smell a flower… now blow out a birthday candle. Slowly.”',
  'Bix breathes in slowly, smelling the pretend flower. Then he breathes out slowly, blowing the pretend candle. Pfffft! He shrinks a little, then a little more, then floats gently down to the grass like a feather.',
  'He feels much calmer, and he and Dream build a brand-new tower together, even taller. But Bix’s very last breath comes out a bit too fast. FWOOSH! He zooms around the park like a let-go balloon. Wheee!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name}, Lumi the fox and Bix the badger are building the tallest block tower in the whole park. It has turrets, arched windows, a drawbridge and a tiny flag on top. It took all morning, and it’s nearly perfect!',
  'Then Dream the bunny hops past, chasing a butterfly, and bumps it with her fluffy tail. CRASH! The tower tumbles down in a heap. Bix stamps his foot. He feels a big, hot MAD feeling rising up from his toes to his ears.',
  '“GRRRR!” says Bix. And his stripy black-and-white fur puffs up all over, round and fluffy, like a dandelion clock. Dream says sorry, again and again, but Bix is far too mad to hear a single word.',
  'Bix stomps his feet and huffs fast through his nose. Huff! Huff! Huff! And with every huff, he puffs up bigger and rounder, exactly like a balloon being blown up for a party.',
  'Soon Bix is as round as a beach ball. When he stomps, he doesn’t stomp anymore. He bounces! BOING! BOING! Lumi and Dream have to dive out of the way of the bouncing, grumbling badger.',
  'Bix gets even madder about all the bouncing, so he huffs even harder. Now he’s as big as a house! He bounces right across the park, over the duck pond and past the ice cream van, whose surprised driver drops a strawberry cone.',
  'BOING! Bix bounces straight into the biggest oak tree in the park and gets stuck in its branches, like a giant fuzzy ball in a net. “Grrr… somebody help me,” he says, in a much smaller, wobblier voice. A zoo cart stops under the tree, and a tall giraffe looks up at Bix.',
  '{name} notices something important. Every fast, angry huff makes Bix bigger. The mad feeling is filling him up like air. “Bix, try breathing slowly, like me,” {name} calls up. “Smell a flower… now blow out a birthday candle. Slowly.”',
  'Bix breathes in slowly, smelling the pretend flower. Then he breathes out slowly, blowing out the pretend candle. Pfffft! He shrinks a little, then a little more, then floats gently down to the grass like a feather on the breeze.',
  'He feels much calmer, and he says sorry for growling. He and Dream build a brand-new tower together, even taller than before. But Bix’s very last breath comes out a bit too fast. FWOOSH! He zooms around the park like a let-go balloon. Wheee!',
];

export default {
  id: 'badger-and-the-big-mad',
  title: 'The Badger and the Big Mad',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'When their block tower crashes, Bix the badger gets so mad that he puffs up like a balloon. Huff! Huff! Soon he’s as big as a house and bouncing across the park!',
  lesson: 'Big mad feelings are okay, and slow breaths help let them out gently.',
  artStyle:
    'Bouncy, funny picture-book art in bright gouache and crayon texture with exaggerated scale: a sunny park with a duck pond, an ice cream van and a huge oak tree, a tall block tower with turrets and a flag, a small stripy black-and-white badger whose fur puffs up rounder and rounder until he is a giant fuzzy ball as big as a house, bouncing with motion lines, stuck in oak branches, shrinking with a gentle pfffft, then zooming around like a let-go balloon. Grassy greens, sky blues and warm block colors. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Silly, kind and clear.',
  scenes: [
    'A sunny park: the child, Lumi the orange fox and Bix the badger building a tall block tower with a flag.',
    'Dream the white bunny chasing a butterfly and bumping the tower; blocks crashing; Bix stamping.',
    'Bix’s stripy fur puffing up round and fluffy like a dandelion clock.',
    'Bix stomping and huffing, swelling like a balloon.',
    'Bix as round as a beach ball, bouncing; Lumi and Dream diving aside.',
    'A house-sized fuzzy Bix bouncing over the duck pond past the ice cream van.',
    'Bix stuck in the branches of a huge oak tree like a giant ball.',
    'The child calling up, showing slow breaths: smelling a flower, blowing a candle.',
    'Bix shrinking gently and floating down to the grass like a feather.',
    'Bix and Dream building a new tower; then Bix zooming around like a let-go balloon.',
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
      ask: 'What should {name} say to mad Bix: “It’s okay to be mad,” or “We can build it again”?',
      options: [
        {
          icon: '💛',
          label: 'It’s okay to be mad',
          line: '“It’s okay to be mad,” says {name}. But Bix is too puffed up to listen yet.',
        },
        {
          icon: '🧱',
          label: 'We can build again',
          line: '“We can build it again,” says {name}. But Bix is too puffed up to listen yet.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} reach Bix up in the tree: climb a ladder, or ask the tall giraffe from the zoo cart?',
      options: [
        {
          icon: '🪜',
          label: 'Climb a ladder',
          line: '{name} climbs a few steps of a ladder, close enough for Bix to hear.',
        },
        {
          icon: '🦒',
          label: 'Ask the giraffe',
          line: 'A friendly giraffe lifts {name} up on her neck, close enough for Bix to hear.',
        },
      ],
    },
  ],
} satisfies StarterStory;
