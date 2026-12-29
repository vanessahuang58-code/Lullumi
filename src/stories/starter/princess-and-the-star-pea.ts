import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A castle on the moon!',
  'Knock, knock! A wet princess!',
  'One tiny pea.',
  'Mattresses! Up, up, up!',
  'Quilts! So tall!',
  'Goodnight, Wren!',
  'Lumpy! Toss and turn.',
  '“So lumpy!” Yawn.',
  '“A pea!” says {name}.',
  'Friends! Let’s play!',
  'The pea in a box. Shine!',
  'One soft bed. Zzz.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'There is a castle on the moon. Queen Mira lives there with her son, Prince Orrin. {name} and Lumi live there too, and they help the queen.',
  'One night, there is a big storm. Knock, knock! A girl is at the gate. She’s all wet. “I am Princess Wren. I got lost in the storm.”',
  'Is she a real princess? The queen has a plan to find out. She puts one tiny pea on the bed. “A real princess will feel it!”',
  '{name} and Lumi put a mattress on top of the pea. Then they put on another one, and another. Now there are twenty!',
  'Then they put twenty fluffy blankets on top! The bed is so tall that Wren needs a ladder to climb up.',
  'Wren snuggles in at the very top. “Goodnight!” Everyone tiptoes off to bed.',
  'But Wren can’t sleep. Something in the bed is lumpy! She rolls this way and that way, all night long.',
  'In the morning Wren yawns. “Thank you for the bed. But something hard was under me all night!”',
  'The queen claps. “You felt the pea! You are a real princess!” {name} and Lumi pull out the pea. It glows! It’s a star pea!',
  'Prince Orrin and Wren play in the moon gardens all day. Now they are best friends!',
  'The star pea goes on a soft pillow in the castle museum. Now everyone can see it!',
  'That night, Wren sleeps on one soft mattress with no pea. She sleeps all night long. Goodnight!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'High on the moon stands Moonbeam Castle, all silver towers and twinkly flags. {name} and Lumi live there as helpers for kind Queen Mira and her son, Prince Orrin.',
  'One stormy night, shooting stars rattle the windows. Knock, knock! At the gate stands a girl, dripping wet. “I’m Princess Wren. My star boat got lost in the storm.”',
  'Queen Mira smiles and whispers to {name} and Lumi, “Let’s see if she is a real princess.” She puts one tiny green pea on the guest bed.',
  'Then {name} and Lumi pile mattresses on top of the pea. One, two, three, four… all the way to twenty mattresses!',
  'Then they add twenty fluffy feather quilts on top of those. The bed is so tall it nearly touches the ceiling. Wren climbs up on a ladder.',
  '“Goodnight, everyone!” calls Wren from the very top. She snuggles in, and everyone tiptoes off to bed.',
  'But Wren tosses and turns all night long. Something is lumpy! She counts stars. She counts sheep. She counts moonbeams. She still can’t sleep.',
  'In the morning Wren comes down the ladder, yawning. “Thank you for the bed,” she says politely. “But something hard was under me all night!”',
  'Queen Mira claps her hands. “Only a real princess could feel one tiny pea through all that!” {name} and Lumi dig out the pea. It glows. It’s a star pea!',
  'Prince Orrin says sorry for the lumpy night, and Wren laughs. They play in the moon gardens all day, and by sunset they are best friends.',
  'The tiny glowing pea goes into the castle museum on a velvet pillow, with a sign that says: THE STAR PEA. PLEASE DON’T EAT.',
  'That night, Wren sleeps on just one soft mattress, and she sleeps all night long. So does {name}. Goodnight, Moonbeam Castle.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'High on the moon stands Moonbeam Castle, all silver towers and twinkly flags. {name} and Lumi live there as helpers for kind Queen Mira and her son, Prince Orrin, who has always wished for a friend his own age.',
  'One stormy night, shooting stars rattle the windows and thunder rumbles. Knock, knock, knock! At the gate stands a girl, dripping wet from her crown to her shoes. “I’m Princess Wren. My star boat got lost in the storm.”',
  'Queen Mira smiles a little secret smile and whispers to {name} and Lumi, “Let’s find out if she is a real princess.” Then she puts one tiny green pea on the guest bed.',
  'Then {name} and Lumi pile mattresses on top of the pea. A blue one, a pink one, a striped one, a spotty one… one, two, three, four, all the way to twenty mattresses!',
  'Then they add twenty fluffy feather quilts on top of those. The bed is so tall that it nearly touches the ceiling, and Wren has to climb up on a ladder, very carefully.',
  '“Goodnight, everyone!” calls Wren from the very, very top. She snuggles in under the quilts, and everyone else tiptoes off to bed.',
  'But Wren tosses and turns all night long. Something is lumpy! She counts stars. She counts sheep. She counts moonbeams. She even counts the counting. She still can’t sleep a wink.',
  'In the morning Wren climbs down the ladder, yawning a giant yawn. “Thank you so much for the bed,” she says politely. “But something hard was under me all night long!”',
  'Queen Mira claps her hands. “Only a real princess could feel one tiny pea through all of that!” {name} and Lumi dig all the way down to find the pea. It glows. It’s a star pea!',
  'Prince Orrin says sorry for the lumpy night, and Wren laughs and says it was worth it. They play in the moon gardens all day long, and by sunset they are best friends.',
  'The tiny glowing pea goes into the castle museum on a red velvet pillow, with a sign that says: THE STAR PEA. VERY FAMOUS. PLEASE DON’T EAT.',
  'That night, Wren sleeps on just one soft mattress, and she sleeps all night long without waking once. So does {name}. Goodnight, Moonbeam Castle.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'High on the moon stands Moonbeam Castle, all silver towers and twinkly flags. {name} and Lumi live there as helpers for kind Queen Mira and her son, Prince Orrin, who has always wished for a friend his own age to play with.',
  'One stormy night, shooting stars rattle the windows and thunder rumbles across the sky. Knock, knock, knock! At the gate stands a girl, dripping wet from her crown to her shoes. “I’m Princess Wren. My star boat got lost in the storm.”',
  'Queen Mira smiles a little secret smile and whispers to {name} and Lumi, “Let’s find out if she is a real princess.” Then she goes to the guest room and puts one tiny green pea on the bed.',
  'Then {name} and Lumi pile mattresses on top of the pea. A blue one, a pink one, a striped one, a spotty one, a squashy one… one, two, three, four, all the way to twenty mattresses!',
  'Then they add twenty fluffy feather quilts on top of those. The bed is so tall that it nearly touches the ceiling, and Wren has to climb up on a ladder, very, very carefully.',
  '“Goodnight, everyone!” calls Wren from the very, very top. She snuggles in under the quilts, and everyone else tiptoes off to bed, trying not to giggle.',
  'But Wren tosses and turns all night long. Something is lumpy! She counts stars. She counts sheep. She counts moonbeams. She even counts the counting. She still can’t sleep a single wink.',
  'In the morning Wren climbs down the ladder, yawning a giant yawn. “Thank you so much for the bed,” she says politely. “But something hard was under me all night long, and I’m achy all over!”',
  'Queen Mira claps her hands. “Only a real princess could feel one tiny pea through all of that!” {name} and Lumi dig all the way down to find the pea. It glows softly. It’s a star pea!',
  'Prince Orrin says sorry for the lumpy night, and Wren laughs and says it was worth it to find new friends. They play in the moon gardens all day long, and by sunset they are best friends.',
  'The tiny glowing pea goes into the castle museum on a red velvet pillow, with a sign that says: THE STAR PEA. VERY FAMOUS. PLEASE DON’T EAT. People come from all over the moon to see it.',
  'That night, Wren sleeps on just one soft mattress, and she sleeps all night long without waking up once. So does {name}. Goodnight, Moonbeam Castle.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'High on the moon stands Moonbeam Castle, all silver towers and twinkly flags. {name} and Lumi live there as helpers for kind Queen Mira and her son, Prince Orrin, who has always wished for a friend his own age to explore the moon with.',
  'One stormy night, shooting stars rattle the windows and thunder rumbles across the sky. Knock, knock, knock! At the gate stands a girl, dripping wet from her crown to her shoes. “I’m Princess Wren,” she says, shivering. “My star boat got lost in the storm.”',
  'Queen Mira smiles a little secret smile and whispers to {name} and Lumi, “Let’s find out if she is a real princess, with a real princess’s gentle heart.” Then she goes to the guest room and puts one tiny green pea on the bed.',
  'Then {name} and Lumi pile mattresses on top of the pea. A blue one, a pink one, a striped one, a spotty one, a squashy one, a crinkly one… one, two, three, four, all the way to twenty mattresses!',
  'Then they add twenty fluffy feather quilts on top of those. The bed is so tall that it nearly touches the ceiling, and Wren has to climb up on a ladder, very, very carefully, one rung at a time.',
  '“Goodnight, everyone!” calls Wren from the very, very top. She snuggles in under the quilts, and everyone else tiptoes off to bed, trying very hard not to giggle.',
  'But Wren tosses and turns all night long. Something is lumpy! She counts stars. She counts sheep. She counts moonbeams. She even counts the counting. She still can’t sleep a single wink.',
  'In the morning Wren climbs down the ladder, yawning a giant yawn. “Thank you so much for the bed,” she says politely, because she is always polite. “But something hard was under me all night long, and I’m achy all over!”',
  'Queen Mira claps her hands in delight. “Only a real princess could feel one tiny pea through all of that!” {name} and Lumi dig all the way down to the bottom to find the pea. It glows softly. It’s a star pea!',
  'Prince Orrin says sorry for the lumpy night, and Wren laughs and says it was worth it to find new friends. They play hide-and-seek in the moon gardens all day long, and by sunset they are the very best of friends.',
  'The tiny glowing pea goes into the castle museum on a red velvet pillow, with a sign that says: THE STAR PEA. VERY FAMOUS. PLEASE DON’T EAT. People come from all over the moon to see it, and some say it is still there today.',
  'That night, Wren sleeps on just one soft mattress, and she sleeps all night long without waking up once. So does {name}. Goodnight, Princess Wren. Goodnight, Moonbeam Castle.',
];

export default {
  id: 'princess-and-the-star-pea',
  title: 'The Princess and the Star Pea',
  mood: 'bedtime',
  genre: 'fairytales',
  source: { tale: 'The Princess and the Pea', origin: 'Hans Christian Andersen, Denmark, 1835' },
  blurb:
    'A soggy princess knocks at the moon castle on a stormy night. {name} and Lumi help pile twenty mattresses and twenty quilts on one tiny pea. Will she feel it?',
  lesson: 'Be kind to visitors who need help, and stay polite and honest, even when you’re tired.',
  artStyle:
    'Soft painterly storybook art with a gentle galaxy glow: a silver moon castle with twinkly flags under an indigo sky, a stormy night of shooting stars, a dripping-wet princess at the gate, an impossibly tall stack of colorful patterned mattresses and feather quilts reaching the ceiling with a ladder, a tiny glowing star pea, a castle museum with a velvet pillow, cozy and funny, calm colors. Lumi is a small orange fox with a softly glowing tail.',
  scenes: [
    'Moonbeam Castle on the moon; the child and Lumi with Queen Mira and Prince Orrin.',
    'Princess Wren at the gate on a stormy night, dripping wet.',
    'Queen Mira placing a tiny pea on the bed, finger to her lips.',
    'The child and Lumi piling colorful mattresses higher and higher.',
    'A towering bed of quilts touching the ceiling; Wren climbing a ladder.',
    'Wren waving goodnight from the very top; everyone tiptoeing out.',
    'Wren tossing and turning, counting stars and sheep.',
    'Wren yawning at the bottom of the ladder in the morning.',
    'The child and Lumi holding up a tiny glowing star pea; the queen clapping.',
    'Wren and Prince Orrin playing in the moon gardens.',
    'The star pea on a velvet pillow in the castle museum with a funny sign.',
    'Wren asleep on one soft mattress; the castle under the stars.',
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
      ask: 'What should {name} bring for soggy Princess Wren: a warm towel, or a mug of hot cocoa?',
      options: [
        {
          icon: '🧺',
          label: 'Warm towel',
          line: '{name} wraps Wren in a warm, fluffy towel. “Thank you!” she says. But the queen is thinking…',
        },
        {
          icon: '☕',
          label: 'Hot cocoa',
          line: '{name} brings Wren a mug of hot cocoa. “Thank you!” she says. But the queen is thinking…',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} help achy Wren feel better: a gentle shoulder rub, or a rest in the garden hammock?',
      options: [
        {
          icon: '💆',
          label: 'Shoulder rub',
          line: '{name} gives Wren a gentle shoulder rub. Just then, the queen comes in smiling.',
        },
        {
          icon: '🌙',
          label: 'Hammock rest',
          line: '{name} sets up the garden hammock for Wren. Just then, the queen comes in smiling.',
        },
      ],
    },
  ],
} satisfies StarterStory;
