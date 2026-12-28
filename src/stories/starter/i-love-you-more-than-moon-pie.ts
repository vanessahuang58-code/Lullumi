import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Bedtime at Nana’s!',
  '“As big as a whale!”',
  '“As tall as a giraffe!”',
  '“As many as sprinkles!”',
  '“To the moon!”',
  '“To every star!”',
  'Hmm… tick, tock.',
  '“As long as forever!”',
  'Nana flops. “You win!”',
  'Big smile. Big yawn.',
  'Shh. {name} sleeps.',
  '“And one more.”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is sleeping at Nana’s house. “I love you as much as my moonberry pie,” says Nana. Nana loves pie a lot!',
  '“I love you as big as a whale!” says {name}. It’s a game! Who can say the biggest love?',
  '“I love you as tall as a giraffe!” says {name}. “I love you as tall as a giraffe on a ladder!” says Nana.',
  '“I love you as many as all the sprinkles on your pie!” says {name}. Wow! That’s a lot!',
  '“I love you all the way to the moon!” says {name}. “I love you to the moon and back!” says Nana.',
  '“I love you to all the stars!” says Nana. “And one more star that I made up. Its name is Doris.”',
  'What is bigger than all the stars? {name} thinks very hard. The clock goes tick, tock. That’s it!',
  '“I love you forever,” says {name}. “That means it never, ever stops.”',
  'Nana falls back on the pillow. “Forever? Nothing is bigger than that! You win!”',
  '{name} smiles. Then {name} yawns a big yawn.',
  'Tick, tock. Soon {name} is fast asleep.',
  'Nana gives {name} a kiss and whispers, “I love you forever, and a little bit more.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s a sleepover at Nana’s. Nana tucks {name} in. “I love you as much as my moonberry pie,” she says. “Even the burnt edge.”',
  '“Well, I love you as big as a whale!” says {name}, arms wide. “Hmph,” says Nana. “As big as a whale wearing a whale costume.”',
  '“I love you as tall as a giraffe!” says {name}. Nana stands up on tiptoe. “As tall as a giraffe on a ladder.”',
  '“As many as the sprinkles on your moonberry pie!” Nana gasps. She puts sprinkles on everything, even soup. That’s a lot of sprinkles.',
  '“I love you all the way to the moon!” says {name}. “To the moon,” says Nana, “and round it twice, and back for pie.”',
  'Nana is very good at games, and she does not like to lose. “I love you to every star in the sky! Plus one I made up, called Doris.”',
  '{name} thinks very hard. Bigger than every star? On the wall, Nana’s old clock goes tick, tock, tick, tock. That gives {name} an idea.',
  '“Nana,” says {name}, very slowly. “I love you as long as forever.”',
  'Nana opens her mouth. Then she closes it. “Forever and one day?” “Forever doesn’t end, Nana.” Nana flops back. “Beaten!”',
  '{name} smiles a winner’s smile. Then the smile turns into a yawn, a big, slow, sleepy one.',
  'Tick, tock. Soon {name} is fast asleep, breathing slow and soft, one hand under the pillow.',
  'Nana kisses {name}’s forehead and whispers one more, very quietly, so it doesn’t count: “Forever, and a little bit more.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s a sleepover at Nana’s, and the room still smells of baking. Nana tucks {name} in tight. “I love you as much as my moonberry pie,” she says. “Even the burnt edge.”',
  '“Well, I love you as big as a whale!” says {name}, throwing both arms wide. Nana narrows her eyes. “Hmph. I love you as big as a whale wearing a whale costume.”',
  '“I love you as tall as a giraffe!” says {name}. Nana stands up on the rug, on her very tippiest tiptoes. “I love you as tall as a giraffe standing on a ladder.”',
  '“I love you as many as the sprinkles on your moonberry pie!” Nana gasps. Nana puts sprinkles on everything. Pie, toast, even soup. That is a LOT of sprinkles.',
  '“I love you all the way to the moon!” says {name}. “Pfft,” says Nana. “I love you to the moon, round it twice, and back again in time for pie.”',
  'Now, Nana is very good at games, and she does not like to lose, not even to {name}. “I love you to every star in the sky!” she says. “Plus one I made up, called Doris.”',
  '{name} thinks very hard. What is bigger than every star, and Doris? On the wall, Nana’s old clock goes tick, tock, tick, tock, and it never stops. That gives {name} an idea.',
  '{name} sits up, very slowly, and looks Nana right in the eye. “Nana,” says {name}. “I love you as long as forever.”',
  'Nana opens her mouth. Then she closes it. “Forever and one day?” she tries. “Forever doesn’t end, Nana.” Nana flops back on the pillow with a big sigh. “Beaten! Beaten fair and square!”',
  '{name} smiles a proud, winner’s smile. Then the smile stretches and stretches and turns into a yawn, a big, slow, sleepy one that goes all the way down to the toes.',
  'Tick, tock. Tick, tock. Soon {name} is fast asleep, breathing slow and soft, with one hand tucked under the pillow and one foot poking out of the blanket.',
  'Nana tucks the foot back in, kisses {name}’s forehead, and whispers one more, very quietly, so it doesn’t count: “Forever, and a little bit more. With sprinkles.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s a sleepover at Nana’s, and the little room still smells of baking. Nana tucks {name} in, tight as a parcel. “I love you as much as my moonberry pie,” she says. “Even the burnt edge.”',
  '“Well, I love you as big as a whale!” says {name}, throwing both arms out wide and knocking a pillow off the bed. Nana narrows her eyes. “Hmph. I love you as big as a whale wearing a whale costume.”',
  '“I love you as tall as a giraffe!” says {name}. Nana stands up on the rug, on her very tippiest tiptoes, wobbling. “I love you as tall as a giraffe standing on a ladder. Wearing a tall hat.”',
  '“I love you as many as the sprinkles on your moonberry pie!” Nana gasps. Nana puts sprinkles on everything: pie, toast, porridge, and once, even soup. That is a LOT of sprinkles.',
  '“I love you all the way to the moon!” says {name}. “Pfft,” says Nana, fluffing her hair. “I love you to the moon, round it twice, and back again in time for pie.”',
  'Now, Nana is very good at games, and she does not like to lose, not even at bedtime, not even to {name}. “I love you to every star in the sky!” she says. “Plus one I made up, called Doris.”',
  '{name} thinks very, very hard. What is bigger than every star, and Doris too? On the wall, Nana’s old clock goes tick, tock, tick, tock, the way it always has and always will. That gives {name} an idea.',
  '{name} sits up, very slowly, and looks Nana right in the eye, the way you do when you have a winning card. “Nana,” says {name}. “I love you as long as forever.”',
  'Nana opens her mouth. Then she closes it again. “Forever and one day?” she tries. “Forever doesn’t end, Nana.” Nana flops back on the pillow with a giant sigh. “Beaten! Beaten fair and square!”',
  '{name} smiles a proud, winner’s smile. Then the smile stretches, and stretches, and turns into a yawn, a big, slow, sleepy one that goes all the way down to the toes and back.',
  'Tick, tock. Tick, tock. Soon {name} is fast asleep, breathing slow and soft, with one hand tucked under the pillow and one foot poking out from under the blanket, as always.',
  'Nana tucks the foot back in, kisses {name}’s forehead, and whispers one more, very quietly, so it doesn’t count as cheating: “I love you forever, and a little bit more. With sprinkles.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s a sleepover at Nana’s, and the little spare room still smells of baking. Nana tucks {name} in, tight as a parcel, and sits on the edge of the bed. “I love you as much as my moonberry pie,” she says. “Even the burnt edge.”',
  '“Well, I love you as big as a whale!” says {name}, throwing both arms out wide and knocking a pillow clean off the bed. Nana narrows her eyes. “Hmph. Is that so? I love you as big as a whale wearing a whale costume.”',
  '“I love you as tall as a giraffe!” says {name}. Nana stands up on the rug, on her very tippiest tiptoes, wobbling like a jelly. “I love you as tall as a giraffe standing on a ladder. Wearing a very tall hat.”',
  '“I love you as many as the sprinkles on your moonberry pie!” Nana gasps and clutches her cardigan. Nana puts sprinkles on everything: pie, toast, porridge, and once, by accident, soup. That is a LOT of sprinkles.',
  '“I love you all the way to the moon!” says {name}. “Pfft,” says Nana, fluffing her silver hair. “I love you to the moon, round it twice, and back again in time for pie. Warm pie. With cream.”',
  'Now, Nana is very good at games, and she does not like to lose, not at cards, not at bedtime, not even to {name}. “I love you to every star in the whole sky!” she says. “Plus one I made up, called Doris.”',
  '{name} thinks very, very hard. What is bigger than every star in the sky, and Doris too? On the wall, Nana’s old clock goes tick, tock, tick, tock, the way it always has and the way it always will. That gives {name} an idea.',
  '{name} sits up, very slowly, and looks Nana right in the eye, the way you do when you are holding the winning card and everybody knows it. “Nana,” says {name}. “I love you as long as forever.”',
  'Nana opens her mouth. Then she closes it again. “Forever and one day?” she tries. “Forever doesn’t end, Nana. That’s the whole point.” Nana flops back across the bed with a giant, dramatic sigh. “Beaten! Beaten fair and square!”',
  '{name} smiles a proud, winner’s smile. Then the smile stretches, and stretches, and slowly turns into a yawn, a big, slow, sleepy one that goes all the way down to the toes and all the way back up again.',
  'Tick, tock. Tick, tock. Soon {name} is fast asleep, breathing slow and soft, with one hand tucked under the pillow and one foot poking out from under the blanket, the way it always does at Nana’s house.',
  'Nana tucks the foot back in, kisses {name}’s forehead, and whispers one more, very quietly, so that it doesn’t count as cheating: “I love you forever, and a little bit more. With sprinkles.” Then she turns out the light.',
];

export default {
  id: 'i-love-you-more-than-moon-pie',
  title: 'I Love You More Than Moonberry Pie',
  mood: 'bedtime',
  genre: 'sleepy',
  voice: 'family-talk',
  touches: ['love-game'],
  blurb:
    'At a sleepover, {name} and Nana play the bedtime game of who loves who more: as big as a whale, as tall as a giraffe, as many as the sprinkles on Nana’s moonberry pie. But Nana really hates to lose, and {name} has one last, unbeatable idea.',
  lesson: 'Love can’t be measured: it just keeps going, forever.',
  artStyle:
    'Loose, warm ink-line drawings with splashy watercolor in cozy berry, honey and cream colors, full of movement and comic expressions, like a much-loved modern family picture book. A small spare bedroom at Nana’s house: a patchwork quilt, a round rag rug, an old wooden wall clock with a brass pendulum, a slice of purple moonberry pie with a burnt edge and rainbow sprinkles on the bedside table. Nana is a tall, lively grandmother with fluffy silver hair, round red glasses, a mustard cardigan and a very competitive face. Each love claim appears as a funny dream-bubble picture: a whale in a whale costume, a giraffe on a ladder in a tall hat, a sky of sprinkles, a star with a name tag reading Doris. The last pages turn soft and dim, lit by one bedside lamp.',
  scenes: [
    'Nana tucking {name} in; a slice of moonberry pie with a burnt edge on the table.',
    '{name} with arms flung wide; a dream bubble of a whale in a whale costume.',
    'Nana on tiptoe on the rug; a giraffe on a ladder in a tall hat.',
    'A sky full of rainbow sprinkles; Nana gasping, clutching her cardigan.',
    'The moon with a pie orbiting round it twice.',
    'A sky of stars, one wearing a little name tag that says Doris.',
    '{name} thinking hard; the old wall clock ticking.',
    '{name} sitting up, looking Nana in the eye.',
    'Nana flopped dramatically across the bed.',
    '{name} smiling, then yawning a huge yawn.',
    '{name} asleep with one foot poking out of the quilt.',
    'Nana kissing {name}’s forehead in lamplight.',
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
      ask: 'How should {name} show Nana how much: wiggle fingers like sprinkles, or stretch up to the ceiling?',
      options: [
        {
          icon: '✨',
          label: 'Wiggle fingers',
          line: '{name} wiggles all ten fingers like sprinkles falling down.',
        },
        {
          icon: '🙌',
          label: 'Stretch up high',
          line: '{name} stretches both arms up, up, up toward the ceiling.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should Nana tuck {name} in: snug as a burrito, or soft like a cloud?',
      options: [
        {
          icon: '🌯',
          label: 'Snug as a burrito',
          line: 'Nana rolls the blanket round {name}, snug as a burrito.',
        },
        {
          icon: '☁️',
          label: 'Soft like a cloud',
          line: 'Nana fluffs the blanket over {name}, soft like a cloud.',
        },
      ],
    },
  ],
} satisfies StarterStory;
