import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Bea the pirate! Ahoy!',
  'Say ARRR! “AWWW!”',
  '“ARF!” Seals pop up!',
  '“AHHH!” A crab says ahh.',
  '“OOOO!” A ghost? Hide!',
  'No ARRR? No hat.',
  'The ship is stuck!',
  'Push! Pull! No.',
  '“Do your ARF!” says {name}.',
  'ARF! Seals push! Whoosh!',
  'Captain Bea! Hooray!',
  'ARF! ARF! Clap, clap!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Bea wants to be a pirate captain. {name}, Lumi and Nova are her crew. Ahoy!',
  'But a pirate must say ARRR! Bea takes a big breath. “AWWW!” Oh no.',
  'She tries again. “ARF!” Three seals pop up and clap their flippers.',
  'She tries again. “AHHH!” A crab opens its mouth, like at the dentist.',
  'She tries again. “OOOO!” Everyone thinks it is a ghost and hides!',
  'Old Captain Gruff shakes his head. “No ARRR, no captain’s hat.”',
  'Then, oh no! Captain Gruff’s big ship is stuck on the sand!',
  'All the pirates push. All the pirates pull. All the pirates shout ARRR! It will not move.',
  '{name} remembers the seals. “Bea! Do your ARF!”',
  '“ARF! ARF!” Lots of seals come. They push with their noses. Whoosh! The ship floats!',
  'Captain Gruff gives Bea a captain’s hat. “A captain needs friends, not ARRR.”',
  'Now all the pirates say ARF! And the seals clap every time.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Starfish Island lives Bea, who wants to be a pirate captain more than anything. {name}, Lumi and Nova are her crew. Ahoy, mateys!',
  'But every pirate must say a big, growly ARRR! Bea takes a deep breath and shouts, “AWWW!” Her parrot, Biscuit, falls off her shoulder.',
  'She tries again. “ARF!” Three seals pop out of the water, clap their flippers and bark back. “Arf, arf, arf!”',
  'She tries again. “AHHH!” A crab on the beach thinks it’s at the dentist and opens its mouth very wide.',
  'She tries again. “OOOO!” Everyone thinks it’s a ghost and hides behind the treasure chest, shaking.',
  'Old Captain Gruff shakes his beard. “Sorry, Bea. No ARRR, no captain’s hat.” Bea’s shoulders droop.',
  'Then a shout comes from the harbor. Captain Gruff’s big ship is stuck on a sandbar, and the tide is going out!',
  'All the pirates push. All the pirates pull. All the pirates shout ARRR as loudly as they can. The ship does not move one inch.',
  '{name} remembers the seals clapping their flippers. “Bea! Do your ARF! Do it loud!”',
  '“ARF! ARF! ARF!” Dozens of seals swim over and push the ship with their noses. Whoosh! It slides off the sand and floats!',
  'Captain Gruff takes off his hat and puts it on Bea’s head. “A captain doesn’t need an ARRR,” he says. “A captain needs friends.”',
  'Bea’s new ship is called The Happy Arf. Now all the pirates on Starfish Island say ARF, and the seals clap every single time.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Starfish Island lives Bea, who wants to be a pirate captain more than anything in the world. She has a striped scarf, a shiny telescope and a parrot named Biscuit. {name}, Lumi and Nova are her crew. Ahoy, mateys!',
  'But every pirate must be able to say a big, growly ARRR! Bea puts her hands on her hips, takes a deep breath and shouts, “AWWW!” Biscuit laughs so hard he falls off her shoulder.',
  'She tries again, louder. “ARF!” Three seals pop out of the water, clap their flippers and bark right back at her. “Arf, arf, arf!”',
  'She tries again, even louder. “AHHH!” A crab on the beach thinks it’s at the dentist and opens its mouth very, very wide.',
  'She tries one more time, as growly as she can. “OOOO!” Everyone thinks it’s a ghost and hides behind the treasure chest, shaking like jelly.',
  'Old Captain Gruff strokes his long gray beard and shakes his head. “Sorry, Bea. Pirate rules. No ARRR, no captain’s hat.” Bea’s shoulders droop.',
  'Then a shout comes from the harbor. “Help! Help!” Captain Gruff’s big ship is stuck on a sandbar, and the tide is going out fast!',
  'All the pirates push. All the pirates pull. All the pirates shout ARRR as loudly as they can, until their throats are scratchy. The ship does not move one single inch.',
  '{name} remembers the three seals clapping their flippers on the beach. “Bea! Do your ARF! Do it as loud as you can!”',
  '“ARF! ARF! ARF!” Splash, splash, splash! Dozens of seals swim over and push the ship with their noses. Whoosh! It slides right off the sand and floats!',
  'Captain Gruff takes off his own captain’s hat and puts it on Bea’s head. “A captain doesn’t need an ARRR,” he says with a smile. “A captain needs friends.”',
  'Bea’s new ship is called The Happy Arf. Now, when the pirates of Starfish Island meet, they all say ARF instead of ARRR, and the seals clap every single time.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Starfish Island lives Bea, who wants to be a pirate captain more than anything in the whole wide world. She has a striped scarf, a shiny telescope and a parrot named Biscuit. {name}, Lumi and Nova are her crew. Ahoy, mateys!',
  'But every pirate must be able to say a big, growly ARRR! Bea puts her hands on her hips, takes a very deep breath and shouts, “AWWW!” Biscuit laughs so hard he falls right off her shoulder.',
  'She tries again, louder. “ARF!” Three seals pop out of the water, clap their flippers and bark right back at her. “Arf, arf, arf!” They seem very pleased.',
  'She tries again, even louder. “AHHH!” A crab on the beach thinks it’s at the dentist and opens its mouth very, very wide, waiting for a check-up.',
  'She tries one more time, as growly as she possibly can. “OOOO!” Everyone thinks it’s a ghost and hides behind the treasure chest, shaking like jelly.',
  'Old Captain Gruff strokes his long gray beard and shakes his head. “Sorry, Bea. Pirate rules are pirate rules. No ARRR, no captain’s hat.” Bea’s shoulders droop.',
  'Then a shout comes from the harbor. “Help! Help!” Captain Gruff’s big ship is stuck on a sandbar, and the tide is going out fast! Soon the ship will be sitting on dry sand.',
  'All the pirates push. All the pirates pull. All the pirates shout ARRR as loudly as they can, until their throats are scratchy. The ship does not move one single inch.',
  '{name} remembers the three seals clapping their flippers on the beach, and has an idea. “Bea! Do your ARF! Do it as loud as you can!”',
  '“ARF! ARF! ARF!” Splash, splash, splash! Dozens of seals swim over from all around the island and push the ship with their noses. Whoosh! It slides right off the sand and floats!',
  'Captain Gruff takes off his own captain’s hat and puts it on Bea’s head. “A captain doesn’t need an ARRR,” he says with a smile. “A captain needs friends. And you have lots.”',
  'Bea’s new ship is called The Happy Arf. Now, when the pirates of Starfish Island meet, they all say ARF instead of ARRR, and the seals pop up and clap every single time.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Starfish Island lives Bea, who wants to be a pirate captain more than anything in the whole wide world. She has a striped scarf, a shiny brass telescope and a parrot named Biscuit. {name}, Lumi and Nova are her crew. Ahoy, mateys!',
  'But every pirate must be able to say a big, growly ARRR! Bea puts her hands on her hips, takes a very deep breath, scrunches up her face and shouts, “AWWW!” Biscuit laughs so hard he falls right off her shoulder.',
  'She tries again, louder. “ARF!” Three seals pop out of the water, clap their flippers and bark right back at her. “Arf, arf, arf!” They seem very pleased to have been invited.',
  'She tries again, even louder. “AHHH!” A crab on the beach thinks it’s at the dentist and opens its mouth very, very wide, waiting patiently for a check-up.',
  'She tries one more time, as growly as she possibly can. “OOOO!” Everyone thinks it’s a ghost and hides behind the treasure chest, shaking like jelly. Even Biscuit hides.',
  'Old Captain Gruff strokes his long gray beard and shakes his head. “Sorry, Bea. Pirate rules are pirate rules. No ARRR, no captain’s hat.” Bea’s shoulders droop, and her telescope droops too.',
  'Then a shout comes from the harbor. “Help! Help!” Captain Gruff’s big ship is stuck on a sandbar, and the tide is going out fast! Soon the ship will be sitting on dry sand, like a whale in a sandbox.',
  'All the pirates push. All the pirates pull. All the pirates shout ARRR as loudly as they can, until their throats are scratchy and their faces are red. The ship does not move one single inch.',
  '{name} remembers the three seals clapping their flippers on the beach, and has an idea. “Bea! Don’t say ARRR. Do your ARF! Do it as loud as you can!”',
  '“ARF! ARF! ARF!” Splash, splash, splash! Dozens of seals swim over from all around the island and push the ship with their whiskery noses. Whoosh! It slides right off the sand and floats!',
  'Captain Gruff takes off his own captain’s hat and puts it on Bea’s head. “A captain doesn’t need an ARRR,” he says with a smile. “A captain needs friends. And it turns out you have lots of them.”',
  'Bea’s new ship is called The Happy Arf. Now, when the pirates of Starfish Island meet, they all say ARF instead of ARRR, and the seals pop up out of the water and clap every single time.',
];

export default {
  id: 'pirate-who-couldnt-say-arrr',
  title: 'The Pirate Who Couldn’t Say Arrr',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    'Bea wants to be a pirate captain, but every time she tries a growly ARRR, out comes AWWW, AHHH or ARF! Then a big ship gets stuck, and {name} remembers who answered her ARF.',
  lesson:
    'You don’t have to be like everyone else; the thing that makes you different might be exactly what’s needed.',
  artStyle:
    'Bright, playful pirate picture-book art in glowing gouache: a sunny tropical island shaped like a starfish with a little harbor, a girl pirate with a striped scarf and brass telescope, a cheeky green parrot, a crab with its mouth wide open, a treasure chest, a big wooden ship stuck on a sandbar at low tide, a crowd of friendly grey seals pushing with their noses, turquoise water and white foam, funny and warm. Lumi is a small orange fox with a softly glowing tail; Nova a fluffy grey cat. The child wears a pirate bandana.',
  scenes: [
    'Bea the pirate with her parrot Biscuit; the child, Lumi and Nova as her crew.',
    'Bea shouting “AWWW!”; Biscuit tumbling off her shoulder laughing.',
    'Three seals popping out of the water, clapping their flippers.',
    'A crab on the beach with its mouth wide open, as if at the dentist.',
    'Everyone hiding behind a treasure chest from a “ghost”.',
    'Old Captain Gruff shaking his beard; Bea’s shoulders drooping.',
    'Captain Gruff’s big ship stuck on a sandbar at low tide.',
    'All the pirates pushing and pulling the ship; nothing moves.',
    'The child with a bright idea, pointing at the sea.',
    'Dozens of seals pushing the ship off the sand with their noses.',
    'Captain Gruff placing his captain’s hat on Bea’s head.',
    'The Happy Arf sailing; pirates shouting ARF; seals clapping.',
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
      ask: 'How should {name} help Bea find her pirate voice: growl like a bear, or roar like a lion?',
      options: [
        {
          icon: '🐻',
          label: 'Growl like a bear',
          line: '{name} growls like a bear. “GRRR!” Bea copies, and takes another big breath…',
        },
        {
          icon: '🦁',
          label: 'Roar like a lion',
          line: '{name} roars like a lion. “ROAR!” Bea copies, and takes another big breath…',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} and Lumi help the stuck ship: push from the water, or pull with a rope?',
      options: [
        {
          icon: '🌊',
          label: 'Push',
          line: '{name} and Lumi wade in and push with all their might, along with everyone else.',
        },
        {
          icon: '🪢',
          label: 'Pull with a rope',
          line: '{name} and Lumi grab the rope and pull with all their might, along with everyone else.',
        },
      ],
    },
  ],
} satisfies StarterStory;
