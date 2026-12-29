import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Monday: plant one seed.',
  'Tuesday: drip, drip, drink!',
  'Wednesday: a root! A sprout!',
  'Uh-oh. Sniff, sniff.',
  'Dig, dig, dig!',
  'Five seeds for Fidget.',
  'Thursday: four leaves.',
  'Friday: as tall as {name}!',
  'Saturday: a bud.',
  'Turn, turn, sun.',
  'Sunday: SUNFLOWER!',
  'Oops! Two sunflowers!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'On Monday, {name} makes a little hole by the blue fence. {name} drops in one stripy seed and covers it up. Goodnight, seed.',
  'On Tuesday, {name} gives it water. Why? Seeds need to drink so they can grow!',
  'On Wednesday, the seed starts to grow. A little root goes down into the soil. A little green sprout pokes up!',
  'That night, a squirrel named Fidget comes to sniff the soil. Fidget hides seeds in the ground to eat later. But then Fidget forgets where they are!',
  'Now Fidget is hungry. Dig here! Dig there! Fidget makes lots of holes. Oh no! What if Fidget digs up {name}’s seed?',
  '{name} has an idea. If Fidget has other seeds to eat, Fidget won’t dig! {name} counts out five seeds. One, two, three, four, five!',
  'On Thursday, the little plant is safe. It has four green leaves. Leaves use sunlight to make food for the plant!',
  'On Friday, the plant is as tall as {name}!',
  'On Saturday, there is a fat green bud on top. The flower is folded up inside it.',
  'All day long, the bud turns slowly to face the sun. It wants lots of light.',
  'On Sunday, the bud opens. It’s a big yellow sunflower! It is taller than the fence!',
  'And look by the gate. There’s a tiny sunflower too! Fidget hid one of the five seeds there and forgot all about it. So it grew!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Monday, {name} pokes a hole by the blue fence, drops in one stripy seed, and pats the soil. Goodnight, seed.',
  'On Tuesday, {name} gives it water. Why? The seed drinks it up, swells, and splits its stripy coat.',
  'On Wednesday, a tiny root wiggles down and a pale sprout pushes up. Roots always know which way is down!',
  'That night, a squirrel named Fidget hops along the fence. Fidget buries snacks everywhere and never remembers where. Sniff, sniff.',
  'In the morning there are four holes. Dig here, dig there! Fidget can’t remember which spot is the seed!',
  '{name} has an idea. {name} shakes the seed packet and counts out five seeds just for Fidget. One, two, three, four, five!',
  'On Thursday, Fidget eats four seeds and buries one, then forgets where. The sprout has four leaves. Why leaves? They turn sunlight into food!',
  'On Friday, the stem is as tall as {name}. The roots drink water from deep down and send it all the way up.',
  'On Saturday, a fat green bud sits on top, wrapped up tight like a little green fist.',
  'All day, the bud turns slowly, east to west, following the sun across the sky. Why? To catch every bit of light.',
  'On Sunday morning, it opens. Yellow petals! A big brown middle! A sunflower taller than the fence!',
  'Its middle holds hundreds of seeds. And by the gate, a tiny second sunflower is popping up. Fidget’s forgotten seed! Oops, and wow.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Monday, {name} pokes a hole by the blue fence, one finger deep. In goes one stripy seed, no bigger than a fingernail. Pat, pat. Goodnight, little seed.',
  'On Tuesday, {name} gives it water. Why does a seed need water? It drinks and drinks until it swells up, and its stripy coat splits right open.',
  'On Wednesday, a tiny white root wiggles down and a pale sprout pushes up. Why down? Roots can feel which way is down, even in the dark!',
  'That night, a squirrel named Fidget hops along the top of the fence. Fidget buries snacks all over the street and never remembers where a single one is. Sniff, sniff. Was it here?',
  'In the morning there are holes everywhere: one, two, three, four holes. Dig here! Dig there! Fidget can’t remember which spot is the seed, and the sprout is wobbling.',
  '{name} has an idea. Fidget isn’t mean, just hungry. So {name} shakes the seed packet and counts out five seeds just for Fidget. One, two, three, four, five!',
  'On Thursday, Fidget eats four seeds and buries the fifth one somewhere for later, then forgets where. The sprout has four green leaves. Why leaves? They catch sunlight and turn it into food.',
  'On Friday, the stem is as tall as {name}, with ten big leaves. Down below, the roots drink water from deep in the ground and send it all the way up.',
  'On Saturday, a fat green bud sits on top, wrapped up tight like a fist. {name} stands on tiptoe to see it. Fidget sits on the fence and watches too.',
  'All day, the bud turns slowly, from east to west, following the sun across the sky. Why? So it can catch every bit of light while it grows.',
  'On Sunday morning, it opens. Bright yellow petals! A big brown middle! A sunflower taller than the fence, taller than {name}, taller than everyone!',
  'Its brown middle is packed with hundreds of seeds. And down by the gate, a tiny second sunflower is popping up: Fidget’s forgotten seed! “Did I do that?” says Fidget. Oops, and wow.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Monday, {name} pokes a hole by the blue fence, one finger deep. In goes one stripy seed, no bigger than a fingernail. Pat, pat. Goodnight, little seed. See you tomorrow.',
  'On Tuesday, {name} gives it water. Why does a seed need water? It drinks and drinks under the soil until it swells up, and its stripy coat splits right down the middle.',
  'On Wednesday, a tiny white root wiggles down and a pale, bent sprout pushes up. Why down first? Roots can feel which way is down, even in the dark, so they always know where to go.',
  'That night, a squirrel named Fidget hops along the top of the fence, tail twitching like a question mark. Fidget buries snacks all over the street and never remembers where a single one is. Sniff, sniff. Was it here? Or there?',
  'In the morning there are little holes everywhere: one, two, three, four holes, and soil all over the path. Dig here! Dig there! Fidget can’t remember which spot is the seed, and the sprout is wobbling.',
  '{name} looks at Fidget’s round, hopeful eyes and has an idea. Fidget isn’t mean, just hungry. So {name} shakes the seed packet and counts out five seeds just for Fidget. One, two, three, four, five!',
  'On Thursday, Fidget eats four seeds and buries the fifth one somewhere for later, then forgets where, of course. The sprout has four green leaves. Why leaves? Leaves catch sunlight and use it to make food, like tiny green kitchens.',
  'On Friday, the stem is as tall as {name}, with ten big, fuzzy leaves. Down below, the roots drink water from deep in the ground and send it up the stem, all the way to the top.',
  'On Saturday, a fat green bud sits on top, wrapped up tight like a fist. {name} stands on tiptoe to see it. Fidget sits on the fence and watches too, very politely this time.',
  'All day, the bud turns slowly, from east in the morning to west at sunset, following the sun across the sky. Why? A young sunflower bends toward the light so it can catch every bit.',
  'On Sunday morning, it opens. Bright yellow petals all the way round! A big brown middle! A sunflower taller than the fence, taller than {name}, taller than anyone on the whole street!',
  'Its brown middle is packed with hundreds of seeds. And down by the gate, a tiny second sunflower is popping up: Fidget’s forgotten fifth seed! “Did I do that?” asks Fidget. Real squirrels plant lots of trees this way. Oops, and wow.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'On Monday, {name} pokes a hole by the blue fence, one finger deep. In goes one stripy seed, no bigger than a fingernail, from a crinkly packet with a picture of a giant flower on it. Pat, pat. Goodnight, little seed.',
  'On Tuesday, {name} gives it water from the garden tap. Why does a seed need water? It drinks and drinks under the soil until it swells up like a sponge, and its stripy coat splits right down the middle.',
  'On Wednesday, a tiny white root wiggles down and a pale, bent sprout pushes up. Why does the root go down first? Roots can feel which way is down, even in total darkness, so they always know where to go.',
  'That night, under a round white moon, a squirrel named Fidget hops along the top of the fence, tail twitching like a question mark. Fidget buries snacks all over the street and never, ever remembers where. Sniff, sniff. Was it here? Or there? Or in Mrs. Abara’s boot?',
  'In the morning there are little holes everywhere: one, two, three, four holes, and soil scattered all over the path. Dig here! Dig there! Fidget can’t remember which spot is the seed, and the poor sprout is wobbling on its own.',
  '{name} looks at Fidget’s round, hopeful eyes and has an idea. Fidget isn’t being mean, just hungry, and hungry is a feeling everyone knows. So {name} shakes the seed packet and counts out five seeds just for Fidget. One, two, three, four, five!',
  'On Thursday, Fidget eats four seeds and buries the fifth one somewhere for later, then forgets where, of course. The sprout has four green leaves. Why leaves? Leaves catch the sunlight and use it, with air and water, to make food, like tiny green kitchens.',
  'On Friday, the stem is as tall as {name}, with ten big, fuzzy leaves. Down below, the roots spread out and drink water from deep in the ground, then send it up the stem like a straw, all the way to the very top.',
  'On Saturday, a fat green bud sits on top, wrapped up tight like a fist that is holding a secret. {name} stands on tiptoe to see it. Fidget sits on the fence and watches too, very politely this time, paws folded.',
  'All day, the bud turns slowly, from east in the morning to west at sunset, following the sun across the sky like a face watching a parade. Why? A young sunflower bends toward the light so it can catch every last bit.',
  'On Sunday morning, it opens. Bright yellow petals all the way round, like a drawing of the sun! A big brown middle! A sunflower taller than the fence, taller than {name}, taller than anyone on the whole street!',
  'Its brown middle is packed with hundreds and hundreds of seeds. And down by the gate, a tiny second sunflower is popping up: Fidget’s forgotten fifth seed! “Did I do that?” asks Fidget. Real squirrels plant lots of trees by forgetting their nuts. Oops, and wow.',
];

export default {
  id: 'monday-seed-sunday-sunflower',
  title: 'Monday Seed, Sunday Sunflower',
  mood: 'daytime',
  genre: 'learn',
  voice: 'counting-days',
  touches: ['counting-along', 'ask-why'],
  blurb:
    'Day by day, {name} looks after one stripy seed, from Monday’s planting to Sunday’s giant sunflower, learning why roots go down and why leaves love the sun. And what about that hungry squirrel?',
  lesson: 'Growing takes care every day, and there is always enough to share.',
  artStyle:
    'Bright, chunky collage picture-book art made from hand-painted tissue papers and torn card, with visible paper edges and painted textures: a sunny back garden with a pale blue picket fence, a crinkly seed packet, a green watering can, rich brown soil cut away so the reader can see the root growing underground. Each day of the week has its own colored paper strip along the bottom of the page, like a calendar, from Monday red to Sunday gold. Fidget is a small grey-brown squirrel with a huge question-mark tail and round, hopeful eyes. The sunflower grows taller on every page, ending as a towering yellow flower with a big brown seed-packed face. Cheerful, warm, curious, never scary.',
  scenes: [
    'Monday: {name} pressing one stripy seed into the soil by the blue fence.',
    'Tuesday: water soaking into the soil; underground, the seed swelling and splitting.',
    'Wednesday: cut-away soil showing a white root going down and a sprout going up.',
    'Night: Fidget the squirrel on the fence, sniffing the air under the moon.',
    'Morning: four little holes in the soil and a wobbling sprout.',
    '{name} counting five seeds into Fidget’s paws.',
    'Thursday: Fidget munching on the fence post; the sprout with four leaves.',
    'Friday: the stem as tall as {name}, roots spreading underground.',
    'Saturday: {name} on tiptoe looking at a fat green bud.',
    'The bud turning across the page as the sun moves from east to west.',
    'Sunday: a huge yellow sunflower towering over the fence.',
    '{name} and Fidget under the sunflower; a tiny second sunflower sprouting by the gate.',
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
      ask: 'How should {name} give the seed its drink: with the green watering can, or a little yellow cup?',
      options: [
        {
          icon: '🪴',
          label: 'Watering can',
          line: '{name} tips the green watering can. Sprinkle, sprinkle.',
        },
        {
          icon: '🥤',
          label: 'Little yellow cup',
          line: '{name} pours from the little yellow cup. Slow and gentle.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'Where should {name} put Fidget’s five seeds: on the fence post, or in a flowerpot saucer?',
      options: [
        {
          icon: '🪵',
          label: 'On the fence post',
          line: '{name} lines the five seeds up on the fence post, all in a row.',
        },
        {
          icon: '🍽️',
          label: 'In a saucer',
          line: '{name} puts the five seeds in a flowerpot saucer, like a tiny dinner plate.',
        },
      ],
    },
  ],
} satisfies StarterStory;
