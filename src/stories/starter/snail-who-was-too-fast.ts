import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Snail race, {name}!',
  'Slurp! Fizz!',
  'ZOOM!',
  'Sparkly slime!',
  'Slip, slide!',
  'Round the town!',
  'To the pond!',
  'Sleepy song…',
  'Snore. Stop!',
  'Slime skating!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}, Lumi and Dream are watching a snail race. Snails are very, very slow. This will take all day!',
  'Sid the snail is thirsty. He takes a sip of Lumi’s lemonade. It is called Zoom-Zoom Lemonade. Fizz, fizz!',
  'ZOOM! The lemonade makes Sid super fast! He wins the race. But he can’t stop! He keeps on going!',
  'Snails leave a trail of slippery slime. Sid is so fast that his trail goes all over the garden and through the house!',
  'Everyone steps on the slime. Whee! They slip and slide!',
  'Sid zooms round and round the town. “I can’t stop!” he cries.',
  'Oh no! Now Sid is zooming right at the pond! He will fall in!',
  '{name} reads what it says on the lemonade bottle. “The fizz stops after a nap.” So Sid has to go to sleep! But how?',
  '{name} sings a soft, sleepy song. Sid gets slower and slower. He yawns. Then he falls asleep, right next to the pond. Phew!',
  'Sid naps all day long. And everyone in town has fun skating on his slippery trail!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s the Great Garden Snail Race. {name}, Lumi the fox and Dream the bunny cheer. The snails are very, very slow.',
  'Sid the snail is thirsty. He takes a sip of Lumi’s Zoom-Zoom Lemonade. Fizz, fizz, fizz!',
  'ZOOM! The lemonade makes Sid super fast! He shoots off like a rocket, crosses the finish line, then keeps going, and going!',
  'Sid leaves a long, sparkly, slippery slime trail across the garden, through the kitchen and out the door!',
  'Everyone who steps on it slips and slides. Whee! The mail carrier spins like a top! What a slippery mess!',
  'Sid zooms round and round the town, his shell spinning like a wheel. “I can’t stop!” he cries.',
  'Now Sid is zooming straight toward the duck pond! The ducks quack in alarm.',
  '{name} reads the lemonade bottle. It says: “Fizz wears off after a nap.” Sid needs to sleep! But how?',
  '{name} sings a soft lullaby. Sid slows… and yawns… and snores. He stops right at the edge of the pond!',
  'Sid sleeps all afternoon. And everyone in town goes skating on his sparkly slime trail!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s the Great Garden Snail Race, and everyone is cheering. {name}, Lumi the fox and Dream the bunny sit on the grass with snacks. The snails are very, very, very slow. The race usually takes all day.',
  'Sid the snail feels thirsty. He spots Lumi’s bottle of Zoom-Zoom Lemonade and takes a tiny sip. Fizz, fizz, fizz! His eyes on their stalks go wide. “Ooh,” says Sid. “Tingly.”',
  'ZOOM! Sid shoots off like a rocket! He crosses the finish line in one second, then keeps going, and going, and going! “Wait!” calls Lumi. “You already won!”',
  'Sid leaves a long, sparkly, slippery slime trail behind him, across the garden, under the gate, through the kitchen, round the table and out the front door!',
  'Everyone who steps on the trail slips and slides. Whee! Grandpa skids past on one foot. The mail carrier spins like a top, letters flying. A cat slides by on her tummy, looking very surprised.',
  'Sid zooms round and round the whole town, his shell spinning like a wheel, eyes wobbling. “I can’t stop!” he cries. “Help! I’m going too fast to see where I’m going!”',
  'Now Sid is zooming straight toward the duck pond! The ducks quack in alarm and flap out of the way. Snails and ponds are not a good mix!',
  '{name} picks up the lemonade bottle and reads the tiny writing on the label: “Extra fizzy. Fizz wears off after a nap.” “That’s it!” says {name}. “Sid needs to fall asleep!”',
  '{name} sits by the pond and sings the softest, sleepiest lullaby. Sid slows down… and yawns… and his eyes droop… and he snores. He stops right at the very edge of the pond!',
  'Sid sleeps happily all afternoon in a flowerpot. And everyone in town puts on their socks and goes skating on his long, sparkly slime trail, which turns out to be the best ice rink ever!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s the Great Garden Snail Race, and everyone is cheering. {name}, Lumi the fox and Dream the bunny sit on the grass with sandwiches. The snails are very, very, very slow. The race usually takes all day, and sometimes the next day too.',
  'Sid the snail feels thirsty. He spots Lumi’s bottle of Zoom-Zoom Lemonade on the grass and takes one tiny sip. Fizz, fizz, fizz! His eyes on their long stalks go wide. “Ooh,” says Sid. “That’s tingly.”',
  'ZOOM! Sid shoots off like a rocket! He crosses the finish line in one single second, then keeps going, and going, and going! “Wait!” calls Lumi. “You already won! You can stop now!”',
  'Sid leaves a long, sparkly, slippery slime trail behind him, across the garden, under the gate, through the kitchen, three times round the table and right out of the front door!',
  'Everyone who steps on the trail slips and slides. Whee! Grandpa skids past on one foot, arms waving. The mail carrier spins like a top, letters flying everywhere. A cat slides by on her tummy, looking extremely surprised.',
  'Sid zooms round and round the whole town, his shell spinning like a wheel, his eyes wobbling on their stalks. “I can’t stop!” he cries. “Help! I’m going much too fast to see where I’m going!”',
  'Now Sid is zooming straight toward the duck pond! The ducks quack in alarm and flap out of the way, feathers flying. Snails and ponds are definitely not a good mix!',
  '{name} picks up the lemonade bottle and reads the tiny writing on the back of the label: “Extra fizzy. Fizz wears off after a nap.” “That’s it!” says {name}. “Sid needs to fall asleep!”',
  '{name} sits down by the pond and sings the softest, sleepiest lullaby in the world. Sid slows down… and yawns a big yawn… and his eyes droop on their stalks… and he snores. He stops right at the very edge of the pond!',
  'Sid sleeps happily all afternoon, tucked in a flowerpot. And everyone in town puts on their woolly socks and goes skating on his long, sparkly slime trail, which turns out to be the best ice rink the town has ever had!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s the Great Garden Snail Race, and everyone is cheering and waving little flags. {name}, Lumi the fox and Dream the bunny sit on the grass with sandwiches. The snails are very, very, very slow. The race usually takes all day, and sometimes the whole next day too.',
  'Sid the snail feels thirsty halfway across the starting line. He spots Lumi’s bottle of Zoom-Zoom Lemonade on the grass and takes one tiny sip. Fizz, fizz, fizz! His eyes on their long stalks go wide. “Ooh,” says Sid. “That’s tingly. Very tingly indeed.”',
  'ZOOM! Sid shoots off like a rocket, leaving a puff of dust! He crosses the finish line in one single second, then keeps going, and going, and going! “Wait!” calls Lumi. “You already won! You can stop now!”',
  'Sid leaves a long, sparkly, slippery slime trail behind him, across the garden, under the gate, through the kitchen, three times round the table and right out of the front door, which was luckily open!',
  'Everyone who steps on the trail slips and slides. Whee! Grandpa skids past on one foot, arms waving like windmills. The mail carrier spins like a top, letters flying everywhere. A cat slides by on her tummy, looking extremely surprised and slightly offended.',
  'Sid zooms round and round the whole town, his shell spinning like a wheel, his eyes wobbling on their stalks. “I can’t stop!” he cries. “Help! I’m going much too fast to see where I’m going, and I think I’m getting dizzy!”',
  'Now Sid is zooming straight toward the duck pond! The ducks quack in alarm and flap out of the way, feathers flying everywhere. Snails and ponds are definitely not a good mix, especially speedy snails!',
  '{name} picks up the lemonade bottle and reads the tiny writing on the back of the label, squinting: “Warning: extra fizzy. Fizz wears off after a nap.” “That’s it!” says {name}. “Sid can’t stop because he’s too fizzy. He needs to fall asleep!”',
  '{name} sits down by the pond and sings the softest, sleepiest, slowest lullaby in the world. Sid slows down… and yawns a big yawn… and his eyes droop on their stalks… and he snores a tiny snore. He stops right at the very edge of the pond!',
  'Sid sleeps happily all afternoon, tucked into a flowerpot with a leaf for a blanket. And everyone in town puts on their woolly socks and goes skating on his long, sparkly slime trail, which turns out to be the best ice rink the town has ever, ever had!',
];

export default {
  id: 'snail-who-was-too-fast',
  title: 'The Snail Who Was Too Fast',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    'At the Great Garden Snail Race, Sid the snail sips Lumi’s Zoom-Zoom Lemonade. ZOOM! He wins in one second, but he can’t stop, and his sparkly slime trail has the whole town slipping and sliding!',
  lesson: 'Sometimes the answer is written right in front of us, if we stop and read it.',
  artStyle:
    'Zippy fever-dream picture-book art with exaggerated speed lines and tiny-to-huge scale: a sunny garden snail race with little flags and a finish line, a sweet snail with eyes on long stalks sipping fizzy lemonade, the snail rocketing off with dust puffs, a long glittery slime trail looping through a garden gate, a kitchen and out the door, Grandpa skidding on one foot, a mail carrier spinning with letters flying, a cat sliding on her tummy, the snail’s shell spinning like a wheel through a storybook town, startled ducks at a pond, a snail snoring in a flowerpot, townsfolk skating in woolly socks. Garden greens, lemonade yellow and glittery silver. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Silly and clear.',
  scenes: [
    'A garden snail race with little flags; the child, Lumi the orange fox and Dream the white bunny cheering with sandwiches.',
    'Sid the snail sipping fizzy Zoom-Zoom Lemonade; his eye stalks going wide.',
    'Sid rocketing across the finish line in a puff of dust.',
    'A long glittery slime trail looping under the gate, through the kitchen and out the door.',
    'Grandpa skidding on one foot, the mail carrier spinning, a cat sliding on her tummy.',
    'Sid’s shell spinning like a wheel as he zooms round the town.',
    'Sid racing toward the duck pond; ducks flapping in alarm.',
    'The child reading the tiny writing on the lemonade label.',
    'The child singing a lullaby; Sid yawning and stopping at the pond’s edge.',
    'Sid asleep in a flowerpot; townsfolk skating in woolly socks on the sparkly trail.',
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
      ask: 'What should {name} shout to speedy Sid: “Slow down!” or “Hooray, you won!”?',
      options: [
        {
          icon: '🐌',
          label: 'Slow down!',
          line: '“Slow down, Sid!” shouts {name}. “I caaaan’t!” he calls, already far away.',
        },
        {
          icon: '🏆',
          label: 'Hooray, you won!',
          line: '“Hooray, you won!” shouts {name}. “Thaaanks!” calls Sid, already far away.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'How should {name} cross the slippery slime trail: slide on it, or tiptoe around it?',
      options: [
        {
          icon: '⛸️',
          label: 'Slide on it',
          line: '{name} slides along the trail like a skater. Whee! All the way to the pond.',
        },
        {
          icon: '🦶',
          label: 'Tiptoe around',
          line: '{name} tiptoes carefully around the trail, all the way to the pond.',
        },
      ],
    },
  ],
} satisfies StarterStory;
