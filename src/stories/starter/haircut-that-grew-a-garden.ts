import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Haircut time!',
  'Squirt! Shampoo!',
  'Pop! A sprout!',
  'A flower!',
  'More flowers!',
  'Buzz! Bees!',
  'Too tall!',
  'Snip! It grows!',
  'Wow! A tree!',
  'Roots! Wiggle!',
  'Plant them!',
  'One daisy for {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} goes to get a haircut from Madame Curl. She’s a poodle! Lumi and Dream come too.',
  'Oops! Madame Curl uses the wrong bottle. It isn’t shampoo. It’s plant food! It makes plants grow!',
  'Pop! A little green plant grows out of {name}’s hair!',
  'Pop! Now there’s a daisy. Pop! Now there’s a tulip!',
  'They walk home. Now {name}’s hair is a whole garden!',
  'Bees buzz around the flowers. A bird makes a nest on top!',
  'The garden is so tall that {name} can’t get in the door!',
  'Grandma cuts it. Snip! But it grows back even bigger!',
  'Now a little apple tree is growing on {name}’s head!',
  '{name} sees tiny roots wiggling. Roots need dirt. “They want a real home!”',
  'So {name} bends down. The plants hop off and dig into the ground.',
  'Now the town has a garden! And one little daisy still grows on {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} goes to Madame Curl the poodle for a haircut. Lumi and Dream come too.',
  'Madame Curl grabs the wrong bottle. It isn’t shampoo. It’s Super-Grow Plant Food! Squirt!',
  '{name}’s head tingles. Pop! A tiny green sprout pokes out!',
  'Pop! A daisy. Pop! A tulip. Pop! A wiggly pea plant!',
  'On the walk home, {name}’s hair is a whole flower garden!',
  'Bees buzz around it. A butterfly lands. A bird builds a nest on top!',
  'The garden grows so tall that {name} can’t fit through the front door!',
  'Grandma snips it with big scissors. Snip! It grows back twice as fast!',
  'Now there’s a little apple tree on top, as tall as a lamppost!',
  '{name} notices tiny roots wiggling, looking for soil. “They want a home!”',
  'So {name} leans over the empty lot. The plants hop down and plant themselves!',
  'Now the town has a garden. And one little daisy still pops up on {name} every morning!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s haircut day. {name} goes to Madame Curl, a very fancy poodle with a very fancy salon. Lumi the fox and Dream the bunny come along to watch.',
  'Madame Curl reaches for the shampoo. But she grabs the wrong bottle: Super-Grow Plant Food, for the flowers in her window! Squirt, squirt, rub, rub.',
  '{name}’s head starts to tingle. Then, pop! A tiny green sprout pokes out of {name}’s hair and waves its little leaves. “Oh my,” says Madame Curl.',
  'Pop! A white daisy. Pop! A red tulip. Pop! A curly pea plant, twirling round and round. Dream giggles so hard she falls off the sofa.',
  'By the time they walk home, {name}’s hair is a whole flower garden, with roses, bluebells and one enormous sunflower nodding on top.',
  'Bees buzz happily around {name}’s head. A butterfly stops for a rest. A little bird builds a nest right on top, and a squirrel plants an acorn.',
  'At home, the garden is so tall that {name} can’t fit through the front door! Ivy curls around the doorframe and tickles Lumi’s tail.',
  'Grandma fetches her biggest scissors. Snip! But the garden grows back twice as fast. Snip! Three times as fast! They try a hat. Pop! The hat flies off.',
  'Soon the whole street comes to look. The garden is as tall as a lamppost, and a little apple tree wobbles at the very top. “What now?” asks Lumi.',
  'Then {name} feels something tickly. Tiny white roots are wiggling out of the garden, reaching and searching. “They don’t want to be in my hair,” says {name}. “They want real soil!”',
  'So {name} walks to the empty lot down the road and leans over the bare ground. One by one, the plants hop down, dig in their roots, and stretch up happily.',
  'Now the town has a beautiful new garden, with apples for everyone. {name}’s hair is back to normal. Except for one little daisy that pops up every single morning.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s haircut day. {name} goes to Madame Curl, a very fancy poodle with a very fancy salon full of mirrors and shiny bottles. Lumi the fox and Dream the bunny come along to watch.',
  'Madame Curl reaches for the shampoo. But she isn’t wearing her glasses, and she grabs the wrong bottle: Super-Grow Plant Food, for the flowers in her window! Squirt, squirt, rub, rub, rinse.',
  '{name}’s head starts to tingle all over. Then, pop! A tiny green sprout pokes right out of {name}’s hair and waves its two little leaves. “Oh my,” says Madame Curl, putting on her glasses.',
  'Pop! A white daisy. Pop! A red tulip. Pop! A curly pea plant, twirling round and round like a corkscrew. Dream giggles so hard that she falls right off the sofa.',
  'By the time they walk home, {name}’s hair is a whole flower garden, with roses, bluebells, lavender and one enormous sunflower nodding on top. People stop and stare.',
  'Bees buzz happily around {name}’s head. A butterfly stops for a rest on a rose. A little bird builds a nest right on top, and a busy squirrel plants an acorn for later.',
  'At home, the garden is so tall that {name} can’t fit through the front door, not even by ducking! Ivy curls around the doorframe and tickles Lumi’s tail.',
  'Grandma fetches her biggest scissors from the drawer. Snip! But the garden grows back twice as fast. Snip! Three times as fast! They try a big floppy hat. Pop! The hat flies right off.',
  'Soon the whole street comes out to look. The garden is now as tall as a lamppost, and a little apple tree wobbles at the very top, covered in shiny red apples. “What do we do now?” asks Lumi.',
  'Then {name} feels something tickly behind each ear. Tiny white roots are wiggling out of the garden, reaching and searching. “They don’t want to be in my hair,” says {name}. “They want real soil to grow in!”',
  'So {name} walks carefully to the empty lot at the end of the road and leans over the bare brown ground. One by one, the plants hop down, dig in their roots, and stretch up happily in the sun.',
  'Now the town has a beautiful new garden, with flowers for the bees and apples for everyone. {name}’s hair is back to normal. Except for one little daisy that pops up every single morning, right on top.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s haircut day. {name} goes to Madame Curl, a very fancy poodle with a very fancy salon full of tall mirrors, swivel chairs and rows of shiny bottles in every color. Lumi the fox and Dream the bunny come along to watch, sitting on the waiting sofa.',
  'Madame Curl reaches for the shampoo. But she isn’t wearing her glasses, and she grabs the wrong bottle: Super-Grow Plant Food, the one for the flowers in her window box! Squirt, squirt, rub, rub, rinse, while humming a happy tune.',
  '{name}’s head starts to tingle all over, like fizzy lemonade. Then, pop! A tiny green sprout pokes right out of {name}’s hair and waves its two little leaves at the mirror. “Oh my goodness,” says Madame Curl, finally putting on her glasses.',
  'Pop! A white daisy. Pop! A red tulip. Pop! A curly pea plant, twirling round and round like a corkscrew, looking for something to hold on to. Dream giggles so hard that she falls right off the sofa and lands in a basket of towels.',
  'By the time they walk home, {name}’s hair is a whole flower garden, with roses, bluebells, lavender, a patch of mint and one enormous sunflower nodding on top like a sun hat. People stop on the pavement and stare.',
  'Bees buzz happily around {name}’s head, very politely. A butterfly stops for a rest on a rose. A little bird builds a nest right on top of the sunflower, and a busy squirrel hops up to bury an acorn for later.',
  'At home, the garden is so tall that {name} can’t fit through the front door, not even by ducking and wriggling and squeezing! Ivy curls around the doorframe and tickles Lumi’s tail, and Lumi sneezes three times.',
  'Grandma fetches her biggest scissors from the kitchen drawer. Snip! But the garden grows back twice as fast. Snip! Three times as fast! They try a big floppy hat to squash it down. Pop! The hat flies right off and lands on the cat.',
  'Soon the whole street comes out to look. The garden is now as tall as a lamppost, and a little apple tree wobbles at the very top, covered in shiny red apples. The mayor scratches his head. “What on earth do we do now?” asks Lumi.',
  'Then {name} feels something tickly behind each ear. Tiny white roots are wiggling out of the bottom of the garden, reaching and searching, like fingers feeling in the dark. “They don’t want to be in my hair,” says {name}. “They want real soil to grow in!”',
  'So {name} walks very carefully to the empty lot at the end of the road, the one full of nothing but weeds and a broken bench, and leans over the bare brown ground. One by one, the plants hop down, dig in their roots, and stretch up happily toward the sun.',
  'Now the town has a beautiful new garden, with flowers for the bees, a nest for the bird, and apples for everyone. {name}’s hair is back to normal. Except for one small thing: a little daisy that pops up every single morning, right on top. {name} rather likes it.',
];

export default {
  id: 'haircut-that-grew-a-garden',
  title: 'The Haircut That Grew a Garden',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    'At the salon, Madame Curl the poodle grabs the wrong bottle and washes your hair with Super-Grow Plant Food! Pop, pop, pop: flowers sprout, bees arrive, and soon there’s an apple tree on your head.',
  lesson:
    'Even a big mix-up can turn into something wonderful, when you work out what it really needs.',
  artStyle:
    'Lush, fever-dream comic picture-book art with impossible proportions and rich botanical textures: a fancy poodle hairdresser in a mirrored salon full of colorful bottles, a mislabelled bottle of Super-Grow Plant Food, sprouts, daisies, tulips and a corkscrew pea plant popping out of a child’s hair, a towering head-garden of roses, bluebells, lavender and a giant sunflower with bees, a butterfly, a bird’s nest and a squirrel, ivy curling round a front door, scissors snipping as plants spring back, a lamppost-tall garden topped with a little apple tree, wiggling white roots, an empty lot turned into a blooming town garden. Fresh greens, petal pinks and sunflower yellows. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Joyful, silly and clear.',
  scenes: [
    'A fancy salon: Madame Curl the poodle with the child in the chair; Lumi the orange fox and Dream the white bunny watching.',
    'Madame Curl, without glasses, squirting a bottle labelled Super-Grow Plant Food onto the child’s hair.',
    'A tiny green sprout popping out of the child’s hair and waving its leaves in the mirror.',
    'A daisy, a tulip and a curly pea plant popping up; Dream giggling and falling off the sofa.',
    'The child walking home with a whole flower garden for hair, topped by a giant sunflower.',
    'Bees, a butterfly, a bird’s nest and a squirrel with an acorn on the child’s garden hair.',
    'The garden too tall for the front door; ivy tickling Lumi’s tail.',
    'Grandma snipping with big scissors as the plants spring back; a hat flying off onto the cat.',
    'The whole street staring at a lamppost-tall garden with a little apple tree on top.',
    'The child noticing tiny white roots wiggling, searching for soil.',
    'The child leaning over an empty lot as the plants hop down and dig in their roots.',
    'A blooming new town garden with apples; the child with one little daisy on top.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'What should pop up next in {name}’s hair: juicy strawberries, or a tall pink hollyhock?',
      options: [
        {
          icon: '🍓',
          label: 'Strawberries',
          line: 'Pop! Little red strawberries grow behind {name}’s ear. Lumi picks one. Yum!',
        },
        {
          icon: '🌸',
          label: 'A pink hollyhock',
          line: 'Pop! A tall pink hollyhock shoots up, swaying like a flag above {name}’s head.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} keep the garden’s visitors happy: hum a song for the bees, or share a crunchy snack with the squirrel?',
      options: [
        {
          icon: '🐝',
          label: 'Hum for the bees',
          line: '{name} hums a buzzy song, and the bees buzz along in perfect harmony.',
        },
        {
          icon: '🥜',
          label: 'Share a snack',
          line: '{name} shares a crunchy snack with the squirrel, who nibbles it very neatly and says thank you.',
        },
      ],
    },
  ],
} satisfies StarterStory;
