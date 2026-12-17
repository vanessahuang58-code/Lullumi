import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Grandpa naps, {name}.',
  'A mustache!',
  'Wiggle! Run!',
  'On the mayor!',
  'On the dog!',
  'On the cake! Buns fall!',
  'A bird! Oh no!',
  'Tiny feet!',
  'A caterpillar!',
  'Butterfly mustache!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} watches Grandpa nap in the garden.',
  'He wakes up with a big fluffy mustache!',
  'The mustache wiggles off and runs away!',
  'It hops onto the mayor’s lip!',
  'Then onto a dog. Woof!',
  'Then onto the bakery cake! The baker drops the buns!',
  'A bird wants it for a nest! Oh no!',
  '{name} sees the mustache has tiny feet!',
  'It’s a fuzzy caterpillar! It wants leaves.',
  'Later, a butterfly sits on Grandpa’s lip!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On a sunny afternoon, Grandpa falls asleep in the garden. {name}, Lumi the fox and Dream the bunny tiptoe past.',
  'When he wakes up, he has a huge, fluffy, gingery mustache! “Magnificent!” he says, looking in the window.',
  'Then the mustache wiggles. It wriggles. And it hops right off his lip and runs away across the lawn!',
  'Everyone chases it into town. The mustache hops onto the mayor’s lip. “I look very important!” she says.',
  'Then it jumps onto a sleepy dog, who sneezes. Achoo! Off it hops again, down the street.',
  'It climbs onto the bakery’s birthday cake and sits on top, like a fuzzy decoration. The baker drops a tray of buns. Everyone gasps!',
  'Then a big bird swoops down. It wants the fluffy mustache for its nest! “No!” shouts {name}.',
  '{name} catches the mustache just in time and looks closely. It has lots of tiny feet! And it’s nibbling a leaf.',
  '“It’s not a mustache! It’s a woolly caterpillar that took a nap on Grandpa!” They give it a big cabbage leaf.',
  'Weeks later, a beautiful butterfly flutters into the garden and lands right on Grandpa’s lip, like a fancy mustache.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On a warm, sunny afternoon, Grandpa falls asleep in his deck chair in the garden, snoring gently. {name}, Lumi the fox and Dream the bunny tiptoe past so they don’t wake him up.',
  'When Grandpa wakes up, he has a huge, fluffy, gingery mustache that wasn’t there before! He looks at his reflection in the window. “Magnificent!” he says, twirling the ends. “I look like a sea captain!”',
  'Then the mustache wiggles. It wriggles. It does a little shimmy. And then it hops right off Grandpa’s lip and runs away across the lawn! “Come back!” shouts Grandpa. “You’re my best feature!”',
  'Everyone chases it out of the gate and into town. The mustache hops onto the mayor’s lip just as she’s making a speech. “Goodness,” she says, admiring herself. “I look very important.”',
  'Then it jumps onto a sleepy dog lying outside the post office. The dog sneezes. ACHOO! And off the mustache hops again, wiggling down the street as fast as it can go.',
  'It scurries into the bakery and climbs up onto a tall birthday cake in the window, and sits right on the top, like a fuzzy decoration. The baker drops a tray of buns. Everyone gasps!',
  'Then a big magpie swoops down from the rooftops. It wants the soft, fluffy mustache to line its nest! “No!” shouts {name}, leaping forward with both hands out.',
  '{name} catches the mustache just in time, cups it gently and looks very closely. It has lots and lots of tiny feet! And it’s quietly nibbling on a mint leaf from the cake.',
  '“It’s not a mustache at all!” laughs {name}. “It’s a woolly caterpillar that took a nap on Grandpa’s lip!” They take it home and give it the biggest cabbage leaf in the garden. Munch, munch.',
  'Grandpa is a bit sad to lose his mustache. But a few weeks later, a beautiful orange butterfly flutters into the garden and lands right on Grandpa’s top lip. It stays there all afternoon, like a very fancy mustache.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On a warm, sunny afternoon, Grandpa falls asleep in his stripy deck chair in the garden, snoring gently like a little motorboat. {name}, Lumi the fox and Dream the bunny tiptoe past so they don’t wake him up.',
  'When Grandpa wakes up, he has a huge, fluffy, gingery mustache that definitely wasn’t there before! He looks at his reflection in the kitchen window. “Magnificent!” he says, twirling the ends. “I look exactly like a sea captain!”',
  'Then the mustache wiggles. It wriggles. It does a little shimmy from side to side. And then it hops right off Grandpa’s lip and runs away across the lawn! “Come back!” shouts Grandpa. “You were my best feature!”',
  'Everyone chases it out of the gate and into town. The mustache hops straight onto the mayor’s lip, just as she’s making a speech in the square. “Goodness me,” she says, admiring her reflection. “I look very important indeed.”',
  'Then it jumps onto a sleepy old dog lying outside the post office. The dog’s nose twitches, and he sneezes. ACHOO! Off the mustache hops again, wiggling down the street as fast as it can possibly go.',
  'It scurries into the bakery, climbs up onto a tall birthday cake in the window and sits right on the very top, like a fuzzy ginger decoration. The baker drops a whole tray of buns. Everyone in the shop gasps!',
  'Then a big black-and-white magpie swoops down from the rooftops. It wants the soft, fluffy mustache to line its nest! “No!” shouts {name}, leaping forward with both hands out, faster than ever before.',
  '{name} catches the mustache just in time, cups it gently in both hands and looks very closely. It has lots and lots of tiny feet! And it’s quietly nibbling on a mint leaf it found on the cake.',
  '“It isn’t a mustache at all!” laughs {name}. “It’s a woolly caterpillar that took a nap on Grandpa’s lip!” They carry it home and give it the biggest, juiciest cabbage leaf in the whole garden. Munch, munch, munch.',
  'Grandpa is a little bit sad to lose his magnificent mustache. But a few weeks later, a beautiful orange butterfly flutters into the garden and lands right on Grandpa’s top lip. It stays there all afternoon, like a very fancy mustache.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On a warm, sunny afternoon, Grandpa falls asleep in his stripy deck chair under the apple tree, snoring gently like a little motorboat, with his newspaper over his tummy. {name}, Lumi the fox and Dream the bunny tiptoe past so they don’t wake him up.',
  'When Grandpa wakes up, he has a huge, fluffy, gingery mustache that definitely wasn’t there before his nap! He looks at his reflection in the kitchen window and gasps. “Magnificent!” he says, twirling the ends. “I look exactly like a sea captain!”',
  'Then the mustache wiggles. It wriggles. It does a little shimmy from side to side. And then it hops right off Grandpa’s lip and runs away across the lawn, rippling as it goes! “Come back!” shouts Grandpa. “You were my best feature!”',
  'Everyone chases it out of the gate and into town. The mustache hops straight onto the mayor’s lip, just as she’s making a very serious speech in the square. “Goodness me,” she says, admiring her reflection in a shop window. “I look very important indeed.”',
  'Then it jumps onto a sleepy old dog lying outside the post office. The dog’s nose twitches, and twitches, and he sneezes. ACHOO! Off the mustache hops again, wiggling down the cobbled street as fast as it can possibly go.',
  'It scurries into the bakery, climbs up onto a tall, three-tiered birthday cake in the window and sits right on the very top, like a fuzzy ginger decoration. The baker drops a whole tray of buns. Everyone in the shop gasps!',
  'Then a big black-and-white magpie swoops down from the rooftops, eyes gleaming. It wants the soft, fluffy mustache to line its nest! “No!” shouts {name}, leaping forward with both hands out, faster than ever before.',
  '{name} catches the mustache just in time, cups it gently in both hands and looks very, very closely. It has lots and lots of tiny feet, all in a row! And it’s quietly nibbling on a mint leaf it found decorating the cake.',
  '“It isn’t a mustache at all!” laughs {name}. “It’s a woolly caterpillar that just took a nap on Grandpa’s lip, because it was warm and cozy!” They carry it home and give it the biggest, juiciest cabbage leaf in the whole garden. Munch, munch, munch.',
  'Grandpa is a little bit sad to lose his magnificent sea captain’s mustache. But a few weeks later, a beautiful orange butterfly flutters into the garden and lands right on Grandpa’s top lip. It stays there all afternoon, wings spread wide, like a very fancy mustache.',
];

export default {
  id: 'mustache-that-ran-away',
  title: 'The Mustache That Ran Away',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    'Grandpa wakes up from his nap with a magnificent fluffy mustache. Then it wiggles off his lip and runs away! It hops onto the mayor, a dog and a birthday cake, with a magpie close behind.',
  lesson: 'Look closely before you decide what something is; it might be a surprise!',
  artStyle:
    'Comic, fever-dream picture-book art with exaggerated close-ups and lively chase scenes: a sunny garden with a stripy deck chair under an apple tree, a grandpa admiring a huge fluffy ginger mustache in a window, the mustache rippling away across the lawn, a mayor mid-speech wearing it, a sleepy dog sneezing, a three-tiered birthday cake in a bakery window topped by the fuzzy mustache, a baker dropping buns, a magpie swooping, a child cupping it to reveal tiny feet, a woolly caterpillar munching a cabbage leaf, an orange butterfly on Grandpa’s lip. Sunny greens, ginger orange, bakery pastels. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Silly and clear.',
  scenes: [
    'Grandpa asleep in a stripy deck chair under an apple tree; the child, Lumi the orange fox and Dream the white bunny tiptoeing past.',
    'Grandpa admiring a huge fluffy ginger mustache in the kitchen window.',
    'The mustache wiggling off Grandpa’s lip and running across the lawn.',
    'The mustache on the mayor’s lip during a speech in the square.',
    'A sleepy dog sneezing the mustache off outside the post office.',
    'The mustache perched on top of a three-tiered cake in the bakery window; the baker dropping buns.',
    'A magpie swooping down; the child leaping forward.',
    'The child cupping the mustache, revealing tiny feet and a nibbled mint leaf.',
    'A woolly caterpillar munching a giant cabbage leaf in the garden.',
    'An orange butterfly resting on Grandpa’s top lip like a fancy mustache.',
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
      ask: 'How should {name} chase the runaway mustache: with a butterfly net, or a big floppy hat?',
      options: [
        {
          icon: '🥅',
          label: 'A butterfly net',
          line: '{name} grabs a butterfly net and runs after it. Swish! Missed!',
        },
        {
          icon: '👒',
          label: 'A floppy hat',
          line: '{name} grabs a floppy hat and runs after it. Flop! Missed!',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What should {name} tell the baker: “Sorry about the buns!” or “Don’t eat that decoration!”?',
      options: [
        {
          icon: '🥐',
          label: 'Sorry about the buns',
          line: '“Sorry about the buns!” calls {name}. Just then, a shadow swoops over the shop.',
        },
        {
          icon: '🎂',
          label: 'Don’t eat it!',
          line: '“Don’t eat that decoration!” calls {name}. Just then, a shadow swoops over the shop.',
        },
      ],
    },
  ],
} satisfies StarterStory;
