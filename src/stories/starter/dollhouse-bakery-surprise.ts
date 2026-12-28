import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Bakery game! Rule one!',
  'The unicorn talks!',
  'One more sprinkle…',
  'Up flies the cake!',
  'Catch it! Splat. Oh, Esme.',
  'The fairy queen!',
  'A whisk for {name}.',
  'It wants to land.',
  'Still, still… plop!',
  'To the queen!',
  'A flying cake! Ooh!',
  'One more sprinkle? NO!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and big sister Esme play with a dollhouse. It has a tiny bakery in it. “Rule one,” says Esme. “I’m the boss.”',
  'The bakery has a toy baker. She’s a tiny unicorn named Marzipan. Then she blinks! She’s real! “I have to bake a cake for the fairy queen!”',
  'Marzipan makes a pink cake. She puts sprinkles on it. “Just one more sprinkle,” she says. And one more. And one more!',
  'They’re magic sprinkles! Now there are so many that they flap like little wings. The cake flies away!',
  '“Rule two! Cakes stay on plates!” says Esme. She jumps up to get it. But the cake flies higher! Splat! She gets frosting in her hair.',
  'Now it’s four o’clock. Here comes the fairy queen! “Where is my cake?” she asks. They all point up.',
  '{name} gets a toy whisk. That’s a tool for mixing. It’s big and round at the end.',
  '{name} watches the cake. It keeps going to round things. It goes to a lamp. It goes to a ball. It’s tired! It wants to sit down!',
  '{name} holds up the round whisk and stays very still. The cake comes down, down, down. Plop! It lands on the whisk!',
  'Now {name} takes the cake to the queen. {name} goes very slowly, so it won’t fall.',
  '“A cake that can fly!” says the queen. “I love it!” It’s the best cake she’s ever had!',
  '“Can I put on just one more sprinkle?” asks Marzipan. “NO!” everyone shouts.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} and big sister Esme are playing with the dollhouse bakery. “Rule number one,” says Esme. “I’m the boss of the bakery.”',
  'Then the tiny unicorn baker blinks. “I’m Marzipan,” she says, “and the fairy queen’s party is at four. Quick! Aprons!”',
  'Marzipan bakes a pink cake with three layers. Then she adds sprinkles. “Just one more,” she says. And one more. And one more.',
  'There are so many sprinkles that they start to flutter, like tiny wings. The cake lifts off the plate and flies out the window!',
  '“Rule number two: cakes stay on plates!” shouts Esme, jumping for it. The cake loops away. Esme lands with frosting in her hair.',
  'At four o’clock, Queen Primrose rolls up in a walnut-shell carriage. “I have come for my cake,” she says. Everyone points up.',
  '{name} grabs a whisk from the toy kitchen. Chasing doesn’t work. Shouting doesn’t work. The cake just flies higher.',
  'Then {name} notices something. The cake keeps swooping down to round things: the lampshade, a bun, a ball. It’s tired! It wants to land.',
  '{name} holds the whisk out, round and still, like a little nest. Nobody moves. The cake flutters down, and down, and plop! It lands.',
  'Carefully, carefully, {name} carries the cake back to the dollhouse. Marzipan covers her eyes. “Is the queen cross?”',
  '“A cake that flies!” says Queen Primrose. “No cake has ever come to me before.” It floats over her party, like a pink lantern.',
  'Esme picks frosting out of her hair. “Rule ninety-nine: {name} has the best ideas.” “One more sprinkle?” asks Marzipan. “NO!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} and big sister Esme are lying on the rug, playing with the dollhouse bakery. “Rule number one,” says Esme, who loves rules. “I’m the boss of the bakery. You’re the customer.”',
  'Then the tiny unicorn baker blinks her painted eyes. “I’m Marzipan,” she says, “and the fairy queen’s party is at four o’clock. Quick, everyone! Aprons!” Esme’s mouth falls open.',
  'Marzipan bakes a pink cake with three wobbly layers. Then she adds sprinkles. “Just one more,” she says, and shakes. “Just one more.” And one more. Marzipan cannot stop decorating.',
  'There are so many sprinkles that they start to flutter, like hundreds of tiny wings. The cake lifts off its plate, wobbles, and flies right out of the dollhouse window!',
  '“Rule number two: cakes stay on plates!” shouts Esme, leaping off the bed to catch it. The cake loops round the lampshade. Esme lands in a heap, with frosting in her hair.',
  'At four o’clock exactly, Queen Primrose rolls up in a walnut-shell carriage pulled by two bumblebees. “I have come for my cake,” she says. Everyone slowly points up at the ceiling.',
  '{name} grabs a whisk from the toy kitchen. Chasing doesn’t work. Shouting rules doesn’t work. Every time anyone jumps, the cake gets a fright and flies higher.',
  'Then {name} notices something small. The cake keeps swooping down to round things: the lampshade, a bun on the shelf, a ball. It isn’t naughty. It’s tired! It wants somewhere to land.',
  '{name} holds the whisk out, round and still, like a little nest. “Shh,” whispers {name}. Nobody moves, not even Esme. The cake flutters down, and down, and plop! It lands.',
  'Carefully, carefully, {name} carries the cake back to the dollhouse in the whisk. Marzipan covers her eyes with both hooves. “Is the queen cross? She’s cross, isn’t she?”',
  '“A cake that flies!” says Queen Primrose. “In three hundred years, no cake has ever come to me before.” It floats above her party all evening, like a pink lantern, and Marzipan bakes buns to eat.',
  'Esme picks frosting out of her hair. “Rule number ninety-nine,” she says. “{name} has the best ideas.” Marzipan picks up the sprinkle shaker. “Just one more?” “NO!” says everyone.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} and big sister Esme are lying on the rug, playing with the dollhouse bakery. “Rule number one,” says Esme, who loves rules more than anything. “I’m the boss of the bakery. You’re the customer. Customers sit still.”',
  'Then the tiny unicorn baker blinks her painted eyes and shakes her mane. “I’m Marzipan,” she says, “and the fairy queen’s party is at four o’clock. Quick, everyone! Aprons on!” Esme’s mouth falls wide open.',
  'Marzipan bakes a pink cake with three wobbly layers and a cherry on top. Then she adds sprinkles. “Just one more,” she says, shaking. “Just one more.” And one more. Marzipan simply cannot stop decorating.',
  'There are so many sprinkles that they begin to flutter, like hundreds of tiny wings. The cake lifts off its plate, wobbles in the air, and flies straight out of the dollhouse window into the big bedroom!',
  '“Rule number two: cakes stay on plates!” shouts Esme, leaping off the bed to catch it. The cake loops around the lampshade, just out of reach. Esme lands in a heap, with pink frosting in her hair.',
  'At four o’clock exactly, Queen Primrose rolls up in a walnut-shell carriage pulled by two very fuzzy bumblebees. “I have come for my cake,” she announces. Everyone slowly points up at the ceiling.',
  '{name} grabs a little whisk from the toy kitchen. Chasing doesn’t work. Shouting rules doesn’t work either. Every time anyone jumps, the cake gets a fright, flaps its sprinkles and flies even higher.',
  'Then {name} notices something small. The cake keeps swooping down toward round things: the lampshade, a bun on the shelf, a bouncy ball. It isn’t being naughty. It’s tired! It just wants somewhere safe to land.',
  '{name} holds the whisk out, round and still, like a little wire nest. “Shh,” whispers {name}. Nobody moves, not even Esme, which is a first. The cake flutters down, and down, and plop! It lands, safe.',
  'Carefully, carefully, {name} carries the cake back to the dollhouse in the whisk. Marzipan covers her eyes with both hooves. “Is the queen cross? She’s cross, isn’t she? I knew it. Too many sprinkles.”',
  '“A cake that flies!” says Queen Primrose. “In three hundred years, no cake has ever come to me before.” It floats above her party all evening like a pink lantern, and Marzipan bakes plain buns for eating.',
  'Esme picks the last of the frosting out of her hair. “Rule number ninety-nine,” she says. “{name} has the best ideas.” Marzipan quietly picks up the sprinkle shaker. “Just one more?” “NO!” says everyone.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  '{name} and big sister Esme are lying on the rug, playing with the dollhouse bakery. “Rule number one,” says Esme, who loves rules more than anything in the world. “I’m the boss of the bakery. You’re the customer. Customers sit still and say please.”',
  'Then the tiny unicorn baker blinks her painted eyes and shakes her lilac mane. “I’m Marzipan,” she says, “and the fairy queen’s party is at four o’clock. Quick, everyone! Aprons on!” Esme’s mouth falls wide open, and for once, she has no rule.',
  'Marzipan bakes a pink cake with three wobbly layers and a cherry on top. Then she adds sprinkles. “Just one more,” she says, shaking the jar. “Just one more.” And one more. Marzipan is a wonderful baker who simply cannot stop decorating.',
  'There are so many sprinkles that they begin to flutter, like hundreds of tiny rainbow wings. The cake lifts off its plate, wobbles in the air like a nervous moth, and flies straight out of the dollhouse window into the big bedroom!',
  '“Rule number two: cakes stay on plates!” shouts Esme, leaping off the bed to catch it. The cake loops around the lampshade, just out of reach. Esme lands in a heap on the pillows, with a blob of pink frosting in her hair.',
  'At four o’clock exactly, Queen Primrose rolls up in a walnut-shell carriage pulled by two very fuzzy bumblebees. She is the size of a teaspoon and twice as shiny. “I have come for my cake,” she announces. Everyone slowly points up at the ceiling.',
  '{name} grabs a little whisk from the toy kitchen. Chasing doesn’t work. Shouting rules doesn’t work either. Every time anyone jumps or grabs, the cake gets a fright, flaps all its sprinkles at once, and flies even higher.',
  'Then {name} notices something small. The cake keeps swooping down toward round things: the lampshade, a bun on the shelf, a bouncy ball. It isn’t being naughty at all. It’s tired out from all that flapping! It just wants somewhere safe to land.',
  '{name} holds the whisk out, round and still, like a little wire nest on a branch. “Shh,” whispers {name}. Nobody moves, not even Esme, which has never happened before. The cake flutters down, and down, and plop! It lands, safe and sound.',
  'Carefully, carefully, {name} carries the cake back to the dollhouse, nestled in the whisk. Marzipan covers her eyes with both hooves. “Is the queen cross? She’s cross, isn’t she? I knew it. It was the sprinkles. It’s always the sprinkles.”',
  '“A cake that flies!” says Queen Primrose, clapping her tiny hands. “In three hundred years, no cake has ever come to visit me.” It floats above her party all evening like a pink lantern, and Marzipan bakes a tray of plain buns for eating.',
  'Esme picks the last of the frosting out of her hair and sighs a big-sister sigh. “Rule number ninety-nine,” she says. “{name} has the best ideas.” Marzipan quietly picks up the sprinkle shaker. “Just one more?” “NO!” says everyone at once.',
];

export default {
  id: 'dollhouse-bakery-surprise',
  title: 'The Dollhouse Bakery Surprise',
  mood: 'daytime',
  genre: 'sparkle',
  voice: 'family-talk',
  touches: ['tiny-world', 'silly-food'],
  blurb:
    '{name} and big sister Esme are playing bakery when the tiny unicorn baker adds one sprinkle too many, and the fairy queen’s cake flies out the window.',
  lesson: 'Sometimes being still and gentle works better than chasing and shouting.',
  artStyle:
    'Sugary, sparkly watercolor with soft pencil lines and gold-leaf highlights, like a sweet-shop window. A pastel dollhouse bakery with a striped awning, tiny cake stands and a round window; seen from the rug, the big bedroom is a soft giant world of bedposts, a fringed lampshade and toy shelves. Marzipan is a small cream unicorn with a lilac mane, a flour-dusted apron and a sprinkle shaker always in one hoof. The flying cake is pink with three wobbly layers, a cherry on top and rainbow sprinkles fanning out like tiny wings; it has no face. Queen Primrose is a teaspoon-sized fairy in a petal gown riding a walnut-shell carriage pulled by two fuzzy bumblebees. Esme is a bossy big sister with a high ponytail, later with pink frosting stuck in it. Palette: strawberry pink, mint, lemon and lilac. Bright, sweet, funny.',
  scenes: [
    'Esme and {name} on the rug at the dollhouse bakery; Esme holding up one finger.',
    'Marzipan the unicorn baker blinking to life, tying her apron.',
    'Marzipan shaking sprinkles onto a pink three-layer cake: one more, one more.',
    'The cake lifting off, sprinkles fluttering like wings, flying out the window.',
    'Esme leaping off the bed and missing; frosting in her ponytail.',
    'Queen Primrose arriving in a walnut-shell carriage pulled by bumblebees.',
    '{name} with a toy whisk; the cake flapping higher near the ceiling.',
    'The cake swooping toward the round lampshade, looking for a perch.',
    '{name} holding the whisk out still like a nest; the cake landing.',
    '{name} carrying the cake in the whisk; Marzipan covering her eyes.',
    'The cake floating over the fairy party like a pink lantern.',
    'Marzipan holding up the sprinkle shaker; everyone shouting NO.',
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
      ask: 'What should {name} wear in the bakery: a tall chef’s hat, or a flowery apron?',
      options: [
        {
          icon: '👨‍🍳',
          label: 'A chef’s hat',
          line: '{name} pops on a tall paper chef’s hat.',
        },
        {
          icon: '🌸',
          label: 'A flowery apron',
          line: '{name} ties on a flowery apron.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} call the tired cake down: with a whisper, or a tiny whistle?',
      options: [
        {
          icon: '🤫',
          label: 'A whisper',
          line: '“Come down, little cake,” whispers {name}.',
        },
        {
          icon: '🎶',
          label: 'A tiny whistle',
          line: '{name} whistles a tiny, soft whistle, like a bird.',
        },
      ],
    },
  ],
} satisfies StarterStory;
