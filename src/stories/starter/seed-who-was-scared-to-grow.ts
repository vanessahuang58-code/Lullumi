import type { PageTexts, StarterStory } from './types';

/** Ages 4-5 at the hardest level and ages 6-7 at the easiest share these words. */
const fourToFiveChallenging: PageTexts = [
  'It’s spring! {name}, Lumi the fox and Dream the bunny plant seeds in the garden: peas, carrots, and one big stripy sunflower seed. They pat the soil and whisper, “Grow big!”',
  'Under the ground, the sunflower seed, named Sunny, is scared. It’s dark and cozy down here. “What if I grow wrong?” Sunny worries. “What if I get stuck?” So Sunny stays a seed.',
  'Soon the peas poke up. The carrots wiggle their leafy tops. But Sunny’s spot stays bare and brown. “Where’s our sunflower?” asks {name}.',
  '{name} lies down and puts an ear to the soil. A tiny voice says, “I’m scared to grow. Up there is so big.” {name} whispers back, “It’s okay to be scared. We’ll help.”',
  'A wiggly worm tunnels by. “I’ll make the soil soft for your roots,” says the worm. Then the rain pitter-patters down. “And I’ll give you a drink,” says the rain.',
  'Then the sun shines down and warms the soil. “I’ll be waiting for you up here,” it says. Sunny feels warm all over. A tiny root wiggles down, and a tiny green shoot starts to push up.',
  'But pushing up through the soil is hard work. And then there’s a pebble in the way! Sunny stops. “I can’t,” Sunny whispers. “I’m stuck, just like I worried.”',
  '{name} notices a little bump in the soil, with a pebble sitting right on top. {name} lifts the pebble away, very gently. “You don’t have to do it all alone,” says {name}. Pop! Two little green leaves pop up into the sunshine!',
  'Day by day, Sunny grows. Taller than Dream. Taller than Lumi. Taller than {name}. Taller than the fence! Sunny becomes a giant golden sunflower, turning to follow the sun all day long.',
  'Bees visit, and ladybugs too. At the end of summer, Sunny gives {name} a big handful of stripy seeds. “Tell them growing isn’t scary,” says Sunny. “It’s wonderful.” And Sunny always turns to wave at {name}’s window.',
];

/** Ages 6-7 at the middle level and ages 8-9 at the easiest share these words. */
const sixToSevenHarder: PageTexts = [
  'It’s spring! {name}, Lumi the fox and Dream the bunny plant seeds in the garden: peas, carrots, and one big stripy sunflower seed. They pat the soil down gently and whisper, “Grow big and strong!”',
  'Under the ground, the sunflower seed, named Sunny, is scared. It’s dark and quiet and cozy down here. “What if I grow wrong?” Sunny worries. “What if I get stuck halfway?” So Sunny just stays a seed.',
  'Soon the peas poke up their curly heads. The carrots wiggle their feathery tops. But Sunny’s spot stays bare and brown. “Where’s our sunflower?” asks {name}, looking worried.',
  '{name} lies down and puts an ear to the soil. A tiny voice says, “I’m scared to grow. Up there is so big.” {name} whispers back, “It’s okay to be scared. We’ll help you.”',
  'A wiggly worm tunnels by. “I’ll make the soil soft for your roots,” says the worm. Then the rain pitter-patters down. “And I’ll give you a nice cool drink,” says the rain.',
  'Then the sun shines down and warms the soil. “I’ll be waiting for you up here,” it says. Sunny feels warm all over. A tiny root wiggles down, and a tiny green shoot begins to push up.',
  'But pushing up through the soil is very hard work. And then there’s a pebble in the way! Sunny stops. “I can’t,” Sunny whispers. “I’m stuck, just like I worried I would be.”',
  '{name} notices a little bump in the soil, with a pebble sitting right on top. {name} lifts the pebble away, very gently. “You don’t have to do it all alone,” says {name}. Pop! Two little green leaves pop up into the sunshine!',
  'Day by day, Sunny grows. Taller than Dream. Taller than Lumi. Taller than {name}. Taller than the garden fence! Sunny becomes a giant golden sunflower, turning to follow the sun all day long.',
  'Bees come to visit, and ladybugs too. At the end of summer, Sunny gives {name} a big handful of stripy seeds. “Tell them growing isn’t scary,” says Sunny. “It’s wonderful.” And Sunny always turns to wave at {name}’s window.',
];

/** Ages 6-7 at the hardest level and ages 8-9 at the middle level share these words. */
const sixToSevenChallenging: PageTexts = [
  'It’s spring at last! {name}, Lumi the fox and Dream the bunny plant seeds in the garden: round peas, tiny carrot seeds, and one big stripy sunflower seed. They pat the soil down gently, water it with a watering can, and whisper, “Grow big and strong!”',
  'Under the ground, the sunflower seed, named Sunny, is scared. It’s dark and quiet and cozy down here, like being tucked into bed. “What if I grow wrong?” Sunny worries. “What if I get stuck halfway? What if the world is too big?” So Sunny just stays a seed.',
  'Soon the peas poke up their curly heads. The carrots wiggle their feathery tops. Every row is sprouting green. But Sunny’s spot stays bare and brown. “Where’s our sunflower?” asks {name}, looking worried.',
  '{name} lies down on the grass and puts an ear right to the soil. A tiny voice says, “I’m scared to grow. Up there is so big, and I’m so small.” {name} whispers back, “It’s okay to be scared. Everyone is, sometimes. We’ll help you.”',
  'A wiggly worm tunnels by. “I’ll make the soil nice and soft for your roots,” says the worm. Then the rain pitter-patters down from a grey cloud. “And I’ll give you a nice cool drink,” says the rain.',
  'Then the sun peeks out and warms the soil. “I’ll be waiting for you up here,” it says kindly. Sunny feels warm all over, right to the middle. A tiny root wiggles down, and a tiny green shoot begins to push up.',
  'But pushing up through the soil is very hard work, much harder than Sunny expected. And then there’s a pebble in the way! Sunny stops. “I can’t,” Sunny whispers. “I’m stuck, just like I worried I would be.”',
  '{name} notices a little bump in the soil, with a pebble sitting right on top of it. {name} lifts the pebble away, very gently. “You don’t have to do it all alone,” says {name}. “Little by little.” Pop! Two little green leaves pop up into the sunshine!',
  'Day by day, Sunny grows. Taller than Dream. Taller than Lumi. Taller than {name}. Taller than the garden fence! Sunny becomes a giant golden sunflower with a face like the sun, turning to follow the real sun across the sky all day long.',
  'Bees come to visit, and ladybugs too, and birds use Sunny as a lookout. At the end of summer, Sunny gives {name} a big handful of stripy seeds. “Tell them growing isn’t scary,” says Sunny. “It’s wonderful.” And Sunny always turns to wave at {name}’s window.',
];

export default {
  id: 'seed-who-was-scared-to-grow',
  title: 'The Seed Who Was Scared to Grow',
  mood: 'daytime',
  genre: 'seasons',
  blurb:
    'In spring, you, Lumi and Dream plant a garden. The peas and carrots sprout, but the sunflower seed stays hidden underground, because Sunny is scared to grow.',
  lesson:
    'Growing up can feel big and scary, but you grow little by little, and you never have to do it alone.',
  artStyle:
    'Fresh, sunny spring garden picture-book art with soft watercolor, rich soil cross-sections and dramatic scale: a garden with neat rows of sprouting peas and carrots, a cozy underground view of a stripy sunflower seed named Sunny with a tiny face, a friendly wiggly worm, rain pitter-pattering from a grey cloud, a warm smiling sun, a tiny root and shoot, a pebble lifted away, two green leaves popping up, a giant golden sunflower taller than the fence with bees, ladybugs and birds. Spring greens, rich browns and sunny golds. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Hopeful, warm and encouraging.',
  scenes: [
    'A spring garden: the child, Lumi the orange fox and Dream the white bunny planting seeds and patting the soil.',
    'An underground view: Sunny, a stripy sunflower seed with a tiny worried face, tucked in the dark soil.',
    'Peas and carrots sprouting in rows; one bare brown spot; the child looking worried.',
    'The child lying on the grass with an ear to the soil, listening and whispering.',
    'A friendly worm tunneling past Sunny underground; rain pitter-pattering down.',
    'The sun warming the soil; Sunny growing a tiny root and a green shoot.',
    'Sunny’s little shoot stuck under a pebble, looking worried.',
    'The child gently lifting the pebble away; two little green leaves popping into the sunshine.',
    'Sunny growing taller than Dream, Lumi, the child and the fence, into a giant golden sunflower.',
    'The giant sunflower with bees and ladybugs, giving the child a handful of stripy seeds.',
  ],
  text: {
    '2-3': {
      simple: [
        'Plant a seed!',
        'Dark. Scared.',
        'Peas! Carrots!',
        'Shh. Listen.',
        'A worm! Rain!',
        'Warm sun.',
        'A pebble. Stuck!',
        'Pop! Leaves!',
        'Tall, tall, tall!',
        'Seeds for {name}!',
      ],
      harder: [
        'The friends plant a seed.',
        'The seed is scared to grow.',
        'Peas and carrots pop up!',
        '{name} hears, “I’m scared.”',
        'A worm and the rain help.',
        'The sun says, “Come up!”',
        'Oh no! A pebble is in the way.',
        '{name} moves it. Pop!',
        'Sunny grows SO tall!',
        'Sunny gives {name} seeds!',
      ],
      challenging: [
        'The friends plant a big stripy sunflower seed.',
        'Underground, Sunny the seed is scared to grow.',
        'Peas and carrots sprout. But no sunflower!',
        '{name} listens to the soil. “I’m scared!”',
        'A worm makes soft soil. The rain gives a drink.',
        'The sun warms Sunny. A little root grows!',
        'Oh no! A pebble is in the way. Stuck!',
        '{name} lifts the pebble. Pop! Green leaves!',
        'Sunny grows taller than the fence!',
        'Sunny gives {name} seeds. “Growing is wonderful!”',
      ],
    },
    '4-5': {
      simple: [
        'It’s spring! {name}, Lumi and Dream plant seeds in the garden. One is a big sunflower seed.',
        'The sunflower seed is named Sunny. It’s dark under the ground, and Sunny is scared to grow. “What if I do it wrong?”',
        'Soon the peas and carrots pop up. But nothing comes up where they put Sunny. “Where is our sunflower?” asks {name}.',
        '{name} puts an ear on the ground and listens. “I’m scared,” says a tiny voice. “It’s okay,” says {name}. “We’ll help you!”',
        'A worm wiggles by and makes the dirt soft. Then it rains, and Sunny has a drink. That helps!',
        'The sun makes the ground warm. “Come up and see me!” says the sun. A tiny root grows down.',
        'Sunny starts to grow up, too. Bump! There’s a stone in the way. “I’m stuck!” says Sunny.',
        '{name} picks up the stone. “You don’t have to do it all alone,” says {name}. Pop! Up come two green leaves!',
        'Sunny grows and grows. Now Sunny is taller than {name}. Sunny is taller than the fence!',
        'Sunny has lots of new seeds in the middle. Sunny gives some to {name}. “Tell them that growing is fun!”',
      ],
      harder: [
        'It’s spring! {name}, Lumi and Dream plant peas and carrots. They plant one big stripy sunflower seed, too.',
        'Underground, the sunflower seed, Sunny, is scared. It’s dark down here. “What if I grow wrong? What if I get stuck?”',
        'Soon the peas and carrots poke up. But Sunny’s spot stays bare. “Where’s our sunflower?” asks {name}. The others are all up!',
        '{name} puts an ear to the soil. “I’m scared to grow,” says a tiny voice. “It’s okay,” says {name}. “We’ll help. We’re all here.”',
        'A worm makes the soil soft for Sunny’s roots. The rain pitter-patters down and gives Sunny a drink.',
        'The sun warms the soil. “I’ll be waiting up here!” A tiny root wiggles down, and a shoot pushes up.',
        'But growing is hard work, and a pebble is in the way! “I can’t,” whispers Sunny. “I’m stuck!”',
        '{name} gently lifts the pebble away. “You don’t have to do it alone.” Pop! Two green leaves come up!',
        'Sunny grows taller than Dream, taller than {name}, and taller than the fence! A giant golden sunflower! She isn’t scared at all now.',
        'At the end of summer, Sunny gives {name} a handful of seeds. “Tell them growing is wonderful!”',
      ],
      challenging: fourToFiveChallenging,
    },
    '6-7': {
      simple: fourToFiveChallenging,
      harder: sixToSevenHarder,
      challenging: sixToSevenChallenging,
    },
    '8-9': {
      simple: sixToSevenHarder,
      harder: sixToSevenChallenging,
      challenging: [
        'It’s spring at last, and the air smells of fresh rain! {name}, Lumi the fox and Dream the bunny plant seeds in the garden: round peas, tiny carrot seeds, and one big stripy sunflower seed. They pat the soil down gently, sprinkle it with a watering can, and whisper, “Grow big and strong!”',
        'Under the ground, the sunflower seed, named Sunny, is scared. It’s dark and quiet and cozy down here, like being tucked into bed forever. “What if I grow wrong?” Sunny worries. “What if I get stuck halfway? What if the world up there is too big for me?” So Sunny just stays a seed.',
        'Soon the peas poke up their curly heads. The carrots wiggle their feathery tops in the breeze. Every single row is sprouting green. But Sunny’s spot stays bare and brown. “Where’s our sunflower?” asks {name}, kneeling down and looking worried.',
        '{name} lies down on the grass and puts an ear right against the soil. A tiny voice says, “I’m scared to grow. Up there is so big, and I’m so small.” {name} whispers back, “It’s okay to be scared. Everyone is, sometimes, even grown-ups. We’ll help you.”',
        'A wiggly worm tunnels by, leaving a little path behind. “I’ll make the soil nice and soft for your roots,” says the worm. Then the rain pitter-patters down from a grey cloud. “And I’ll give you a nice cool drink,” says the rain.',
        'Then the sun peeks out from behind the cloud and warms the soil. “I’ll be waiting for you up here,” it says kindly. Sunny feels warm all over, right to the very middle. A tiny root wiggles down, and a tiny green shoot begins, very slowly, to push up.',
        'But pushing up through the soil is very hard work, much harder than Sunny ever expected. And then there’s a pebble in the way, hard and heavy! Sunny stops. “I can’t,” Sunny whispers. “I’m stuck, exactly like I worried I would be.”',
        '{name} notices a little bump in the soil, with a pebble sitting right on top of it. {name} lifts the pebble away, very, very gently. “You don’t have to do it all alone,” says {name}. “Just a little bit at a time.” Pop! Two little green leaves pop up into the sunshine!',
        'Day by day, Sunny grows. Taller than Dream. Taller than Lumi. Taller than {name}. Taller than the garden fence and the shed! Sunny becomes a giant golden sunflower with a face like the sun, turning slowly to follow the real sun across the sky all day long.',
        'Bees come to visit, and ladybugs too, and the birds use Sunny as a lookout tower. At the end of summer, Sunny gives {name} a big handful of stripy seeds. “Tell them growing isn’t scary,” says Sunny. “It’s wonderful.” And every morning, Sunny turns to wave at {name}’s window.',
      ],
    },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'How should {name} cheer Sunny on: sing a growing song, or do a growing dance?',
      options: [
        {
          icon: '🎵',
          label: 'A growing song',
          line: '{name} sings, “Grow, grow, little seed, you’re everything a garden needs!” The soil seems to wiggle.',
        },
        {
          icon: '💃',
          label: 'A growing dance',
          line: '{name} does a growing dance, starting tiny and stretching up tall. The worm wiggles along.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} make next to the giant sunflower: a little bench in the shade, or a sign that says “Sunny”?',
      options: [
        {
          icon: '🪑',
          label: 'A little bench',
          line: '{name} sets a little bench in Sunny’s shade, perfect for reading and listening to the bees.',
        },
        {
          icon: '🪧',
          label: 'A “Sunny” sign',
          line: '{name} paints a sign that says “SUNNY” with a big smiley face. Sunny glows with pride.',
        },
      ],
    },
  ],
} satisfies StarterStory;
