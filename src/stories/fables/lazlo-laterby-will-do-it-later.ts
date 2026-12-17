import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'How to get a bone!',
  'Step 1: A list.',
  'Step 2: Find it.',
  'Tiptoe… rustle!',
  'Grab! Uh-oh.',
  '“Wait for the feast!”',
  '“Later? Yes!”',
  'Nap… snack… later.',
  '{name} peeks. A ladder?',
  'Later… later… late!',
  'Look UP!',
  '“Later runs away!”',
  'Rumble. No more steps.',
  '{name}: “Do one now!”',
  'Bang! Gate fixed!',
  'Supper on the roof!',
  'Done! Thank you, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'How to Get the Biggest Bone, by Lazlo the wolf. {name} helps.',
  'Step 1: Write a list. Get bone. Fix roof: later. Later, later!',
  'Step 2: Find the bone. It’s by Snorebert the beagle. Wheee-ooo!',
  'Step 3: Tiptoe. But my long list goes rustle, rustle!',
  'Step 4: Grab the bone. But Snorebert opens one eye. “Hello.”',
  '“Wait for Saturday’s feast,” says Snorebert. “Then take it all!”',
  '“Later? I love later!” I write it on my list.',
  'Step 6: Wait. I nap. I snack. My roof drips. “Later!”',
  '{name} peeks. Snorebert carries a pillow up to the barn roof!',
  'Saturday! But first breakfast, a nap, more breakfast… Now it’s late!',
  'The bowl is empty. {name} points up. Snorebert is on the roof!',
  '“Don’t wait next time!” he calls. “Later runs away!”',
  'My tummy rumbles. My list is longer than the lane.',
  '{name} asks, “What can you do right now?” The gate wobbles.',
  'Step 10: Do it NOW! Bang, bang! The gate is fixed!',
  'Farmer Gwendolyn gives me supper. Snorebert shares the bone!',
  'Write to Granny: done! Thank you, {name}: done, right now!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'How to Get the Biggest Bone on Doublesun Farm, by Lazlo Laterby, wolf. My assistant, {name}, holds the end of my list.',
  'Step 1: Write a to-do list. Get the bone. Fix my roof: later. Write to Granny: later. I love later.',
  'Step 2: Find the bone. It’s by the farm gate, next to Sir Snorebert, a beagle in a nightcap. Wheee-ooo, he snores.',
  'Step 3: Tiptoe. Hard, with a very long list. Rustle, rustle! {name} holds it up. Snorebert keeps snoring. Perfect.',
  'Step 4: Grab the bone. Slowly, slowly… Snorebert opens one eye. “Good afternoon,” he says. That wasn’t in the guide.',
  '“That bone is tiny,” says Snorebert. “Saturday is the Two-Suns Supper. Come back then and take the whole feast!”',
  '“Later?” I say. “I LOVE later!” I write it on my list. {name} gives me a long look.',
  'Step 6: Wait. I nap. I snack. I add nine things to my list. My roof drips. “Later,” I tell it.',
  'Meanwhile, {name} peeks over the hedge. Snorebert is carrying a ladder and a pillow up to the barn roof. Hmm.',
  'Step 7: On Saturday, go back. After breakfast. After a nap. After second breakfast. By then, both suns are setting.',
  'The bowl is empty. Step 8: Look around. {name} points. Step 9: Look UP! Snorebert is on the roof with his supper.',
  '“Next time you find me napping, don’t wait for a feast!” calls Snorebert. “Later is sneaky. It runs away.”',
  'I sit in the dust. My tummy rumbles. My list is longer than the lane. My guide has no more steps.',
  '{name} asks, “What’s one thing you could do right now?” I look at the farm gate. It wobbles, because of me.',
  'Step 10, by {name}: do one thing NOW. Bang, bang, bang! The gate is fixed. Farmer Gwendolyn the hen comes running.',
  '“Fixed already?” clucks Gwendolyn. “Have some supper!” So I eat on the roof with Snorebert. He shares the bone!',
  'My new list: Write to Granny. Done! Fix my roof. Done! Thank {name}. Done, right now. Later is just for naps.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'How to Get the Biggest Bone on Doublesun Farm, a guide by Lazlo Laterby, wolf. That’s me, pencil behind my ear. My assistant, {name}, holds the end of my list.',
  'Step 1: Write a to-do list. Item 1, get the bone. Item 2, fix my roof: later. Item 3, write to Granny: later. Later is my favourite word. It’s so roomy.',
  'Step 2: Find the bone. It sits in a bowl by the farm gate, next to Sir Snorebert Fluffwhistle, a round beagle in a nightcap who snores in whistles. Wheee-ooo.',
  'Step 3: Tiptoe. This is hard when you drag a very long, very rustly list. Rustle, rustle! {name} holds the end up off the gravel. Snorebert keeps snoring. Perfect.',
  'Step 4: Grab the bone. Reach out, slowly, slowly… One of Snorebert’s eyes opens. Then the other. “Good afternoon,” he says calmly. This was not in the guide.',
  'Step 5, which I am adding now: listen to the dog. “That bone is tiny,” says Snorebert. “Saturday is the Two-Suns Supper. Come back then and take the whole feast.”',
  '“Saturday?” I say. “Later?” My ears flop with joy. I LOVE later. I write it on my list: Item 47, get the feast. {name} gives me a long look.',
  'Step 6: Wait. My best step! I nap. I snack. I add nine things to my list and do none of them. My roof drips. “Later,” I tell it.',
  'Meanwhile, {name} keeps peeking over the hedge. Snorebert is very busy for a sleepy dog. He drags a ladder to the barn and carries a pillow up to the roof.',
  'Step 7: On Saturday, go back. Well, after breakfast. Well, after a little nap. Well, after second breakfast. By the time I set off, both suns are sliding down the sky.',
  'The bowl is empty. Step 8: Look around. Nothing. {name} taps me and points. Step 9: Look UP. There on the barn roof is Snorebert, with a heaped-up supper.',
  '“Lazlo!” he calls, waving a sausage. “If you ever find me napping by the gate again, don’t wait for a feast. Later is a sneaky word. It runs away.”',
  'I sit down in the dust. My tummy rumbles. My list is now longer than the lane. Roof: later. Granny: later. Wobbly gate: later. My guide has run out of steps.',
  '{name} sits beside me and asks a small question: “What’s one thing you could do right now?” I look at the farm gate. It has wobbled all week, because of me.',
  'Step 10, written by {name}: do one thing NOW. So I do. Bang, bang, bang! The gate is fixed before you can say later. Farmer Gwendolyn, a hen in purple wellies, comes running.',
  '“That gate wobbled all week!” clucks Gwendolyn. “Have some supper!” So I eat the Two-Suns Supper on the barn roof with Snorebert, and he shares the biggest bone.',
  'My new list: Write to Granny. Done! Fix my roof. Done! Say thank you to {name}. Done, right now. Thank you! And later? I only use it for naps now. Wheee-ooo.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'How to Get the Biggest Bone on Doublesun Farm, a guide by Lazlo Laterby, wolf and expert. That’s me, with a pencil behind my ear and one sock. My assistant, {name}, holds the end of my list.',
  'Step 1: Write a to-do list. Item 1, get the bone. Item 2, fix my roof: later. Item 3, write to Granny: later. Item 4, fix the wobbly gate: later. Later is my favourite word.',
  'Step 2: Find the bone. It sits in a bowl by the farm gate, next to Sir Snorebert Fluffwhistle, a round beagle in a stripy nightcap who naps there every afternoon and snores in whistles. Wheee-ooo.',
  'Step 3: Tiptoe. This is hard when you are dragging a very long, very rustly to-do list. Rustle, rustle! {name} holds the end up off the gravel. Snorebert keeps snoring. Perfect.',
  'Step 4: Grab the bone. Reach out your paw, slowly, slowly… One of Snorebert’s eyes opens. Then the other. “Good afternoon,” he says calmly, as if wolves pop by every day. This was not in the guide.',
  'Step 5, which I am adding now: listen to the dog. “That bone? It’s tiny,” says Snorebert. “Saturday is the Two-Suns Supper. My bowl will be piled to the sky. Come back then and take the lot.”',
  '“Saturday?” I say. “Later?” My ears flop with joy. I LOVE later. I write it on my list: Item 47, get the feast, Saturday. {name} gives me a long look. I ignore it.',
  'Step 6: Wait. This is my best step. I nap. I snack. I polish my pencil. I add nine new things to my list and do none of them. My roof drips on my nose. “Later,” I tell it.',
  'Meanwhile, {name} keeps peeking over the hedge. Snorebert is very busy for a sleepy dog. He drags a ladder to the barn. He carries a pillow up the ladder. He is making a bed on the roof.',
  'Step 7: On Saturday, go back to the farm. Well, after breakfast. Well, after a little nap. Well, after second breakfast. By the time I set off, both suns are sliding down the sky.',
  'At the gate, the bowl is empty. Step 8: Look around. Nothing. {name} taps me and points. Step 9: Look UP. There on the barn roof, in his nightcap, is Snorebert, with a heaped-up supper.',
  '“Lazlo!” he calls down, waving a sausage. “A tip for your guide. If you ever find me napping by the gate again, don’t wait for a feast. Later is a sneaky word. It runs away.”',
  'I sit down in the dust. My tummy rumbles. My list rustles. It is now longer than the lane. Roof: later. Granny: later. Wobbly gate: later. My guide has run out of steps.',
  '{name} sits down beside me and asks a very small question: “What’s one thing you could do right now?” I look at the farm gate. It wobbles. It has wobbled all week, because of me.',
  'Step 10, written by {name}: do one thing NOW. So I do. I hold the gate straight, and bang, bang, bang, it is fixed before you can say later. Farmer Gwendolyn, a tall hen in purple wellies, comes running.',
  '“That gate has wobbled all week!” clucks Gwendolyn. “Fixed, just like that? Have some supper!” So I eat the Two-Suns Supper on the barn roof with Snorebert, and he shares the biggest bone.',
  'Here is my new list. Write to Granny. Done! Fix my roof. Done! Say thank you to {name}. Done, right now. Thank you! And the word later? I only use it for naps now. Wheee-ooo.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'How to Get the Biggest Bone on Doublesun Farm, a guide by Lazlo Laterby, wolf and expert. That’s me: the scruffy one with a pencil behind my ear and a to-do list so long it trails down the lane. My assistant, {name}, holds the end.',
  'Step 1: Write a to-do list. Mine says: Item 1, get the bone. Item 2, fix my roof, later. Item 3, write to Granny, later. Item 4, fix the wobbly farm gate I keep leaning on, later. Later is my favourite word. It’s so roomy.',
  'Step 2: Find the bone. It sits in a bowl by the farm gate, next to Sir Snorebert Fluffwhistle, a round beagle in a stripy nightcap who naps there every afternoon and snores in little whistles. Wheee-ooo. Wheee-ooo.',
  'Step 3: Tiptoe. This is harder than it sounds when you are dragging a very long, very rustly to-do list. Rustle, rustle. {name} tries to hold the end up off the gravel. Wheee-ooo, goes Snorebert. Perfect. He suspects nothing.',
  'Step 4: Grab the bone. Reach out your paw, slowly, slowly, and… one of Snorebert’s eyes opens. Then the other one. “Good afternoon,” he says, very calmly, as if wolves pop by his bowl every day. This was not in the guide.',
  'Step 5, which I am adding now: listen to the dog. “That bone?” says Snorebert. “It’s tiny. On Saturday it’s the Two-Suns Supper, and my bowl will be piled up to the sky. Come back then and take the lot.”',
  '“Saturday?” I say. “Later?” My ears go floppy with joy. I LOVE later. I write it on my list: Item 47, get the feast, Saturday. {name} gives me a long, long look. I ignore it. That is what lists are for.',
  'Step 6: Wait. This is my best step. I nap. I have a snack. I polish my pencil. I add nine new things to my list and do none of them. My roof drips on my nose. “Later,” I tell it.',
  'Meanwhile, {name} keeps peeking over the hedge. Snorebert is very busy for such a sleepy dog. He drags a ladder to the barn. He carries a pillow up the ladder. He is making a cosy bed on the barn roof. Interesting.',
  'Step 7: On Saturday, go back to the farm. Well, after breakfast. Well, after a little nap. Well, after second breakfast. By the time I set off, both suns are already sliding down the sky, pink and orange, side by side.',
  'At the gate, the bowl is empty. The basket is empty. Step 8: Look around. Nothing. {name} taps me and points. Step 9: Look UP. There on the barn roof, in his nightcap, is Snorebert, with a heaped-up supper.',
  '“Lazlo!” he calls down, waving a sausage. “A tip for your guide. If you ever find me napping by the gate again, don’t wait for a feast. Later is a sneaky word. It runs off when you aren’t looking.”',
  'I sit down in the dust. My tummy rumbles. My list rustles. It is now longer than the lane. Item 2, roof: later. Item 3, Granny: later. Item 4, wobbly gate: later. My guide has run out of steps.',
  '{name} sits down beside me and asks a very small question: “What is one thing you could do right now?” I look at my list. I look at the farm gate. It wobbles. It has wobbled all week, because of me.',
  'Step 10, written by {name}: do one thing NOW. So I do. I hold the gate straight, and bang, bang, bang, it is fixed before you can say later. Farmer Gwendolyn Brindlecomb, a tall hen in purple wellies, comes running.',
  '“That gate has wobbled for a week!” clucks Gwendolyn. “Fixed, just like that? You must have a plate.” So I eat the Two-Suns Supper up on the barn roof with Snorebert, and he even shares the biggest bone. It tastes of now.',
  'Here is my new list. Item 1: write to Granny. Done. Item 2: fix my roof. Done. Item 3: say thank you to {name}. Done, right now. Thank you. And the word later? I only use it for one thing these days: naps. Wheee-ooo.',
];

export default {
  id: 'lazlo-laterby-will-do-it-later',
  title: 'Lazlo Laterby Will Do It Later',
  mood: 'daytime',
  genre: 'fablesEffort',
  voice: 'how-to',
  touches: ['pile-up', 'talks-to-reader'],
  source: {
    tale: 'The Dog and the Sleepy Wolf (wait for the feast)',
    origin: 'Aesopic tradition',
  },
  blurb:
    'Lazlo the wolf has written a foolproof guide to getting the biggest bone on Doublesun Farm. Step four: grab it. Step five: get talked into waiting for a feast. Step six: say “later” to absolutely everything. Luckily {name} writes the step that actually works.',
  lesson: 'If something matters, do it now, because “later” can run away.',
  artStyle:
    'Crisp ink-and-wash drawings with a scruffy, scribbly line, washed in warm apricot, sage green, barn red and two-tone sunset pinks, laid out like a homemade instruction booklet: numbered STEP labels in wobbly hand lettering, dotted arrows, little diagrams and a to-do list that snakes across the margins and grows longer every page. Doublesun Farm sits under a sky with two small suns side by side; there is a red barn with a ladder, a rickety wooden gate that wobbles (wobble lines), a gravel lane and a hedge. Lazlo Laterby is a lanky, scruffy grey wolf with a shaggy fringe, a yellow pencil behind one ear, a single red sock on his left foot and an enormously long paper to-do list trailing behind him. Sir Snorebert Fluffwhistle is a round, sleepy beagle with brown-and-white patches, long velvety ears and a blue-and-white striped nightcap with a bobble; his snores float up as little whistle shapes. Farmer Gwendolyn Brindlecomb is a tall speckled hen in purple wellies with a straw hat. The child is Lazlo’s assistant, holding the end of the list. Funny, sunny and gentle, nothing scary: Lazlo is clearly more hopeless than fierce.',
  scenes: [
    'A booklet cover reading HOW TO GET THE BIGGEST BONE, with Lazlo posing proudly, pencil behind his ear, and the child holding the far end of his very long to-do list.',
    'STEP 1: Lazlo writing his list; most items end in LATER; the list unrolling off the page.',
    'STEP 2: A diagram of the farm gate, a bowl with a big bone, and Snorebert asleep in his nightcap, whistle-shaped snores floating up.',
    'STEP 3: Lazlo tiptoeing in an exaggerated way while his list rustles loudly on the gravel; the child holding the end up.',
    'STEP 4: Lazlo’s paw an inch from the bone; Snorebert opening one eye, perfectly calm.',
    'STEP 5 (added in pencil): Snorebert gesturing at a picture-bubble of a towering feast under two suns.',
    'Lazlo’s ears flopping with joy as he writes “Item 47: get the feast, Saturday”; the child giving a long, doubtful look.',
    'STEP 6: Lazlo napping in his leaky den, a drip landing on his nose, snack crumbs everywhere, the list even longer.',
    'The child peeking over the hedge as Snorebert carries a pillow up a ladder to the barn roof.',
    'STEP 7: A strip of little clocks and breakfasts; Lazlo finally setting off as two suns slide down the pink sky.',
    'An empty bowl by the gate; the child pointing up; Snorebert on the barn roof in his nightcap with a heaped-up supper.',
    'Snorebert waving a sausage from the roof, calling down his tip; Lazlo looking up, mouth open.',
    'Lazlo sitting in the dust with his tummy rumbling, buried under a to-do list longer than the lane.',
    'The child sitting beside Lazlo, asking the question; the farm gate behind them wobbling with wobble lines.',
    'STEP 10 in the child’s handwriting; Lazlo holding the gate straight, BANG BANG BANG; Gwendolyn running up in purple wellies.',
    'Lazlo, Snorebert and the child having the Two-Suns Supper on the barn roof; Snorebert sharing the biggest bone.',
    'Lazlo’s new short list with three big ticks; Lazlo snoozing in a hammock with the label NAPS: LATER IS ALLOWED.',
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
      ask: 'What should {name} add to Lazlo’s list: comb my fur, or tidy my den?',
      options: [
        {
          icon: '🪮',
          label: 'Comb my fur',
          line: '{name} writes “Comb my fur: later.” The list gets even longer.',
        },
        {
          icon: '🧹',
          label: 'Tidy my den',
          line: '{name} writes “Tidy my den: later.” The list gets even longer.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'It’s getting late! How should {name} and Lazlo hurry to the farm: run, or roll down the hill?',
      options: [
        {
          icon: '🏃',
          label: 'Run!',
          line: '{name} and Lazlo run all the way, puffing and panting.',
        },
        {
          icon: '🌀',
          label: 'Roll down the hill',
          line: '{name} and Lazlo roll all the way down the grassy hill.',
        },
      ],
    },
  ],
} satisfies StarterStory;
