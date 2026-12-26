import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Shh! Grandpa naps, {name}.',
  'Look! A mustache!',
  'Hey! Come back!',
  'Shout “STOP!”',
  'Not the dog!',
  'Not the cake!',
  'Quick! Catch it!',
  'Look close. Feet?',
  'A caterpillar!',
  'Ooh. Fancy!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Shh! Whisper, please. Grandpa is napping.',
  'Look! Grandpa has a big mustache!',
  'Oh no. It is running away! Say “Come back!”',
  'Louder! It hops onto the mayor. Shout “STOP!”',
  'Now it is on a dog. ACHOO! Off it goes.',
  'It sits on a cake! Do not laugh. Okay, laugh.',
  'A bird wants it! Help {name} catch it!',
  'Look very closely. Do you see little feet?',
  'It is a caterpillar! Did you know? I didn’t.',
  'Now a butterfly sits on Grandpa’s lip. Fancy!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Shh! Please whisper. Grandpa is napping under the apple tree. {name}, Lumi and Dream tiptoe past. You tiptoe too. Grandpa loves looking fancy.',
  'Grandpa wakes up with a big, fluffy, gingery mustache! “Magnificent!” he says. Wait. Was that there before? I don’t think so.',
  'Then the mustache wiggles. It hops off Grandpa’s lip and runs across the lawn! Say “Come back!” Louder! Oh, it didn’t work.',
  'Everyone chases it into town. It hops onto the mayor’s lip. “I look important!” she says. Please tell her it isn’t hers. Grandpa spots it in a shop window.',
  'Then it jumps onto a sleepy dog. His nose twitches. ACHOO! Off it goes again. Don’t sneeze, you. One sneeze is plenty.',
  'It climbs up a tall cake in the bakery and sits on the top. The baker drops the buns. Don’t laugh! Okay, you can laugh.',
  'Then a magpie swoops down! It wants the mustache for its nest. Quick, turn the page and help {name}. Hurry!',
  '{name} catches it just in time. Now look very closely. Closer. Do you see that? Tiny feet, all in a row!',
  '“It’s a woolly caterpillar!” laughs {name}. It just napped on Grandpa’s lip. Did you know that? I certainly didn’t.',
  'Weeks later, an orange butterfly lands on Grandpa’s lip and stays all afternoon. Now that is a fancy mustache. Shh. Don’t tell him.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Shh! Please whisper. Grandpa is asleep in his stripy chair under the apple tree, snoring like a little motorboat. {name}, Lumi the fox and Dream the bunny tiptoe past. You tiptoe too. Quietly, please. Grandpa loves looking fancy. He checks his reflection in every window he passes. Every single one.',
  'When Grandpa wakes up, he has a huge, fluffy, gingery mustache! “Magnificent!” he says, twirling the ends. “I look like a sea captain!” Now wait a minute. Was that there before his nap? I don’t think so.',
  'Then the mustache wiggles. It does a little shimmy. And it hops off Grandpa’s lip and runs away across the lawn! Say “Come back!” Louder than that! Hmm. It didn’t listen to you either.',
  'Everyone chases it into town. It hops onto the mayor’s lip, right in the middle of her speech. “I look very important,” she says. Please tell her that isn’t her mustache. Tell her nicely. It was Grandpa who spotted it, of course, while checking his reflection in a shop window.',
  'Then it jumps onto a sleepy old dog. His nose twitches, and twitches, and ACHOO! Off it goes again, down the street. And you, don’t you sneeze. One sneeze on this page is plenty.',
  'It scurries into the bakery, climbs a tall birthday cake and sits right on top, like a fuzzy decoration. The baker drops a tray of buns. Don’t laugh! This is serious. Fine. You can laugh a little.',
  'Then a big magpie swoops down from the rooftops. It wants the soft mustache for its nest! “No!” shouts {name}. Quick, turn the page and help. Hurry, hurry, hurry!',
  'Phew. {name} catches it just in time, and cups it gently. Now, look very closely. Closer. No, closer than that. Do you see? It has lots of tiny feet, all in a row! And it’s nibbling a mint leaf.',
  '“It isn’t a mustache at all!” laughs {name}. “It’s a woolly caterpillar! It just took a nap on Grandpa’s lip, because it was warm.” Did you know that? Because I certainly didn’t. They give it a big cabbage leaf.',
  'Grandpa is a bit sad. But weeks later, an orange butterfly flutters into the garden, lands on Grandpa’s lip and stays all afternoon, wings spread wide. Now that is a fancy mustache. Shh. Don’t tell him.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Shh! Please whisper. Grandpa is asleep in his stripy deck chair under the apple tree, snoring like a little motorboat, with his newspaper on his tummy. {name}, Lumi the fox and Dream the bunny tiptoe past. You tiptoe too. Quietly, please. Grandpa loves looking fancy. He checks his reflection in every window he passes. Every single one.',
  'When Grandpa wakes up, he has a huge, fluffy, gingery mustache! He looks in the kitchen window and gasps. “Magnificent!” he says, twirling the ends. “I look exactly like a sea captain!” Now wait just a minute. Was that there before his nap? I don’t think so.',
  'Then the mustache wiggles. It wriggles. It does a little shimmy from side to side. And it hops right off Grandpa’s lip and runs away across the lawn! Say “Come back!” Louder than that! Hmm. It didn’t listen to you either.',
  'Everyone chases it out of the gate and into town. It hops onto the mayor’s lip, right in the middle of her very serious speech. “Goodness,” she says. “I look very important.” Please tell her that isn’t her mustache. Tell her nicely. It was Grandpa who spotted it, of course, while checking his reflection in a shop window.',
  'Then it jumps onto a sleepy old dog outside the post office. His nose twitches, and twitches, and ACHOO! Off it hops again, wiggling down the street. And you, don’t you dare sneeze. One sneeze on this page is plenty.',
  'It scurries into the bakery, climbs a tall three-layer birthday cake and sits right on the top, like a fuzzy ginger decoration. The baker drops a whole tray of buns. Don’t laugh! This is very serious. Fine. You can laugh a little.',
  'Then a big black-and-white magpie swoops down from the rooftops, eyes gleaming. It wants the soft, fluffy mustache for its nest! “No!” shouts {name}, leaping forward. Quick, turn the page and help. Hurry, hurry, hurry!',
  'Phew. {name} catches it just in time, and cups it gently in both hands. Now, look very closely. Closer. No, closer than that. Do you see? It has lots and lots of tiny feet, all in a row! And it’s quietly nibbling a mint leaf from the cake.',
  '“It isn’t a mustache at all!” laughs {name}. “It’s a woolly caterpillar! It just took a nap on Grandpa’s lip, because it was warm and cozy.” Did you know that? Because I certainly didn’t. They give it the juiciest cabbage leaf in the garden.',
  'Grandpa is a little bit sad to lose his sea captain mustache. But a few weeks later, an orange butterfly flutters into the garden, lands on Grandpa’s top lip and stays there all afternoon, wings spread wide. Now that is a fancy mustache. Shh. Don’t tell him.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Shh! Please whisper. Grandpa is fast asleep in his stripy deck chair under the apple tree, snoring gently like a little motorboat, with his newspaper over his tummy. {name}, Lumi the fox and Dream the bunny tiptoe past so they don’t wake him. You tiptoe too. Quietly, please. Quieter. Grandpa loves looking fancy. He checks his reflection in every window he passes. Every single one.',
  'When Grandpa wakes up, he has a huge, fluffy, gingery mustache! He looks at his reflection in the kitchen window and gasps. “Magnificent!” he says, twirling the ends. “I look exactly like a sea captain!” Now wait just a minute. Was that there before his nap? I really don’t think so.',
  'Then the mustache wiggles. It wriggles. It does a little shimmy from side to side. And then it hops right off Grandpa’s lip and runs away across the lawn, rippling as it goes! Say “Come back!” Louder than that! Hmm. It didn’t listen to you either. Rude.',
  'Everyone chases it out of the gate and into town. The mustache hops onto the mayor’s lip, right in the middle of her very serious speech in the square. “Goodness me,” she says, admiring her reflection. “I look very important indeed.” Please tell her that isn’t her mustache. Tell her nicely. It was Grandpa who spotted it, of course, while checking his reflection in a shop window.',
  'Then it jumps onto a sleepy old dog lying outside the post office. His nose twitches, and twitches, and twitches, and ACHOO! Off it hops again, wiggling down the cobbled street as fast as it can go. And you, don’t you dare sneeze. One sneeze on this page is plenty.',
  'It scurries into the bakery, climbs a tall three-layer birthday cake in the window and sits right on the very top, like a fuzzy ginger decoration. The baker drops a whole tray of buns. Don’t laugh! This is very, very serious. Fine. You can laugh a little bit.',
  'Then a big black-and-white magpie swoops down from the rooftops, eyes gleaming. It wants the soft, fluffy mustache to line its nest! “No!” shouts {name}, leaping forward with both hands out, faster than ever before. Quick, turn the page and help. Hurry, hurry, hurry!',
  'Phew. {name} catches it just in time, and cups it gently in both hands. Now, look very closely. Closer. No, closer than that. Do you see? It has lots and lots of tiny feet, all in a neat row! And it’s quietly nibbling on a mint leaf it found decorating the cake.',
  '“It isn’t a mustache at all!” laughs {name}. “It’s a woolly caterpillar! It just took a nap on Grandpa’s lip, because it was warm and cozy there.” Did you know that? Because I certainly didn’t. They carry it home and give it the biggest, juiciest cabbage leaf in the whole garden. Munch, munch.',
  'Grandpa is a little bit sad to lose his magnificent sea captain mustache. But a few weeks later, a beautiful orange butterfly flutters into the garden, lands right on Grandpa’s top lip and stays there all afternoon, wings spread wide. Now that is a very fancy mustache. Shh. Don’t tell him.',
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
