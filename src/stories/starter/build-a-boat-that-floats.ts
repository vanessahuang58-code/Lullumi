import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Challenge, {name}!',
  'Foil, water, pennies!',
  'A ball. Plop! Sink.',
  'Why do ships float?',
  'Flat and wide. Float!',
  'Water pushes up!',
  'One, two… ten!',
  'Tilt! Spread them out.',
  'Twenty! Tweeeet!',
  'Grandma’s boat? Tip!',
  'Lumi hops in. SPLOOSH!',
  'Grandma does dishes.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Tweeeet! Grandma Bev blows her whistle. She loves games! “{name}, here’s a challenge! Can you make a boat that holds twenty pennies?”',
  'They each get one piece of shiny foil to make a boat. The sink is full of water. Ready, set, go!',
  '{name} squishes the foil into a tight little ball. Plop! It goes right to the bottom.',
  '“Big ships are made of metal,” says {name}. “They’re very heavy. But they float! Why?”',
  '“They’re wide, and they have sides!” So {name} makes the foil flat, and bends the sides up. Now it floats!',
  'Here’s why. A wide boat pushes a lot of water out of the way. And the water pushes back! That holds the boat up.',
  'Now they put in the pennies. Count with {name}! One, two, three, four, five, six, seven, eight, nine, ten!',
  'Eleven, twelve, thirteen, fourteen, fifteen… Uh-oh! The boat is tipping! All the pennies are on one side. So {name} spreads them out.',
  'Sixteen, seventeen, eighteen, nineteen… TWENTY! It’s still floating! Tweeeet! {name} did it!',
  'What about Grandma’s boat? She put all her pennies in one corner. Tip! Glug, glug. Down it goes!',
  'Then Lumi wants a ride too! Lumi hops in the boat. SPLOOSH! Lumi is much too big for it!',
  'Grandma lost, so she has to do the dishes. “Let’s play again tomorrow!” she says.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'TWEEEET! Grandma Bev, who has never lost a game in her life, blows her whistle. “Challenge, {name}: build a boat that carries twenty pennies!”',
  'Each builder gets one sheet of foil. There’s a sink full of water and a jar of pennies. Ready, set, BUILD!',
  '{name} squashes the foil into a tight, shiny ball. Plop! Straight to the bottom. Grandma’s ball sinks too. “Hmph.”',
  '“Wait,” says {name}. “Big ships are made of heavy metal, and they float. Why?” Grandma taps her chin.',
  'This time, {name} folds the foil flat and bends up the sides, like a little tray. Plip. It floats!',
  'Why? A wide, hollow boat pushes lots of water out of the way, and the water pushes back up. A ball can’t push enough.',
  'Now count the pennies in with {name}: one, two, three, four, five, six, seven, eight, nine, ten! Still floating!',
  'Eleven, twelve, thirteen, fourteen, fifteen… TILT! The pennies are all on one side. {name} spreads them out flat. Level!',
  'Sixteen, seventeen, eighteen, nineteen… TWENTY! The boat floats! Grandma blows her whistle so hard her glasses wobble.',
  'Grandma’s boat? She was too busy watching {name} to look. All her pennies went in one corner. Tip! Glug, glug.',
  'Then Lumi hops in for a ride. One paw… SPLOOSH! Twenty pennies, one boat, one fox, all in the sink. Who sank the boat?',
  'Grandma does the dishes, still in her whistle. On the fridge, she writes: Grandma 47, {name} 48. “Rematch tomorrow!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'TWEEEET! Grandma Bev, who has never lost a game of anything in her whole life, blows her silver whistle. “Challenge, {name}: build a boat that can carry twenty pennies! Loser does the dishes.”',
  'Each builder gets one sheet of kitchen foil. There’s a sink full of water and a jar of shiny pennies. Grandma rolls up her sleeves. Ready, set, BUILD!',
  '{name} squashes the foil into a tight, shiny ball. Plop! It drops straight to the bottom of the sink. Grandma’s ball sinks too. “Hmph,” says Grandma.',
  '“Wait,” says {name}. “Big ships are made of heavy metal, and they float. Why don’t they sink?” Grandma taps her chin. “Ships are wide,” she says. “And hollow.”',
  'This time, {name} folds the foil flat and bends up all four sides, like a little tray with walls. Plip. It sits on top of the water. It floats!',
  'Here’s why: a wide, hollow boat pushes lots of water out of the way, and the water pushes back up on it. Squashed into a ball, the foil can’t push enough.',
  'Now count the pennies in with {name}: one, two, three, four, five, six, seven, eight, nine, ten! The boat sits a little lower, but it’s still floating!',
  'Eleven, twelve, thirteen, fourteen, fifteen… TILT! Water creeps toward the edge. All the pennies have slid to one side. {name} spreads them out flat. Level again!',
  'Sixteen, seventeen, eighteen, nineteen… TWENTY! The little boat floats! Grandma blows her whistle so hard that her glasses jump right off her nose.',
  'And Grandma’s boat? She was so busy watching {name} that she dumped all her pennies in one corner. Tip! Glug, glug, glug. Down they go.',
  'Then Lumi decides to hop in for a ride. One paw… SPLOOSH! Twenty pennies, one boat and one very surprised fox, all in the sink. Who sank the boat? Lumi did!',
  'Grandma does the dishes, still wearing her whistle. On the fridge scoreboard she writes: Grandma 47, {name} 48. “Rematch tomorrow,” she says. “Bring your best foil.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'TWEEEET! Grandma Bev, who has never lost a game of anything in her whole life, not even tic-tac-toe, blows her silver whistle. “Challenge, {name}: build a boat that can carry twenty pennies! Loser does the dishes.”',
  'Each builder gets one sheet of kitchen foil, no more. There’s a sink full of water and a jar of shiny pennies. Grandma rolls up her sleeves and cracks her knuckles. Ready, set, BUILD!',
  '{name} squashes the foil into a tight, shiny ball and drops it in. Plop! It sinks straight to the bottom of the sink. Grandma’s ball sinks too. “Hmph,” says Grandma, frowning at the water.',
  '“Wait,” says {name}. “Big ships are made of heavy metal, and they float across whole oceans. Why don’t they sink?” Grandma taps her chin. “Ships are wide,” she says slowly. “And hollow.”',
  'This time, {name} folds the foil flat and bends up all four sides, like a little tray with walls. Plip. It sits on top of the water, bobbing gently. It floats!',
  'Here’s why: a wide, hollow boat pushes lots of water out of the way, and the water pushes back up on it, holding it afloat. Squashed into a tiny ball, the foil can’t push away enough water.',
  'Now count the pennies in with {name}: one, two, three, four, five, six, seven, eight, nine, ten! The boat sits a little lower in the water now, but it’s still floating!',
  'Eleven, twelve, thirteen, fourteen, fifteen… TILT! Water creeps toward the edge. All the pennies have slid to one side. {name} spreads them out in a flat layer, edge to edge. Level again!',
  'Sixteen, seventeen, eighteen, nineteen… TWENTY! The little foil boat floats, low and proud! Grandma blows her whistle so hard that her glasses jump right off her nose and into the fruit bowl.',
  'And Grandma’s boat? She was so busy watching {name}’s boat that she dumped all her pennies in one corner. Tip! Glug, glug, glug. Down they go, one by one.',
  'Then Lumi decides to hop in for a ride. One paw… SPLOOSH! Twenty pennies, one boat and one very surprised fox, all in the sink together. Who sank the boat? Lumi did, of course!',
  'Grandma does the dishes, still wearing her whistle. On the fridge scoreboard she writes: Grandma 47, {name} 48. “Rematch tomorrow,” she says, with a wink. “Bring your best foil, champion.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'TWEEEET! Grandma Bev, who has never lost a game of anything in her whole life, not even tic-tac-toe against the cat, blows her silver whistle. “Challenge, {name}: build a boat that can carry twenty pennies! Loser does the dishes.”',
  'Each builder gets one sheet of kitchen foil, and not a scrap more. There’s a sink full of water and a jar of shiny pennies. Grandma rolls up her sleeves and cracks her knuckles, one by one. Ready, set, BUILD!',
  '{name} squashes the foil into a tight, shiny ball and drops it in. Plop! It sinks straight to the bottom of the sink. Grandma’s ball sinks too, even faster. “Hmph,” says Grandma, frowning at the water as if it cheated.',
  '“Wait,” says {name}. “Big ships are made of heavy metal, and they float across whole oceans. Why don’t they sink?” Grandma taps her chin. “Ships are wide,” she says slowly. “And hollow. Full of air.”',
  'This time, {name} smooths the foil flat and bends up all four sides, pinching the corners, like a little tray with walls. Plip. It sits on top of the water, bobbing gently. It floats!',
  'Here’s why: a wide, hollow boat pushes lots of water out of the way, and the water pushes back up on it, holding it afloat. Scientists call that push buoyancy. Squashed into a tiny ball, the foil can’t push away enough water.',
  'Now count the pennies in with {name}: one, two, three, four, five, six, seven, eight, nine, ten! The boat sits a little lower in the water with every penny, but it’s still floating, steady as a duck!',
  'Eleven, twelve, thirteen, fourteen, fifteen… TILT! Water creeps toward the edge. All the pennies have slid to one side. {name} spreads them out in a flat, even layer, edge to edge, so the weight is shared. Level again!',
  'Sixteen, seventeen, eighteen, nineteen… TWENTY! The little foil boat floats, low and proud! Grandma blows her whistle so hard that her glasses jump right off her nose and land in the fruit bowl, next to a banana.',
  'And Grandma’s boat? She was so busy peeking at {name}’s boat that she dumped all of her pennies in one corner. Tip! Glug, glug, glug. Down they go, one by one, to the bottom of the sink.',
  'Then Lumi decides it looks like a fine boat for a fox. One paw… SPLOOSH! Twenty pennies, one boat and one very surprised fox, all in the sink together. Who sank the boat? Lumi did, of course!',
  'Grandma does the dishes, still wearing her whistle. On the fridge scoreboard, under a magnet shaped like a lobster, she writes: Grandma 47, {name} 48. “Rematch tomorrow,” she says, with a wink. “Bring your best foil, champion.”',
];

export default {
  id: 'build-a-boat-that-floats',
  title: 'Build a Boat That Floats',
  mood: 'daytime',
  genre: 'robots',
  voice: 'curious-why',
  touches: ['oops-to-wow', 'ask-why'],
  blurb:
    'Grandma Bev, who never loses, challenges {name} to build a foil boat that carries twenty pennies. A sinking ball, a floating tray and a lot of counting later, there’s a winner, until Lumi climbs aboard.',
  lesson: 'When something fails, ask why, change one thing, and try again.',
  artStyle:
    'Sunny, scrappy mixed-media collage with real-looking textures cut in: crinkly silver foil, copper pennies, rippling sink water, on top of warm gouache. A bright retro kitchen with mint cupboards, a big white sink, a jar of pennies and a fridge scoreboard held up by a lobster magnet. Grandma Bev is small and fierce, with short silver curls, round red glasses, a striped tracksuit and a silver whistle on a cord. Tiny tally marks and counted pennies run along the page edges so kids can count along. Lumi is a small orange fox with a white-tipped tail. Palette: foil silver, copper, mint, cherry red and soapy blue.',
  scenes: [
    'Grandma Bev blowing her whistle, holding up a challenge card.',
    'Two sheets of foil, a full sink and a jar of pennies.',
    'A shiny foil ball sinking; Grandma frowning.',
    '{name} wondering, with a picture of a big ship on the sea.',
    '{name}’s flat foil tray boat floating in the sink.',
    'Arrows showing the boat pushing water aside and water pushing up.',
    'Ten pennies in the little boat, counted along the page edge.',
    'The boat tilting; {name} spreading pennies flat.',
    'Twenty pennies afloat; Grandma’s glasses flying off.',
    'Grandma’s boat tipping, pennies piled in one corner.',
    'Lumi stepping in; SPLOOSH, pennies everywhere.',
    'Grandma washing dishes beside the fridge scoreboard.',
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
      ask: 'How should {name} answer Grandma’s challenge?',
      options: [
        {
          icon: '🤝',
          label: 'Challenge accepted!',
          line: '“Challenge accepted!” says {name}, and they shake on it.',
        },
        {
          icon: '💪',
          label: 'Bring it on!',
          line: '“Bring it on, Grandma!” says {name}, and they shake on it.',
        },
      ],
    },
    {
      afterPage: 5,
      ask: 'What should {name} name the little boat?',
      options: [
        {
          icon: '🦆',
          label: 'The Shiny Duck',
          line: '{name} names it The Shiny Duck. Grandma salutes it.',
        },
        {
          icon: '🪙',
          label: 'The Penny Express',
          line: '{name} names it The Penny Express. Grandma salutes it.',
        },
      ],
    },
  ],
} satisfies StarterStory;
