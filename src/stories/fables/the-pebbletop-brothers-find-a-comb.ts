import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Rub, rub, shine!',
  'Monday: a comb!',
  '“Mine!” “…Mine!”',
  'Tuesday: a line.',
  'Wednesday: snap? No!',
  'Thursday: tug, tug.',
  'Friday: lost! Found!',
  'Saturday: soggy.',
  'Sunday: {name}!',
  '“Comb what?” Pat, pat.',
  'Ha! Zero hairs!',
  'Poor tangled Tuffet!',
  'Comb, comb, comb.',
  'Swishy mane! Thank you!',
  'Shine. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Dimbleby and Pettigrew are old tortoises. They’re brothers. They have no hair! They rub their heads each night to make them shine.',
  'It’s Monday. They find something in the sand. It’s a gold comb! “I saw it first!” they both say.',
  '“It’s mine,” says Pettigrew. “No, it’s mine,” says Dimbleby. They talk so slowly that it takes all day!',
  'It’s Tuesday. They draw a line in the sand. But the comb is right on the line! So they still fight.',
  'It’s Wednesday. “Let’s break it in half,” says Dimbleby. “NO!” says Pettigrew. He loves that comb.',
  'It’s Thursday. They both hold on to it all day. Nobody lets go. So nobody gets lunch!',
  'It’s Friday. They hide the comb in the sand. Then they forget where it is! So they dig all day.',
  'It’s Saturday. It rains on them. They’re wet, and they’re grumpy. That’s six days now!',
  'It’s Sunday. Here comes {name}. “Hello! What are you doing?” “We’re watching our comb!”',
  '“But what will you comb?” asks {name}. They pat their heads. They don’t have any hair!',
  'They look at each other. Then they laugh and laugh! “We had a fight for six days, and we have no hair!”',
  '“Who needs a comb?” asks {name}. They all look at Tuffet the pony. Her hair is full of knots!',
  'So they comb it for her, nice and slow. Out comes some seaweed. Out comes a sock. Out comes a crab!',
  'Now her hair is so pretty! “Thank you,” she says. She gives them some wax, to make their heads shine.',
  'That night, they rub their heads. Rub, rub, shine! “Goodnight, brothers.” “Goodnight, {name}.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Tidewhistle Sands live two old tortoise brothers. Every night they polish their smooth, bald heads. “Ninety-nine rubs,” counts Dimbleby. “Shine!” says Pettigrew.',
  'On Monday morning, the brothers find a golden comb in the sand. It has ten shiny teeth. “I saw it first!”',
  '“Mine,” says Pettigrew, very slowly. “…Mine,” says Dimbleby, even slower. Tortoises argue slowly. By then, it’s Monday night.',
  'On Tuesday, they draw a line in the sand. The comb lies right on it. Pettigrew names it Lady Glimmerteeth.',
  'On Wednesday, Dimbleby counts the teeth. “Ten. Five each. Let’s snap it.” “NO!” cries Pettigrew. “Not Lady Glimmerteeth!”',
  'On Thursday, they hold one end each, all day long. Nobody lets go. Nobody eats lunch. Rumble, rumble.',
  'On Friday, they hide the comb under seaweed. Then they forget where. They dig and dig until dark.',
  'On Saturday, it rains. Two soggy, grumpy tortoises sit holding one comb. “Six days,” sighs Dimbleby.',
  'On Sunday, {name} comes walking down the beach. “Hello! What are you two doing?” “Guarding our comb!”',
  '{name} looks at the comb, then at the brothers. “But what will you comb?” Pat, pat. Not one single hair.',
  'Pettigrew snorts. Dimbleby tries not to laugh, but he does. “Six days,” he counts, “for zero hairs!”',
  '“Who could use it?” asks {name}. Everyone looks at Tuffet the pony. All week, her mane got knottier and knottier.',
  'Dimbleby counts the strokes. Pettigrew hums. {name} holds the knots. Out come seaweed, a sock and a grumpy crab.',
  'Tuffet swishes her shiny mane. “Thank you!” She gives the brothers a gift they can use: a jar of beeswax.',
  'That night, two little moons rise. Rub, rub, shine. “One comb, zero hairs, one happy pony,” whispers Dimbleby. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Tidewhistle Sands live two old tortoise brothers, Dimbleby and Pettigrew Pebbletop. Every night they polish their smooth, bald heads with beeswax till they shine like moons. “Ninety-nine rubs,” counts Dimbleby.',
  'On Monday morning, the brothers spot something golden in the sand. It’s a comb with ten shiny teeth! “I saw it first!” says Pettigrew. “I saw it firster!” says Dimbleby.',
  '“Mine,” says Pettigrew, very slowly. “…Mine,” says Dimbleby, even more slowly. Tortoises do everything slowly, even arguing. By the time they’ve said it twice, it’s Monday night.',
  'On Tuesday, they draw a line in the sand between them. The comb lies exactly on the line. Pettigrew names everything, so he names the comb Lady Glimmerteeth. Now it feels extra precious.',
  'On Wednesday, Dimbleby counts the teeth. “Ten. That’s five each. Let’s snap it in half.” “NO!” cries Pettigrew, hugging it. “You can’t snap Lady Glimmerteeth!”',
  'On Thursday, they each hold one end of the comb, all day long. Nobody lets go. Nobody eats their lettuce. Their tummies rumble. “Excuse me,” says a shaggy pony. “Not now!”',
  'On Friday, they hide the comb under some seaweed so nobody else can take it. Then they forget which seaweed. They dig and dig all day, and find it just as it gets dark.',
  'On Saturday, it rains. Two soggy, grumpy tortoises sit under one big leaf, holding one golden comb between them. “Six days,” sighs Dimbleby. “Six whole days.”',
  'On Sunday, {name} comes walking down the beach, collecting shells. “Hello! What are you two doing?” The brothers sit up very straight. “Guarding our comb,” they say together.',
  '{name} looks at the comb. Then {name} looks at the brothers. “But what will you comb?” The brothers lift a foot each to their heads. Pat, pat. Not one single hair.',
  'Pettigrew snorts. Dimbleby tries very hard not to laugh, but out it comes. “Six days,” he counts, wiping his eyes, “for a comb, and zero hairs!” They laugh till they wobble.',
  '“So who could use it?” asks {name}. Everyone turns to look at Tuffet the pony. All week long, while the brothers argued, her mane got knottier and knottier.',
  'Dimbleby counts the strokes. Pettigrew hums. {name} holds the knots steady. Out come seaweed, a sock, a lost spoon and one grumpy crab who says, “Finally.”',
  'Tuffet swishes her long, shiny mane in the wind. “Thank you!” she says. Then she gives the brothers a present they really can use: a jar of the best beeswax.',
  'That night, two little moons rise over Tidewhistle Sands. Rub, rub, shine. “Seven days, one comb, zero hairs, one happy pony,” whispers Dimbleby. “Goodnight, {name}.” Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Tidewhistle Sands live two old tortoise brothers, Dimbleby and Pettigrew Pebbletop. Every night they polish their smooth, bald heads with beeswax until they shine like two little moons. “Ninety-nine rubs,” counts Dimbleby, who counts everything.',
  'On Monday morning, the brothers spot something golden glinting in the sand. It’s a comb with ten shiny teeth! “I saw it first!” says Pettigrew. “I saw it firster!” says Dimbleby, which isn’t even a word.',
  '“Mine,” says Pettigrew, very slowly. “…Mine,” says Dimbleby, even more slowly. Tortoises do everything slowly, even arguing. By the time they’ve each said it twice, the sun has set on Monday.',
  'On Tuesday, they draw a line in the sand between them. The comb lies exactly on the line. Pettigrew names everything he loves, so he names the comb Lady Glimmerteeth. Now it feels twice as precious.',
  'On Wednesday, Dimbleby counts the teeth. “Ten. That makes five each. Let’s snap it in half.” “NO!” cries Pettigrew, hugging the comb to his shell. “You can’t snap Lady Glimmerteeth! She has feelings!”',
  'On Thursday, they each hold one end of the comb, all day long. Nobody lets go. Nobody eats their lettuce. Their tummies rumble like little drums. “Excuse me,” says a shaggy pony passing by. “Not now!” they snap.',
  'On Friday, they hide the comb under seaweed so nobody else can take it. Then they forget which seaweed. There’s rather a lot of seaweed. They dig and dig all day, and find it just as it gets dark.',
  'On Saturday, it rains and rains. Two soggy, grumpy tortoises sit under one big leaf, holding one golden comb between them and glaring at each other. “Six days,” sighs Dimbleby. “Six whole days of this.”',
  'On Sunday, {name} comes walking down the beach, collecting shells in a bucket. “Hello! What are you two doing?” The brothers sit up very straight and proud. “Guarding our comb,” they say together.',
  '{name} looks at the comb. Then {name} looks at the brothers, and asks a very small question. “But what will you comb?” The brothers each lift a foot to their heads. Pat, pat. Not one single hair.',
  'Pettigrew snorts. Dimbleby tries very hard not to laugh, but out it comes, a creaky old honk of a laugh. “Six days,” he counts, wiping his eyes, “for a comb, and zero hairs!” They laugh till their shells wobble.',
  '“So who could use it?” asks {name}. Everyone turns to look at Tuffet the pony. All week long, while the brothers argued, the sea breeze has been tangling her mane into knottier and knottier knots.',
  'So they all work together. Dimbleby counts the strokes. Pettigrew hums a sea song. {name} holds the knots steady. Out come seaweed, a sock, a lost spoon and one grumpy little crab who says, “Finally.”',
  'Tuffet swishes her long, shiny mane in the wind and prances in a circle. “Thank you!” she says. Then she gives the brothers a present they really can use: a jar of the very best beeswax.',
  'That night, two little moons rise over Tidewhistle Sands. Rub, rub, shine. “Seven days, one comb, zero hairs and one happy pony,” whispers Dimbleby, slowly, sleepily. “Goodnight, {name}.” And the waves hush. Goodnight.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'On Tidewhistle Sands live two old tortoise brothers, Dimbleby and Pettigrew Pebbletop. Every night they polish their smooth, bald heads with beeswax until they gleam like two little moons. “Ninety-nine rubs,” counts Dimbleby, who counts absolutely everything, even yawns.',
  'On Monday morning, the brothers spot something golden glinting in the wet sand. It’s a comb with ten shiny teeth! “I saw it first!” says Pettigrew. “I saw it firster!” says Dimbleby, which isn’t even a word, but he says it very firmly.',
  '“Mine,” says Pettigrew, very slowly. “…Mine,” says Dimbleby, even more slowly. Tortoises do everything slowly, even arguing. By the time they have each said it twice, the sun has set, the crabs have gone home, and Monday is over.',
  'On Tuesday, they draw a long line in the sand between them. The comb lies exactly on the line, of course. Pettigrew names everything he loves, so he names the comb Lady Glimmerteeth. Now it feels twice as precious, and twice as hard to share.',
  'On Wednesday, Dimbleby counts the teeth. “Ten. That makes five each. Let’s snap it neatly in half.” “NO!” cries Pettigrew, hugging the comb to his shell. “You can’t snap Lady Glimmerteeth! She has feelings! Probably!”',
  'On Thursday, they each hold one end of the comb, all day long. Nobody lets go. Nobody eats their lettuce. Their tummies rumble like two little drums. “Excuse me,” says a shaggy pony, passing by with a very knotty mane. “Not now!” they snap.',
  'On Friday, they hide the comb under some seaweed so nobody else can take it. Then they forget which seaweed. There is rather a lot of seaweed on a beach. They dig and dig and dig all day, and find it just as the sky turns dark.',
  'On Saturday, it rains and rains. Two soggy, grumpy tortoises sit under one big leaf, holding one golden comb between them and glaring at each other with drippy noses. “Six days,” sighs Dimbleby. “Six whole days of this, and no lettuce.”',
  'On Sunday, {name} comes walking down the beach, collecting shells in a bucket. “Hello! What are you two doing under that leaf?” The brothers sit up very straight and very proud. “Guarding our comb,” they say together. “It’s extremely important.”',
  '{name} looks at the comb. Then {name} looks at the brothers, and asks one very small question. “But what will you comb?” The brothers each lift a slow foot to their heads. Pat, pat. Pat, pat. Not one single hair. Not even a wisp.',
  'Pettigrew snorts. Dimbleby tries very hard not to laugh, but out it comes, a creaky old honk of a laugh. “Six days,” he counts, wiping his eyes, “six days of arguing over a comb, and between us we have zero hairs!” They laugh till their shells wobble.',
  '“So who could use it?” asks {name}. Everyone turns to look at Tuffet the pony. All week long, while the brothers argued, the salty sea breeze has been tangling her mane into knottier and knottier knots, and nobody stopped to help.',
  'So they all work together. Dimbleby counts the strokes, all hundred of them. Pettigrew hums a sea song. {name} holds the knots steady. Out come seaweed, a sock, a lost spoon and one grumpy little crab who says, “Finally,” and scuttles off.',
  'Tuffet swishes her long, shiny mane in the wind and prances in a happy circle. “Thank you!” she says. “A comb is only treasure if someone can use it.” Then she gives the brothers a present they really can use: a jar of the very best beeswax.',
  'That night, two little moons rise over Tidewhistle Sands. Rub, rub, shine. “Seven days, one comb, zero hairs and one happy pony,” whispers Dimbleby, slowly, sleepily. “Goodnight, Pettigrew. Goodnight, {name}.” And the waves hush, hush, hush. Goodnight.',
];

export default {
  id: 'the-pebbletop-brothers-find-a-comb',
  title: 'The Pebbletop Brothers Find a Comb (Seven Days, Zero Hairs)',
  mood: 'bedtime',
  genre: 'fablesEnough',
  voice: 'counting-days',
  touches: ['counting-along', 'grumpy-heart'],
  source: { tale: 'The Two Bald Men and the Comb', origin: 'Phaedrus' },
  blurb:
    'Two very slow, very bald tortoise brothers spend a whole week arguing over a golden comb, until {name} asks the one question nobody thought of.',
  lesson: 'Don’t fight over something you can’t use; give it to someone who can.',
  artStyle:
    'Soft, salty watercolor with loose pencil lines and lots of white paper, in a seaside palette of sand, sea-glass green, pale blue and coral, with each day of the week painted as a small sky-coloured label in the corner. Two little moons hang low over the sea at night. Dimbleby Pebbletop is an old tortoise with a dark olive shell, a mossy patch on it shaped like the number 7, a smooth round head that gleams with a white shine spot, and a stubby frown; he often holds one foot up, counting. Pettigrew Pebbletop is a slightly smaller tortoise with a speckled honey-brown shell, one small barnacle on it, an equally shiny head and big dramatic eyebrows. The comb is gold with exactly ten teeth. Tuffet is a small, round, cream-coloured beach pony whose mane gets more tangled on every page of the week (add a strand of seaweed on Tuesday, a sock on Thursday, a spoon on Friday, a crab by Saturday) until it flows long and shiny after the combing. Gentle, funny and cozy, never mocking: the brothers are proud of their shiny heads.',
  scenes: [
    'Night on Tidewhistle Sands under two little moons: the brothers rubbing beeswax on each other’s gleaming heads, Dimbleby counting on one foot.',
    'Monday: both brothers pointing at a golden comb in the sand; Tuffet the pony far off with a slightly messy mane.',
    'Monday evening: the brothers mid-“Mine” with long, slow speech bubbles, the sun sinking behind them.',
    'Tuesday: a line drawn in the sand with the comb on it; Pettigrew tying a tiny name label on it; Tuffet passing with seaweed in her mane.',
    'Wednesday: Dimbleby counting the ten teeth; Pettigrew hugging the comb dramatically.',
    'Thursday: the brothers each gripping one end, uneaten lettuce beside them; Tuffet, now with a sock in her mane, being shooed away.',
    'Friday: dozens of seaweed piles, the brothers digging frantically at dusk.',
    'Saturday: rain; two soggy tortoises under one big leaf, glaring, holding the comb; Tuffet’s mane now hiding a small crab.',
    'Sunday: {name} walking down the beach with a shell bucket, waving at the two very serious tortoises.',
    '{name} asking the question; both brothers patting their smooth shiny heads, eyes wide.',
    'The brothers laughing so hard they wobble on their shells, the comb flung in the air.',
    'Everyone turning to look at Tuffet, whose mane is a huge tangle with seaweed, a sock, a spoon and a crab peeking out.',
    'Teamwork: Dimbleby counting, Pettigrew humming, {name} holding the knots as a crab stomps off muttering.',
    'Tuffet swishing a long shiny mane in the wind, handing the brothers a jar of beeswax.',
    'Night again under two little moons: the brothers polishing their heads with the new beeswax, sleepy and smiling, waves softly rolling in.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'Who should count the rubs tonight, {name}: Dimbleby or Pettigrew?',
      options: [
        {
          icon: '🔢',
          label: 'Dimbleby',
          line: 'Dimbleby counts every rub, all ninety-nine. Shine!',
        },
        {
          icon: '🌀',
          label: 'Pettigrew',
          line: 'Pettigrew counts to six, gets muddled and starts again. Shine!',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'How should {name} help comb Tuffet’s mane: slow and gentle, or with a combing rhyme?',
      options: [
        {
          icon: '🤲',
          label: 'Slow and gentle',
          line: '{name} combs slowly and gently, one knot at a time.',
        },
        {
          icon: '🎶',
          label: 'A combing rhyme',
          line: '{name} says a combing rhyme: “Tug, tug, untangle!”',
        },
      ],
    },
  ],
} satisfies StarterStory;
