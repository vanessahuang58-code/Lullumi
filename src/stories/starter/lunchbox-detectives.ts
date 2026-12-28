import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Case: the gone cookies!',
  'Detectives {name} and Nova!',
  'Clue one: crumbs.',
  'Clue two: a button!',
  '“A squirrel!” says Nova.',
  'Clue three: bird feet.',
  'Clue four: a black feather.',
  'Who is it?',
  'Shh. Hide. Wait.',
  'A crow! Caw!',
  'A crow feeder!',
  'Case closed!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Something strange is going on at school! Every day, one cookie is gone from a lunchbox. Who is taking them?',
  '{name} and Nova the cat want to find out. They’re detectives! Detectives look for clues. Clues are little things that help you find the answer.',
  'Here’s the first clue. It’s a line of cookie crumbs! It goes from the lunchboxes to the open window.',
  'Here’s the second clue. Every time a cookie is gone, there’s a shiny button where it was! Somebody left it there.',
  '“It was a squirrel!” says Nova. Nova always guesses too fast. “Let’s look some more,” says {name}.',
  'Here’s the third clue. There are tiny footprints by the window. They look like bird feet. So it’s not a squirrel. It’s a bird!',
  'Here’s the last clue. It’s a feather! It looks black. But in the sun, it shines blue and purple. “That’s a crow feather!” says Nova.',
  'Crows are smart birds, and they like shiny things. Sometimes a crow even gives people little presents! So the detectives plan a stakeout. They’ll hide and watch!',
  'Now it’s snack time. {name} and Nova hide and wait to see who comes. Shh! Don’t move!',
  'Hop, hop! A crow comes in the window. It takes one cookie. Then it puts a shiny button in the lunchbox! Caw!',
  '“It isn’t stealing! It’s trading!” says {name}. “It gives us a button for each cookie. Let’s give it peanuts. They’re better for crows.”',
  'They put peanuts outside for the crow. Now the crow leaves them a button every day, and nobody loses a cookie! The case is closed!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'CASE FILE: The Vanishing Cookies. Room 4, Hollyhock School. Every day at snack time, one cookie is missing from a lunchbox.',
  'Detectives {name} and Nova the cat take the case. {name} notices tiny things. Nova notices snacks. A good team.',
  'Clue one: crumbs! A little trail of them, from the lunchbox shelf, along the sill, to the open window.',
  'Clue two: in each lunchbox, right where the cookie was, sits a shiny button. A red one. A gold one. Someone is paying!',
  '“It’s a squirrel!” says Nova, before anyone else can speak. Nova always guesses fast. “Case closed!” “Not yet,” says {name}.',
  'Clue three: tiny footprints in the dust on the sill. Three toes point forward, one points back. Squirrels have more toes. These are bird feet!',
  'Clue four: a feather. Black, but when {name} holds it in the sun, it shines blue and purple. Nova gasps. “A crow!”',
  'Fact: crows are very clever birds. They can even remember people’s faces. And some crows bring little gifts to people who are kind to them.',
  'At snack time, the detectives hide and wait. Shh. Nova’s tail twitches. Nobody moves. Not even a crumb.',
  'Hop, hop. A crow lands on the sill, takes one cookie, and very politely drops a button in the lunchbox. “Caw!”',
  'The crow isn’t stealing; it’s trading! {name} has a kind idea: a crow feeder outside, with peanuts, which are better for crows than cookies.',
  'Now the crow leaves buttons on the feeder every day, and all the cookies stay put. One button is gold, from Ms. Okafor’s old cardigan. She laughs. “Case closed!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'CASE FILE: The Vanishing Cookies. Location: Room 4, Hollyhock School. Every day at snack time, one cookie goes missing from one lunchbox. Yesterday it was a chocolate chip. Nobody saw a thing.',
  'Detectives {name} and Nova the cat take the case, with a notebook and a big magnifying glass. {name} notices tiny things. Nova mostly notices snacks. Together, they make a good team.',
  'Clue one: crumbs! A little trail of them, starting at the lunchbox shelf, hopping along the windowsill and stopping right at the open window. {name} writes it down.',
  'Clue two: in each lunchbox, right where the cookie used to be, sits a shiny button. A red one. A gold one. A green one with four holes. Someone is paying for the cookies!',
  '“It’s a squirrel!” says Nova, before anyone else can speak. Nova always guesses fast. “Squirrels love windows. Squirrels love snacks. Case closed!” “Not yet,” says {name}. “More clues first.”',
  'Clue three: tiny footprints in the dust on the sill. {name} counts. Three toes point forward and one points back. Squirrel paws have more toes than that. These are bird feet!',
  'Clue four: a feather by the window. It looks black, but when {name} holds it up in the sun, it shimmers blue and purple. Nova’s whiskers twitch. “I know that feather. A crow!”',
  'Fact: crows are some of the cleverest birds in the world. They can even remember people’s faces. And some people who feed crows say the crows bring them little gifts.',
  'So at snack time, the detectives hide and wait. Shh. Nova’s tail twitches. The class pretends to read. Nobody makes a sound. Not even a crunch.',
  'Hop, hop, hop. A glossy crow lands on the sill, peeks around, takes one cookie, and very politely drops a button into the lunchbox. “Caw,” it says, as if to say thank you.',
  'The crow isn’t stealing; it’s trading! So {name} has a kind idea: the class builds a crow feeder outside the window, filled with unsalted peanuts, which are much better for crows than cookies.',
  'Now the crow leaves a button on the feeder every single day. One is gold, from Ms. Okafor’s old cardigan, lost last spring. Ms. Okafor laughs. Nova says sorry to the squirrel. Case closed!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'CASE FILE: The Vanishing Cookies. Location: Room 4, Hollyhock School. Every day at snack time, one cookie goes missing from one lunchbox. Yesterday it was a chocolate chip. Today, an oatmeal raisin. Nobody saw a thing.',
  'Detectives {name} and Nova the cat take the case, with a notebook and a big magnifying glass. {name} notices tiny things. Nova mostly notices snacks. Together, they make a surprisingly good team.',
  'Clue one: crumbs! A little trail of them, starting at the lunchbox shelf, hopping along the windowsill and stopping right at the open window. {name} writes it down in very neat letters.',
  'Clue two: in each lunchbox, right where the cookie used to be, sits a shiny button. A red one. A gold one. A green one with four holes. Someone isn’t just taking the cookies. Someone is paying!',
  '“It’s a squirrel!” says Nova, before anyone else can speak. Nova always guesses fast. “Squirrels love windows. Squirrels love snacks. Case closed! Can I have a cookie now?” “Not yet,” says {name}. “More clues first.”',
  'Clue three: tiny footprints in the dust on the sill. {name} looks through the magnifying glass and counts. Three toes point forward and one points back. Squirrel paws have more toes than that. These are bird feet!',
  'Clue four: a feather caught by the window. It looks black, but when {name} holds it up in the sun, it shimmers blue and purple, like oil in a puddle. Nova’s whiskers twitch. “I know that feather. A crow!”',
  'Fact: crows are some of the cleverest birds in the world. They can even remember people’s faces for years. And some people who feed crows say the crows bring them little gifts.',
  'So at snack time, the detectives hide and wait. Shh. Nova’s tail twitches. The whole class pretends to read very hard. Nobody makes a sound. Not even a crunch. Not even a sniff.',
  'Hop, hop, hop. A glossy crow lands on the sill, peeks left and right, takes one cookie, and very politely drops a button into the lunchbox. “Caw,” it says, as if to say thank you very much.',
  'The crow isn’t stealing; it’s trading! So {name} has a kind idea: the class builds a crow feeder outside the window and fills it with unsalted peanuts, which are much better for crows than cookies.',
  'Now the crow leaves a button on the feeder every single day. One is gold, from Ms. Okafor’s old cardigan, lost last spring. Ms. Okafor laughs and laughs. Nova takes a peanut to the squirrel to say sorry. Case closed!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'CASE FILE: The Vanishing Cookies. Location: Room 4, Hollyhock School. Every day at snack time, one cookie goes missing from one lunchbox. Monday, a chocolate chip. Tuesday, an oatmeal raisin. Wednesday, a ginger snap. Nobody saw a thing.',
  'Detectives {name} and Nova the cat take the case, armed with a notebook, a pencil and a big magnifying glass. {name} notices tiny things. Nova mostly notices snacks. Together, they make a surprisingly good team.',
  'Clue one: crumbs! A little trail of them, starting at the lunchbox shelf, hopping along the windowsill and stopping right at the open window, as if the crumbs jumped out. {name} writes it down in very neat letters.',
  'Clue two: in each lunchbox, right where the cookie used to be, sits a shiny button. A red one. A gold one. A green one with four holes. Someone isn’t just taking the cookies. Someone is paying for them!',
  '“It’s a squirrel!” says Nova, before anyone else can say a word. Nova always guesses fast. “Squirrels love windows. Squirrels love snacks. Case closed! Can I have a cookie now?” “Not yet,” says {name}. “More clues first.”',
  'Clue three: tiny footprints in the dust on the sill. {name} looks through the magnifying glass and counts carefully. Three toes point forward and one points back. Squirrel paws have more toes than that. These are bird feet!',
  'Clue four: a feather caught on the window latch. It looks black, but when {name} holds it up to the sun, it shimmers blue and purple, like oil in a rainy puddle. Nova’s whiskers twitch. “I know that feather. A crow!”',
  'Fact: crows are some of the cleverest birds in the world. They use tools, solve puzzles and can even remember people’s faces for years. And some people who feed crows say the crows bring them little gifts.',
  'So at snack time, the detectives hide and wait. Shh. Nova’s tail twitches. The whole class pretends to read very, very hard. Nobody makes a sound. Not even a crunch. Not even a sniff. Not even Nova’s tummy.',
  'Hop, hop, hop. A glossy crow lands on the sill, peeks left and right, takes one cookie, and very politely drops a button into the lunchbox. “Caw,” it says, with a little bow of its head, as if to say thank you very much.',
  'The crow isn’t stealing; it’s trading! So {name} has a kind idea: instead of closing the window, the class builds a crow feeder outside it and fills it with unsalted peanuts, which are much better for crows than cookies.',
  'Now the crow leaves a button on the feeder every single day. One is gold, from Ms. Okafor’s old cardigan, lost last spring. Ms. Okafor laughs till she has to sit down. Nova takes a peanut to the squirrel to say sorry. Case closed!',
];

export default {
  id: 'lunchbox-detectives',
  title: 'The Lunchbox Detectives',
  mood: 'daytime',
  genre: 'mysteries',
  voice: 'case-file',
  touches: ['animal-detectives', 'silly-food'],
  blurb:
    'Every day at snack time, a cookie vanishes from a lunchbox and a shiny button appears in its place! Detectives {name} and Nova follow crumbs, footprints and a feather to crack the case.',
  lesson: 'Look at all the clues before you decide, and a kind answer can be better than a lock.',
  artStyle:
    'Crisp risograph-style print look in three or four inks (tomato red, teal, mustard and charcoal) with visible grain and slightly off-register outlines, like a vintage detective notebook: a cheerful classroom, Room 4, with a shelf of colorful lunchboxes, a big sunny window with a wide sill, a coat rack full of jackets, little dusty footprints, crumb trails drawn as dotted lines, and clue labels pinned like case notes. Nova is a sleek grey cat with a tiny deerstalker-style cap and a big appetite; the crow is glossy black with a blue-purple sheen and bright, clever eyes; Ms. Okafor wears a mustard cardigan with one button missing. Buttons of every color glint throughout. Playful, clever and warm.',
  scenes: [
    'A shelf of lunchboxes, one open with an empty cookie spot; a case file stamp.',
    'The child and Nova with a notebook and magnifying glass.',
    'A dotted crumb trail from the shelf to the open window.',
    'A shiny red button sitting where a cookie should be.',
    'Nova pointing and shouting “Squirrel!”; a surprised squirrel outside.',
    'Bird footprints in the dust, seen through a magnifying glass.',
    'A black feather shimmering blue and purple in the sun.',
    'A fact card: a clever crow recognizing a face.',
    'The detectives hiding, very still; the class pretending to read.',
    'A crow on the sill dropping a button into a lunchbox.',
    'The class building a crow feeder full of peanuts.',
    'The crow on the feeder with a gold button; Ms. Okafor laughing; Nova giving the squirrel a peanut.',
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
      ask: 'Which detective tool should {name} use first: the magnifying glass, or the notebook?',
      options: [
        {
          icon: '🔍',
          label: 'Magnifying glass',
          line: '{name} holds up the magnifying glass, ready to look closely.',
        },
        {
          icon: '📒',
          label: 'Notebook',
          line: '{name} opens the notebook, ready to write every clue.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Where should {name} and Nova hide on the stakeout: behind the coats, or under the art table?',
      options: [
        {
          icon: '🧥',
          label: 'Behind the coats',
          line: '{name} and Nova squeeze in behind the coats, very still.',
        },
        {
          icon: '🎨',
          label: 'Under the art table',
          line: '{name} and Nova crawl under the art table, very still.',
        },
      ],
    },
  ],
} satisfies StarterStory;
