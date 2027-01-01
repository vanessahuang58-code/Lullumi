import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A card for Nova.',
  'Wobble… oops!',
  'Oh no.',
  'Look closer.',
  '{name} adds a beak.',
  'Blink. Flap! Fly!',
  'A ring… a moon!',
  'A paper… a boat!',
  'A squiggle… a vine!',
  'Every oops… wow.',
  'Home to the card.',
  'Nova loves it!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Today is Nova the cat’s birthday. {name} is making her a card with blue ink.',
  'Oh! The table wobbles, and the ink tips over. Now there’s a big blue spot on the card. Oops!',
  '“It’s ruined,” whispers {name}. {name} starts to cry.',
  'But wait. Look at the spot. Do you see it? It looks just like a wing!',
  '{name} picks up the pen. {name} draws a little beak and two round eyes. Now the spot is an owl!',
  'Then the owl blinks. Blink, blink. It’s alive! It flies right off the page!',
  'The owl can turn an oops into something good! It lands by a ring of spilled juice. Now the ring is a glowing moon!',
  'It lands by a bit of old paper. The paper folds up and turns into a little boat!',
  'It lands by some crayon that {name} drew on the wall long ago. Now it grows leaves and flowers!',
  'Every oops in the room turns into something wonderful!',
  'Then the owl flies back to the card. It tucks in its wings, and it’s a picture again.',
  '{name} gives Nova the card. “Oh! An owl!” says Nova. “This is the best card ever!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Today is Nova’s birthday, and {name} is making her a card with thick cream paper and midnight-blue ink.',
  'Then the folded paper under the wobbly table leg slips out. Wobble! The bottle tips. A big blue blot. Oops.',
  'Oh no. {name}’s eyes sting and go blurry. “It’s ruined,” {name} whispers. “Nova’s card is ruined.”',
  'But wait. Look closer, the way you look at clouds. That blot has a curve and feathery edges… just like a wing.',
  '{name} picks up the pen again. A little pointed beak. Two round eyes, big as buttons. Two tufty ears on top.',
  'And then, the owl blinks. Once. Twice. It shakes its inky feathers and lifts, soft as a sigh, right off the page.',
  'It lands beside a sticky ring that the juice cup left on the table. Look, the ring glows, round and pale. A moon!',
  'The folded paper that slipped from under the table leg folds in two, then two again, and sails off across the sink. A boat!',
  'Even the old crayon squiggle on the wall, from when {name} was very small, sprouts leaves, and curls, and blooms.',
  'Every oops in the room is waking up: the burnt toast, the odd sock, the spilled rice. Each one becomes something wonderful.',
  'The little owl flies back to the card, settles under a moon, and tucks its blue wings in. It winks at {name}.',
  'At the party, Nova opens the card and purrs. “An owl! It’s the best card I’ve ever had.” And {name} smiles.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Today is Nova’s birthday, and {name} is making her a card. Thick cream paper. A bottle of midnight-blue ink. A careful, careful hand, drawing a cake.',
  'Then the little folded paper that keeps the table leg from wobbling slips out. Wobble! Oh, the bottle tips. Blue runs over the cake, over the candles, into one big, dark blot. Oops.',
  'Oh no. {name}’s eyes sting and go blurry, and the room feels very quiet. “It’s ruined,” {name} whispers. “I wanted it to be perfect. Now it’s just a mess.”',
  'But wait. Look closer, the way you look at clouds when you’re lying in the grass. That blot has a soft round curve and little feathery edges, just like a folded wing.',
  '{name} picks up the pen again, slowly, gently. A little pointed beak. Two round eyes, big as buttons. Two tufty ears. And there, where the cake used to be, is an owl.',
  'And then, the owl blinks. Once. Twice. It shakes out its inky feathers, stretches one blue wing, then the other, and lifts, soft as a sigh, right up off the page.',
  'It lands beside a sticky ring that yesterday’s juice cup left on the table. The owl hoots once, softly. And the ring begins to glow, round and pale and silver. A moon!',
  'Next, the little folded paper that slipped from under the table leg, the very one that started all this, unfolds itself, folds itself, and sails off across the washing-up water, a tiny brave boat.',
  'Even the old green crayon squiggle on the wall, the one from when {name} was very, very small, starts to sprout. Out come leaves. Out come curls. Out come tiny purple flowers.',
  'Every oops in the room is waking up. The burnt corner of toast becomes a cozy cave. The odd sock Nova stole from the laundry becomes a sleepy dragon. And the spilled rice? A sky full of stars.',
  'Then the little owl flies back to the card, under a moon drawn just like the juice ring, and tucks in its blue wings. It gives {name} one slow wink. It’s staying.',
  'At four o’clock, Nova opens the card, and her whiskers tremble. “An owl,” she purrs, “under its very own moon. It’s the best card I’ve ever had.” And {name} smiles.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Today is Nova’s birthday, and {name} is making her a card. Thick cream paper. A bottle of midnight-blue ink. A careful, careful hand, drawing a cake with four candles, very slow.',
  'Then the little folded paper that stops the table leg from wobbling slips out from underneath. Wobble! Oh, oh, the little bottle tips. Blue runs over the cake, over the candles, and spreads into one big, dark blot. Oops.',
  'Oh no. {name}’s eyes sting and go blurry, and the whole room seems to hold its breath. “It’s ruined,” {name} whispers. “I wanted it to be perfect for Nova. Now it’s only a mess.”',
  'But wait. Look closer, the way you look at clouds when you’re lying in the summer grass. That blot has a soft round curve and little feathery edges, just like a wing, folded and resting.',
  '{name} picks up the pen again, slowly, gently, the way you’d stroke a sleeping cat. A little pointed beak. Two round eyes, big as buttons. Two tufty ears. And there, where the cake was, sits an owl.',
  'And then, can you believe it, the owl blinks. Once. Twice. It shakes out its inky feathers, stretches one blue wing, then the other, and lifts, soft as a sigh, right up off the page.',
  'It lands beside the sticky ring that yesterday’s juice cup left on the table, the one nobody could scrub away. The owl hoots once, softly. And the ring begins to glow, round and pale and silver. A moon!',
  'Next, the little folded paper that slipped from under the table leg, the very one that started all this, unfolds itself. It folds in two, then two again, and sails off across the washing-up bubbles, a tiny, brave boat.',
  'Even the old green crayon squiggle on the wall, the one from when {name} was very, very small, starts to sprout. Out come leaves. Out come curly tendrils. Out come tiny purple flowers that smell like rain.',
  'All around, every oops in the room is waking up. The burnt corner of toast becomes a cozy cave. The odd sock Nova stole from the laundry becomes a sleepy dragon. And the spilled rice? It drifts up into a sky of stars.',
  'Then the little owl circles once and flies back to the card. {name} draws a moon above it, just like the juice ring. The owl tucks in its blue wings and gives {name} one slow, sleepy wink. It’s staying.',
  'At four o’clock, Nova opens the card, and her whiskers tremble. “An owl,” she purrs, “under its very own moon. It’s the best card I’ve ever had.” Then, very politely, she asks to keep the sock dragon too. And {name} knows something new: an oops is not an ending. It’s a beginning.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Today is Nova’s birthday, and {name} is making her a card at the kitchen table. Thick cream paper. A little bottle of midnight-blue ink. A careful, careful hand, drawing a cake with four candles, very slow, very neat.',
  'Then the little folded paper that stops the old table leg from wobbling, the one Grandpa tucked there years ago, slips out from underneath. Wobble! Oh, oh, the little bottle tips. Blue runs over the cake, over all four candles, and spreads into one big, dark blot. Oops.',
  'Oh no. {name}’s eyes sting and go blurry, and the whole kitchen seems to hold its breath. Even the clock ticks softer. “It’s ruined,” {name} whispers. “I wanted it to be perfect for Nova. Now it’s only a mess.”',
  'But wait. Look closer, the way you look at clouds when you’re lying in the summer grass. That blot has a soft round curve and little feathery edges, just like a wing, folded up and resting, waiting all this time for someone to notice it.',
  '{name} picks up the pen again, slowly, gently, the way you would stroke a sleeping cat. A little pointed beak. Two round eyes, as big as buttons. Two tufty ears on top. And there, where the cake used to be, sits a small blue owl.',
  'And then, can you believe it, the owl blinks. Once. Twice. It shakes out its inky feathers, stretches one midnight wing and then the other, and lifts, as soft as a sigh, right up off the page and into the warm kitchen air.',
  'It lands beside the sticky ring that yesterday’s juice cup left on the table, the one nobody could ever scrub away. The owl hoots once, very softly. And the ring begins to glow, round and pale and silver, and rises like a moon.',
  'Next, the little folded paper that slipped from under the table leg, the very one that started all this, slowly unfolds itself. It folds in two, then two again, and sails off across the washing-up bubbles in the sink, a tiny, brave, wrinkly boat.',
  'Even the old green crayon squiggle down low on the wall, the one from when {name} was very, very small, starts to sprout. Out come leaves. Out come curly tendrils. Out come tiny purple flowers that smell like rain on a warm day.',
  'All around the kitchen, every oops is waking up. The burnt corner of toast becomes a cozy little cave. The odd sock Nova stole from the laundry basket becomes a sleepy, snoring dragon. And the spilled rice under the chair? It drifts up, grain by grain, into a sky of stars.',
  'Then the little owl circles the kitchen once more and flies home to the card. {name} draws a round moon above it, just like the juice ring, and the owl tucks in its blue wings and gives {name} one slow, sleepy wink. It’s staying right there.',
  'At four o’clock, Nova opens the card, and her whiskers tremble. “An owl,” she purrs, “under its very own moon. It’s the best card I have ever had.” Then, very politely, she asks to keep the sock dragon too. And {name} knows something new, something to keep: an oops is never an ending. Look closer, and it’s a beginning.',
];

export default {
  id: 'oops-became-an-owl',
  title: 'Oops Became an Owl',
  mood: 'daytime',
  genre: 'magic',
  voice: 'tender-lyrical',
  touches: ['oops-to-wow', 'draw-your-way'],
  blurb:
    'A spill of blue ink ruins Nova’s birthday card, until {name} looks closer and sees a wing. One owl later, every oops in the kitchen is turning into something wonderful.',
  lesson: 'Look closer: an oops can be the start of something wonderful.',
  artStyle:
    'Quiet, luminous ink-and-wash picture-book art on creamy textured paper, lots of open white space, with the magic drawn in loose midnight-blue ink lines that come alive and lift off the page. A homely kitchen in soft greys and warm wood: a wobbly old table, a sink of washing-up bubbles, a pale juice ring that glows like a moon, a faded green crayon squiggle low on the wall sprouting purple flowers, a burnt toast corner, an odd striped sock, spilled rice drifting up like stars. The owl is small, round and pure ink-blue with button eyes and tufty ears. Nova is a soft grey cat with a pale star patch and long whiskers. Gentle, tender, full of wonder.',
  scenes: [
    '{name} at the kitchen table drawing a birthday cake on cream card with blue ink.',
    'A folded paper wedge slipping from under the table leg; the ink bottle tipping into a big blue blot.',
    '{name} with blurry eyes, looking at the blot.',
    'Close-up of the blot; its curve looks just like a folded wing.',
    '{name} adding a beak, two round eyes and tufty ears with the pen.',
    'The little blue owl blinking and lifting off the page.',
    'The owl beside a juice ring on the table, the ring glowing like a moon.',
    'The little folded paper from under the table leg, now a boat sailing across the washing-up bubbles.',
    'An old crayon squiggle on the wall sprouting leaves and purple flowers.',
    'The whole kitchen alive: toast cave, sock dragon, rice stars.',
    'The owl tucked back on the card under a drawn moon, winking at {name}.',
    'Nova the cat opening the card at her party, whiskers trembling.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'Where should {name} wave the little owl first: up to the lamp, or over to the window?',
      options: [
        {
          icon: '💡',
          label: 'Up to the lamp',
          line: 'The owl swoops up to the lamp, then glides down low.',
        },
        {
          icon: '🪟',
          label: 'Over to the window',
          line: 'The owl swoops over to the window, then glides down low.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} write inside Nova’s card?',
      options: [
        {
          icon: '🎂',
          label: 'Happy Birthday',
          line: '{name} writes “Happy Birthday, Nova!” in midnight-blue.',
        },
        {
          icon: '💙',
          label: 'With love',
          line: '{name} writes “For Nova, with love” in midnight-blue.',
        },
      ],
    },
  ],
} satisfies StarterStory;
