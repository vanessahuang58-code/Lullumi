import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello? Down here!',
  'Tilt the book!',
  'Ding! Ding! One, two!',
  'Tap, tap, tap! Three, four, five!',
  'Roll, roll, roll…',
  '“Pardon me, dog!” Six!',
  'Spin, spin. Dizzy!',
  'Shake! Seven, eight!',
  'Stuck! Uh-oh.',
  '{name} makes a slide! Nine!',
  'Clink! TEN!',
  'Clink means thank you!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hello! I’m down here! I’m Mibs. I’m a little blue marble, and I’m lost.',
  'I want to go home. My home is a jar with all my friends in it. It’s on the last page. Please tilt the book, and I’ll roll there!',
  'Here I go! Ding! Ding! I bump into two spoons and bounce. Let’s count my bounces: one, two!',
  'Oops! I fell in a hole. Tap it three times to get me out. Tap, tap, tap! Boing, boing, boing! Three, four, five!',
  'Now I roll over a ruler, like a bridge. Uh-oh. There’s a very big dog, and he’s asleep.',
  '“Excuse me, Mr. Dog.” He wakes up and wags his tail. The tail hits me! Boing! Six!',
  'Whee! I land in a teacup. I spin round and round. I’m so dizzy!',
  'Please shake the book, but not too hard. Hop! I’m out of the cup. Hop! I’m over a sock. Seven, eight!',
  'Oh no. I rolled into a slipper, and now I’m stuck. My jar is so far away.',
  '{name} puts a pencil down, from the slipper to the jar. It’s like a slide! Now tilt slowly… Nine!',
  'CLINK! Ten! I’m home! I’m in my jar with all my friends!',
  'Thank you, {name}. When marbles want to say thank you, they say clink. Clink!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hello? Down here, at the bottom of the page. I’m Mibs. I’m a little blue marble, and I am very lost.',
  'My jar of marble friends is all the way on the last page. Could you help me? Please tilt the book. Just a little.',
  'Roll, roll… Ding! Ding! I bounce off two spoons. “Pardon me, spoon. Pardon me, other spoon.” Count with me: one, two!',
  'See that little hole? Tap it three times. Tap, tap, tap! Out I pop, onto a stack of books! Boing, boing, boing! Three, four, five!',
  'Now I’m rolling across a ruler bridge, very carefully… toward a very big, very sleepy dog.',
  '“Pardon me, Mr. Dog,” I say, because I am always polite. Haystack the dog wakes up and wags. WAG! Up I go! Six!',
  'Wheee! I land right in a teacup. Round and round and round I spin. Oh, I am so dizzy. Is the ceiling down there?',
  'Could you shake the book? Gently, please. Gently! Hop! Out of the teacup. Hop! Over a sock. Seven, eight!',
  'Oh no. I’ve rolled into a fluffy slipper, and I’m stuck. “Sorry to bother you, slipper.” My jar is so far away.',
  'Then {name} spots a pencil and lays it down like a slide, from the slipper to the jar. Tilt slowly… roll… nine!',
  'CLINK! Ten! I’m home in my jar with all my friends! Even Button, who thinks he’s a marble. We don’t tell him.',
  'Thank you, {name}. In marble, clink means thank you. Clink! Clink, clink! How many bounces was that? Ten!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hello? Down here, at the very bottom of the page. No, lower. There! I’m Mibs. I’m a little blue marble with a swirl inside, and I am very, very lost.',
  'My jar of marble friends is all the way on the last page of this book. Could you help me get there? Please tilt the book. Just a little. Not too much!',
  'Roll, roll, roll… Ding! Ding! I bounce off two silver spoons. “Pardon me, spoon. Pardon me, other spoon.” I’m very polite. Count the bounces with me: one, two!',
  'See that little round hole in the page? Tap it three times. Tap, tap, tap! Out I pop, onto a tall stack of books! Boing, boing, boing! Three, four, five!',
  'Now I’m rolling across a long wooden ruler, like a bridge, very carefully, one inch at a time… straight toward a very big, very sleepy, very snory dog.',
  '“Pardon me, Mr. Dog,” I say, because I always say pardon me. Haystack the dog opens one eye and wags that great big tail. WAG! Up I fly! Six!',
  'Wheee! I land right in a teacup. Round and round and round I spin, like water down a drain. Oh, I am so dizzy. Is the ceiling supposed to be down there?',
  'Could you shake the book? Gently, please. Gently! Not like a maraca! Hop! Out of the teacup. Hop! Over a stripy sock. Seven, eight!',
  'Oh no. I’ve rolled into a big fluffy slipper, and now I’m stuck in the toe. “So sorry to bother you, slipper.” My jar is so far away. I can see it shining.',
  'Then {name} spots a yellow pencil and lays it down like a slide, from the slipper all the way to the jar. Tilt the book slowly… roll, roll… nine!',
  'CLINK! Ten! I’m home in my jar with all my friends! There’s Cat’s Eye, and Big Swirly, and Button, who thinks he’s a marble. We don’t tell him.',
  'Thank you, {name}. In marble, clink means thank you. Clink! Listen, my friends are saying it too. Clink, clink, clink! And how many bounces was that, all together? Ten!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hello? Down here, at the very bottom of the page. No, lower. There! I’m Mibs. I’m a little blue glass marble with a white swirl inside, and I am very, very lost. Can you see me?',
  'My jar of marble friends is all the way on the last page of this book. Could you help me get there? Please tilt the book. Just a little. Not too much! A marble can only roll so fast.',
  'Roll, roll, roll… Ding! Ding! I bounce off two silver spoons. “Pardon me, spoon. Pardon me, other spoon.” I’m very polite, even when I’m bouncing. Count the bounces with me: one, two!',
  'See that little round hole in the page? Tap it three times. Tap, tap, tap! Out I pop, right onto a tall stack of picture books! “Excuse me, books!” Boing, boing, boing! Three, four, five!',
  'Now I’m rolling across a long wooden ruler, like a bridge over a river, very carefully, one inch at a time… straight toward a very big, very sleepy, very snory dog.',
  '“Pardon me, Mr. Dog,” I say, because I always, always say pardon me. Haystack the dog opens one eye, sees me, and wags that great big feathery tail. WAG! Up I fly! Six!',
  'Wheee! I land right in a teacup. Round and round and round I spin, like water going down a drain. Oh, I am so dizzy. Is the ceiling supposed to be down there? Is that a spoon or a moon?',
  'Could you shake the book? Gently, please. Gently! Not like a maraca, more like rocking a baby! Hop! Out of the teacup. Hop! Over a stripy sock. Seven, eight!',
  'Oh no. I’ve rolled into a big fluffy slipper, and now I’m stuck right in the toe. “So sorry to bother you, slipper.” My jar is so far away. I can see it shining over there.',
  'Then {name} spots a long yellow pencil and lays it down like a slide, from the slipper all the way to the jar. Tilt the book very slowly… roll, roll, roll… nine!',
  'CLINK! Ten! I’m home in my jar with all my friends! There’s Cat’s Eye, and Big Swirly, and Tiny Red, and Button, who thinks he’s a marble. We don’t tell him. He’s happy.',
  'Thank you, {name}. In marble, clink means thank you. Clink! Listen, my friends are saying it too. Clink, clink, clink! Now, how many bounces was that, all together? Count them up. Ten!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Hello? Down here, at the very bottom of the page. No, lower. Lower. There! I’m Mibs. I’m a little blue glass marble with a white swirl inside, and I am very, very lost. Can you see me? I’m waving. Well, rolling a little.',
  'My jar of marble friends is all the way on the last page of this book. Could you help me get there? Please tilt the book. Just a little. Not too much! A marble can only roll so fast before things get exciting.',
  'Roll, roll, roll… Ding! Ding! I bounce off two silver spoons. “Pardon me, spoon. Pardon me, other spoon.” I’m very polite, even when I’m bouncing, which is most of the time. Count the bounces with me: one, two!',
  'See that little round hole in the page? Tap it three times. Tap, tap, tap! Out I pop, right onto a tall stack of picture books! “Excuse me, books! Lovely covers!” Boing, boing, boing! Three, four, five!',
  'Now I’m rolling across a long wooden ruler, like a bridge over a river, very carefully, one inch at a time, two inches, three… straight toward a very big, very sleepy, very snory dog.',
  '“Pardon me, Mr. Dog,” I say, because I always, always say pardon me, even to things that are asleep. Haystack the dog opens one eye, sees me, and wags that great big feathery tail. WAG! Up I fly! Six!',
  'Wheee! I land right in a teacup. Round and round and round I spin, like water going down a drain. Oh, I am so dizzy. Is the ceiling supposed to be down there? Is that a spoon or a moon? Everything is swirly.',
  'Could you shake the book? Gently, please. Gently! Not like a maraca, more like rocking a sleepy baby! Hop! Out of the teacup. Hop! Right over a stripy sock with a hole in it. Seven, eight!',
  'Oh no. I’ve rolled into a big fluffy slipper, and now I’m stuck right down in the toe. “So sorry to bother you, slipper. Is this your favorite toe?” My jar is so far away. I can see it shining over there.',
  'Then {name} spots a long yellow pencil on the floor and lays it down like a slide, from the slipper all the way across to the jar. Tilt the book very, very slowly… roll, roll, roll… nine!',
  'CLINK! Ten! I’m home in my jar with all my friends! There’s Cat’s Eye, and Big Swirly, and Tiny Red, and Button, who thinks he’s a marble. We don’t tell him. He’s very happy, and he rolls quite well for a button.',
  'Thank you, {name}. In marble, clink means thank you. Clink! Listen, my friends are saying it too. Clink, clink, clink! Now, how many bounces was that, all together, from the spoons to the jar? Count them up. Ten!',
];

export default {
  id: 'marble-who-needed-a-tilt',
  title: 'The Marble Who Needed a Tilt',
  mood: 'daytime',
  genre: 'funny',
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'counting-along'],
  blurb:
    'Mibs, a very polite little marble, is lost on the page. {name} tilts, taps and gently shakes the book to roll Mibs home, counting every bounce on the way.',
  lesson: 'Gentle help and good manners get you a long way.',
  artStyle:
    'Bright, clean shapes in thick acrylic paint on plain white pages, with lots of empty space so the reader’s tilts and taps feel real: Mibs is a small, shiny cobalt-blue glass marble with a white swirl inside, tiny dot eyes and a polite smile, leaving a dotted trail to show where Mibs has rolled. Silver spoons, a little round hole, a tall stack of colorful books, a wooden ruler bridge, Haystack the enormous, shaggy, honey-colored sleeping dog with a feathery tail, a spotty teacup, a stripy sock, a fluffy pink slipper, a yellow pencil, and a glass jar of bright marbles (and one button). Big counting numbers float beside each bounce. Playful, clear and bouncy.',
  scenes: [
    'A tiny blue marble alone at the bottom of a big white page.',
    'The marble rolling along a dotted line toward the edge of the page.',
    'The marble bouncing off two silver spoons; numbers 1 and 2.',
    'A little round hole; the marble boinging on a stack of books; 3, 4, 5.',
    'The marble rolling across a ruler toward a huge sleeping dog.',
    'Haystack the dog wagging, the marble flying up; number 6.',
    'The marble spinning in a spotty teacup with dizzy swirls.',
    'The marble hopping over a stripy sock; numbers 7 and 8.',
    'The marble stuck in the toe of a fluffy slipper.',
    'A yellow pencil laid as a slide from slipper to jar; number 9.',
    'The marble clinking into a jar of colorful marbles and one button; number 10.',
    'The whole jar of marbles smiling, little CLINK words floating up.',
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
      ask: 'Which way should {name} tilt the book: to the left or to the right?',
      options: [
        {
          icon: '⬅️',
          label: 'To the left',
          line: '{name} tilts the book to the left. Mibs starts to roll.',
        },
        {
          icon: '➡️',
          label: 'To the right',
          line: '{name} tilts the book to the right. Mibs starts to roll.',
        },
      ],
    },
    {
      afterPage: 4,
      ask: 'How should {name} get Mibs rolling again: blow on the page or tickle it?',
      options: [
        {
          icon: '🌬️',
          label: 'Blow on it',
          line: '{name} blows on the page. Phhhh! Off rolls Mibs.',
        },
        {
          icon: '🪶',
          label: 'Tickle it',
          line: '{name} tickles the page. Hee hee! Off rolls Mibs.',
        },
      ],
    },
  ],
} satisfies StarterStory;
