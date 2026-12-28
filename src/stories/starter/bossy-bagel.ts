import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am the boss.',
  'Breakfast! My way!',
  'Sit THERE, Toast!',
  'No dancing! Rule nine!',
  'Spread, Jam! Oops.',
  'Splash! Roll! Uh-oh.',
  'What a mess.',
  'Nobody got to choose.',
  '{name}: pick one thing!',
  'What would you like?',
  'Swirl, dip, swirl!',
  'Would you like… please?',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I am a bagel. I have a hole in my middle. I keep all my plans in there. I have a lot of plans!',
  'Every Sunday, {name} sits down for breakfast. And I tell everyone what to do. We do it my way!',
  '“Toast, sit THERE! Jam, spread out! Butter, stand up straight!”',
  'Dolly is the cream cheese. “Can we dance?” she asks. “NO!” I say. “No dancing!”',
  'They all do what I say. But it goes wrong! Jam spreads and spreads. Now there’s jam on the spoons and on the salt!',
  'Butter stands so straight that it falls over. Splash! Then the eggs roll away!',
  'What a mess! Nobody is having fun. Not even me.',
  '“Why did it go wrong?” I ask. “You told us what to do,” whispers Toast. “Nobody got to choose.”',
  '{name} has an idea. “Let’s all choose one thing,” says {name}. “Just one.”',
  'Toast chooses to be extra crunchy. Then I do something new. I ask Dolly, “What would you like to do?”',
  '“Dance!” says Dolly. So we dance, and Dolly shows me how. It’s fun!',
  'I still have lots of plans. But now I ask my friends first.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am a bagel. Sesame on top, a hole in the middle. The hole is where I keep my plans. I have LOTS of plans.',
  'Every Sunday, I am in charge of breakfast at {name}’s table. Nobody asked me. I just know.',
  '“Toast, sit THERE. Jam, spread evenly! Butter, stop slouching! Orange juice, be less orange!”',
  'Dolly the cream cheese lifts a little spoon. “Can we dance?” “NO dancing at breakfast,” I say. “Rule nine.”',
  'Everybody does exactly what I say. Jam spreads evenly… and spreads… onto the spoons, the salt and the sugar bowl.',
  'Butter stands so straight it tips into the juice. Splash! The eggs try to be sunnier and roll right off the plate.',
  'Toast pops up when anyone shouts. I shout a lot. Now Toast is in the fruit bowl. Jam is on the lampshade. Nobody is having fun. Not even me.',
  '“WHY is nobody doing it RIGHT?” I shout. Then Toast says, very quietly, “Nobody got to choose anything.”',
  '{name} puts down a fork. “New plan,” says {name}. “Everyone picks one thing. Just one.”',
  'Toast picks extra golden. Jam picks a heart shape. Then I do something new. I ask, “What would you like, Dolly?”',
  '“Dance!” says Dolly. And Dolly leads. Swirl, dip, swirl, around the teapot. I follow. Me! Following!',
  'I still keep plans in my hole. But now I ask first. Toast, would you like to sit there? Thank you, Toast.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I am a bagel. Sesame seeds on top, a hole in the middle. Some say the hole is empty. Wrong. The hole is where I keep my plans. I have LOTS of plans.',
  'Every Sunday morning, I am in charge of breakfast at {name}’s kitchen table. Did anybody ask me to be in charge? No. Somebody has to be. Obviously.',
  '“Toast, sit THERE. No, there. Jam, spread evenly, edge to edge! Butter, stop slouching! Orange juice, be a little less orange, please. Thank you. Next!”',
  'Dolly the cream cheese lifts a little silver spoon. “Excuse me. Can we dance?” “NO dancing at breakfast,” I say. “Rule nine. I wrote it myself.”',
  'So everybody does exactly what I say. Jam spreads evenly, edge to edge… and keeps going. Onto the spoons. Onto the salt. Onto the sugar bowl. Jam doesn’t know where to stop.',
  'Butter stands so straight and tall that it tips right over into the orange juice. Splash! The eggs try so hard to be sunnier that they roll off the plate.',
  'Toast pops up whenever anybody shouts, and I shout a lot. So Toast pops so high it lands in the fruit bowl. There is jam on the lampshade. The juice is a funny color. Nobody is having any fun. Not even me.',
  '“WHY is nobody doing it RIGHT?” I shout. My sesame seeds rattle. Then Toast says, very quietly, from the fruit bowl, “Nobody got to choose anything.”',
  '{name} puts down a fork and looks at us all. “New plan,” says {name}. “Everyone picks one thing. Just one thing each. No bosses.” No bosses? Gulp.',
  'Toast picks extra golden. Jam picks a heart shape. Butter picks a nap in the sunny spot. Then I do something new. I ask. “What would you like, Dolly?”',
  '“Dance!” says Dolly. And Dolly leads. Swirl, dip, swirl, around the teapot and back. I follow. Me! Following! And my plans come in handy after all: I plan the best route around the jam.',
  'I still keep plans in my hole. Big ones. But now, before I boss, I ask. Mostly. Toast, sit there! Oh. Sorry. Toast, would you like to sit there? Thank you, Toast.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I am a bagel. Sesame seeds on top, a hole in the middle. Some people say the hole is empty. Wrong. The hole is where I keep my plans. I have LOTS of plans. Big ones.',
  'Every Sunday morning, I am in charge of breakfast at {name}’s kitchen table, on the fourth floor of a building on Quince Street. Did anybody ask me? No. Somebody has to be. Obviously.',
  '“Toast, sit THERE. No, there. Jam, spread evenly, edge to edge! Butter, stop slouching! Orange juice, be a little less orange, please. Teapot, stop steaming at me. Thank you. Next!”',
  'Dolly the cream cheese lifts a little silver spoon. “Excuse me. Can we dance?” “NO dancing at breakfast,” I say. “Rule nine. Right after rule eight: no humming near the toaster.”',
  'So everybody does exactly what I say. Jam spreads evenly, edge to edge… and keeps going. Onto the spoons. Onto the salt. Onto the sugar bowl and the napkins. Jam doesn’t know where to stop.',
  'Butter stands so straight and tall that it tips right over into the orange juice. Splash! The eggs try so hard to be sunnier that they wobble, roll and bounce off the plate.',
  'Toast pops up whenever anybody shouts, and I shout a lot. So Toast pops so high it lands in the fruit bowl, next to a surprised banana. There is jam on the lampshade. The juice is a funny buttery color. Nobody is having any fun. Not even me.',
  '“WHY is nobody doing it RIGHT?” I shout. My sesame seeds rattle like tiny drums. Then Toast says, very quietly, from the fruit bowl, “Because nobody got to choose anything.”',
  '{name} puts down a fork and looks at us all. “New plan,” says {name}. “Everyone picks one thing. Just one thing each. No bosses.” No bosses? I nearly roll off the table.',
  'Toast picks extra golden. Jam picks a heart shape. Butter picks a nap in the sunny spot. Then I do something I have never done. I ask a question. “What would you like, Dolly?”',
  '“Dance!” says Dolly. And Dolly leads. Swirl, dip, swirl, around the teapot and back again. I follow. Me! Following! And my plans come in handy after all: I plan a route around the jam puddles. Dolly says it’s a very good plan.',
  'I still keep plans in my hole. Big ones. But now, before I boss, I ask. Mostly. Toast, sit there! Oh. Sorry. Toast, would you like to sit there? He would. Thank you, Toast.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'I am a bagel. Sesame seeds on top, a hole in the middle. Some people say the hole is empty. Wrong. The hole is where I keep my plans. I have LOTS of plans. Big ones, small ones, plans for other people’s plans.',
  'Every Sunday morning, I am in charge of breakfast at {name}’s kitchen table, on the fourth floor of a tall building on Quince Street. Did anybody ask me to be in charge? No. Somebody has to be. Obviously.',
  '“Toast, sit THERE. No, there. Jam, spread evenly, edge to edge! Butter, stop slouching! Orange juice, be a little less orange, please. Teapot, stop steaming at me. Thank you. Next!” I am very good at this.',
  'Dolly the cream cheese lifts a little silver spoon, like a hand at school. “Excuse me. Can we dance?” “NO dancing at breakfast,” I say. “Rule nine. Right after rule eight: no humming near the toaster.”',
  'So everybody does exactly what I say. Jam spreads evenly, edge to edge… and keeps going. Onto the spoons. Onto the salt. Onto the sugar bowl, the napkins and the cat’s bowl. Jam doesn’t know where to stop, because I never said.',
  'Butter stands so straight and tall, the way I told it to, that it tips right over into the orange juice. Splash! The eggs try so hard to be sunnier that they wobble, roll and bounce right off the plate.',
  'Toast has a funny habit: whenever anybody shouts, Toast pops. And I shout a lot. So Toast pops so high it lands in the fruit bowl, next to a very surprised banana. There is jam on the lampshade. The juice is a funny buttery color. Nobody is having any fun. Not one of us. Not even me.',
  '“WHY is nobody doing it RIGHT?” I shout. My sesame seeds rattle like tiny drums. Then Toast says, very quietly, from the fruit bowl, “Because nobody got to choose anything. Not even one thing.”',
  '{name} puts down a fork and looks at us all, the way grown-ups look at puddles. “New plan,” says {name}. “Everyone picks one thing. Just one thing each. No bosses.” No bosses? I nearly roll off the table.',
  'Toast picks extra golden. Jam picks a heart shape. Butter picks a nap in the sunny spot by the window. Then I do something I have never, ever done. I ask a question. “What would you like, Dolly?”',
  '“Dance!” says Dolly. And Dolly leads. Swirl, dip, swirl, around the teapot and back again, with the spoons clinking along. I follow. Me! Following! It feels wobbly and strange and wonderful, like a poppy seed in a sneeze. And my plans come in handy after all: I plan a route around the jam puddles.',
  'I still keep plans in my hole. Big ones. But now, before I boss, I ask. Mostly. Toast, sit there! Oh. Sorry. Old habits. Toast, would you like to sit there? He would. Thank you, Toast. See? I am getting quite good at this, too.',
];

export default {
  id: 'bossy-bagel',
  title: 'The Bossy Bagel',
  mood: 'daytime',
  genre: 'funny',
  voice: 'wry-first-person',
  touches: ['grumpy-heart', 'silly-food'],
  blurb:
    'A sesame bagel bosses the whole Sunday breakfast table until jam is on the lampshade and toast is in the fruit bowl. {name} has a better plan: everyone picks one thing.',
  lesson: 'Asking what others want works better than telling them.',
  artStyle:
    'Bold, flat risograph-style prints with grainy overlapping inks in tomato red, mustard yellow, teal and soft pink on cream paper, like a cheerful mid-century cookbook. A sunny fourth-floor kitchen with checked tablecloth, a round teapot, a fruit bowl and a window of city rooftops. The bagel is a plump golden ring with sesame seeds and tiny pointing arms, a bossy chef’s whistle on a string, and big determined eyebrows. Toast is a polite square slice, Jam a short red jar with a heart label, Butter a tall pale block, and Dolly the cream cheese a soft white swirl in a little tub with a silver spoon, always ready to dance. Funny and warm, nothing scary.',
  scenes: [
    'A sesame bagel with a whistle, pointing at the reader, plans peeking out of its hole.',
    'The bagel standing on a sunny kitchen table with breakfast foods in a row.',
    'The bagel giving orders to Toast, Jam, Butter and the orange juice.',
    'Dolly the cream cheese raising a spoon; the bagel holding up a RULE 9 sign.',
    'Jam spreading over spoons, the salt and the sugar bowl.',
    'Butter toppling into the orange juice; eggs rolling off the plate.',
    'Toast in the fruit bowl, jam on the lampshade, everyone glum.',
    'The bagel shouting, sesame seeds flying; Toast speaking quietly.',
    '{name} with a fork raised, saying “New plan.”',
    'Each breakfast food holding up its one choice; the bagel asking Dolly.',
    'Dolly leading the bagel in a dance around the teapot.',
    'The bagel politely offering Toast a seat, everyone smiling.',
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
      ask: 'What should {name} pour for breakfast: cold milk or orange juice?',
      options: [
        {
          icon: '🥛',
          label: 'Cold milk',
          line: '{name} pours cold milk. I tell it how full to be.',
        },
        {
          icon: '🍊',
          label: 'Orange juice',
          line: '{name} pours orange juice. I tell it how full to be.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What one thing should {name} pick: the seat by the window, or the first spoon of jam?',
      options: [
        {
          icon: '🪟',
          label: 'Window seat',
          line: '{name} picks the seat by the window. Nobody said to.',
        },
        {
          icon: '🥄',
          label: 'First spoon of jam',
          line: '{name} picks the first spoon of jam. Nobody said to.',
        },
      ],
    },
  ],
} satisfies StarterStory;
