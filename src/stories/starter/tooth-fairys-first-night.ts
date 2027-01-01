import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Tilly! A tiny tooth fairy!',
  'Pop! {name}’s tooth!',
  'Fly, fly. Shh!',
  'SPLASH! The fishbowl!',
  'BOOM! The drum!',
  'Nova wakes. Shh!',
  'Push! Too heavy. Sob.',
  '“Hello,” whispers {name}.',
  '“Shh! It’s a secret!”',
  'The tooth! Yay!',
  'A star coin. Sparkle!',
  'A note! Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Tilly is a tooth fairy. When a kid loses a tooth, she comes at night to get it. She’s as small as a spoon! And tonight is her very first night.',
  'Today {name}’s wobbly tooth came out. Pop! {name} puts it under the pillow.',
  'Tilly flies over the houses. “I have to be quiet,” she says. “And nobody can see me!”',
  'She flies in {name}’s window. SPLASH! She lands in the fish bowl! The fish blinks at her.',
  'She climbs out and flies into the toy box. BOOM! She lands on a toy drum. Oops! That’s not quiet!',
  'Nova the cat opens one eye. Tilly stands very, very still. Nova yawns and goes back to sleep. Phew!',
  'Tilly gets to the bed. But the pillow is too heavy for a tiny fairy! She can’t lift it. “I’m a bad tooth fairy,” she says, and she cries.',
  '{name} is still awake. “Hello,” {name} whispers. “Can I help?”',
  '“You’re awake!” says Tilly. “But nobody should see me! I’m a secret!” “I won’t tell,” says {name}.',
  '{name} lifts the pillow. There is the tooth! “Your first tooth and my first tooth!” says Tilly.',
  'Tilly takes the tooth. She leaves a shiny coin. And she sprinkles some fairy dust to give {name} good dreams.',
  'In the morning, there’s a tiny note. “Thank you for your help! Love, Tilly. P.S. I’m sorry about the fish bowl.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Tilly is a brand-new tooth fairy, as small as a teaspoon, with a shiny new wand and a tiny bag for teeth. Tonight is her very first night on the job!',
  'That afternoon, {name}’s wobbly tooth finally came out. Pop! Right in an apple! At bedtime, {name} tucks the tooth under the pillow and tries to fall asleep.',
  'Tilly flies over the moonlit rooftops, practicing what the old tooth fairies taught her. “Quiet as a moth. Quick as a wink. Nobody must ever see me.”',
  'She slips in through {name}’s window and lands… SPLASH! Right in the goldfish bowl! The goldfish blinks at her. Tilly climbs out, dripping.',
  'Then she flies straight into the toy box and gets tangled in a yo-yo. She wiggles free and lands on the toy drum. BOOM!',
  'Nova the cat opens one eye. Tilly freezes, very still. Nova yawns a big yawn and goes back to sleep. Phew!',
  'At last Tilly reaches the bed. But the pillow is far too heavy for a fairy as small as a teaspoon. She pushes. She pulls. She sits down and sniffles. “I’m the worst tooth fairy ever.”',
  'Then Tilly gasps. {name} is wide awake! “Tooth fairies are supposed to be a secret!” she squeaks. “Don’t worry,” whispers {name}. “I won’t tell anyone.”',
  'Very gently, {name} lifts the corner of the pillow. There is the tooth, tiny and white. Tilly hugs it. “Your first tooth, and my first tooth!”',
  'Tilly puts a shiny star coin under the pillow and sprinkles a little fairy dust over {name}. “For good dreams,” she whispers.',
  'Then she waves and flies out the window, around the goldfish bowl this time, her wings sparkling all the way up to the moon.',
  'In the morning, there is the star coin, and a tiny note: “Thank you for helping me. Love, Tilly. P.S. Sorry about the fishbowl.” Goodnight!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Tilly is a brand-new tooth fairy, as small as a teaspoon, with a shiny new wand, see-through wings and a tiny velvet bag for teeth. Tonight is her very first night on the job, and her very first stop is {name}’s house!',
  'That afternoon, {name}’s wobbly tooth finally came out. Pop! Right in a crunchy apple! At bedtime, {name} tucks the tooth carefully under the pillow and tries very hard to fall asleep.',
  'Tilly flies over the moonlit rooftops, practicing what the old tooth fairies taught her at Tooth Fairy School. “Quiet as a moth. Quick as a wink. Nobody must ever, ever see me.”',
  'She slips in through {name}’s open window, takes a deep breath and lands… SPLASH! Right in the goldfish bowl! The goldfish blinks at her with big round eyes. Tilly climbs out, dripping and blushing.',
  'Then she flies straight into the toy box and gets all tangled up in a yo-yo string. She wiggles free, tumbles out and lands right on top of the toy drum. BOOM!',
  'On the rug, Nova the cat opens one green eye. Tilly freezes, very, very still, like a tiny statue. Nova yawns an enormous yawn and goes back to sleep. Phew!',
  'At last Tilly reaches the bed. But the pillow is far too heavy for a fairy as small as a teaspoon. She pushes. She pulls. She heaves. It won’t budge. She sits down on the blanket and sniffles. “I’m the worst tooth fairy ever.”',
  'Then Tilly gasps. {name} is wide awake and looking right at her! “Oh no! Tooth fairies are supposed to be a secret!” she squeaks. “Don’t worry,” whispers {name}, smiling. “I won’t tell anyone. Ever.”',
  'Very gently, {name} lifts the corner of the pillow. There is the tooth, tiny and white and shiny. Tilly hugs it with both arms. “Your first tooth,” she whispers, “and my first tooth!”',
  'Tilly puts a shiny star coin under the pillow and waves her wand, sprinkling a little fairy dust over {name}. “For good dreams,” she whispers. “The very best ones.”',
  'Then she waves goodbye and flies out the window, carefully around the goldfish bowl this time, her wings sparkling all the way up to the moon.',
  'In the morning, there is the star coin, and next to it a tiny, tiny note: “Thank you for helping me. Love, Tilly. P.S. Sorry about the fishbowl.” Goodnight, Tilly.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Tilly is a brand-new tooth fairy, as small as a teaspoon, with a shiny new wand, see-through wings and a tiny velvet bag for teeth. Tonight is her very first night on the job, and her very first stop is {name}’s house!',
  'That afternoon, {name}’s wobbly tooth finally came out. Pop! Right in a crunchy apple! At bedtime, {name} tucks the tooth carefully under the pillow and tries very, very hard to fall asleep.',
  'Tilly flies over the moonlit rooftops, practicing what the old tooth fairies taught her at Tooth Fairy School. “Quiet as a moth. Quick as a wink. Nobody must ever, ever see me.”',
  'She slips in through {name}’s open window, takes a deep breath and lands… SPLASH! Right in the goldfish bowl! The goldfish blinks at her with big round eyes. Tilly climbs out, dripping and blushing pink.',
  'Then she flies straight into the toy box and gets all tangled up in a yo-yo string. She wiggles and wriggles free, tumbles out and lands right on top of the toy drum. BOOM!',
  'On the rug, Nova the cat opens one green eye. Tilly freezes, very, very still, like a tiny statue. Nova yawns an enormous yawn, stretches and goes back to sleep. Phew!',
  'At last Tilly reaches the bed. But the pillow is far too heavy for a fairy as small as a teaspoon. She pushes. She pulls. She heaves with all her might. It won’t budge. She sits down on the blanket and sniffles. “I’m the worst tooth fairy ever.”',
  'Then Tilly gasps. {name} is wide awake and looking right at her! “Oh no! Tooth fairies are supposed to be a secret!” she squeaks. “Don’t worry,” whispers {name}, smiling. “I won’t tell anyone. Ever.”',
  'Very gently, {name} lifts the corner of the pillow. There is the tooth, tiny and white and shiny. Tilly hugs it with both arms. “Your very first tooth,” she whispers, “and my very first tooth!”',
  'Tilly puts a shiny star coin under the pillow and waves her wand, sprinkling a little fairy dust over {name}. “For good dreams,” she whispers. “The very best ones, all night long.”',
  'Then she waves goodbye and flies out the window, carefully around the goldfish bowl this time, her wings sparkling all the way up to the moon.',
  'In the morning, there is the star coin, and next to it a tiny, tiny note: “Thank you for helping me. Love, Tilly. P.S. Sorry about the fishbowl.” Goodnight, Tilly. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Tilly is a brand-new tooth fairy, as small as a teaspoon, with a shiny new wand, see-through wings and a tiny velvet bag for collecting teeth. Tonight is her very first night on the job, and her very first stop is {name}’s house!',
  'That afternoon, {name}’s wobbly tooth finally came out. Pop! Right in a crunchy apple! At bedtime, {name} tucks the tooth carefully under the pillow and tries very, very hard to fall asleep, but it isn’t easy.',
  'Tilly flies over the moonlit rooftops, practicing what the old tooth fairies taught her at Tooth Fairy School. “Quiet as a moth. Quick as a wink. Nobody must ever, ever see me. That’s the most important rule.”',
  'She slips in through {name}’s open window, takes a deep breath and lands… SPLASH! Right in the goldfish bowl! The goldfish blinks at her with big round eyes. Tilly climbs out, dripping and blushing pink to the tips of her ears.',
  'Then she flies straight into the toy box and gets all tangled up in a yo-yo string. She wiggles and wriggles free, tumbles out over the edge and lands right on top of the toy drum. BOOM!',
  'On the rug, Nova the cat opens one green eye. Tilly freezes, very, very still, like a tiny statue on the drum. Nova yawns an enormous yawn, stretches every claw and goes back to sleep. Phew!',
  'At last Tilly reaches the bed. But the pillow is far too heavy for a fairy as small as a teaspoon. She pushes. She pulls. She heaves with all her might. It won’t budge one bit. She sits down on the blanket and sniffles. “I’m the worst tooth fairy ever.”',
  'Then Tilly gasps. {name} is wide awake and looking right at her! “Oh no! Tooth fairies are supposed to be a secret!” she squeaks. “Don’t worry,” whispers {name}, smiling. “I won’t tell anyone. Ever. Cross my heart.”',
  'Very gently, {name} lifts the corner of the pillow. There is the tooth, tiny and white and shiny in the moonlight. Tilly hugs it with both arms. “Your very first tooth,” she whispers, “and my very first tooth!”',
  'Tilly puts a shiny star coin under the pillow and waves her wand, sprinkling a little fairy dust over {name}. “For good dreams,” she whispers. “The very best ones, all night long, with flying in them.”',
  'Then she waves goodbye and flies out the window, carefully around the goldfish bowl this time, her wings sparkling all the way up to the moon, where the other tooth fairies are waiting to hear about her night.',
  'In the morning, there is the star coin, and next to it a tiny, tiny note in silver ink: “Thank you for helping me. Love, Tilly. P.S. Sorry about the fishbowl.” Goodnight, Tilly. Goodnight, {name}.',
];

export default {
  id: 'tooth-fairys-first-night',
  title: 'The Tooth Fairy’s First Night',
  mood: 'bedtime',
  genre: 'sparkle',
  blurb:
    'Tilly is a brand-new tooth fairy, and her very first stop is {name}’s house! A goldfish bowl, a toy drum and a sleepy cat later, she meets the one thing tooth fairies never meet: a child who is still awake.',
  lesson:
    'Everyone has a first time, and mistakes are part of learning. A little help from a friend makes it easier.',
  artStyle:
    'Dreamy, sparkly picture-book art in glowing watercolor with a soft galaxy shimmer: a cozy child’s bedroom at night lit by moonlight and a soft nightlight, a tiny tooth fairy as small as a teaspoon with see-through wings, a little wand and a velvet bag, a goldfish bowl, a toy box with a yo-yo and a toy drum, a sleepy cat on the rug, a big fluffy pillow, a tiny white tooth, a shiny star coin, a tiny note in silver ink, moonlit rooftops, calm and cozy, soft blues, lilacs and silvers. Nova is a fluffy grey cat.',
  scenes: [
    'Tilly, a teaspoon-sized tooth fairy, with her new wand and velvet bag.',
    'The child holding up a tiny tooth, then tucking it under the pillow.',
    'Tilly flying over moonlit rooftops, practicing.',
    'Tilly splashing into the goldfish bowl; the goldfish blinking.',
    'Tilly tangled in a yo-yo, landing on a toy drum: BOOM!',
    'Nova the cat opening one eye; Tilly frozen like a statue.',
    'Tilly pushing the huge pillow, then sitting and sniffling.',
    'The child wide awake, whispering to a startled Tilly.',
    'The child lifting the pillow; Tilly hugging the tooth.',
    'Tilly leaving a star coin and sprinkling fairy dust.',
    'Tilly flying out the window toward the moon.',
    'Morning; a star coin and a tiny note beside the pillow.',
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
      ask: 'How should {name} leave the tooth for the tooth fairy: in a tiny box, or with a little drawing?',
      options: [
        {
          icon: '📦',
          label: 'Tiny box',
          line: '{name} puts the tooth in a tiny box and closes both eyes. Meanwhile, far away…',
        },
        {
          icon: '🖍️',
          label: 'Little drawing',
          line: '{name} leaves a little drawing of a fairy next to the tooth and closes both eyes. Meanwhile, far away…',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'Nova is asleep again. What should {name} do, peeking from the bed: stay very still, or smile at the tiny fairy?',
      options: [
        {
          icon: '🤫',
          label: 'Stay very still',
          line: '{name} stays very, very still, and watches Tilly fly toward the bed.',
        },
        {
          icon: '😊',
          label: 'Smile',
          line: '{name} smiles a sleepy smile, and watches Tilly fly toward the bed.',
        },
      ],
    },
  ],
} satisfies StarterStory;
