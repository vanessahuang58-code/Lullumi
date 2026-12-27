import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Here is {name}.',
  'Goodnight, little birds.',
  'Goodnight, big birds.',
  'Goodnight, Big Norman.',
  'Goodnight, crab.',
  'A little boat. Dark!',
  'The light, Grandad!',
  'Up, up, up. Click!',
  'Blink… blink…',
  'Goodnight, boat.',
  'Goodnight, waves.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Grandad sit on a high cliff by the sea. The sun is going down. It’s time to say goodnight to everything.',
  'Goodnight, little birds. You sit side by side on the rocks, all in a row.',
  'Goodnight, big white birds. You’re flying home to your nests.',
  'Goodnight, seals. Grandad knows all their names. “That’s Big Norman. That’s Dot. That’s Sir…” Zzz. Grandad fell asleep!',
  'Goodnight, little crab. You walk sideways into your hole in the rock.',
  'But look! There’s a little red boat still out on the water. It’s dark now. The boat needs the lighthouse to find its way. But the light is off!',
  '“Grandad,” whispers {name}. “The light!” Grandad wakes up. It’s his job to turn it on! “Oh my! We have to hurry!”',
  'They climb up the round stairs to the top of the lighthouse. {name} turns on the big lamp. Click.',
  'Blink… blink… The light shines out over the sea. Now the little boat can see! It turns to come home.',
  'Goodnight, little boat. You’re home now, and you’re safe.',
  'Goodnight, waves. Hush… hush. Goodnight, light. Blink… blink.',
  'Goodnight, cliff. Goodnight, sea. Goodnight, Grandad. Goodnight, {name}. Sleep tight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is the sea cliff at sunset. Here is the lighthouse, white and red. Here is {name}, on a cozy blanket, with Grandad.',
  'Goodnight, kittiwakes, tucked on your narrow ledges, one, two, three, all in a row, wing to wing.',
  'Goodnight, gannets, gliding home with your yellow heads, white as clean sheets on a line.',
  'Goodnight, seals, round as loaves. Grandad has a name for each one: Big Norman, Dot, Sir Wobbles, and… zzz.',
  'Goodnight, little crab, scuttling sideways into your crack, tucking in your legs, one by one.',
  'But who is that, far out on the grey water? The little red boat, the Marigold, still not home. And the lighthouse is dark.',
  '“Grandad,” whispers {name}. “The light!” Grandad blinks awake. “…Penelope,” he says. “That seal is Penelope. Oh! Bless my boots.”',
  'Up the round stairs they climb, round and round and round. At the very top, {name} turns the big brass switch. Click.',
  'Blink… blink… blink… The light swings out over the sea. Far away, the Marigold sees it, and turns for home.',
  'Goodnight, Marigold, putt-putting into the harbor, rope tied tight, little lantern out.',
  'Goodnight, waves, getting softer and softer. Hush… hush… Goodnight, light, watching over everything. Blink… blink…',
  'Goodnight, cliff. Goodnight, sea. Goodnight, Grandad. And goodnight, {name}, warm in the blanket, asleep.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is the sea cliff at sunset, gold and pink. Here is the lighthouse, striped white and red. Here is {name}, wrapped in a cozy blanket on the grass, with Grandad, the lighthouse keeper.',
  'Goodnight, kittiwakes, tucked on your narrow ledges, one, two, three, all in a row, wing to wing, saying your own names softly, kitti-waaake, kitti-waaake.',
  'Goodnight, gannets, gliding home over the water with your yellow heads, white as clean sheets on a washing line.',
  'Goodnight, seals, round as loaves of bread on the warm rocks. Grandad has named every one: “Big Norman. Dot. Sir Wobbles. And that one is…” Grandad yawns. Zzz.',
  'Goodnight, little crab, scuttling sideways into your crack in the rock, tucking in your legs, one by one by one.',
  'But who is that, far out on the grey water? The little red boat, the Marigold, still not home. And look. The lighthouse is still dark.',
  '“Grandad,” whispers {name}, “the light!” Grandad, still dozing with his cap over his eyes, blinks awake. “…Penelope,” he says. “That last seal is Penelope. Oh! Bless my boots. So it is.”',
  'Up the round stairs they climb, round and round and round, past the little windows. At the very top, {name} reaches up and turns the big brass switch. Click.',
  'Blink… blink… blink… The light swings slowly out over the sea, gold and wide. Far away, the Marigold sees it, and turns gently for home.',
  'Goodnight, Marigold, putt-putting into the harbor, rope tied tight to the post, little lantern out. Goodnight, fisherman, going home for soup.',
  'Goodnight, waves, getting softer and softer against the rocks. Hush… hush… Goodnight, light, watching over everything. Blink… blink…',
  'Goodnight, cliff. Goodnight, sea. Goodnight, Grandad, carrying the blanket home. And goodnight, {name}, warm inside it, fast asleep.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is the sea cliff at sunset, gold and pink and quiet. Here is the lighthouse, striped white and red. Here is {name}, wrapped in a cozy blanket on the soft grass, with Grandad, the lighthouse keeper.',
  'Goodnight, kittiwakes, tucked on your narrow ledges, one, two, three, all in a row, wing to wing, saying your own names softly into the wind, kitti-waaake, kitti-waaake.',
  'Goodnight, gannets, gliding home low over the water with your butter-yellow heads, white as clean sheets drying on a washing line.',
  'Goodnight, seals, round as loaves of bread on the warm rocks. Grandad has a name for every one: “That’s Big Norman. That’s Dot. That’s Sir Wobbles. And that one is…” Grandad yawns, and his eyes close. Zzz.',
  'Goodnight, little crab, scuttling sideways into your crack in the rock, tucking in your legs, one by one by one, until only your eyes peek out.',
  'But who is that, far out on the grey water, small as a ladybug? The little red boat, the Marigold, still not home. And look. The lighthouse is still dark.',
  '“Grandad,” whispers {name}, “the light!” Grandad, still dozing with his cap over his eyes, blinks awake. “…Penelope,” he says. “That last seal is Penelope. Oh! Bless my boots. So it is. Come along, then.”',
  'Up the round stairs they climb, round and round and round, past the little windows full of sky. At the very top, {name} reaches up and turns the big brass switch. Click.',
  'Blink… blink… blink… The light swings slowly out over the sea, gold and wide, like an arm saying this way. Far away, the Marigold sees it, and turns gently for home.',
  'Goodnight, Marigold, putt-putting into the harbor, rope tied tight to the post, little lantern out. Goodnight, fisherman, walking home up the hill to a bowl of soup.',
  'Goodnight, waves, getting softer and softer against the rocks. Hush… hush… hush… Goodnight, light, turning and turning, watching over everything. Blink… blink…',
  'Goodnight, cliff. Goodnight, sea. Goodnight, Grandad, carrying the blanket home. And goodnight, {name}, warm inside it, fast asleep before the very last blink.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Here is the sea cliff at sunset, gold and pink and very quiet. Here is the lighthouse, striped white and red like a stick of candy. Here is {name}, wrapped in a cozy blanket on the soft grass, with Grandad, the lighthouse keeper.',
  'Goodnight, kittiwakes, tucked on your narrow ledges, one, two, three, all in a row, wing to wing, saying your own names softly into the evening wind, kitti-waaake, kitti-waaake, until you are too sleepy to say them.',
  'Goodnight, gannets, gliding home low over the darkening water with your butter-yellow heads, white as clean sheets drying on a washing line, folding your long wings at last.',
  'Goodnight, seals, round as loaves of bread on the warm rocks. Grandad has a name for every single one: “That’s Big Norman. That’s Dot. That’s Sir Wobbles, who sighs like a balloon. And that one is…” Grandad yawns, and his eyes close. Zzz.',
  'Goodnight, little crab, scuttling sideways into your crack in the rock, tucking in your legs, one by one by one, until only your two small eyes peek out at the evening.',
  'But who is that, far out on the grey water, small as a ladybug on a blanket? The little red boat, the Marigold, still not home from fishing. And look. The lighthouse is still dark.',
  '“Grandad,” whispers {name}, “the light!” Grandad, still dozing with his cap pulled over his eyes, blinks awake. “…Penelope,” he says. “That last seal is Penelope. Oh! Bless my boots. So it is. Good thing somebody is watching.”',
  'Up the round stairs they climb, round and round and round, past the little windows full of purple sky. At the very top, beside the great glass lamp, {name} reaches up and turns the big brass switch. Click.',
  'Blink… blink… blink… The light swings slowly out over the sea, gold and wide, like a long arm saying this way, this way. Far away, the Marigold sees it, and turns gently for home.',
  'Goodnight, Marigold, putt-putting into the harbor, rope tied tight to the post, little lantern out. Goodnight, fisherman, walking home up the hill to a warm kitchen and a bowl of fish soup.',
  'Goodnight, waves, getting softer and softer against the rocks below. Hush… hush… hush… Goodnight, light, turning and turning all night long, watching over everything. Blink… blink…',
  'Goodnight, cliff. Goodnight, sea. Goodnight, Grandad, carrying the blanket home along the path. And goodnight, {name}, warm inside it, fast asleep before the very last blink.',
];

export default {
  id: 'sleepy-sea-cliff',
  title: 'The Sleepy Sea Cliff',
  mood: 'bedtime',
  genre: 'sleepy',
  voice: 'hushed-list',
  touches: ['slow-down'],
  blurb:
    'At sunset on the sea cliff, {name} and Grandad the lighthouse keeper say goodnight to the seabirds, the seals and the waves, and switch on the light that guides the last little boat home.',
  lesson: 'Noticing quiet things, and looking out for others, makes a gentle end to the day.',
  artStyle:
    'Soft, hushed chalk pastel on toned blue-grey paper, smudgy and glowing, getting darker and quieter page by page: a tall grassy sea cliff with narrow ledges, a lighthouse striped white and red with a round iron balcony and a great glass lamp, a winding path, flat rocks in the sea, a small harbor with a wooden post. White kittiwakes in a row on the ledges, gannets with butter-yellow heads, plump grey seals, a tiny red crab. The Marigold is a little red fishing boat with a lantern. Grandad wears a navy cap and a thick cream sweater; {name} is wrapped in a red-and-white striped blanket. Palette of sunset gold and pink fading to indigo and lamplight yellow; calm, slow, cozy.',
  scenes: [
    '{name} in a striped blanket on the cliff grass with Grandad at sunset.',
    'Kittiwakes in a row on a narrow cliff ledge.',
    'Gannets gliding home low over the water.',
    'Round grey seals on warm rocks; Grandad naming them and nodding off.',
    'A tiny red crab tucking into a crack in the rock.',
    'A little red boat far out at sea; the lighthouse dark.',
    'Grandad waking with his cap over his eyes; {name} pointing.',
    '{name} turning the big brass switch at the top of the lighthouse.',
    'The beam sweeping out over the sea; the boat turning for home.',
    'The Marigold tied up in the harbor, lantern out.',
    'Soft waves and the lighthouse beam in the dark.',
    'Grandad carrying sleeping {name} in the blanket up the path.',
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
      ask: 'What should {name} snuggle into: the striped blanket, or Grandad’s big sweater?',
      options: [
        {
          icon: '🧣',
          label: 'Striped blanket',
          line: '{name} snuggles deep into the striped blanket.',
        },
        {
          icon: '🧶',
          label: 'Grandad’s sweater',
          line: '{name} snuggles into Grandad’s big woolly sweater.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} climb the lighthouse stairs: count them, or tiptoe?',
      options: [
        {
          icon: '🔢',
          label: 'Count the steps',
          line: 'One step, two steps, three… {name} counts softly.',
        },
        {
          icon: '🤫',
          label: 'Tiptoe softly',
          line: 'Tiptoe, tiptoe… {name} climbs as softly as a cat.',
        },
      ],
    },
  ],
} satisfies StarterStory;
