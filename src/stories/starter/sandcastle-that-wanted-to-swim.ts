import type { PageTexts, StarterStory } from './types';

/** Ages 4-5 at the hardest level and ages 6-7 at the easiest share these words. */
const fourToFiveChallenging: PageTexts = [
  'It’s a hot, sunny day at the beach. {name}, Lumi the fox and Dream the bunny build the best sandcastle ever, with four towers, a seashell door and a seaweed flag. They call it Castle Sandy.',
  'Then Castle Sandy’s little windows blink. “Hello!” says the castle. “What’s that big sparkly blue thing?” “The sea!” says {name}. “Everyone is swimming in it!” “Oh!” says the castle. “I want to swim too!”',
  'Castle Sandy starts to shuffle toward the water. Crumble, crumble. A little wave splashes one tower, and it slumps over. “Oops! I’m melting!” Everyone helps pat it back up.',
  'Lumi brings armbands and puts them on two towers. Dream brings a rubber ring, but it’s bigger than the whole castle, so it just sits on top like a hat. Everyone giggles.',
  'Castle Sandy tries again. A seagull lands on the tallest tower to watch. A crab marches along too. Then whoosh! A bigger wave knocks the seaweed flag right off.',
  'And now the tide is coming in! The waves get closer, and bigger, and closer. “Castles can’t swim,” says Lumi gently. Castle Sandy’s windows droop. “But I want to splash and play too.”',
  'Then {name} notices something. The castle’s moat is completely dry. And Castle Sandy keeps looking at the little fish in a rock pool. “You don’t need to go to the sea,” says {name}. “We’ll bring the sea to you!”',
  'So they dig a long channel, all the way from the waves to the moat. Swoosh! Seawater rushes in and fills it up. A tiny fish swims in. The crab paddles round and round. Castle Sandy has a swimming pool!',
  'Castle Sandy splashes and laughs all afternoon. At sunset, the tide rises, and the castle says, “Now I’m ready for the big swim!” And with a happy “Wheee!”, Castle Sandy slides gently into the sea, waving a shell.',
  'The next morning, {name} comes back to the beach. Where the castle stood, there’s one little sand tower with a seaweed flag. And sitting beside it is the crab, still wearing Lumi’s armbands.',
];

/** Ages 6-7 at the middle level and ages 8-9 at the easiest share these words. */
const sixToSevenHarder: PageTexts = [
  'It’s a hot, sunny day at the beach. {name}, Lumi the fox and Dream the bunny build the best sandcastle ever, with four tall towers, a seashell door and a wavy seaweed flag. They call it Castle Sandy.',
  'Then Castle Sandy’s little windows blink. “Hello!” says the castle. “What’s that big sparkly blue thing over there?” “The sea!” says {name}. “Everyone is swimming in it!” “Oh!” says the castle. “I want to swim too!”',
  'Castle Sandy starts to shuffle toward the water. Crumble, crumble, crumble. A little wave splashes one tower, and it slumps right over. “Oops! I’m melting!” Everyone helps pat it back into shape.',
  'Lumi brings armbands and puts them on two of the towers. Dream brings a rubber ring, but it’s bigger than the whole castle, so it just sits on top like a giant hat. Everyone giggles.',
  'Castle Sandy tries again. A seagull lands on the tallest tower to watch. A crab marches along beside them. Then whoosh! A bigger wave rolls in and knocks the seaweed flag right off.',
  'And now the tide is coming in! The waves get closer, and bigger, and closer still. “Castles can’t really swim,” says Lumi gently. Castle Sandy’s windows droop. “But I want to splash and play too.”',
  'Then {name} notices something. The castle’s moat is completely dry. And Castle Sandy keeps gazing at the little fish in a rock pool. “You don’t need to go to the sea,” says {name}. “We’ll bring the sea to you!”',
  'So they dig a long channel, all the way from the waves to the moat. Swoosh! Seawater rushes in and fills it to the brim. A tiny fish swims in. The crab paddles round and round. Castle Sandy has a swimming pool!',
  'Castle Sandy splashes and laughs all afternoon. At sunset, the tide rises, and the castle says, “Now I’m ready for the big swim!” And with a happy “Wheee!”, Castle Sandy slides gently into the sea, waving a shell.',
  'The next morning, {name} comes back to the beach. Where the castle stood, there’s one little sand tower with a seaweed flag. And sitting beside it is the crab, still wearing Lumi’s armbands.',
];

/** Ages 6-7 at the hardest level and ages 8-9 at the middle level share these words. */
const sixToSevenChallenging: PageTexts = [
  'It’s a hot, sunny day at the beach, and the sand is warm between everyone’s toes. {name}, Lumi the fox and Dream the bunny build the best sandcastle ever, with four tall towers, a seashell door and a wavy seaweed flag on top. They call it Castle Sandy.',
  'Then Castle Sandy’s little windows blink, one after another. “Hello!” says the castle in a crumbly voice. “What’s that big sparkly blue thing over there?” “The sea!” says {name}. “Everyone is swimming in it!” “Oh!” says the castle. “Then I want to swim too!”',
  'Castle Sandy starts to shuffle toward the water. Crumble, crumble, crumble. A little wave rushes up and splashes one tower, and it slumps right over like a sleepy ice cream. “Oops! I’m melting!” Everyone hurries to pat it back into shape.',
  'Lumi brings a pair of armbands and puts them on two of the towers. Dream brings a stripy rubber ring, but it’s bigger than the whole castle, so it just sits on top like a giant hat. Everyone giggles, even the castle.',
  'Castle Sandy tries again, very determined. A seagull lands on the tallest tower to watch. A crab marches along beside them, clicking. Then whoosh! A bigger wave rolls in and knocks the seaweed flag right off.',
  'And now the tide is coming in! The waves get closer, and bigger, and closer still. “Castles can’t really swim,” says Lumi gently. Castle Sandy’s windows droop. “But I want to splash and play too, like everyone else.”',
  'Then {name} notices something. The castle’s moat is completely dry and empty. And Castle Sandy keeps gazing at the little fish darting in a rock pool. “You don’t need to go to the sea,” says {name}. “We’ll bring the sea to you!”',
  'So they dig a long, wiggly channel, all the way from the waves to the moat. Swoosh! Seawater rushes in and fills the moat to the brim. A tiny silver fish swims in. The crab paddles round and round. Castle Sandy has its very own swimming pool!',
  'Castle Sandy splashes and laughs all afternoon. At sunset, the tide rises, and the castle says, “Now I’m ready for the big swim!” And with a happy “Wheee!”, Castle Sandy slides gently into the warm sea, waving a seashell goodbye.',
  'The next morning, {name} comes back to the beach. Where the castle stood, there’s one little sand tower with a seaweed flag, as if someone built it in the night. And sitting proudly beside it is the crab, still wearing Lumi’s armbands.',
];

export default {
  id: 'sandcastle-that-wanted-to-swim',
  title: 'The Sandcastle That Wanted to Swim',
  mood: 'daytime',
  genre: 'seasons',
  blurb:
    'On a hot summer beach day, you build the best sandcastle ever, and it wakes up wanting to swim in the sea! But sandcastles and waves don’t mix, and the tide is coming in.',
  lesson:
    'When something seems impossible, look for another way: sometimes you can bring the fun to where you are.',
  artStyle:
    'Bright, sun-drenched summer picture-book art with gritty sand and glittering water textures and playful scale: a golden sandcastle with four towers, blinking windows, a seashell door and a seaweed flag, armbands on its towers and a giant rubber ring on top like a hat, a curious seagull and a marching crab, waves and a rising tide, a little fish in a rock pool, a wiggly channel filling the moat with sparkling seawater, a castle sliding happily into a sunset sea. Sandy golds, sea turquoise and sunset pinks. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Sunny, silly and sweet.',
  scenes: [
    'A sunny beach: the child, Lumi the orange fox and Dream the white bunny finishing a sandcastle with four towers, a seashell door and a seaweed flag.',
    'Castle Sandy blinking its windows awake and gazing at the sparkling sea.',
    'The castle shuffling toward the water; a little wave slumping one tower; everyone patting it back up.',
    'Armbands on two towers and a giant stripy rubber ring sitting on top like a hat.',
    'A seagull on the tallest tower, a crab marching beside, a wave knocking the flag off.',
    'The tide rising with bigger waves; the castle’s windows drooping.',
    'The child pointing at the dry moat and a little fish in a rock pool.',
    'The friends digging a wiggly channel; seawater rushing into the moat; a fish and the crab swimming.',
    'Sunset: the happy castle sliding gently into the sea, waving a seashell.',
    'The next morning: one little sand tower with a seaweed flag and the crab wearing armbands.',
  ],
  text: {
    '2-3': {
      simple: [
        'A sandcastle!',
        '“I want to swim!”',
        'Splash! Oops!',
        'Armbands!',
        'Whoosh! Wave!',
        'Big waves!',
        'A dry moat.',
        'Dig! Swoosh!',
        'Wheee! Bye!',
        'Hi, crab! Hi, {name}!',
      ],
      harder: [
        'They build a big sandcastle.',
        'The castle wants to swim!',
        'A wave splashes it. Oops!',
        'They give it armbands.',
        'A crab and a seagull come too.',
        'The big waves are coming!',
        '{name} sees the dry moat.',
        'They fill the moat. A pool!',
        'Wheee! The castle swims!',
        'The crab wears armbands, {name}!',
      ],
      challenging: [
        'The friends build a sandcastle called Castle Sandy.',
        'The castle blinks. “I want to swim in the sea!”',
        'A little wave splashes a tower. Oops!',
        'Armbands on the towers! A ring like a hat!',
        'Whoosh! A bigger wave knocks the flag off.',
        'The tide is coming in! The castle is sad.',
        '{name} says, “Let’s bring the sea to you!”',
        'They dig to the moat. Swoosh! A pool!',
        'At sunset, Castle Sandy slides in. Wheee!',
        'The crab still wears armbands. Ha, {name}!',
      ],
    },
    '4-5': {
      simple: [
        'It’s a hot day at the beach. {name}, Lumi and Dream make a big sandcastle. They name it Castle Sandy.',
        'Then the castle’s windows blink, like eyes. It’s alive! “What’s that blue thing?” it asks. “The sea? I want to swim in it!”',
        'The castle wiggles down to the water. Splash! A wave hits it, and one tower turns to mush. Water makes sand fall apart!',
        'They try to help it swim. Lumi puts floaties on the towers. Dream puts a swim ring on top. It looks like a hat!',
        'A crab and a seagull come to see. Then whoosh! A bigger wave knocks off the flag!',
        'The waves are getting closer. “Castles can’t swim,” says Lumi. Castle Sandy is sad.',
        '{name} looks at the ditch they dug around the castle. It’s empty. “You can’t go in the sea,” says {name}. “So we’ll bring the sea to you!”',
        'They dig a long path in the sand, from the sea to the castle. Swoosh! Water runs in all around it. Now the castle has its own pool!',
        'Castle Sandy plays all day long. When the sun goes down, it says, “Now I’m ready!” And it slides into the sea. Wheee!',
        'The next day, they come back to the beach. The crab is there. And it’s still wearing Lumi’s floaties!',
      ],
      harder: [
        'On a hot beach day, {name}, Lumi and Dream build a sandcastle with four towers. They call it Castle Sandy! It’s a very fine castle.',
        'Castle Sandy’s windows blink. “What’s that sparkly blue thing?” “The sea!” “Then I want to swim too!”',
        'The castle shuffles toward the water. Crumble, crumble. A wave splashes a tower, and it slumps into mush. Water makes sand fall apart! Oops!',
        'Can they help it float? Lumi puts armbands on two towers. Dream brings a rubber ring, but it’s so big it sits on top like a hat!',
        'A seagull sits on a tower. A crab marches along. Then whoosh! A bigger wave knocks the flag off!',
        'The tide is coming in, and the waves get bigger. “Castles can’t swim,” says Lumi. Castle Sandy feels sad. The sea would wash it away.',
        '{name} notices that the moat, the ditch around the castle, is dry. “You can’t go into the sea,” says {name}. “So we’ll bring the sea to you!”',
        'They dig a long channel to the moat. Swoosh! The water rushes in. A fish swims in, and the crab paddles!',
        'Castle Sandy splashes all afternoon. At sunset, it says, “Now I’m ready!” and slides into the sea. Wheee!',
        'Next morning, there’s a tiny sand tower where the castle stood. And the crab is still wearing Lumi’s armbands!',
      ],
      challenging: fourToFiveChallenging,
    },
    '6-7': {
      simple: fourToFiveChallenging,
      harder: sixToSevenHarder,
      challenging: sixToSevenChallenging,
    },
    '8-9': {
      simple: sixToSevenHarder,
      harder: sixToSevenChallenging,
      challenging: [
        'It’s a hot, sunny day at the beach, and the sand is warm and tickly between everyone’s toes. {name}, Lumi the fox and Dream the bunny spend all morning building the best sandcastle ever, with four tall towers, a seashell door and a wavy seaweed flag on top. They call it Castle Sandy.',
        'Then Castle Sandy’s little windows blink, one after another, like waking eyes. “Hello!” says the castle in a crumbly, gritty voice. “What’s that big sparkly blue thing over there?” “The sea!” says {name}. “Everyone is swimming in it!” “Oh!” says the castle. “Then I want to swim too!”',
        'Castle Sandy starts to shuffle toward the water, leaving a trail behind. Crumble, crumble, crumble. A little wave rushes up and splashes one tower, and it slumps right over like a melting ice cream. “Oops! I’m melting!” Everyone hurries to pat it carefully back into shape.',
        'Lumi brings a pair of orange armbands and squeezes them onto two of the towers. Dream brings a stripy rubber ring, but it’s bigger than the whole castle, so it just sits on top like an enormous floppy hat. Everyone giggles, even the castle, which loses a little sand.',
        'Castle Sandy tries again, very determined indeed. A nosy seagull lands on the tallest tower to watch. A crab marches along beside them, clicking encouragement. Then whoosh! A bigger wave rolls in and knocks the seaweed flag clean off.',
        'And now the tide is coming in! The waves creep closer, and grow bigger, and creep closer still. “Castles can’t really swim,” says Lumi gently. Castle Sandy’s windows droop. “But I want to splash and play too, just like everyone else.”',
        'Then {name} notices something nobody else has. The castle’s moat is completely dry and empty. And Castle Sandy keeps gazing at the little fish darting about in a rock pool nearby. “You don’t need to go to the sea at all,” says {name}. “We’ll bring the sea to you!”',
        'So they dig a long, wiggly channel, all the way from the waves to the moat, with Lumi digging fastest. Swoosh! Seawater rushes in and fills the moat to the brim. A tiny silver fish swims in. The crab paddles round and round. Castle Sandy has its very own swimming pool!',
        'Castle Sandy splashes and laughs all afternoon long. At sunset, as the sky turns pink, the tide rises, and the castle says, “Now I’m ready for the big swim!” And with a happy “Wheee!”, Castle Sandy slides gently into the warm sea, waving a seashell goodbye.',
        'The next morning, {name} comes back to the beach. Where the castle stood, there’s one little sand tower with a seaweed flag, as if someone built it secretly in the night. And sitting proudly beside it, looking very pleased with itself, is the crab, still wearing Lumi’s armbands.',
      ],
    },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'What else should {name} give Castle Sandy for swimming: swimming goggles, or a snorkel?',
      options: [
        {
          icon: '🥽',
          label: 'Swimming goggles',
          line: '{name} puts tiny goggles on the castle’s windows. Castle Sandy looks very serious and very silly.',
        },
        {
          icon: '🤿',
          label: 'A snorkel',
          line: '{name} sticks a snorkel in the tallest tower. It makes a funny toot when the castle breathes.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} float in Castle Sandy’s new pool: a leaf boat, or a seashell raft?',
      options: [
        {
          icon: '🍃',
          label: 'A leaf boat',
          line: '{name} floats a leaf boat, and the crab climbs aboard as captain.',
        },
        {
          icon: '🐚',
          label: 'A seashell raft',
          line: '{name} floats a seashell raft. The little fish swims underneath it, giving it a ride.',
        },
      ],
    },
  ],
} satisfies StarterStory;
