import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Let’s swap!',
  'Big {name}. Little Leela.',
  'Blue cup! No, red cup!',
  'Carry me! Oof!',
  'Triangles! No, squares!',
  'Little ones go first.',
  'Nobody listens to me!',
  'Big is hard. Little too.',
  'Up! Down! Stuck.',
  'Scoot, scoot. Balance!',
  'The middle is best.',
  'Both first! Squish!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}’s cousin Leela is eight. When they play, Leela is always the big one. “Let’s swap!” says {name}. “I’ll be the big one today!”',
  'Leela writes a list of rules for the big kid. You take care of the little one. And you let the little one go first. Now {name} is in charge!',
  'Leela pretends to be little. “Me want the blue cup!” she says. So {name} gets it. “No! The RED cup!”',
  '“Carry me!” says Leela. {name} tries to pick her up. Oof! Leela is too big! They fall down onto the beanbag.',
  '“Me want triangles!” says Leela. So {name} cuts her sandwich into triangles. “No! Squares!” {name} sighs. This is hard work!',
  'They go to the park. Little ones go first on the slide. So {name} has to wait. That’s hard too!',
  'But Leela isn’t having fun either. Little ones can’t reach the monkey bars. And nobody listens to them! “It’s hard to be little,” says Leela.',
  '“It’s hard to be big too,” says {name}. “Everyone needs you all the time. It makes me tired.” Now they both know how it feels.',
  'They get on the seesaw. Leela is heavy, so she goes down. Bump! {name} is stuck up high!',
  '“Move to the middle!” says {name}. They both scoot in, very slowly. Wobble, wobble… now it stays flat!',
  '“We don’t have to be big or little,” says {name}. “We can both be in the middle!” Leela puts that on her list.',
  'Then it’s time to eat. They both want to go first! They both run to the door. Squish! They get stuck!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Cousin Leela is eight, and she is always the big one. She has a list for everything. “Let’s swap,” says {name}. “Just for today!”',
  'Leela writes a new list called BIG KID RULES. One: be in charge. Two: little ones go first. Three: stay calm. {name} is the big one now!',
  'Little Leela sits at the table. “Me want the blue cup!” {name} pours juice in the blue cup. “No! The RED cup!”',
  '“Carry me!” says little Leela, holding up her arms. {name} tries very hard. Oof! They both tip over onto the beanbag.',
  'At lunch, Leela wants her sandwich cut in triangles. Then squares. Then a dinosaur. {name} sighs a big sigh, just like Leela always does.',
  'At the park, rule two: little ones go first. {name} always goes first on the slide! But today {name} has to wait. That’s hard.',
  'Then Leela tries the monkey bars, but they’re too high. Grown-ups pat her head and talk over her. “Being little is hard,” says Leela.',
  '“Being big is hard too,” says {name}. “I feel tired when everybody needs me.” Leela nods. “I feel small when nobody listens.”',
  'They climb on the seesaw. Leela is heavier, so her end goes bump, down. {name} is stuck up high, legs dangling!',
  '“Scoot in,” says {name}. They both shuffle slowly towards the middle. Wobble, wobble… and the seesaw balances!',
  '“Not too big and not too little,” says {name}. “The middle is the best.” Leela adds a new rule to her list: SOMETIMES, BE IN THE MIDDLE.',
  'At teatime they swap back. But they both race to go first through the door. Squish! Stuck! Even Auntie Bel laughs.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Cousin Leela is eight, and she is always the big one. She has a list for everything, even a list of her lists. “Let’s swap,” says {name}. “You be little, I’ll be big. Just for today!”',
  'Leela writes a new list called BIG KID RULES in her best handwriting. One: be in charge. Two: little ones go first. Three: stay calm. Then she hands it over. {name} is the big one now!',
  'Little Leela plonks down at the kitchen table. “Me want the blue cup!” So {name} carefully pours juice into the blue cup. “No!” wails Leela. “The RED cup!”',
  '“Carry me!” says little Leela, holding up her arms like a baby bird. {name} takes a deep breath and tries very, very hard. Oof! They both tip over onto the beanbag.',
  'At lunch, Leela wants her sandwich cut into triangles. No, squares. No, the shape of a dinosaur. {name} puts both hands on both hips and sighs a big sigh, just like Leela always does.',
  'At the park it’s rule two: little ones go first. {name} always, always goes first on the slide! But today {name} must stand back and wait. It’s much harder than it looks.',
  'Then Leela tries the monkey bars, but today she’s “too little,” so she isn’t allowed. Grown-ups pat her head and talk over her. “Being little is hard,” says Leela quietly.',
  '“Being big is hard too,” says {name}. “I feel tired when everybody needs me at once.” Leela nods slowly. “And I feel small when nobody listens to me.”',
  'They climb on the seesaw. Leela is bigger and heavier, so her end goes bump, right down to the ground. {name} is stuck way up high, with legs dangling!',
  '“Scoot in,” says {name}. “Slowly.” They both shuffle along the seesaw towards the middle, a little bit at a time. Wobble, wobble… and the seesaw balances, level as a table!',
  '“Not too big and not too little,” says {name}. “The middle is the best.” Leela gets out her list and adds a brand-new rule at the bottom: FOUR. SOMETIMES, BE IN THE MIDDLE.',
  'At teatime they swap back. But when Auntie Bel calls them in, they both race to go first through the kitchen door. Squish! Stuck! Even Auntie Bel has to laugh.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Cousin Leela is eight, and she is always the big one. She has a list for everything, even a list of all her lists. “Let’s swap,” says {name}. “You be the little one, I’ll be the big one. Just for today!”',
  'Leela writes a new list called BIG KID RULES in her very best handwriting. One: be in charge. Two: little ones go first. Three: stay calm. Then she hands it over. {name} is the big one now!',
  'Little Leela plonks down at the kitchen table and bangs her spoon. “Me want the blue cup!” So {name} carefully pours apple juice into the blue cup. “No!” wails Leela. “The RED cup!”',
  '“Carry me!” says little Leela, holding up her arms like a baby bird. {name} takes a deep breath, bends both knees and tries very, very hard. Oof! They both tip over onto the beanbag.',
  'At lunch, Leela wants her sandwich cut into triangles. No, squares. No, the shape of a dinosaur, a nice one. {name} puts both hands on both hips and sighs a huge sigh, exactly like Leela always does.',
  'At the park it’s rule two: little ones go first. {name} always, always goes first on the big slide! But today {name} must stand back and wait, and wait. It’s much harder than it looks.',
  'Then Leela tries the monkey bars, but today she’s “too little,” so she isn’t allowed. Grown-ups pat her head and talk over the top of her. “Being little is hard,” says Leela quietly.',
  '“Being big is hard too,” says {name}. “I feel tired when everybody needs me at once.” Leela nods slowly. “And I feel small when nobody listens to me. I never knew that.”',
  'They climb on the seesaw together. Leela is bigger and heavier, so her end goes bump, right down to the ground. {name} is stuck way up high in the air, with both legs dangling!',
  '“Scoot in,” says {name}. “Slowly.” They both shuffle along the seesaw towards the middle, a tiny bit at a time. Wobble, wobble, wobble… and the seesaw balances, level as a table!',
  '“Not too big and not too little,” says {name}. “I think the middle is the best place.” Leela gets out her list and adds a brand-new rule at the bottom: FOUR. SOMETIMES, BE IN THE MIDDLE.',
  'At teatime they swap back again. But when Auntie Bel calls them in, they both race to go first through the kitchen door at exactly the same time. Squish! Stuck! Even Auntie Bel has to laugh.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Cousin Leela is eight, and she is always, always the big one. She has a list for everything, even a list of all her lists, kept in a folder with a sticker on it. “Let’s swap,” says {name}. “You be little, I’ll be big. Just for today!”',
  'Leela writes a new list called BIG KID RULES in her very best joined-up handwriting. One: be in charge. Two: little ones go first. Three: stay calm, no matter what. Then she hands it over. {name} is the big one now!',
  'Little Leela plonks down at the kitchen table and bangs her spoon like a drum. “Me want the blue cup!” So {name} carefully pours apple juice into the blue cup, right to the line. “No!” wails Leela. “The RED cup!”',
  '“Carry me!” says little Leela, holding up her arms like a baby bird waiting for a worm. {name} takes a deep breath, bends both knees and tries very, very hard. Oof! They both tip over onto the squashy beanbag.',
  'At lunch, Leela wants her sandwich cut into triangles. No, squares. No, the shape of a dinosaur, a friendly one with a long neck. {name} puts both hands on both hips and sighs a huge sigh, exactly like Leela always does.',
  'At the park it’s rule two: little ones go first. {name} always, always, always goes first on the big twisty slide! But today {name} must stand back and wait, and wait, and wait. It’s much harder than it looks.',
  'Then Leela tries the monkey bars, but today she’s “too little,” so she isn’t allowed. Grown-ups pat her on the head and talk over the top of her like she isn’t there. “Being little is hard,” says Leela, very quietly.',
  '“Being big is hard too,” says {name}. “I feel tired when everybody needs me at once.” Leela nods slowly, thinking. “And I feel small when nobody listens to me. I honestly never knew that. It isn’t on any of my lists.”',
  'They climb on the seesaw together. Leela is bigger and heavier, so her end goes bump, right down to the ground. {name} is stuck way up high in the air, holding on tight, with both legs dangling like noodles!',
  '“Scoot in,” says {name}. “Slowly, together.” They both shuffle along the seesaw towards the middle, a tiny bit at a time, watching each other. Wobble, wobble, wobble… and the seesaw balances, as level as a table!',
  '“Not too big and not too little,” says {name}. “I think the middle is the very best place.” Leela gets out her list and a pencil, and adds a brand-new rule at the bottom: FOUR. SOMETIMES, BE IN THE MIDDLE.',
  'At teatime they swap back again. But when Auntie Bel calls them in for fish fingers, they both race to go first through the kitchen door at exactly the same moment. Squish! Stuck! Even Auntie Bel has to laugh.',
];

export default {
  id: 'big-sister-swap',
  title: 'The Big Sister Swap',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'family-talk',
  touches: ['big-little-moments', 'feelings-strategy'],
  blurb:
    'For one day, {name} and cousin Leela swap: {name} is the big one in charge, and Leela, who has a list for everything, is the little one who wants the red cup, no, the blue cup! Being big turns out to be hard. So does being little.',
  lesson: 'Saying “I feel… when…” helps us understand each other, whether we are big or little.',
  artStyle:
    'Warm, characterful picture-book art in loose watercolor with confident brush-pen outlines and lots of white space, like a sketchbook: a sunny kitchen with a blue cup and a red cup, a squashy mustard beanbag, a sandwich cut into a long-necked dinosaur, and a park with a big twisty slide, monkey bars and a long red seesaw. Leela is eight, tall and gangly with two neat plaits, glasses and a pencil behind her ear, always holding a clipboard list; as the “little one” she sits on the floor, bangs a spoon and holds up her arms to be carried. Auntie Bel is round and cheerful in an apron. Handwritten lists appear on many pages as part of the picture. Sunny yellows, tomato red, sky blue; tender and funny.',
  scenes: [
    'Leela with her clipboard and lists; the child suggesting a swap.',
    'Leela handing over a list titled BIG KID RULES; the child standing tall as the big one.',
    'Leela banging a spoon at the table, pointing at the red cup, not the blue one.',
    'The child trying to carry Leela; both tipping onto a mustard beanbag.',
    'A sandwich cut into triangles, squares and a dinosaur; the child sighing, hands on hips.',
    'The child waiting at the bottom of the slide while Leela goes first.',
    'Leela too “little” for the monkey bars; grown-ups talking over her head.',
    'The two cousins sitting on a bench, talking about feelings.',
    'The seesaw stuck: Leela down on the ground, the child up high, legs dangling.',
    'Both cousins scooting to the middle; the seesaw perfectly level.',
    'Leela writing FOUR. SOMETIMES, BE IN THE MIDDLE on her list.',
    'Both cousins stuck side by side in the kitchen doorway; Auntie Bel laughing.',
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
      ask: 'What should {name} wear to look like the big one: Leela’s big cardigan, or her pencil behind one ear?',
      options: [
        {
          icon: '🧥',
          label: 'The big cardigan',
          line: '{name} puts on Leela’s big cardigan. The sleeves flop.',
        },
        {
          icon: '✏️',
          label: 'A pencil on one ear',
          line: '{name} tucks a pencil behind one ear. Very grown-up.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} and Leela show they understand each other: a pinky promise, or a big swap-back hug?',
      options: [
        {
          icon: '🤙',
          label: 'A pinky promise',
          line: '{name} and Leela make a pinky promise to listen more.',
        },
        {
          icon: '🤗',
          label: 'A big hug',
          line: '{name} and Leela have a big, squeezy hug.',
        },
      ],
    },
  ],
} satisfies StarterStory;
