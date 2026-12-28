import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Oh no, {name}!',
  'A museum!',
  'Flat pancake!',
  'Splash, Dream!',
  'Knotty tail!',
  'Oranges tumble!',
  'An empty frame!',
  'A blue whale?',
  'Paint, paint!',
  'Upside down!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} paints a picture of a cat. Oh no! Blue paint spills all over it. “It’s ruined!” says {name}.',
  '“I know where to go,” says Lumi. “The Mistake Museum!” It’s a place with exhibits. Those are things to look at. They’re all mistakes that turned into good things!',
  'A snail shows them around. “Look! Someone made this cake too flat by mistake. It was the very first pancake!”',
  'Here is a picture of Dream’s first hop. She hopped right into a muddy puddle!',
  'Here is a picture of Lumi when Lumi was little. Lumi’s tail is tied in a knot!',
  'Bump! Lumi knocks over a hundred oranges! “Wonderful!” says the snail. “A new mistake for our museum!”',
  'The last room has a frame with nothing in it. It says {name}. It’s for {name}’s mistake!',
  '{name} looks at the blue spill again. It looks like the tail of a whale!',
  'So {name} paints eyes and a smile on the spill. Now it’s a happy whale, and the cat gets a ride!',
  'The snail hangs the picture upside down. Oops! “That’s even better!” he says.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} paints a cat for Grandpa. Then… splosh! Blue paint spills all over it. “It’s ruined,” {name} sniffs.',
  'Lumi the fox takes {name}’s hand. “I know a place.” At the end of a crooked lane stands the Mistake Museum!',
  'Professor Slowpoke the snail shows them around. In a golden frame is the very first flat pancake ever made.',
  'In the Room of Splashes, Dream the bunny finds her own first hop. It went straight into a muddy puddle!',
  'Next to it is Lumi’s exhibit: a fluffy tail tied in a knot, from the day Lumi first chased it.',
  'Then Lumi bumps a table, and a hundred oranges roll everywhere! “Wonderful!” cries the professor. “A new exhibit!”',
  'In the last room hangs an empty frame. The sign says {name}. “Every mistake is the start of something,” says the professor.',
  '{name} looks at the blue spill again. It looks a bit like… a whale’s tail!',
  '{name} paints eyes, a smile and a fountain spout. Now it’s a giant whale, giving the cat a ride!',
  'Grandpa loves it. Professor Slowpoke hangs it upside down. “Oops!” he says. “Even better!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} is painting a picture of a cat for Grandpa’s birthday. It’s nearly finished. Then {name}’s elbow bumps the water jar… splosh! Blue paint spills all over it. “It’s ruined,” sniffs {name}.',
  'Lumi the fox takes {name}’s hand, and Dream the bunny carries the soggy picture. “I know a place,” says Lumi. At the end of a crooked lane stands a grand building with a sign: THE MISTAKE MUSEUM.',
  'Professor Slowpoke, a snail with tiny round glasses, shows them around. In the first room, in a golden frame, is the very first pancake ever made. It’s flat, burnt and lumpy. “Without it,” he says, “no pancake towers!”',
  'In the Room of Splashes, Dream gasps. There’s a photo of her very first hop. It went straight into a muddy puddle! “I remember that,” she giggles. “I learned to look before I leap.”',
  'Next to it is Lumi’s exhibit: a fluffy tail tied in a big knot, from the day Lumi first tried to catch it. “That took three days to untie,” Lumi says proudly.',
  'Then Lumi turns around too fast, bumps a table, and a pyramid of a hundred oranges tumbles and rolls everywhere! Everyone freezes. “Wonderful!” cries the professor, clapping. “A brand-new exhibit!”',
  'In the last room hangs an empty golden frame. The little sign underneath says {name}. “Every mistake is the start of something,” says Professor Slowpoke. “What will yours become?”',
  '{name} holds up the soggy picture and tilts it. The big blue spill has a curly shape at the end. “Look,” says {name}. “It looks a bit like a whale’s tail!”',
  'So {name} paints a big kind eye, a smile and a fountain spouting from the top. Now the cat is riding on the back of a giant blue whale across the sea. It’s better than the first plan!',
  'Grandpa loves it so much that it goes into the museum’s golden frame. Then Professor Slowpoke hangs it upside down by mistake. “Oops!” he says, peering at it. “Oh, now the whale is flying. Even better!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} is painting a picture of a cat for Grandpa’s birthday. It’s nearly finished, and it looks just right. Then {name}’s elbow bumps the water jar… splosh! Bright blue paint spills right across it. “It’s ruined,” sniffs {name}, eyes stinging.',
  'Lumi the fox takes {name}’s hand, and Dream the bunny carries the soggy picture very carefully. “I know a place,” says Lumi. At the end of a crooked little lane stands a grand old building with a sign in curly letters: THE MISTAKE MUSEUM.',
  'Professor Slowpoke, a snail with tiny round glasses, shows them around very, very slowly. In the first room, in a golden frame, is the very first pancake ever made. It’s flat, burnt and lumpy. “Without this one,” he says proudly, “there would be no pancake towers!”',
  'In the Room of Splashes, Dream gasps. There’s a photo of her very first hop, and it went straight into a muddy puddle! “I remember that,” she giggles. “That’s how I learned to look before I leap.”',
  'Next to it is Lumi’s exhibit: a fluffy tail tied in an enormous knot, from the day Lumi first tried to catch it by spinning in circles. “That took three whole days to untie,” Lumi says, quite proudly.',
  'Then Lumi turns around too fast, bumps a table, and a pyramid of a hundred oranges tumbles down and rolls in every direction! Everyone freezes. Then Professor Slowpoke claps his tiny hands. “Wonderful!” he cries. “A brand-new exhibit!”',
  'In the very last room hangs an empty golden frame. The little sign underneath it says {name}. “Every mistake is the start of something,” says Professor Slowpoke gently. “The only question is: what will yours become?”',
  '{name} holds up the soggy picture and tilts it to one side. The big blue spill has a curly, swishy shape at one end. “Look,” says {name} slowly. “It looks a bit like… a whale’s tail!”',
  'So {name} paints a big kind eye, a wide smile and a fountain spouting from the top. Now the cat is riding on the back of a giant blue whale across a sparkling sea. It’s even better than the first plan!',
  'Grandpa loves it so much that it goes straight into the museum’s golden frame. Then Professor Slowpoke hangs it upside down by mistake. “Oops!” he says, peering at it through his little glasses. “Oh! Now the whale is flying through the sky. Even better!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name} is painting a picture of a cat for Grandpa’s birthday. It’s nearly finished, and the whiskers are just right. Then {name}’s elbow bumps the water jar… splosh! Bright blue paint spills right across the cat, the grass and the sky. “It’s ruined,” sniffs {name}, eyes stinging with hot tears.',
  'Lumi the fox takes {name}’s hand, and Dream the bunny carries the soggy picture very carefully by its corners. “I know a place,” says Lumi. At the end of a crooked little lane stands a grand old building with marble steps and a sign in curly letters: THE MISTAKE MUSEUM.',
  'Professor Slowpoke, a snail with tiny round glasses and a bow tie, shows them around very, very slowly. In the first room, in a golden frame, is the very first pancake ever made. It’s flat, burnt and lumpy. “Without this brave little pancake,” he says proudly, “there would be no pancake towers at all!”',
  'In the Room of Splashes, Dream gasps. There’s a photo of her very first hop, and it went straight into a muddy puddle, ears and all! “I remember that,” she giggles. “That’s how I learned to look before I leap.”',
  'Next to it is Lumi’s exhibit: a fluffy tail tied in an enormous, complicated knot, from the day Lumi first tried to catch it by spinning in circles. “That took three whole days to untie,” Lumi says, sounding rather proud about it.',
  'Then Lumi turns around too fast, bumps a table, and a pyramid of a hundred oranges tumbles down and rolls in every direction, under benches and between statues! Everyone freezes. Then Professor Slowpoke claps his tiny hands. “Wonderful!” he cries. “A brand-new exhibit!”',
  'In the very last room hangs an empty golden frame, waiting. The little sign underneath it says {name}. “Every mistake is the start of something,” says Professor Slowpoke gently. “The only question is: what will yours become?”',
  '{name} holds up the soggy picture and tilts it to one side, then the other. The big blue spill has a curly, swishy shape at one end, and a round bump at the other. “Look,” says {name} slowly. “It looks a bit like… a whale!”',
  'So {name} paints a big kind eye, a wide smile and a fountain spouting from the top of its head. Now the cat is riding on the back of a giant blue whale across a sparkling sea, holding on with both paws. It’s even better than the first plan!',
  'Grandpa loves it so much that it goes straight into the museum’s golden frame, with a little sign. Then Professor Slowpoke hangs it upside down by mistake. “Oops!” he says, peering at it through his little glasses. “Oh, my! Now the whale is flying through the sky. Even better!”',
];

export default {
  id: 'mistake-museum',
  title: 'The Mistake Museum',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'When {name}’s painting gets a big blue spill, Lumi knows just the place: the Mistake Museum, where the first flat pancake hangs in a golden frame and every “oops” is the start of something.',
  lesson:
    'Mistakes aren’t the end; they’re how we learn, and sometimes they turn into something better.',
  artStyle:
    'Witty, warm picture-book art in ink and watercolor with grand, exaggerated museum architecture: marble steps and tall echoing halls, golden frames holding silly exhibits (a flat burnt pancake under a spotlight, a photo of a bunny splashing into a puddle, a fox tail tied in a huge knot on a velvet cushion), a slow snail curator with tiny round glasses and a bow tie, a hundred oranges rolling between statues, an empty golden frame with the child’s name, a child’s painting of a cat whose blue paint spill becomes a giant friendly whale. Creamy marble, museum reds and golds, bright blue paint. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Funny, kind and clear.',
  scenes: [
    'The child painting a cat at a kitchen table as blue paint spills across it; Lumi the orange fox and Dream the white bunny nearby.',
    'A crooked lane leading to a grand marble building with a curly sign: The Mistake Museum.',
    'A snail curator with tiny glasses beside the first flat pancake in a golden frame under a spotlight.',
    'The Room of Splashes: a framed photo of Dream’s first hop into a muddy puddle; Dream giggling.',
    'Lumi’s exhibit: a fluffy tail tied in a huge knot on a velvet cushion.',
    'A pyramid of oranges tumbling and rolling between statues; the snail clapping happily.',
    'A quiet last room with an empty golden frame and a little sign with the child’s name.',
    'The child tilting the soggy painting; the blue spill shaped like a whale.',
    'The child painting an eye, smile and spout: a giant blue whale giving the cat a ride across the sea.',
    'The painting hung upside down in the golden frame, the whale flying in the sky; Grandpa and the snail delighted.',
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
      ask: 'Which exhibit should {name} look at next: the wobbly first nest, or the cake that fell flat?',
      options: [
        {
          icon: '🪺',
          label: 'The wobbly nest',
          line: '{name} peeks at a bird’s wonky first nest. The sign says: “My next one was perfect.”',
        },
        {
          icon: '🎂',
          label: 'The flat cake',
          line: '{name} giggles at a cake as flat as a plate. The sign says: “Now I’m a great baker.”',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What should {name} do with all the rolling oranges: help pick them up, or juggle three?',
      options: [
        {
          icon: '🍊',
          label: 'Pick them up',
          line: '{name} helps pick up the oranges and stacks them into a brand-new, wobbly pyramid.',
        },
        {
          icon: '🤹',
          label: 'Juggle three',
          line: '{name} tries to juggle three oranges. Bonk, bonk, bonk! Everyone laughs, even {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
