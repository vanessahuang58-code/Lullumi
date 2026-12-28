import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Challenge, {name}!',
  'Foil, water, pennies!',
  'Apple floats! Grape sinks!',
  'A ball. Plop! Sink.',
  'Why do ships float?',
  'Flat and wide. Float!',
  'Water pushes up!',
  'Push! Up goes water!',
  'One, two… ten!',
  'Tilt! Spread them out.',
  'Twenty! Tweeeet!',
  'Grandma’s boat? Tip!',
  'Grandma tries again. Float!',
  'Big ship! Boxes spread out!',
  'Salty water! Floating egg!',
  'Lumi hops in. SPLOOSH!',
  'Grandma does dishes.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Tweeeet! Grandma Bev blows her whistle. She loves games! “{name}, here’s a challenge! Can you make a boat that holds twenty pennies?”',
  'They each get one piece of shiny foil to make a boat. The sink is full of water. Ready, set, go!',
  'First, they do a test. What will float? They drop in a big apple. It floats! They drop in a tiny grape. It sinks! So it isn’t about being big or little. It’s about something else. But what?',
  '{name} squishes the foil into a tight little ball. Plop! It goes right to the bottom.',
  '“Big ships are made of metal,” says {name}. “They’re very heavy. But they float! Why?”',
  '“They’re wide, and they have sides!” So {name} makes the foil flat, and bends the sides up. Now it floats!',
  'Here’s why. A wide boat pushes a lot of water out of the way. And the water pushes back! That holds the boat up.',
  'You can see it! {name} gets some water and draws a line at the top of it. Then {name} pushes a little bowl into the water. Look! The water goes up. The bowl pushed it out of the way.',
  'Now they put in the pennies. Count with {name}! One, two, three, four, five, six, seven, eight, nine, ten!',
  'Eleven, twelve, thirteen, fourteen, fifteen… Uh-oh! The boat is tipping! All the pennies are on one side. So {name} spreads them out.',
  'Sixteen, seventeen, eighteen, nineteen… TWENTY! It’s still floating! Tweeeet! {name} did it!',
  'What about Grandma’s boat? She put all her pennies in one corner. Tip! Glug, glug. Down it goes!',
  '“Why did it sink?” asks Grandma. “All the pennies were on one side,” says {name}. So Grandma tries again. This time she spreads them out. It floats!',
  'Real ships do it too! They carry big, big boxes. The boxes have to be spread out, so the ship won’t tip. And there’s a line on the side. If the water goes over the line, the ship is too full!',
  'Grandma has a trick. She puts an egg in some water. It sinks. Then she puts lots of salt in the water. Now the egg floats! Salty water can hold up more. The sea is salty too!',
  'Then Lumi wants a ride too! Lumi hops in the boat. SPLOOSH! Lumi is much too big for it!',
  'Grandma lost, so she has to do the dishes. “Let’s play again tomorrow!” she says.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'TWEEEET! Grandma Bev, who has never lost a game in her life, blows her whistle. “Challenge, {name}: build a boat that carries twenty pennies!”',
  'Each builder gets one sheet of foil. There’s a sink full of water and a jar of pennies. Ready, set, BUILD!',
  'First, a test. What floats? A big, heavy apple floats! A tiny grape sinks! A wooden spoon floats, but a metal spoon goes straight down. So it isn’t only about big or small.',
  '{name} squashes the foil into a tight, shiny ball. Plop! Straight to the bottom. Grandma’s ball sinks too. “Hmph.”',
  '“Wait,” says {name}. “Big ships are made of heavy metal, and they float. Why?” Grandma taps her chin.',
  'This time, {name} folds the foil flat and bends up the sides, like a little tray. Plip. It floats!',
  'Why? A wide, hollow boat pushes lots of water out of the way, and the water pushes back up. A ball can’t push enough.',
  'Want to see it? {name} marks the top of the water with a line. Then {name} pushes a little bowl down into it. The water goes up past the line! The bowl took its place.',
  'Now count the pennies in with {name}: one, two, three, four, five, six, seven, eight, nine, ten! Still floating!',
  'Eleven, twelve, thirteen, fourteen, fifteen… TILT! The pennies are all on one side. {name} spreads them out flat. Level!',
  'Sixteen, seventeen, eighteen, nineteen… TWENTY! The boat floats! Grandma blows her whistle so hard her glasses wobble.',
  'Grandma’s boat? She was too busy watching {name} to look. All her pennies went in one corner. Tip! Glug, glug.',
  'Grandma doesn’t give up. “What should I change?” she asks. “Just one thing,” says {name}. “Then you’ll know if it worked.” Grandma spreads the pennies out. It floats!',
  'Real ships have the same problem. They carry thousands of heavy boxes, so the crew spreads the weight out evenly. A line painted on the side shows how low the ship can safely sit.',
  '“Now watch this,” says Grandma. She puts an egg in a glass of water. It sinks. She stirs in lots and lots of salt, and up comes the egg! Salty water pushes up harder. That’s why it’s easier to float in the sea.',
  'Then Lumi hops in for a ride. One paw… SPLOOSH! Twenty pennies, one boat, one fox, all in the sink. Who sank the boat?',
  'Grandma does the dishes, still in her whistle. On the fridge, she writes: Grandma 47, {name} 48. “Rematch tomorrow!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'TWEEEET! Grandma Bev, who has never lost a game of anything in her whole life, blows her silver whistle. “Challenge, {name}: build a boat that can carry twenty pennies! Loser does the dishes.”',
  'Each builder gets one sheet of kitchen foil. There’s a sink full of water and a jar of shiny pennies. Grandma rolls up her sleeves. Ready, set, BUILD!',
  '“First, let’s test some things,” says {name}. Guess before you look! A big, heavy apple… floats! A tiny grape… sinks! A wooden spoon floats, and a metal spoon goes clunk on the bottom. So it isn’t about being big or little. “Interesting,” says Grandma.',
  '{name} squashes the foil into a tight, shiny ball. Plop! It drops straight to the bottom of the sink. Grandma’s ball sinks too. “Hmph,” says Grandma.',
  '“Wait,” says {name}. “Big ships are made of heavy metal, and they float. Why don’t they sink?” Grandma taps her chin. “Ships are wide,” she says. “And hollow.”',
  'This time, {name} folds the foil flat and bends up all four sides, like a little tray with walls. Plip. It sits on top of the water. It floats!',
  'Here’s why: a wide, hollow boat pushes lots of water out of the way, and the water pushes back up on it. Squashed into a ball, the foil can’t push enough.',
  'Want to see it happen? {name} marks the water level in a big jar, then pushes a small bowl down into it. Up creeps the water, past the line! The bowl is taking up the water’s space, so the water has to go somewhere. {name} lets go, and the water pushes the bowl right back up.',
  'Now count the pennies in with {name}: one, two, three, four, five, six, seven, eight, nine, ten! The boat sits a little lower, but it’s still floating!',
  'Eleven, twelve, thirteen, fourteen, fifteen… TILT! Water creeps toward the edge. All the pennies have slid to one side. {name} spreads them out flat. Level again!',
  'Sixteen, seventeen, eighteen, nineteen… TWENTY! The little boat floats! Grandma blows her whistle so hard that her glasses jump right off her nose.',
  'And Grandma’s boat? She was so busy watching {name} that she dumped all her pennies in one corner. Tip! Glug, glug, glug. Down they go.',
  'Grandma fishes out her boat and shakes it. “I’ll change everything!” she says. “Just change one thing,” says {name}. “Then you’ll know what worked.” So Grandma makes the same boat, but this time she spreads the pennies out. It floats! “Too late to win, though,” says {name}, very kindly.',
  'Real ships have just the same problem. A cargo ship can carry thousands of heavy boxes, so the crew plans where each one goes, to keep the ship level. There’s even a mark painted on the side. “Our boat needs one of those,” says {name}, and draws a tiny line.',
  '“Now I’ll show YOU something,” says Grandma. She lowers an egg into a glass of water. It sinks. Then she stirs in salt, spoon after spoon after spoon. Slowly, up floats the egg! Salty water is heavier than plain water, so it pushes up harder. {name} looks at Grandma. Grandma looks at the scoreboard on the fridge.',
  'Then Lumi decides to hop in for a ride. One paw… SPLOOSH! Twenty pennies, one boat and one very surprised fox, all in the sink. Who sank the boat? Lumi did!',
  'Grandma does the dishes, still wearing her whistle. On the fridge scoreboard she writes: Grandma 47, {name} 48. “Rematch tomorrow,” she says. “Bring your best foil.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'TWEEEET! Grandma Bev, who has never lost a game of anything in her whole life, not even tic-tac-toe, blows her silver whistle. “Challenge, {name}: build a boat that can carry twenty pennies! Loser does the dishes.”',
  'Each builder gets one sheet of kitchen foil, no more. There’s a sink full of water and a jar of shiny pennies. Grandma rolls up her sleeves and cracks her knuckles. Ready, set, BUILD!',
  '“First, let’s test some things,” says {name}. Guess before you look! A big, heavy apple… floats! A tiny grape… sinks! A wooden spoon floats, and a metal spoon goes clunk on the bottom. So it isn’t about being big or little. An apple has a lot of air hidden inside it, and a grape doesn’t. “Interesting,” says Grandma.',
  '{name} squashes the foil into a tight, shiny ball and drops it in. Plop! It sinks straight to the bottom of the sink. Grandma’s ball sinks too. “Hmph,” says Grandma, frowning at the water.',
  '“Wait,” says {name}. “Big ships are made of heavy metal, and they float across whole oceans. Why don’t they sink?” Grandma taps her chin. “Ships are wide,” she says slowly. “And hollow.”',
  'This time, {name} folds the foil flat and bends up all four sides, like a little tray with walls. Plip. It sits on top of the water, bobbing gently. It floats!',
  'Here’s why: a wide, hollow boat pushes lots of water out of the way, and the water pushes back up on it, holding it afloat. Squashed into a tiny ball, the foil can’t push away enough water.',
  'Want to see it happen? {name} marks the water level in a big jar, then pushes a small bowl down into it. Up creeps the water, past the line! The bowl is taking up the water’s space, so the water has to go somewhere. Long ago, a Greek thinker named Archimedes noticed the same thing when he climbed into his bath. {name} lets go, and the water pushes the bowl right back up.',
  'Now count the pennies in with {name}: one, two, three, four, five, six, seven, eight, nine, ten! The boat sits a little lower in the water now, but it’s still floating!',
  'Eleven, twelve, thirteen, fourteen, fifteen… TILT! Water creeps toward the edge. All the pennies have slid to one side. {name} spreads them out in a flat layer, edge to edge. Level again!',
  'Sixteen, seventeen, eighteen, nineteen… TWENTY! The little foil boat floats, low and proud! Grandma blows her whistle so hard that her glasses jump right off her nose and into the fruit bowl.',
  'And Grandma’s boat? She was so busy watching {name}’s boat that she dumped all her pennies in one corner. Tip! Glug, glug, glug. Down they go, one by one.',
  'Grandma fishes out her boat and shakes it. “I’ll change everything!” she says. “Just change one thing,” says {name}. “Then you’ll know what worked.” So Grandma makes the same boat, but this time she spreads the pennies out. It floats! That’s how real boat builders learn, one change at a time. “Too late to win, though,” says {name}, very kindly.',
  'Real ships have just the same problem. A cargo ship can carry thousands of heavy boxes, so the crew plans where each one goes, to keep the ship level. There’s even a mark painted on the side. If the water covers the mark, the ship is carrying too much. “Our boat needs one of those,” says {name}, and draws a tiny line.',
  '“Now I’ll show YOU something,” says Grandma. She lowers an egg into a glass of water. It sinks. Then she stirs in salt, spoon after spoon after spoon. Slowly, up floats the egg! Salty water is heavier than plain water, so it pushes up harder. That’s why it’s easier to float in the sea than in a lake. {name} looks at Grandma. Grandma looks at the scoreboard on the fridge.',
  'Then Lumi decides to hop in for a ride. One paw… SPLOOSH! Twenty pennies, one boat and one very surprised fox, all in the sink together. Who sank the boat? Lumi did, of course!',
  'Grandma does the dishes, still wearing her whistle. On the fridge scoreboard she writes: Grandma 47, {name} 48. “Rematch tomorrow,” she says, with a wink. “Bring your best foil, champion.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'TWEEEET! Grandma Bev, who has never lost a game of anything in her whole life, not even tic-tac-toe against the cat, blows her silver whistle. “Challenge, {name}: build a boat that can carry twenty pennies! Loser does the dishes.”',
  'Each builder gets one sheet of kitchen foil, and not a scrap more. There’s a sink full of water and a jar of shiny pennies. Grandma rolls up her sleeves and cracks her knuckles, one by one. Ready, set, BUILD!',
  '“First, let’s test some things,” says {name}. Guess before you look! A big, heavy apple… floats! A tiny grape… sinks! A wooden spoon floats, and a metal spoon goes clunk on the bottom. So it isn’t about being big or little. An apple has a lot of air hidden inside it, and a grape doesn’t. “Interesting,” says Grandma, which is what she says when she’s guessed wrong.',
  '{name} squashes the foil into a tight, shiny ball and drops it in. Plop! It sinks straight to the bottom of the sink. Grandma’s ball sinks too, even faster. “Hmph,” says Grandma, frowning at the water as if it cheated.',
  '“Wait,” says {name}. “Big ships are made of heavy metal, and they float across whole oceans. Why don’t they sink?” Grandma taps her chin. “Ships are wide,” she says slowly. “And hollow. Full of air.”',
  'This time, {name} smooths the foil flat and bends up all four sides, pinching the corners, like a little tray with walls. Plip. It sits on top of the water, bobbing gently. It floats!',
  'Here’s why: a wide, hollow boat pushes lots of water out of the way, and the water pushes back up on it, holding it afloat. Scientists call that push buoyancy. Squashed into a tiny ball, the foil can’t push away enough water.',
  'Want to see it happen? {name} marks the water level in a big jar, then pushes a small bowl down into it. Up creeps the water, past the line! The bowl is taking up the water’s space, so the water has to go somewhere. Long ago, a Greek thinker named Archimedes noticed the same thing when he climbed into his bath. {name} lets go, and the water pushes the bowl right back up. People say Archimedes ran down the street shouting “Eureka!” That means “I’ve found it!”',
  'Now count the pennies in with {name}: one, two, three, four, five, six, seven, eight, nine, ten! The boat sits a little lower in the water with every penny, but it’s still floating, steady as a duck!',
  'Eleven, twelve, thirteen, fourteen, fifteen… TILT! Water creeps toward the edge. All the pennies have slid to one side. {name} spreads them out in a flat, even layer, edge to edge, so the weight is shared. Level again!',
  'Sixteen, seventeen, eighteen, nineteen… TWENTY! The little foil boat floats, low and proud! Grandma blows her whistle so hard that her glasses jump right off her nose and land in the fruit bowl, next to a banana.',
  'And Grandma’s boat? She was so busy peeking at {name}’s boat that she dumped all of her pennies in one corner. Tip! Glug, glug, glug. Down they go, one by one, to the bottom of the sink.',
  'Grandma fishes out her boat and shakes it. “I’ll change everything!” she says. “Just change one thing,” says {name}. “Then you’ll know what worked.” So Grandma makes the same boat, but this time she spreads the pennies out. It floats! That’s how real boat builders learn, one change at a time. “Too late to win, though,” says {name}, very kindly. Grandma pretends she can’t hear over the sound of the water.',
  'Real ships have just the same problem. A cargo ship can carry thousands of heavy boxes, so the crew plans where each one goes, to keep the ship level. There’s even a mark painted on the side. If the water covers the mark, the ship is carrying too much. “Our boat needs one of those,” says {name}, and draws a tiny line with a tiny marker, while Grandma holds her breath.',
  '“Now I’ll show YOU something,” says Grandma. She lowers an egg into a glass of water. It sinks. Then she stirs in salt, spoon after spoon after spoon. Slowly, up floats the egg! Salty water is heavier than plain water, so it pushes up harder. That’s why it’s easier to float in the sea than in a lake. {name} looks at Grandma. Grandma looks at the scoreboard on the fridge. “Does that count as a point?” she asks. It does not.',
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
    '{name} and Grandma dropping an apple, a grape, a wooden spoon and a metal spoon into the sink.',
    'A shiny foil ball sinking; Grandma frowning.',
    '{name} wondering, with a picture of a big ship on the sea.',
    '{name}’s flat foil tray boat floating in the sink.',
    'Arrows showing the boat pushing water aside and water pushing up.',
    'A glass of water with a line drawn on it; {name} pushing a small bowl down and the water rising past the line.',
    'Ten pennies in the little boat, counted along the page edge.',
    'The boat tilting; {name} spreading pennies flat.',
    'Twenty pennies afloat; Grandma’s glasses flying off.',
    'Grandma’s boat tipping, pennies piled in one corner.',
    'Grandma’s boat floating level at last, with pennies spread out; a notecard reading CHANGE ONE THING.',
    'A huge cargo ship piled evenly with boxes, a painted line on its side near the water.',
    'Two glasses side by side: an egg at the bottom of plain water, another egg floating in salty water.',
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
      afterPage: 6,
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
