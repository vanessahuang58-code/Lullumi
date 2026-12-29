import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“March, Nonno!”',
  '“Ooh! What’s that?”',
  'Boom, boom! Bye, Fettina!',
  'Buzz! Scooters!',
  'A tomato band!',
  '“My pepper is gone!”',
  '“A pepper, Nonno?”',
  '{name} sees it!',
  '“Thank you!”',
  'Twirl, twirl, twirl!',
  '“That’s the story.”',
  '“Again tomorrow?”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is in Nonno’s pizza shop in Italy. Nonno means Grandpa. “Let’s play pizza parade!” says {name}. “March, Nonno!” And Nonno marches.',
  'Fettina is a slice of pizza. She can’t sit still! “Ooh, what’s that smell?” she says. “Ooh, what’s that sound?”',
  'Boom, boom! That’s a real drum outside! Fettina wants to see it. She slides off the counter and out the door!',
  '“Is this part of the game?” asks Nonno. “It is now!” says {name}. “Follow that pizza!”',
  'They follow her down the street. Clothes hang up high, and little scooters buzz by. Fettina stops to smell some lemons.',
  'Look! There’s a real parade! Fettina starts to dance. Then she stops. “Oh no!” she cries. “My peperone is gone!”',
  '“What’s a peperone?” asks {name}. “It’s a pepper,” says Nonno. “She had a red ring of pepper on top. It fell off! Let’s look for it.”',
  '{name} looks and looks. There it is! It’s red and round, and it’s stuck on the big drum!',
  'The drummer laughs and gives the pepper ring back. {name} puts it on top of Fettina. “Thank you!” she says.',
  'Now the whole parade spins around and around, like pizza dough! They dance all the way back to the shop.',
  'Nonno looks at the big mountain outside. “When I was a boy,” he says, “that mountain looked just like that.” That’s his whole story!',
  '“Can we play pizza parade tomorrow?” asks {name}. “Always,” says Nonno. But Fettina isn’t listening. Ooh! A scooter!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '“Let’s play pizza parade!” says {name}, marching around Nonno’s pizza shop in Naples. “When I was a boy, Vesuvius…” Nonno begins. “Nonno! March!”',
  'On the counter sits Fettina, a slice of pizza who can’t keep her mind on anything. “Ooh, what’s that smell? Ooh, what’s that sound?”',
  'Boom, boom, BOOM! A real parade drum, right outside! Fettina slides off the wooden paddle and out the door.',
  '“Is this part of the game?” asks Nonno, grabbing his hat. “It is now!” says {name}. “Follow that pizza!”',
  'Down a narrow street they go, under washing hung across the windows, past buzzing scooters. Fettina keeps stopping to sniff the lemons.',
  'Then she dances right into a real parade: a band dressed as tomatoes and flags as green as basil. “Where’s my peperone?” she cries. “It’s gone!”',
  '“Nonno, she lost her sausage?” asks {name}. “No, no,” laughs Nonno. “In Naples, a peperone is a pepper. A pepper ring, red and round!”',
  '{name} looks at the hats, the flags, the trumpets. Then {name} spots it: a red pepper ring, stuck on the big drum. That’s why Fettina followed the drum!',
  'The drummer laughs, peels off the pepper ring and pops it back on Fettina. “Grazie!” says Fettina. That means “Thank you!”',
  'The whole parade twirls back to the pizza shop, spinning like pizza dough. Twirl, twirl, twirl!',
  'By the warm oven, Nonno sighs. “When I was a boy, Vesuvius looked just like that.” He points at the mountain. “That’s the whole story.”',
  '“Pizza parade again tomorrow, Nonno?” asks {name}. “Always,” says Nonno. Fettina doesn’t hear. She’s watching a scooter.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '“Let’s play pizza parade!” says {name}, marching around Nonno’s pizza shop in Naples with a rolling pin. “When I was a boy, Vesuvius…” Nonno begins, the way he always does. “Nonno! Less story, more marching!”',
  'On the counter, by the wood oven, sits Fettina, a slice of pizza who can’t keep her mind on anything. “Ooh, what’s that smell? Ooh, what’s that sound? Ooh, is that a bird?”',
  'Boom, boom, BOOM! A real parade drum, right outside the door! Fettina doesn’t wait one second. She slides off the long wooden paddle and zips out into the street.',
  '“Is this part of the game?” asks Nonno, grabbing his hat. “It is now!” says {name}. “Follow that pizza!” “I’m too old for this,” says Nonno, already running.',
  'Down a narrow street they go, under shirts and socks hung on lines between the windows, past scooters buzzing like bees. Fettina keeps stopping. To sniff the lemons. To wave at a cat. To look at a shiny spoon.',
  'Then she dances right into a real parade: a band dressed as round red tomatoes, with flags as green as basil. Fettina twirls in the middle. Then she stops. “Where’s my peperone?” she cries. “It’s gone!”',
  '“Nonno, she lost her sausage?” asks {name}. “No, no,” laughs Nonno. “In Naples, a peperone is a pepper. She’s missing a pepper ring, red and round!” “Then we’re pepper detectives,” says {name}.',
  '{name} looks at the hats, the flags, the trumpets. Then {name} spots it: a red pepper ring, stuck right on the big drum. “Nonno! That’s why Fettina followed the drum!” “She wasn’t distracted,” says Nonno. “She was searching.”',
  'The drummer laughs, peels off the pepper ring and pops it back on Fettina’s cheese. “Grazie!” says Fettina, which means “Thank you!” And the whole parade cheers.',
  'Then the whole parade twirls back to the pizza shop, spinning like pizza dough in the air. Twirl, twirl, twirl! {name} spins Nonno around. Nonno spins the drummer.',
  'By the warm oven, Nonno sits down with a happy sigh. “When I was a boy,” he says, pointing at the big mountain across the bay, “Vesuvius looked just like that.” {name} waits. “That’s the whole story,” says Nonno.',
  '“Pizza parade again tomorrow, Nonno?” asks {name}. “Always,” says Nonno. Fettina sits in the window, wearing her pepper proudly, and doesn’t hear a word. She’s watching a scooter.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '“Let’s play pizza parade!” says {name}, marching around Nonno’s pizza shop in Naples with a rolling pin for a baton. “When I was a boy, Vesuvius…” Nonno begins, the way he always does. “Nonno! Less story, more marching!” So Nonno marches.',
  'On the counter, by the round wood oven, sits Fettina, a slice of pizza who can’t keep her mind on anything for more than a moment. “Ooh, what’s that smell? Ooh, what’s that sound? Ooh, is that a bird? Ooh, a crumb!”',
  'Boom, boom, BOOM! A real parade drum, right outside the door! Fettina doesn’t wait one second. She slides off the long wooden paddle, bounces off a flour sack and zips out into the street.',
  '“Is this part of the game?” asks Nonno, grabbing his hat. “It is now!” says {name}. “Follow that pizza!” “I am much too old for this,” says Nonno, who is already running faster than {name}.',
  'Down a narrow street they go, under shirts and socks hung on lines between the windows, past scooters buzzing like bees. Fettina keeps stopping. To sniff the lemons. To wave at a cat. To look at herself in a shiny spoon.',
  'Then she dances right into a real parade: a band dressed as round red tomatoes, with flags as green as basil and a drum as big as a table. Fettina twirls in the middle. Then she stops. “Where’s my peperone?” she cries. “It’s gone!”',
  '“Nonno, she lost her sausage?” asks {name}. “No, no,” laughs Nonno. “In Italy, a peperone is a pepper. She’s missing a pepper ring, red and round!” “Then we’re pepper detectives,” says {name}. “Obviously,” says Nonno.',
  '{name} looks at the hats, the flags, the trumpets, the tomato costumes. Then {name} spots it: a red pepper ring, stuck right on the big drum. “Nonno! That’s why Fettina followed the drum!” “So she wasn’t distracted,” says Nonno. “She was searching.”',
  'The drummer laughs, peels off the pepper ring and pops it back on Fettina’s cheese, just where it belongs. “Grazie!” says Fettina, which means “Thank you!” in Italian. And the whole parade cheers and toots.',
  'Then the whole parade twirls back to the pizza shop, spinning like pizza dough tossed in the air. Twirl, twirl, twirl! {name} spins Nonno around. Nonno spins the drummer. The drummer spins a very surprised tomato.',
  'By the warm oven, Nonno sits down with a happy sigh. “When I was a boy,” he says, pointing at the big mountain across the blue bay, “Vesuvius looked just like that.” {name} waits for more. “That’s the whole story,” says Nonno.',
  '“Pizza parade again tomorrow, Nonno?” asks {name}. “Always,” says Nonno. Fettina sits in the shop window as the new parade queen, wearing her pepper proudly, and doesn’t hear a single word. She’s watching a scooter.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  '“Let’s play pizza parade!” says {name}, marching around Nonno’s pizza shop in Naples with a rolling pin for a baton. “When I was a boy, Vesuvius…” Nonno begins, the way he always does, the way he never finishes. “Nonno! Less story, more marching!” So Nonno marches, wiping flour on his apron.',
  'On the counter, by the round, glowing wood oven, sits Fettina, a slice of pizza who can’t keep her mind on anything for more than a moment. “Ooh, what’s that smell? Ooh, what’s that sound? Ooh, is that a bird? Ooh, a crumb! Sorry, what were we talking about?”',
  'Boom, boom, BOOM! A real parade drum, right outside the door! Fettina doesn’t wait one second. She slides off the long wooden paddle, bounces off a flour sack, skids past the basil pot and zips out into the street.',
  '“Is this part of the game?” asks Nonno, grabbing his hat from the hook. “It is now!” says {name}. “Follow that pizza!” “I am much too old for this,” says Nonno, who is somehow already running faster than {name}.',
  'Down a narrow street they go, under shirts and socks hung on lines between the windows like flags, past scooters buzzing like bees. Fettina keeps stopping. To sniff the lemons at a fruit stall. To wave at a cat on a step. To admire herself in a shiny spoon.',
  'Then she dances right into a real street parade: a band dressed as round red tomatoes, with flags as green as basil and a drum as big as a table. Fettina twirls in the middle, cheese swinging. Then she stops. “Where’s my peperone?” she cries. “It’s gone!”',
  '“Nonno, she lost her sausage?” asks {name}. “No, no,” laughs Nonno. “In Italy, a peperone is a pepper, not a sausage. She’s missing a pepper ring, red and round!” “Then we’re pepper detectives,” says {name}. “Obviously,” says Nonno, putting on a serious face.',
  '{name} looks at the hats, the flags, the trumpets, the tomato costumes. Then {name} spots it: a red pepper ring, stuck right in the middle of the big drum. “Nonno! That’s why Fettina followed the drum!” “So she wasn’t distracted,” says Nonno slowly. “She was searching.”',
  'The drummer laughs, peels off the pepper ring and pops it back on Fettina’s cheese, just where it belongs. “Grazie!” says Fettina, which means “Thank you!” in Italian. And the whole parade cheers and toots and waves its basil flags.',
  'Then the whole parade twirls back to the pizza shop, spinning like pizza dough tossed high in the air. Twirl, twirl, twirl! {name} spins Nonno around. Nonno spins the drummer. The drummer spins a very surprised tomato, who spins a lady with a baby.',
  'By the warm oven, Nonno sits down with a happy sigh. “When I was a boy,” he says, pointing at the big mountain across the blue bay, “Vesuvius looked just like that.” {name} waits for more. And waits. “That’s the whole story,” says Nonno. “It’s a very good mountain.”',
  '“Pizza parade again tomorrow, Nonno?” asks {name}. “Always,” says Nonno. Fettina sits in the shop window as the new parade queen, wearing her pepper proudly, and doesn’t hear a single word anyone says. She’s watching a scooter. Then a pigeon. Then another scooter.',
];

export default {
  id: 'pizza-slice-in-the-parade',
  title: 'The Pizza Slice Who Joined the Parade',
  mood: 'daytime',
  genre: 'cultures',
  voice: 'family-talk',
  touches: ['silly-food', 'dance-break', 'pretend-turns-real'],
  blurb:
    '{name} and Nonno are playing pizza parade in his Naples pizza shop when Fettina, a very easily distracted slice, follows a real parade drum out the door. She has lost her peperone, and in Naples, that isn’t what you think it is!',
  lesson: 'Sometimes what looks like not paying attention is really searching.',
  artStyle:
    'Sunny, chunky gouache with thick brushy textures and warm Mediterranean colors, tomato red, basil green, lemon yellow and sea blue: a small pizza shop with a glowing dome-shaped wood oven and a long wooden paddle, narrow streets with washing on lines between balconies and scooters parked everywhere, a street parade of tomato costumes, basil-green flags and a huge bass drum, and the big blue shape of Vesuvius across the bay. Fettina is a triangle slice of margherita pizza with stretchy cheese arms, basil-leaf bangs and wandering eyes; later a red pepper ring sits on her like a crown. Nonno Gennaro is round and white-mustached in a flour-dusted apron and flat cap. Lively, chatty and warm, nothing scary.',
  scenes: [
    '{name} marching with a rolling pin; Nonno marching too by the wood oven.',
    'Fettina on the counter, looking every which way.',
    'Fettina zipping off the wooden paddle toward the door, drum outside.',
    'Nonno grabbing his hat; {name} pointing after the pizza.',
    'A narrow street with washing overhead and scooters; Fettina sniffing lemons.',
    'Fettina twirling in a parade of tomato costumes and basil flags.',
    'Nonno explaining with his hands; {name} with a pretend magnifying glass.',
    '{name} pointing at a red pepper ring stuck on the big drum.',
    'The drummer placing the pepper ring back on Fettina.',
    'The whole parade twirling like pizza dough back to the shop.',
    'Nonno by the oven pointing at Vesuvius across the bay.',
    'Fettina in the shop window wearing her pepper, watching a scooter.',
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
      ask: 'How should {name} and Nonno chase Fettina?',
      options: [
        {
          icon: '🛵',
          label: 'On Nonno’s scooter',
          line: '{name} hops on the back of Nonno’s little scooter. Beep beep!',
        },
        {
          icon: '🏃',
          label: 'Running fast',
          line: '{name} and Nonno run as fast as they can. Puff, puff!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} ask for the pepper ring back?',
      options: [
        {
          icon: '🙏',
          label: 'Ask politely',
          line: '“Excuse me, please,” says {name}. “That pepper belongs to Fettina.”',
        },
        {
          icon: '🥁',
          label: 'Tap along first',
          line: '{name} taps along to the beat, then points at the pepper ring.',
        },
      ],
    },
  ],
} satisfies StarterStory;
