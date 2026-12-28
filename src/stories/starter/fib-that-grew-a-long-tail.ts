import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Catch, {name}!',
  'Crash! Oops!',
  'Pop! A fib!',
  'Swish, tail!',
  'Longer tail!',
  'Trip! Tangle!',
  'Wrapped up!',
  'Truth time!',
  'Shrink… pop!',
  'All better!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s a rainy day. {name}, Lumi and Dream play ball in the house. They know they shouldn’t!',
  'Lumi throws the ball too high. CRASH! Grandma’s teapot breaks! “What was that?” calls Grandma.',
  '“A purple wind did it!” says Lumi. That isn’t true. It’s a fib! POP! A little purple Fib with a tail pops up on the shelf!',
  'Lumi says it again. “A purple wind did it!” Swish! The Fib’s tail grows long!',
  'Lumi says it one more time. The tail grows so long that it goes out the door!',
  'The Fib goes everywhere with Lumi. Its tail trips the mail carrier! Now Lumi feels bad.',
  'The tail gets longer and longer. It goes all around the house! Nobody can open the door!',
  '“It grows when you tell a fib,” says {name}. “Maybe it gets small when you tell the truth!”',
  'Lumi takes a big breath. “Grandma, I broke the teapot.” The tail gets small. Then the Fib goes POP! It’s gone!',
  'Grandma hugs Lumi. She fixes the teapot with gold glue. Now it’s even prettier!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s a rainy afternoon. {name}, Lumi the fox and Dream the bunny play catch inside, even though they know they shouldn’t.',
  'Lumi throws the ball way too high. CRASH! Grandma’s flowery teapot falls and cracks. “What was that?” calls Grandma.',
  '“A purple wind did it!” Lumi blurts out. POP! A little purple creature with a curly tail appears on the shelf. It’s a Fib!',
  'Grandma asks again. “A purple wind,” says Lumi. Swish! The Fib’s tail grows long and knocks over a pile of books.',
  'Dream asks what happened. “A purple wind,” says Lumi. The tail grows down the hall, out the door and around the mailbox!',
  'Now the Fib follows Lumi everywhere. Its tail tangles the swings and trips the mail carrier. Lumi feels heavy inside.',
  'Soon the tail wraps around the whole house like a big purple ribbon. Nobody can open the door!',
  '{name} looks closely. “It only grows when you say the fib,” says {name}. “Maybe it shrinks with the truth.”',
  'Lumi takes a big breath. “Grandma, I broke the teapot.” The tail shrinks and shrinks… and the Fib goes POP!',
  'Grandma gives Lumi a hug and fixes the teapot with golden glue. Then Dream fibs about a cookie, and a teeny Fib appears!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s a rainy afternoon, and everyone is bored. {name}, Lumi the fox and Dream the bunny play catch in the living room, even though Grandma said, “No balls in the house.”',
  'Lumi throws the ball way too high. It bounces off the lamp and… CRASH! Grandma’s flowery teapot falls off the shelf and cracks. “What was that?” calls Grandma from the kitchen.',
  '“A purple wind did it!” Lumi blurts out. POP! A little purple creature with big eyes and a short, curly tail appears on the shelf. It grins. “Hello! I’m a Fib!”',
  'Grandma comes in and asks what happened. “A purple wind,” says Lumi quietly. SWISH! The Fib’s tail grows long and swishes across the room, knocking over a tower of books.',
  'Then Dream hops in. “What happened?” “A purple wind,” says Lumi again. The tail grows down the hall, out the front door and all the way around the mailbox!',
  'Now the Fib follows Lumi everywhere, dragging its enormous tail. It tangles up the swings, trips the mail carrier and ties a dog to a tree. Lumi starts to feel heavy and wobbly inside.',
  'By teatime, the tail has wrapped around the whole house, like a giant purple ribbon on a present. The doors won’t open. The windows won’t open. Even the cat is stuck!',
  '{name} looks closely at the Fib. It looks tired and droopy now. “It only grows when you say the fib,” says {name} slowly. “Maybe it shrinks when you tell the truth.”',
  'Lumi takes a big, brave breath. “Grandma, there wasn’t a purple wind. I threw the ball, and I broke your teapot. I’m sorry.” The tail shrinks and shrinks… and the Fib waves goodbye and goes POP!',
  'Grandma hugs Lumi tight. “Thank you for telling me.” They fix the teapot with golden glue, and it looks even prettier. Then Dream says, “I didn’t eat the last cookie,” and a teeny Fib appears with crumbs on its tail!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s a rainy afternoon, and everyone is completely bored. {name}, Lumi the fox and Dream the bunny decide to play catch in the living room, even though Grandma has said, many times, “No balls in the house.”',
  'Lumi throws the ball way too high. It bounces off the lamp, off the clock and… CRASH! Grandma’s favorite flowery teapot tumbles off the shelf and cracks. “What was that noise?” calls Grandma from the kitchen.',
  '“A purple wind did it!” Lumi blurts out, without thinking. POP! A little purple creature with big shiny eyes and a short, curly tail appears on the shelf. It grins from ear to ear. “Hello! I’m a Fib! Lumi just made me!”',
  'Grandma comes in, drying her hands, and asks what happened. “A… purple wind,” says Lumi quietly. SWISH! The Fib’s tail grows long and swishes right across the room, knocking over a whole tower of books.',
  'Then Dream hops in, ears twitching. “What happened in here?” “A purple wind,” says Lumi again. This time the tail grows down the hall, out through the front door and all the way around the mailbox!',
  'Now the Fib follows Lumi everywhere, dragging its enormous tail behind it. The tail tangles up the swings, trips the mail carrier and ties a very surprised dog to a tree. Lumi starts to feel heavy and wobbly inside, like a tummy full of stones.',
  'By teatime, the tail has wrapped itself around the whole house, like a giant purple ribbon on a birthday present. The doors won’t open. The windows won’t open. Even the cat is stuck, looking very cross about it.',
  '{name} looks closely at the Fib. It doesn’t look so grinny anymore. It looks tired and droopy. “It only grows when you say the fib,” says {name} slowly. “So maybe it shrinks when you tell the truth.”',
  'Lumi takes a big, brave breath. “Grandma, there wasn’t a purple wind. I threw the ball inside, and I broke your teapot. I’m really sorry.” The tail shrinks, and shrinks, and shrinks… and the little Fib waves goodbye and goes POP, like a soap bubble.',
  'Grandma hugs Lumi tight. “Thank you for telling me the truth. That was brave.” Together, they fix the teapot with golden glue, and it looks even prettier than before. Then Dream says, “I didn’t eat the last cookie,” and a teeny Fib appears with crumbs all over its tail!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s a long, rainy afternoon, and everyone is completely, utterly bored. {name}, Lumi the fox and Dream the bunny decide to play catch in the living room, even though Grandma has said, many, many times, “No balls in the house, please.”',
  'Lumi throws the ball way too high. It bounces off the lamp, pings off the clock and… CRASH! Grandma’s favorite flowery teapot, the one that was her own grandma’s, tumbles off the shelf and cracks. “What was that noise?” calls Grandma from the kitchen.',
  '“A purple wind did it!” Lumi blurts out, without thinking at all. POP! A little purple creature with big shiny eyes and a short, curly tail appears on the shelf beside the broken teapot. It grins from ear to ear. “Hello! I’m a Fib! Lumi just made me!”',
  'Grandma comes in, drying her hands on her apron, and asks what happened. “A… purple wind,” says Lumi quietly, looking at the floor. SWISH! The Fib’s tail grows long and swishes right across the room, knocking over a whole wobbly tower of books.',
  'Then Dream hops in, ears twitching with curiosity. “What happened in here?” “A purple wind,” says Lumi again, a little louder. This time the tail grows down the hall, out through the front door, across the garden and all the way around the mailbox!',
  'Now the Fib follows Lumi everywhere, dragging its enormous tail behind it like a never-ending scarf. The tail tangles up the swings, trips the mail carrier and ties a very surprised dog to a tree. Lumi starts to feel heavy and wobbly inside, like a tummy full of stones.',
  'By teatime, the tail has wrapped itself around the whole house, around and around, like a giant purple ribbon on a birthday present. The doors won’t open. The windows won’t open. Even the cat is stuck on the windowsill, looking extremely cross about the whole thing.',
  '{name} looks closely at the Fib. It doesn’t look so grinny anymore. It looks tired, droopy and a bit lonely, as if carrying all that tail is hard work. “It only grows when you say the fib,” says {name} slowly. “So maybe it shrinks when you tell the truth.”',
  'Lumi takes a big, brave breath. “Grandma, there wasn’t a purple wind. I threw the ball inside, and I broke your teapot. I’m really, truly sorry.” The tail shrinks, and shrinks, and shrinks… and the little Fib gives a happy wave and goes POP, like a soap bubble. Lumi suddenly feels as light as a feather.',
  'Grandma hugs Lumi tight. “Thank you for telling me the truth. That was very brave.” Together, they mend the teapot with shiny golden glue, and somehow it looks even prettier than before. Then Dream says, “I definitely didn’t eat the last cookie,” and a teeny Fib appears with crumbs all over its tail. Everyone laughs, even Dream.',
];

export default {
  id: 'fib-that-grew-a-long-tail',
  title: 'The Fib That Grew a Long Tail',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'Lumi breaks Grandma’s teapot and blames a purple wind. POP! A little Fib appears, and every time the fib is repeated, its tail grows longer, until it wraps up the whole house!',
  lesson: 'A fib gets heavier every time we tell it, and the truth makes us feel light again.',
  artStyle:
    'Playful, slightly surreal picture-book art in bright gouache with exaggerated scale: a cozy cluttered living room on a rainy day, a flowery teapot cracking, a small cute purple lizard-like creature with big shiny eyes and a curly tail, the tail growing impossibly long, looping across rooms, out the door, around a mailbox, tangling swings, tying a dog to a tree and finally wrapping the whole house like a giant gift ribbon, a cross cat stuck on a windowsill, a teapot mended with gold. Warm creams, soft rainy blues and a bold candy purple. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Funny, gentle and clear.',
  scenes: [
    'A rainy afternoon: the child, Lumi the orange fox and Dream the white bunny playing catch in a cozy living room.',
    'The ball bouncing off a lamp; a flowery teapot falling and cracking; Grandma calling from the kitchen.',
    'Lumi blurting out a fib; POP, a small cute purple creature with a curly tail appearing on the shelf, grinning.',
    'Grandma in her apron asking; the purple tail swishing long across the room, knocking over a tower of books.',
    'Dream asking; the tail stretching down the hall, out the front door and around the mailbox.',
    'The Fib following Lumi outside, its giant tail tangling swings, tripping the mail carrier, tying a dog to a tree.',
    'The whole house wrapped in a giant purple tail like a ribbon on a present; a cross cat stuck at the window.',
    'The child looking closely at the tired, droopy Fib and having an idea.',
    'Lumi telling Grandma the truth; the tail shrinking away; the Fib waving and popping like a bubble.',
    'Grandma hugging Lumi; the teapot mended with gold; Dream with cookie crumbs and a teeny new Fib, everyone laughing.',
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
      ask: 'What should {name} do about the little purple Fib: hide it under a tea cozy, or ask who it is?',
      options: [
        {
          icon: '🫖',
          label: 'Hide it',
          line: '{name} pops a tea cozy over the Fib. But a purple tail wiggles right out the side.',
        },
        {
          icon: '❓',
          label: 'Ask who it is',
          line: '“Who are you?” whispers {name}. “I’m Lumi’s fib!” it squeaks proudly.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'How should {name} try to stop the giant tail: pull on it, or tickle the Fib?',
      options: [
        {
          icon: '🪢',
          label: 'Pull the tail',
          line: '{name} pulls and pulls on the tail. It just gets longer!',
        },
        {
          icon: '🪶',
          label: 'Tickle the Fib',
          line: '{name} tickles the Fib. It giggles, and its tail grows even longer!',
        },
      ],
    },
  ],
} satisfies StarterStory;
