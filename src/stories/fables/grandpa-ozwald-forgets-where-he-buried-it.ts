import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Dear {name}: Treasure! Grandpa',
  'Zzz. Lumbert',
  'Plan: DIG! Hortense',
  'WHEEE! Crash! Dibble',
  'Ice cream floats! Grandpa',
  'A spoon. A worm.',
  'I like mud! Lumbert',
  'Blossom! Love, {name}',
  'No treasure! Dibble',
  'How are my trees?',
  'BERRIES! SO many!',
  'Treasure found! Grandpa',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '“Dear {name} and my three little pigs, I’m on a trip in space! There’s a treasure under my fruit trees. But I forget where! Love, Grandpa.”',
  '“Dear {name}, A treasure? That’s nice! But I’m taking a nap. Wake me up when you find it. From Lumbert.”',
  '“Here’s my plan. One, dig. Two, wake up Lumbert. Three, eat snacks. From Hortense.”',
  '“DEAR {name}! I FOUND A SHOVEL! NOW WE CAN DIG! From Dibble.”',
  '“Hello from space! My ice cream floats up here! Did you find the treasure yet? Love, Grandpa.”',
  '“We dug and dug by the trees. We found a spoon, a boot and a worm. No treasure yet. From Hortense.”',
  '“Dear {name}, Shh! I didn’t nap today. I dug! And I like it! From Lumbert.”',
  '“Dear diggers, Look at the trees! The ones we dug around have the most flowers! Love, {name}.”',
  '“WE DUG EVERYWHERE! THERE’S NO TREASURE! I’M ALL MUDDY! From Dibble.”',
  '“Dear {name}, I’m coming home soon. How are my fruit trees? Love, Grandpa.”',
  '“Come and buy our fruit! It’s big, and there’s so much of it! From Hortense.”',
  '“I’m home! You dug up the dirt, and that helped my trees grow. So all this fruit is the treasure! Love, Grandpa.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Dear Hortense, Dibble, Lumbert and {name}, I’m off on a space cruise. There’s treasure in the orchard! P.S. I forget where. Grandpa',
  'Dear everyone, Treasure sounds lovely. I am in the hammock, resting my eyes. Wake me when it’s found. Lumbert',
  'TREASURE PLAN by Hortense: 1. Dig. 1a. Dig more. 2. Wake Lumbert. 2a. Wake Lumbert again. 3. Snacks.',
  'DEAR {name}! I FOUND GRANDPA’S BIG SPADE! This plane will crash into the pond. Sorry, duck! DIBBLE',
  'Hello from the Rings! The ice cream floats, so you have to catch it. How’s the digging? Love, Grandpa',
  'DIG REPORT: Row 1, a spoon. Row 2, Grandpa’s welly. Row 3, a worm (said hello). Treasure: none.',
  'Dear {name}, Don’t tell, but I dug today. I like digging! It’s like resting, but with mud. Lumbert',
  'Dear diggers, The trees we dug round have the most blossom! Maybe the treasure is IN the trees? Love, {name}',
  'WE DUG THE WHOLE ORCHARD! STILL NO TREASURE! I am mostly mud. (Plane crashed into the scarecrow.) DIBBLE',
  'Dear all, I saw a shooting star. Coming home soon! How are my wobbleberry trees? Love, Grandpa',
  'WOBBLEBERRIES FOR SALE! 1. Huge. 2. Juicy. 3. SO many the branches are bending! Signed, Hortense',
  'Dear diggers, I’m home! You found the treasure: all that digging made the trees so happy. Love, Grandpa',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Dear Hortense, Dibble, Lumbert and {name}, I’m off on the Ringed Planet Cruise for a whole season! Please look after the orchard. P.S. There is treasure buried in it. P.P.S. I forget where. Love, Grandpa Ozwald',
  'Dear everyone, Treasure sounds lovely. I am in the hammock, resting my eyes and thinking about treasure very hard. Please wake me when it’s found. Or at lunch. Lumbert (muddy hoofprint)',
  'THE TREASURE PLAN, by Hortense. 1. Dig. 1a. Dig more. 1b. Bring snacks. 2. Wake Lumbert. 2a. Wake Lumbert again. 2b. See 2a. 3. {name} picks a job. Signed, Hortense (in charge)',
  'DEAR {name}! I FOUND GRANDPA’S BIG SPADE IN THE SHED! DIGGING STARTS NOW! P.S. This paper aeroplane is going to crash into the duck pond. Sorry, duck. DIBBLE',
  'Greetings from the Rings! The ice cream here floats, so you have to catch it. I have a sunburned snout. How is the digging? Love, Grandpa. P.S. I forget what this P.S. was for.',
  'DIG REPORT, Week One, by Hortense. Row 1: a spoon. Row 2: one welly (Grandpa’s). Row 3: a worm (said hello, went back down). Treasure: none. Snacks: also none (see Dibble).',
  'Dear {name}, Please don’t tell the others, but I dug a bit today. Then a bit more. I think I like digging. It’s like resting, but with mud. Yours secretly, Lumbert',
  'Dear diggers, Look at the trees we dug round! They have the most blossom in the whole orchard. Maybe the treasure is IN the trees? Let’s dig round every single one! Love, {name}',
  'WE DUG THE WHOLE ORCHARD! EVERY ROW! EVERY TREE! STILL NO TREASURE! I am ninety percent mud. P.S. This plane crashed into the scarecrow. He says he’s fine. DIBBLE',
  'Dear all, I saw a shooting star and made a wish for you. The ship turns for home soon. How are my wobbleberry trees looking? Love, Grandpa. P.S. Nope. Still forget.',
  'WOBBLEBERRIES FOR SALE! 1. Huge. 2. Juicy. 2a. Extremely juicy. 3. SO many the branches are bending. 4. Queue at the gate. Signed, Hortense (in charge of the money)',
  'Dear diggers, I’m home! I see you found the treasure. It was never in a box. It was in all that digging. P.S. I remember the P.S. now: that was it! Love, Grandpa',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Dear Hortense, Dibble, Lumbert and {name}, I’m off on the Ringed Planet Cruise for a whole season! The Wobbleberry Orchard is yours to look after. P.S. There is treasure buried in it. P.P.S. I forget where. Love, Grandpa Ozwald',
  'Dear everyone, Treasure sounds lovely. I am lying in the hammock, resting my eyes and thinking about treasure very hard. Please wake me when it’s found. Or at lunch. Whichever comes first. Lumbert (muddy hoofprint)',
  'THE TREASURE PLAN, by Hortense. 1. Dig. 1a. Dig more. 1b. Bring snacks. 2. Wake Lumbert. 2a. Wake Lumbert again. 2b. See 2a. 3. {name} picks a job. 4. Keep Dibble away from the snacks. Signed, Hortense (in charge)',
  'DEAR {name}! I FOUND GRANDPA’S BIG SPADE IN THE SHED! DIGGING STARTS NOW! P.S. I am sending this by paper aeroplane. It is going to crash into the duck pond. Sorry, duck. Love from DIBBLE (the fast one)',
  'Greetings from the Rings! The ice cream here floats, so you have to catch it. I have a sunburned snout and a new friend who is a moon walrus. How is the digging? Love, Grandpa. P.S. I forget what this P.S. was for.',
  'DIG REPORT, Week One, by Hortense. Row 1: a spoon. Row 2: one welly (Grandpa’s). Row 3: a worm (said hello, went back down). Row 4: a button. Treasure: none. Snacks: also none (see Dibble).',
  'Dear {name}, Please don’t tell the others, but I dug a bit today. Then I dug a bit more. I think I like digging. It is like resting, but with mud. Yours secretly, Lumbert (a VERY muddy hoofprint)',
  'Dear diggers, Look at the trees we dug round! The soil is soft and crumbly, and they have the most blossom in the whole orchard. Maybe the treasure is IN the trees? Let’s dig round every single one! Love, {name}',
  'WE DUG THE WHOLE ORCHARD! EVERY ROW! EVERY TREE! STILL NO TREASURE! I am ninety percent mud. P.S. This plane crashed into the scarecrow. He says he is fine. Love, DIBBLE (the muddy one)',
  'Dear all, I saw a shooting star and made a wish for you. I am bringing you each a moon pebble. The ship turns for home soon. How are my wobbleberry trees looking? Love, Grandpa. P.S. Nope. Still forget.',
  'WOBBLEBERRIES FOR SALE! 1. Huge. 2. Juicy. 2a. Extremely juicy. 3. SO many the branches are bending. 4. Queue starts at the gate. 5. Ask Lumbert, who is awake and digging. Signed, Hortense (in charge of the money)',
  'Dear diggers, I’m home! I see you found the treasure. It was never in a box. It was in all that digging, which made the trees so happy. P.S. I remember the P.S. now: that was it! Love, Grandpa',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Dear Hortense, Dibble, Lumbert and {name}, I am off on the Ringed Planet Cruise for a whole season! The Wobbleberry Orchard is yours to look after while I’m gone. P.S. There is treasure buried in the orchard. P.P.S. I forget where. Love, Grandpa Ozwald (that is my snout, drawn)',
  'Dear everyone, Treasure sounds lovely. I am lying in the hammock, resting my eyes and thinking about treasure extremely hard. Please wake me when it is found. Or at lunch. Whichever comes first. Yours sleepily, Lumbert (that is my muddy hoofprint)',
  'THE TREASURE PLAN, by Hortense. 1. Dig. 1a. Dig more. 1b. Bring snacks. 2. Wake Lumbert. 2a. Wake Lumbert again. 2b. See 2a. 3. {name} picks a job. 4. Do not let Dibble near the snacks. 5. Find treasure. Signed, Hortense (in charge)',
  'DEAR {name}! I FOUND GRANDPA’S BIG SPADE IN THE SHED, BEHIND THE BROKEN WHEELBARROW! DIGGING STARTS NOW! P.S. I am sending this by paper aeroplane. It is going to crash into the duck pond. Sorry, duck. Love from DIBBLE (the fast one)',
  'Greetings from the Rings! The ice cream here floats, so you have to catch it with a net. I have a sunburned snout and a new friend who is a moon walrus. How is the digging going? Love, Grandpa. P.S. I forget what this P.S. was for.',
  'DIG REPORT, Week One, by Hortense. Row 1: a spoon. Row 2: one welly (Grandpa’s, left foot). Row 3: a worm (said hello, went back down). Row 4: a button. Treasure: none. Snacks: also none (see Dibble). Morale: wobbly.',
  'Dear {name}, Please do not tell the others, but I dug a bit today. Then I dug a bit more. Then I forgot to rest my eyes at all. I think I like digging. It is like resting, but with mud. Yours secretly, Lumbert (a VERY muddy hoofprint)',
  'Dear diggers, Look at the trees we dug round! The soil there is soft and crumbly, the rain soaks right in, and they have the most blossom in the whole orchard. Maybe the treasure is IN the trees? Let’s dig round every single one! Love, {name}',
  'WE DUG THE WHOLE ORCHARD! EVERY ROW! EVERY TREE! EVEN THE BIT BY THE BEEHIVES (CAREFULLY)! STILL NO TREASURE! I am ninety percent mud. P.S. This plane crashed into the scarecrow. He says he is fine. Love, DIBBLE (the muddy one)',
  'Dear all, Last night I saw a shooting star and made a wish for all of you. I am bringing you each a moon pebble. The ship turns for home next week. How are my wobbleberry trees looking? Love, Grandpa. P.S. Nope. Still forget.',
  'WOBBLEBERRIES FOR SALE! 1. Huge. 2. Juicy. 2a. Extremely juicy. 3. SO many that the branches are bending to the grass. 4. The queue starts at the gate. 5. Ask Lumbert, who is awake and digging. Signed, Hortense (in charge of the money)',
  'Dear diggers, I am home! I see you found the treasure. It was never in a box. It was in all that digging, which made the trees so happy. P.S. I remember the P.S. now: that was it! P.P.S. {name}, the first wobbleberry pie is yours. Love, Grandpa',
];

export default {
  id: 'grandpa-ozwald-forgets-where-he-buried-it',
  title: 'Grandpa Ozwald Forgets Where He Buried It',
  mood: 'daytime',
  genre: 'fablesEffort',
  voice: 'letters',
  touches: ['oops-to-wow', 'big-little-moments'],
  source: { tale: 'The Farmer and His Sons', origin: 'Aesop’s Fables (Townsend no. 70)' },
  blurb:
    'Grandpa Ozwald the pig goes on a space cruise and leaves a note: there is treasure in the orchard. P.S. He forgets where. So Hortense writes a plan, Dibble crashes paper aeroplanes into things, Lumbert rests his eyes, and {name} helps them dig up a spoon, a welly, a worm and something much better.',
  lesson: 'Hard work is its own treasure: what you dig and care for grows.',
  artStyle:
    'Warm gouache paintings mixed with collage, every page built round a real-looking letter, note, list, postcard or paper aeroplane in the middle, on lined paper, brown paper, a torn notebook page or a glossy space postcard, each in its writer’s own handwriting style. The Wobbleberry Orchard sits on a gentle hill with a red-roofed farmhouse, a hammock, a duck pond and a scarecrow in a striped scarf; the seasons change across the book from bare spring branches to pink blossom to trees bending with fat purple wobbleberries. Grandpa Ozwald: a big, round, pink old pig with a proud pot belly, a wart on his chin, a straw hat full of holes and a little round pair of reading glasses on a string; on his postcards he waves from a cruise ship shaped like a saucer, circling a ringed planet. Hortense: a tall pink piglet with a clipboard and a pencil behind each ear, always pointing. Dibble: a small spotty piglet with a scarf, always launching or chasing a paper aeroplane. Lumbert: a sleepy brown piglet in a hammock with a striped blanket, who by the end is the muddiest digger of all. A friendly duck and the scarecrow are hit by paper aeroplanes on more than one page. The child digs alongside them, getting muddier page by page.',
  scenes: [
    'Grandpa Ozwald’s farewell letter pinned to the farmhouse door; Grandpa waving from a saucer-shaped space ship; the piglets and the child reading.',
    'Lumbert in the hammock with eyes shut and a note on his tummy, signed with a muddy hoofprint.',
    'Hortense pointing at a long treasure plan on her clipboard; the child and Dibble listening.',
    'Dibble waving Grandpa’s big spade; a paper aeroplane swooping toward a surprised duck in the pond.',
    'A glossy postcard from the ringed planet: Grandpa with a sunburned snout catching floating ice cream with a net beside a moon walrus.',
    'Hortense’s dig report beside a row of holes holding a spoon, a welly, a button and a waving worm.',
    'Lumbert secretly digging by moonlight, grinning, mud to the ears.',
    'The child pointing at trees thick with pink blossom where the soil was dug; the others looking up, amazed.',
    'The whole orchard dug over in neat rings round every tree; muddy Dibble; a paper aeroplane stuck on the scarecrow.',
    'Another postcard: Grandpa watching a shooting star from the cruise ship, holding moon pebbles.',
    'Trees bending with purple wobbleberries; Hortense’s FOR SALE sign; a long happy queue at the gate; Lumbert digging, wide awake.',
    'Grandpa home, hugging muddy grandpiglets among baskets of wobbleberries; the child holding the first pie.',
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
      ask: 'Which job should {name} pick from Hortense’s plan: Chief Digger, or Chief Snack Carrier?',
      options: [
        {
          icon: '🪏',
          label: 'Chief Digger',
          line: '{name} signs up as Chief Digger.',
        },
        {
          icon: '🥪',
          label: 'Chief Snack Carrier',
          line: '{name} signs up as Chief Snack Carrier.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Lumbert likes digging! Should {name} keep the secret, or give Lumbert a big muddy cheer?',
      options: [
        {
          icon: '🤫',
          label: 'Keep the secret',
          line: '{name} winks and keeps the secret.',
        },
        {
          icon: '🎉',
          label: 'A big muddy cheer',
          line: '{name} gives Lumbert a big muddy cheer.',
        },
      ],
    },
  ],
} satisfies StarterStory;
