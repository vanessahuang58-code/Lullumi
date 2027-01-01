import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Pebbles gone! A case!',
  '{name} and Luna. Brrr!',
  'Clue one: flipper prints.',
  'Clue two: a lumpy pebble.',
  'Osgood! A thief?',
  'Luna jokes. Shh, Luna.',
  '“Too lumpy. Too pointy.”',
  '{name} sits. “Why?”',
  '“For Marisol.”',
  'Everybody, one pebble!',
  'A pebble nest party!',
  'Case closed. Rock solid!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is a mystery! Penguins make their nests out of little stones called pebbles. But every day, some of the pebbles are gone!',
  '{name} and Luna the wolf pup come to find out why. Luna tells jokes when she’s nervous. “I’m a very cool detective!” she says.',
  'Here is the first clue. There are footprints in the snow. They go from nest to nest to nest!',
  'Here is the next clue. Auntie Gwendolyn the penguin has a bumpy pebble in her nest. It’s not hers! Who put it there?',
  'Then Osgood the penguin walks by. He has a pebble in his beak! “He’s taking our pebbles!” everyone says.',
  'Luna tells a joke about rocks because she’s nervous. Nobody laughs. Osgood looks down at his feet. He’s sad.',
  'Here is the last clue. Osgood picks up a pebble and looks at it. “Too bumpy,” he says. He puts it in a different nest.',
  '{name} sits in the snow next to Osgood. “What are you looking for?” asks {name}.',
  '“I want the best pebble for my friend Marisol,” says Osgood. “Water washed her nest away.” So that’s why he took them!',
  '{name} has an idea. “One pebble can’t make a nest. But what if everyone gives Marisol one pebble?”',
  'So every penguin gives her a pebble. Soon there are lots and lots. Now Marisol has a new nest! They have a party.',
  'The mystery is over! “You are friends who rock!” says Luna. It’s a silly joke. This time, everyone laughs.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Case file: at Pebble Point, a cold, rocky beach in Antarctica, pebbles keep vanishing from the penguin nests. Every morning, a few more are gone!',
  'Detectives {name} and Luna arrive in big boots. Luna the wolf pup tells jokes when she’s nervous. “Brr! Good thing I’m a very cool detective!”',
  'Clue number one: flipper prints in the snow, going from nest to nest to nest, all around the colony, like a wiggly map.',
  'Clue number two: Auntie Gwendolyn’s nest has a lumpy grey pebble in it that isn’t hers. So pebbles aren’t just going. They’re moving!',
  'Then Osgood the penguin waddles past with a pebble in his beak. “A pebble thief!” everybody gasps. True fact: some penguins really do sneak pebbles from their neighbors.',
  'Luna gets nervous and makes a joke. “Well, that was a rocky start!” Nobody laughs. Osgood looks at his feet. Luna decides to be quiet.',
  'So they watch. Clue number three: Osgood picks up a pebble and turns it around. “Too lumpy.” He drops it in a different nest. “Too pointy.”',
  '{name} sits down next to Osgood in the snow and asks, very gently, “What are you looking for?”',
  '“The perfect pebble,” says Osgood. “For Marisol. A puddle washed her nest away.” True fact: penguin nests of pebbles keep eggs up out of icy puddles.',
  '{name} has an idea. “There’s no perfect pebble. But what if everybody gives Marisol one?” True fact: some penguins give pebbles as gifts!',
  'Pebble by pebble, round ones, flat ones and one very lumpy one, Marisol gets a brand-new nest. It’s a pebble nest party!',
  'Case closed! Luna can’t help it: “Now that’s a rock-solid friendship!” Everybody groans. And Auntie Gwendolyn keeps the lumpy pebble. She likes it.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Case file: at Pebble Point, a cold, rocky beach in Antarctica, pebbles keep vanishing from the penguin nests. Every morning, a few more are gone, and the penguins are very upset.',
  'Detectives {name} and Luna arrive in big fuzzy boots. Luna the wolf pup is a serious detective, but she tells jokes when she’s nervous. “Brr! Good thing I’m a very cool detective!”',
  'Clue number one: flipper prints in the snow, going from nest to nest to nest, all around the colony and back again, like a wiggly map drawn by someone in a hurry.',
  'Clue number two: Auntie Gwendolyn’s nest has a lumpy grey pebble in it that definitely isn’t hers. “I only collect smooth ones,” she sniffs. So the pebbles aren’t just going. They’re moving!',
  'Then Osgood the penguin waddles past with a pebble in his beak. “A pebble thief!” everybody gasps. True fact: some penguins really do sneak pebbles from their neighbors’ nests.',
  'Luna gets nervous and makes a joke. “Well, that was a rocky start!” Nobody laughs. Osgood looks down at his feet, and his feathers droop. Luna decides that this is a time to be quiet.',
  'So they watch. Clue number three: Osgood picks up a pebble and turns it around and around. “Too lumpy.” He drops it in a different nest. He picks up another. “Too pointy.”',
  '{name} sits down right next to Osgood in the cold snow and asks, very gently, “Osgood, what are you looking for?”',
  '“The perfect pebble,” says Osgood. “For my best friend, Marisol. A puddle washed her nest away.” True fact: penguin nests made of pebbles keep eggs up out of icy puddles.',
  '{name} has an idea. “Maybe there isn’t one perfect pebble. But what if everybody gives Marisol one?” True fact: some penguins give pebbles as gifts, to say they care.',
  'Pebble by pebble, round ones, flat ones, speckled ones and one very lumpy one, Marisol gets a brand-new nest, the best on the beach. It’s a pebble nest party!',
  'Case closed! Luna can’t help it: “Now that’s what I call a rock-solid friendship!” Everybody groans, then cheers. And Auntie Gwendolyn keeps the lumpy pebble after all. She’s grown fond of it.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Case file: at Pebble Point, a cold, rocky beach in Antarctica, pebbles keep vanishing from the penguin nests. Every morning, a few more are gone, and the whole colony is squawking about it.',
  'Detectives {name} and Luna arrive in big fuzzy boots. Luna the wolf pup is a very serious detective, with a very serious notebook, but she tells jokes when she’s nervous. “Brr! Good thing I’m a very cool detective!”',
  'Clue number one: flipper prints in the snow, going from nest to nest to nest, all around the colony and back again, like a wiggly map drawn by someone in a terrible hurry.',
  'Clue number two: Auntie Gwendolyn’s nest has a lumpy grey pebble in it that definitely isn’t hers. “I only collect smooth ones,” she sniffs. So the pebbles aren’t just disappearing. They’re moving around!',
  'Then Osgood the penguin waddles past with a pebble in his beak, looking over his shoulder. “A pebble thief!” everybody gasps. True fact: some penguins really do sneak pebbles from their neighbors’ nests.',
  'Luna gets nervous and makes a joke. “Well, that was a rocky start!” Nobody laughs. Osgood looks down at his feet, and his feathers droop. Luna closes her notebook and decides that this is a time to be quiet.',
  'So they watch, very still. Clue number three: Osgood picks up a pebble and turns it around and around. “Too lumpy.” He drops it in a different nest. He picks up another. “Too pointy.” And another. “Too plain.”',
  '{name} sits down right next to Osgood in the cold, crunchy snow and asks, very gently, “Osgood, what are you looking for?”',
  '“The perfect pebble,” says Osgood, with a sniff. “For my best friend, Marisol. A puddle washed her nest away.” True fact: penguin nests made of pebbles keep their eggs up out of icy puddles.',
  '{name} has an idea. “Maybe there isn’t one perfect pebble. But what if everybody gives Marisol one?” True fact: some penguins give pebbles as gifts, to show they care about someone.',
  'Pebble by pebble, round ones, flat ones, speckled ones, shiny ones and one very lumpy one from Osgood, Marisol gets a brand-new nest, the best on the whole beach. It’s a pebble nest party!',
  'Case closed! Luna can’t help it: “Now that’s what I call a rock-solid friendship!” Everybody groans, and then cheers. And Auntie Gwendolyn keeps the lumpy pebble after all. She says she’s grown fond of it.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Case file: at Pebble Point, a cold, rocky beach in Antarctica where the wind never stops, pebbles keep vanishing from the penguin nests. Every morning, a few more are gone, and the whole colony is squawking about it.',
  'Detectives {name} and Luna arrive in big fuzzy boots. Luna the wolf pup is a very serious detective, with a very serious notebook, but she tells jokes when she’s nervous, and she’s nervous a lot. “Brr! Good thing I’m a very cool detective!”',
  'Clue number one: flipper prints in the snow, going from nest to nest to nest, all around the colony and back again, like a wiggly map drawn by someone in a terrible hurry. {name} follows them with one finger.',
  'Clue number two: Auntie Gwendolyn’s nest has a lumpy grey pebble in it that definitely isn’t hers. “I only collect smooth ones,” she sniffs, “and I count them every morning.” So the pebbles aren’t just disappearing. They’re moving around!',
  'Then Osgood the penguin waddles past with a pebble in his beak, looking back over his shoulder. “A pebble thief!” everybody gasps. True fact: some penguins really do sneak pebbles from their neighbors’ nests when nobody is looking.',
  'Luna gets nervous and makes a joke. “Well, that was a rocky start!” Nobody laughs, not even a little. Osgood looks down at his feet, and his feathers droop. Luna closes her notebook and decides that this is a time to be quiet.',
  'So they watch, very, very still. Clue number three: Osgood picks up a pebble and turns it around and around. “Too lumpy.” He drops it in a different nest. He picks up another. “Too pointy.” And another. “Too plain.”',
  '{name} sits down right next to Osgood in the cold, crunchy snow, close enough to share a little warmth, and asks, very gently, “Osgood, what are you looking for?”',
  '“The perfect pebble,” says Osgood, with a sniff. “For my best friend, Marisol. A big melty puddle washed her nest away.” True fact: penguin nests made of pebbles keep their eggs up out of icy puddles, safe and dry.',
  '{name} has an idea, a simple one. “Maybe there isn’t one perfect pebble anywhere. But what if everybody gives Marisol one?” True fact: some penguins give pebbles as gifts, to show they care about someone.',
  'Pebble by pebble, round ones, flat ones, speckled ones, shiny ones and one very lumpy one from Osgood, Marisol gets a brand-new nest, the best on the whole beach. She loves the lumpy one most. It’s a pebble nest party!',
  'Case closed! Luna can’t help it: “Now that’s what I call a rock-solid friendship!” Everybody groans, and then cheers. And Auntie Gwendolyn keeps the lumpy grey pebble after all. She says she’s grown fond of it, and she counts it twice.',
];

export default {
  id: 'case-of-the-penguin-pebble-gift',
  title: 'The Case of the Penguin’s Pebble',
  mood: 'daytime',
  genre: 'mysteries',
  voice: 'case-file',
  touches: ['animal-detectives', 'ask-why'],
  blurb:
    'Pebbles keep vanishing from the nests at Pebble Point, and everyone blames Osgood the penguin. Detectives {name} and Luna follow the flipper prints to a much kinder answer.',
  lesson: 'A gift doesn’t have to be perfect when everyone gives a little.',
  artStyle:
    'Crisp, wintry picture-book art in cool watercolor with white gouache snow and neat ink outlines: a windy rocky beach in Antarctica with grey and speckled pebbles, low round nests in rows, icy blue puddles, distant icebergs and a pale sky. Penguins are round and black-and-white with small orange feet, each a little different: Osgood is small and earnest with a pebble always in his beak, Marisol has a white spot over each eye, and Auntie Gwendolyn is plump and proper with a tidy nest of perfectly smooth pebbles. Luna is a small grey wolf pup with a glowing gold star on her head, a detective in a long scarf with a serious notebook and a nervous grin. Flipper prints wander across the snow like a map. Palette of ice blue, slate grey, snow white and one warm orange.',
  scenes: [
    'A colony of penguins on a rocky beach, staring at half-empty nests.',
    '{name} and Luna arriving in fuzzy boots; Luna with a notebook.',
    'Wiggly flipper prints going from nest to nest.',
    'Auntie Gwendolyn frowning at a lumpy pebble in her smooth nest.',
    'Osgood waddling past with a pebble; everyone gasping.',
    'Luna’s joke falling flat; Osgood looking at his feet.',
    'Osgood inspecting pebbles: too lumpy, too pointy, too plain.',
    '{name} sitting beside Osgood in the snow.',
    'Marisol beside a puddle where her nest used to be.',
    'Every penguin lining up, each holding one pebble.',
    'A brand-new nest and a pebble nest party.',
    'Everyone groaning at Luna’s joke; Gwendolyn hugging the lumpy pebble.',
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
      ask: 'It’s freezing! What should {name} put on: fluffy earmuffs or a woolly hat?',
      options: [
        {
          icon: '🎧',
          label: 'Fluffy earmuffs',
          line: '{name} pops on fluffy earmuffs. Toasty ears!',
        },
        {
          icon: '🧢',
          label: 'A woolly hat',
          line: '{name} pulls on a woolly hat. Toasty head!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} start talking to Osgood: sit quietly, or offer a pebble?',
      options: [
        {
          icon: '🤍',
          label: 'Sit quietly',
          line: '{name} sits quietly for a while. Osgood looks up.',
        },
        {
          icon: '🪨',
          label: 'Offer a pebble',
          line: '{name} holds out a round pebble. Osgood looks up.',
        },
      ],
    },
  ],
} satisfies StarterStory;
