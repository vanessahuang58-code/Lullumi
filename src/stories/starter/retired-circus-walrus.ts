import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Montgomery. Tea. Comb. Quiet.',
  'BANG! CLATTER! {name}!',
  'A trick? No. Oom-pah…',
  'One. Spin! HONK!',
  'Juggle? Fine. Whirl!',
  'A bike? Wobble! HONK!',
  'Peek, peek. A crowd!',
  'Show’s over. Oom-pah…',
  'Ladies and gentlemen!',
  'Ta-da! SPLOSH!',
  'I missed it.',
  'Saturday show! HONK!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Montgomery is a big walrus. He used to do tricks in a circus. Now he’s old, and he just wants to be quiet and drink tea.',
  'BANG! CLATTER! {name} moves in next door. It’s very loud. Montgomery sighs.',
  '{name} sees an old circus picture in Montgomery’s window. “Can you do a trick?” asks {name}. “No,” says Montgomery. But he hums a circus song. Oom-pah-pah!',
  'The next day, {name}’s ball goes over the fence. “Okay,” says Montgomery. “I’ll do one trick.” The ball spins on his nose! HONK!',
  '“Can you juggle?” asks {name}. “Okay. Just three.” He throws them up and catches them, round and round!',
  '“Can you ride a bike?” asks {name}. “No, no, no,” says Montgomery. But then he does it! Wobble, wobble, HONK!',
  'All the neighbors hear the honking. They come out to look. Soon there’s a big crowd!',
  'Montgomery sees them all and stops. He feels shy. “The show is over,” he says. But his flipper still taps to the song. Oom-pah-pah!',
  'That helps! Montgomery stands up tall. “Ladies and gentlemen! Here is the Magnificent Montgomery!”',
  'He puts a ball, a bucket and a teapot on his nose, all at once! Ta-da! Then, SPLOSH! He falls in the bathtub!',
  'Everyone claps and claps. Montgomery smiles. “I missed this,” he tells {name}. He was a little lonely.',
  'Now there’s a show at Montgomery’s house every Saturday. Everyone comes! HONK!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At number 9 Pilchard Lane lives Montgomery, a very large walrus. He used to be in the circus. Now he just wants tea and quiet.',
  'BANG! CLATTER! A moving van. {name} moves in next door. Montgomery combs his whiskers, a hundred strokes, and sighs.',
  'In his window is an old poster: THE MAGNIFICENT MONTGOMERY! “Can you do a trick?” asks {name}. “No.” But he hums. Oom-pah-pah.',
  'The next day, a ball bounces over the fence. Montgomery sighs. “Fine. One.” It spins on his nose and doesn’t drop. HONK!',
  '“Can you juggle?” “Fine. Three. Then tea.” Up, up, up they go, round and round, faster than you can blink.',
  '“Can you ride a bike?” “Absolutely not.” Pause. “Once around.” Wobble, wobble, wobble, HONK! He rings the bell twice.',
  'Peek. Peek. The twins at number 13 peek out. Then the baker, the postman and Mrs. Gulliver. Soon there’s a crowd!',
  'Montgomery sees them and freezes. His comb drops. “Show’s over,” he grumbles. But {name} notices his flipper tapping. Oom-pah-pah…',
  'Montgomery stands up tall. He puffs his chest. “Ladies and gentlemen! Presenting… the Magnificent Montgomery!”',
  'A ball, a bucket and a teapot, all stacked on his nose, while he hops onto the bathtub! Ta-da! SPLOSH! Right in.',
  'Everybody cheers. Montgomery bows, dripping. “I may have missed this,” he says quietly to {name}. “A little. A lot.”',
  'Now every Saturday at four, there’s a show on Pilchard Lane. And Montgomery’s whiskers? Wild and messy. He doesn’t mind one bit.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At number 9 Pilchard Lane lives Montgomery, a very large walrus. He used to be in the circus. Now he just wants three things: tea, his crossword, and quiet. Lots of quiet.',
  'BANG! CLATTER! CRASH! A moving van pulls up. {name} is moving in next door. Montgomery combs his whiskers, a hundred strokes exactly, and sighs into his teacup.',
  'In Montgomery’s window is an old, faded poster: THE MAGNIFICENT MONTGOMERY! “Can you do a trick?” asks {name} over the fence. “No.” But as he waters his plants, he hums. Oom-pah-pah.',
  'The next day, a red ball bounces over the fence and lands by his slippers. Montgomery sighs. “Fine. One.” He flips it up. It spins on his nose and doesn’t drop. HONK!',
  '“Can you juggle?” Montgomery sighs a longer sigh. “Fine. Three. Then tea.” Up, up, up they go, round and round, faster and faster, faster than you can blink. Not one drops.',
  '“Can you ride a bike?” “Absolutely not.” Long pause. “Once around.” He squeezes onto {name}’s little bike. Wobble, wobble, wobble, HONK! He rings the bell twice, just for fun.',
  'Peek. Peek. The twins at number 13 peek over the hedge. Then the baker comes out, and the postman, and Mrs. Gulliver in her curlers. Soon there’s a crowd on Pilchard Lane!',
  'Montgomery sees them all and freezes. His comb clatters to the ground. “Show’s over,” he grumbles. But {name} notices his back flipper, tapping all by itself. Oom-pah-pah…',
  'Montgomery stands up tall. He puffs out his chest and twirls one whisker. “Ladies and gentlemen, boys and girls! Presenting… the one, the only… the Magnificent Montgomery!”',
  'A ball, a bucket and a teapot, all stacked on his nose, while he hops up onto the old bathtub on his porch! He wobbles. He holds. Ta-da! Then: SPLOSH! Right into the tub.',
  'Everybody cheers and claps. Montgomery bows, dripping, a teapot on his head. “I may have missed this,” he whispers to {name}. “A little.” He sniffs. “A lot, actually.”',
  'Now every Saturday at four, there’s a show on Pilchard Lane, with tickets drawn in crayon. And Montgomery’s whiskers? Wild, messy and sticking out every which way. He doesn’t mind one bit.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At number 9 Pilchard Lane, by the harbor, lives Montgomery, a very large walrus. He used to be in the circus. Now he just wants three things: tea, his crossword, and quiet. Lots and lots of quiet.',
  'BANG! CLATTER! CRASH! A moving van pulls up next door. {name} is moving in, with boxes and a bike and a drum. Montgomery combs his whiskers, a hundred strokes exactly, and sighs into his teacup.',
  'In Montgomery’s front window hangs an old, faded poster: THE MAGNIFICENT MONTGOMERY! “Can you do a trick?” asks {name} over the fence. “No.” But as he waters his geraniums, he hums. Oom-pah-pah.',
  'The next day, a red ball bounces over the fence and lands right by his slippers. Montgomery sighs. “Fine. One.” He flips it up. It spins on the tip of his nose and doesn’t drop. HONK!',
  '“Can you juggle?” Montgomery sighs a longer sigh. “Fine. Three. And then tea.” Up, up, up they go, round and round, faster and faster, faster than you can blink. Not a single one drops.',
  '“Can you ride a bike?” “Absolutely not.” A very long pause. “Once around.” He squeezes onto {name}’s little bike. Wobble, wobble, wobble, HONK! He rings the bell twice, just for fun, then once more.',
  'Peek. Peek. The twins at number 13 peek over the hedge. Then the baker comes out, and the postman, and Mrs. Gulliver in her curlers and fluffy slippers. Soon there’s a whole crowd on Pilchard Lane!',
  'Montgomery sees them all and freezes. His comb clatters to the ground. “Show’s over,” he grumbles. “Go home.” But {name} notices his back flipper, tapping all by itself, and he’s humming again. Oom-pah-pah…',
  'Montgomery stands up tall. He puffs out his chest and twirls one whisker. “Ladies and gentlemen, boys and girls, and seagulls! Presenting… the one, the only… the Magnificent Montgomery!”',
  'A ball, a bucket and a teapot, all stacked on his nose, while he hops up onto the old bathtub on his porch! He wobbles. He wibbles. He holds. Ta-da! Then: SPLOSH! Right into the tub.',
  'Everybody cheers and claps and stamps. Montgomery bows, dripping, with a teapot on his head. “I may have missed this,” he whispers to {name}. “A little.” He sniffs. “A lot, actually. Don’t tell anyone.”',
  'Now every Saturday at four, there’s a show on Pilchard Lane, with tickets drawn in crayon by {name}. And Montgomery’s whiskers? Wild, messy and sticking out every which way. He doesn’t mind one bit.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'At number 9 Pilchard Lane, down by the harbor, lives Montgomery, a very large walrus. He used to be in the circus, years ago. Now he just wants three things: hot tea, his crossword, and quiet. Lots and lots and lots of quiet.',
  'BANG! CLATTER! CRASH! A moving van pulls up next door. {name} is moving in, with boxes and a bike and, worst of all, a drum. Montgomery combs his whiskers, a hundred strokes exactly, and sighs a deep sigh into his teacup.',
  'In Montgomery’s front window hangs an old, faded poster: THE MAGNIFICENT MONTGOMERY! “Can you do a trick?” asks {name} over the fence. “No,” says Montgomery. But as he waters his geraniums, he hums without noticing. Oom-pah-pah. Oom-pah-pah.',
  'The next day, a red ball bounces over the fence and lands right by his slippers. Montgomery looks at it. He looks at {name}. He sighs. “Fine. One.” He flips it up. It spins on the tip of his nose and doesn’t drop. HONK!',
  '“Can you juggle?” Montgomery sighs a longer, deeper sigh. “Fine. Three. And then tea. And then quiet.” Up, up, up they go, round and round, faster and faster, faster than you can blink. Not a single one drops.',
  '“Can you ride a bike?” “Absolutely not.” A very long pause. A very, very long pause. “Once around.” He squeezes onto {name}’s little bike. Wobble, wobble, wobble, HONK! He rings the bell twice, just for fun, then once more.',
  'Peek. Peek. The twins at number 13 peek over the hedge. Then the baker comes out, still holding a loaf, and the postman, and Mrs. Gulliver in her curlers and fluffy slippers. Soon there’s a whole crowd on Pilchard Lane!',
  'Montgomery sees them all and freezes. His comb clatters to the ground. “Show’s over,” he grumbles. “Go home. Nothing to see.” But {name} notices his back flipper, tapping all by itself, and he’s humming again. Oom-pah-pah…',
  'Montgomery stands up tall. He puffs out his enormous chest and twirls one whisker. “Ladies and gentlemen, boys and girls, and seagulls at the back! Presenting… the one, the only… the Magnificent Montgomery!”',
  'A ball, a bucket and a teapot, all stacked up on his nose, while he hops onto the old bathtub on his porch! He wobbles. He wibbles. He holds it. The crowd holds its breath. Ta-da! Then: SPLOSH! Right into the tub.',
  'Everybody cheers and claps and stamps their feet. Montgomery bows, dripping, with the teapot on his head like a hat. “I may have missed this,” he whispers to {name}. “A little.” He sniffs. “A lot, actually. Don’t tell anyone.”',
  'Now every Saturday at four o’clock, there’s a show on Pilchard Lane, with tickets drawn in crayon by {name}. And Montgomery’s whiskers? Wild, messy and sticking out every which way, like a broom in a breeze. He doesn’t mind one bit.',
];

export default {
  id: 'retired-circus-walrus',
  title: 'The Retired Circus Walrus',
  mood: 'daytime',
  genre: 'funny',
  voice: 'mischief',
  touches: ['cheeky-and-patient', 'grumpy-heart'],
  blurb:
    'Montgomery the walrus used to be in the circus, and now he only wants quiet. Then {name} moves in next door and asks for just one trick. And then another. And then another.',
  lesson: 'Sharing what you love can bring back a joy you forgot you had.',
  artStyle:
    'Warm, nostalgic seaside picture-book art in chunky crayon and oil pastel over watercolor, with faded circus-poster lettering and a palette of harbor blues, brick red, mustard and cream: a sloping cobbled lane of narrow painted houses by a harbor, number 9 with geraniums, a clawfoot bathtub on its porch and a faded MAGNIFICENT MONTGOMERY poster in the window and a dusty red top hat on a hook by the door, a moving van next door, a little bike with a bell. Montgomery is an enormous, droopy, dignified brown walrus with grand ivory tusks, huge bristly whiskers he keeps carefully combed, round spectacles and a knitted cardigan; by the end his whiskers stick out wildly. Neighbors: twin children, a baker with a loaf, a postman, Mrs. Gulliver in curlers and fluffy slippers. Funny, warm and gently slapstick.',
  scenes: [
    'Montgomery the walrus with tea and a crossword on his porch, a bathtub beside him.',
    'A moving van next door, boxes and a drum; Montgomery combing his whiskers.',
    'The child at the fence; an old circus poster in Montgomery’s window.',
    'A red ball spinning on Montgomery’s nose; HONK!',
    'Montgomery juggling in a blur over the fence.',
    'Montgomery wobbling on the child’s tiny bike, ringing the bell.',
    'Neighbors peeking over hedges and gathering on the lane.',
    'Montgomery frozen, comb dropping, one back flipper tapping.',
    'Montgomery puffing out his chest, twirling a whisker, announcing the show.',
    'Ball, bucket and teapot stacked on his nose atop the bathtub, then SPLOSH.',
    'Montgomery bowing, dripping, a teapot on his head, whispering to the child.',
    'A Saturday show with crayon tickets; Montgomery’s whiskers gloriously wild.',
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
      ask: 'What should {name} toss over the fence for juggling: three rubber boots, or three oranges?',
      options: [
        {
          icon: '🥾',
          label: 'Three rubber boots',
          line: '{name} tosses three rubber boots over the fence. Thud, thud, thud.',
        },
        {
          icon: '🍊',
          label: 'Three oranges',
          line: '{name} tosses three oranges over the fence. Plop, plop, plop.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How can {name} help Montgomery feel brave: hand him his old top hat, or play a drumroll?',
      options: [
        {
          icon: '🎩',
          label: 'His old top hat',
          line: '{name} fetches the dusty top hat from his porch hook and holds it up.',
        },
        {
          icon: '🥁',
          label: 'A drumroll',
          line: '{name} grabs the drum. Brrrrrrrrum!',
        },
      ],
    },
  ],
} satisfies StarterStory;
