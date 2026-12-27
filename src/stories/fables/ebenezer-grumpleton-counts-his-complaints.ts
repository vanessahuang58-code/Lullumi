import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am a camel. Hmph.',
  'Lanterns! Heavy! Clack.',
  '“Up or down, dear?”',
  'Up? Down? Hmph!',
  'Up, up, up. Clack!',
  'Ooh. Stars.',
  'Down! Wheee! Oops.',
  'Lighter… lighter…',
  'Up or down? Hmm.',
  'One star. Two stars.',
  'So many stars!',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I’m Ebenezer. I’m a camel, and I’m very grumpy. {name} is riding on my back.',
  'Mrs. Rattlescale puts lots of lamps on me. They’re so heavy! When I grumble, I move a bead to count it. Clack!',
  'We have to take the lamps to the market. “Do you want to go up the hill or down the hill, dear?” asks Mrs. Rattlescale.',
  'I don’t want hills at all! I want a nice flat road! Hmph! Clack, clack, clack.',
  'But the wind blew sand all over the flat road. So up we go. I grumble at every step.',
  'We get to the top. Wow! The sky is full of stars. “Ooh,” says {name}. I almost say it too.',
  'Then we slide down the other side. Wheee! Ha ha! No, no. That was NOT a laugh. I was just coughing.',
  'We’re at the market. People buy the lamps, one by one. Now my back isn’t so heavy.',
  '“Now let’s go home,” says Mrs. Rattlescale. “Up the hill or down the hill, dear?” I get ready to grumble. But then…',
  '“Ebenezer, let’s count something nicer,” says {name}. “Let’s count the stars!” Hmph. Okay. One bead. Two beads.',
  'I had forty-one grumbles today. But there are so many more stars! I don’t have enough beads to count them all!',
  'I sit down in the soft sand. {name} leans on me. Goodnight, {name}. Goodnight, stars. There are more of you!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am Ebenezer Grumpleton, a camel. I have one hump, and it is full of grumbles. {name} is riding on it.',
  'Mrs. Rattlescale the pangolin loads me with forty-two moon-lanterns. Clink! I slide one bead on my grumble-counter. Clack.',
  'Mrs. Rattlescale asks everyone which they would prefer. “Ebenezer, dear, would you rather go up the hill or down the hill?”',
  '“Up or down?” I say. “I do not like hills. Has someone rolled up the nice flat road and put it away?” Clack, clack, clack.',
  'The wind has moved the dunes, so the flat road is gone. Up we go. I grumble at every step. Clack.',
  'At the top, I stop. The whole sky is full of stars. “Ooh,” says {name}. I do not say ooh. Nearly.',
  'Down the other side we slide. Wheee! The lanterns jingle. A laugh comes out of me. It was a cough.',
  'At the Night Bazaar, the lanterns go one by one. My load gets lighter, and lighter, and lighter.',
  '“Now, dear,” says Mrs. Rattlescale. “Up or down for home?” I take a big breath to grumble. Then…',
  '“Ebenezer,” says {name}, “let’s count something nicer than grumbles.” Hmph. Fine. I count stars. One bead. Two.',
  'Grumbles today: forty-one. Stars: forty-two, and forty-three, and so many more. My counter runs out of beads.',
  'I kneel down in the cool sand. {name} leans on my hump. Goodnight, Mrs. Rattlescale. Goodnight, stars. Stars win.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I am Ebenezer Grumpleton, a camel. I have one hump, and it is full of grumbles. Tonight {name} is riding on it, and those boots are ticklish. That is grumble number one.',
  'Mrs. Rattlescale the pangolin loads me with forty-two moon-lanterns for the Night Bazaar. Clink, clink, clink. I slide one bead along the grumble-counter on my saddle. Clack.',
  'Mrs. Rattlescale asks everybody which they would prefer. Pancakes or porridge? Stripes or spots? “Ebenezer, dear, would you rather go up the hill or down the hill?”',
  '“Up or down?” I say. “Up or DOWN? Has somebody rolled up the nice flat road and put it in a cupboard?” Clack, clack, clack. Mrs. Rattlescale rolls into a surprised little ball.',
  'It turns out the wind has moved the dunes in the night, so the flat road really is gone. Up we go. I grumble at every single step. Clack. Clack. Clack.',
  'At the very top, I stop to grumble about the view. But the whole sky is full of stars, close enough to lick. “Ooh,” says {name}. I do not say ooh. Nearly.',
  'Down the other side we slide, sand flying. Wheee! The lanterns jingle like bells. A laugh pops out of me. I would like you to know it was a cough.',
  'At the Night Bazaar, the lanterns are sold one by one, to a lizard, a fox, a family of owls. My load gets lighter, and lighter, and lighter.',
  '“Now, dear,” says Mrs. Rattlescale. “Up the hill or down the hill for home?” I take a big breath to grumble my biggest grumble yet. Then…',
  '“Ebenezer,” says {name}, “let’s count something nicer than grumbles.” Hmph. Fine. I slide a bead for a star. Then another. Then one for a shooting star, which counts double.',
  'Grumbles today: forty-one. Stars: forty-two, and forty-three, and fifty, and a hundred. My counter runs out of beads. It turns out every hill is lighter when you count the stars.',
  'Back home, I kneel down in the cool sand. {name} leans on my hump, yawning. Goodnight, Mrs. Rattlescale. Goodnight, lanterns. Goodnight, stars. You win. Hmph.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I am Ebenezer Grumpleton, a camel. I have one hump, and it is full of grumbles. (Fine, it is full of fat. But also grumbles.) Tonight {name} is riding on it, and those boots are ticklish. Grumble number one.',
  'Mrs. Rattlescale the pangolin loads me with forty-two moon-lanterns for the Night Bazaar. Clink, clink, clink. They are heavy. I slide one wooden bead along the grumble-counter that hangs from my saddle. Clack.',
  'Mrs. Rattlescale asks everybody which they would prefer. Pancakes or porridge? Stripes or spots? Left sock or right sock first? “Ebenezer, dear, would you rather go up the hill or down the hill?”',
  '“Up or down?” I say. “Up or DOWN? Has somebody rolled up the nice flat road and tucked it in a cupboard?” Clack, clack, clack. Mrs. Rattlescale is so surprised that she rolls into a little scaly ball.',
  'It turns out the wind has moved the dunes in the night, so the flat road really has gone. Up we go. I grumble at every single step. Too steep. Too sandy. Too uphill. Clack. Clack. Clack.',
  'At the very top, I stop to grumble about the view. But the whole sky is full of stars, so close I could lick one. “Ooh,” whispers {name}. I do not say ooh. I very nearly do.',
  'Down the other side we slide, sand flying everywhere. Wheee! The lanterns jingle like sleigh bells. A laugh pops right out of me. I would like you to know that it was a cough. A big one.',
  'At the Night Bazaar, the lanterns are sold one by one: to a lizard, a fox, a whole family of owls. With every lantern, my load gets lighter, and lighter, and lighter. I forget to slide a bead.',
  '“Now, dear,” says Mrs. Rattlescale. “Up the hill or down the hill for home?” I take an enormous breath to grumble my biggest, longest grumble yet. Then…',
  '“Ebenezer,” says {name}, “let’s count something nicer than grumbles.” Hmph. Fine. Just this once. I slide a bead for a star. Then another. Then one for a shooting star, which obviously counts double.',
  'Grumbles today: forty-one. Stars: forty-two, and forty-three, and fifty, and a hundred. My counter runs right out of beads. It turns out every hill feels lighter when you are busy counting stars.',
  'Back home, I kneel down in the cool, soft sand. {name} leans against my hump, yawning. Goodnight, Mrs. Rattlescale. Goodnight, empty lantern hooks. Goodnight, stars. You win. Hmph. Goodnight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'I am Ebenezer Grumpleton, a camel. I have one hump, and it is full of grumbles. (Fine, it is full of fat, for long trips. But also grumbles.) Tonight {name} is riding on it, and those boots are very ticklish. Grumble number one.',
  'Mrs. Rattlescale the pangolin loads me with forty-two moon-lanterns for the Night Bazaar. Clink, clink, clink. They are heavy, and one is digging into my side. I slide a wooden bead along the grumble-counter that hangs from my saddle. Clack.',
  'Mrs. Rattlescale asks everybody which they would prefer. Pancakes or porridge? Stripes or spots? Left sock or right sock first? She cannot help it. “Ebenezer, dear, would you rather go up the hill or down the hill?”',
  '“Up or down?” I say. “Up or DOWN? Has somebody rolled up the nice flat road and tucked it away in a cupboard?” Clack, clack, clack. Mrs. Rattlescale is so surprised that she rolls into a little scaly ball, the way pangolins do.',
  'It turns out the wind has pushed the dunes around in the night, so the flat road really has gone. Up we go. I grumble at every single step. Too steep. Too sandy. Too uphill. Too much hill in general. Clack. Clack. Clack.',
  'At the very top, I stop to grumble about the view. But the whole sky is full of stars, so many and so close that I could lick one. “Ooh,” whispers {name}. I do not say ooh. I would like that written down. I very nearly do.',
  'Down the other side we slide, sand flying everywhere, legs going every which way. Wheee! The lanterns jingle like sleigh bells. A laugh pops right out of me. I would like you to know that it was a cough. A big, bouncy cough.',
  'At the Night Bazaar, under striped awnings, the lanterns are sold one by one: to a lizard, a fox, a whole family of owls. With every lantern, my load gets lighter, and lighter, and lighter. I am so busy noticing that I forget to slide a bead.',
  '“Now, dear,” says Mrs. Rattlescale, uncurling. “Up the hill or down the hill for home?” I take an enormous breath, ready to grumble my biggest, longest, loudest grumble yet. But then…',
  '“Ebenezer,” says {name}, “let’s count something nicer than grumbles.” Hmph. Fine. Just this once, and only because I am tired. I slide a bead for a star. Then another. Then one for a shooting star, which obviously counts double.',
  'Grumbles today: forty-one. Stars: forty-two, and forty-three, and fifty, and a hundred, and more. My counter runs right out of beads. It turns out every hill feels lighter, up or down, when you are busy counting stars.',
  'Back home, I fold my knobbly knees and kneel down in the cool, soft sand. {name} leans against my hump, yawning a big yawn. Goodnight, Mrs. Rattlescale. Goodnight, empty lantern hooks. Goodnight, stars. You win. Hmph. Goodnight.',
];

export default {
  id: 'ebenezer-grumpleton-counts-his-complaints',
  title: 'Ebenezer Grumpleton Counts His Complaints',
  mood: 'bedtime',
  genre: 'fablesEnough',
  voice: 'wry-first-person',
  touches: ['grumpy-heart', 'counting-along', 'slow-down'],
  source: { tale: 'The Camel and the Arab', origin: "Aesop's Fables (Townsend no. 143)" },
  blurb:
    'Ebenezer the camel would like you to know that his hump is full of grumbles, and he counts every one on his saddle beads. Up the hill? Down the hill? Hmph. Then {name} suggests counting something else, and the beads run out.',
  lesson:
    'If you grumble about every road, every road feels uphill. Count the good things instead.',
  artStyle:
    'Soft, glowing gouache on deep blue paper, with chalky pastel highlights for starlight and lantern light; a quiet, cosy night palette of indigo, plum, warm sand, lantern gold and a little rose pink, getting darker and softer toward the end. A rolling desert of moonlit dunes, a big pale moon, a sky crowded with stars, and the Night Bazaar under striped awnings strung with lanterns. Ebenezer Grumpleton is a tall, shaggy, sand-coloured camel with one big hump, heavy-lidded eyes, very expressive eyebrows, knobbly knees and a long-suffering mouth; a wooden counting frame with red beads (the grumble-counter) hangs from his woven saddle, and the beads slide from left to right as the story goes. Forty-two round paper moon-lanterns hang off him in a jangling cluster at the start, fewer on each later page. Mrs. Perpetua Rattlescale is a small, round pangolin in a purple shawl, her overlapping scales the colour of toffee; when surprised she curls into a neat scaly ball. The child rides on the hump in boots.',
  scenes: [
    'Ebenezer the camel looking straight at the reader with heavy eyebrows; the child riding happily on his hump; the grumble-counter on his saddle with one red bead slid across.',
    'Mrs. Rattlescale the pangolin hanging forty-two paper moon-lanterns all over Ebenezer, who sags dramatically; one bead clacking across.',
    'Mrs. Rattlescale asking her question, little thought bubbles showing her other choices: pancakes or porridge, stripes or spots, a left sock and a right sock.',
    'Ebenezer ranting, beads flying across the counter; Mrs. Rattlescale curled into a surprised scaly ball.',
    'The road swallowed by drifting dunes; Ebenezer trudging up a steep dune, the child holding on, beads clacking.',
    'At the top of the dune, the enormous starry sky; the child gazing up; Ebenezer’s mouth very nearly making an ooh.',
    'Ebenezer sliding down the far side in a spray of sand, legs everywhere, lanterns jingling, a big laugh on his face.',
    'The Night Bazaar under striped awnings: a lizard, a fox and a family of owls each carrying away a lantern; Ebenezer standing taller.',
    'Mrs. Rattlescale asking again; Ebenezer filling up with a huge breath; the child’s hand patting his neck.',
    'Ebenezer sliding beads for stars, the child pointing up at a shooting star.',
    'The counter completely full on the star side; a sky absolutely crowded with stars; Ebenezer looking secretly pleased.',
    'Home: Ebenezer kneeling in the sand with folded knees, the child asleep against his hump, Mrs. Rattlescale curled up, the stars softly glowing.',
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
      ask: 'Mrs. Rattlescale wants to know! What should {name} pick: up the hill, or down the hill?',
      options: [
        {
          icon: '⛰️',
          label: 'Up the hill',
          line: '“Up the hill!” says {name}.',
        },
        {
          icon: '🛝',
          label: 'Down the hill',
          line: '“Down the hill!” says {name}.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Ebenezer is about to grumble again! What should {name} do: pat his neck, or point at the sky?',
      options: [
        {
          icon: '🤚',
          label: 'Pat his neck',
          line: '{name} pats Ebenezer’s neck, gently.',
        },
        {
          icon: '✨',
          label: 'Point at the sky',
          line: '{name} points up at the sky.',
        },
      ],
    },
  ],
} satisfies StarterStory;
