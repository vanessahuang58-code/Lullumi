import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Why, {name}? Why?',
  'Penguin pajamas? No! Feathers!',
  'Huddle up. Warm!',
  'Fish? Eyes open!',
  'Giraffe naps standing.',
  'One leg. Wobble!',
  'Otters hold paws.',
  'Bats? Upside down!',
  'Duck: one eye open.',
  'Koala sleeps and sleeps.',
  'Shh. All sleepy.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s bedtime. {name} has pajamas on. But {name} has a question. “Does a penguin wear pajamas?”',
  'No! A penguin has lots and lots of feathers. They keep the penguin warm, so it doesn’t need any pajamas.',
  'When it’s very cold, penguins stand close together to get warm. {name} and Luna the star pup get close together, too.',
  '“Where do fish sleep?” They sleep in the water. Most fish can’t close their eyes, so they sleep with their eyes open!',
  '“Do giraffes lie down to sleep?” Not very much. They often take a little nap standing up!',
  '“Do flamingos sleep on one leg?” Yes, a lot of the time! {name} stands on one leg, too. Whoa! Don’t fall!',
  'Sea otters sleep on top of the water. Sometimes they hold paws, so the water can’t pull them away from each other.',
  'Bats sleep upside down! They hold on with their feet. {name} tries to hang upside down, too. No, that’s not comfy!',
  'Ducks can sleep with one eye open. The open eye looks out for danger. Luna tries it, but both her eyes close.',
  '“Who sleeps the most?” Koalas sleep a lot! They sleep in a tree almost all day and all night.',
  'Now all the animals are sleepy. The penguins, the fish, the giraffes and the ducks. Luna is asleep already!',
  '{name} has one last question. “Who is ready for bed?” {name} is! Close your eyes. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s bedtime. {name} is in pajamas, and Luna the star pup copies everything {name} does. “Wait! Does a penguin wear pajamas?”',
  'No! Penguins have thick feathers, packed tight, and a warm layer of fat underneath. Their pajamas are built right in.',
  'In the coldest winter, emperor penguins huddle close together and take turns in the warm middle. {name} and Luna huddle under the quilt. Warm!',
  '“Where do fish sleep?” Most fish have no eyelids, so they rest with their eyes open. Some parrotfish make a slimy sleeping bag!',
  '“Do giraffes lie down?” Not much. Giraffes take tiny naps, often standing up. {name} tries sleeping standing up. Luna tries too. Wobble!',
  '“Do flamingos really sleep on one leg?” Often, yes! {name} stands on one leg. So does Luna, on three. Wobble, wobble, flump!',
  '“Do otters hold hands?” Sea otters sometimes hold paws while they sleep, floating on the water, so they don’t drift apart.',
  '“Do bats sleep upside down?” Yes, hanging by their feet! {name} hangs off the pillow, just a little. Luna yawns. Too upside down.',
  '“Can a duck sleep with one eye open?” Yes! Ducks can keep one eye open to watch for danger. Luna tries. Both eyes close.',
  '“Who sleeps the most?” Koalas! They sleep eighteen hours a day or more, curled in a tree. That’s almost all day.',
  'Penguins huddle. Fish rest. Giraffes nap. Otters hold paws. Ducks peek. Koalas snooze. And Luna? Luna is already snoring softly.',
  'One last question. Who is ready for bed? {name} is. Both eyes closed, both feet tucked in, one paw held. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s bedtime. {name} is in pajamas with the moon buttons, and Luna the star pup copies everything {name} does. Then {name} sits straight up. “Wait! Does a penguin wear pajamas?”',
  'No! Penguins don’t need pajamas. They have thick feathers, packed tight like roof tiles, and a warm layer of fat underneath. Their pajamas are built right in.',
  'In the coldest, darkest winter, emperor penguins huddle close together in a big group and take turns in the warm middle. {name} and Luna try it under the quilt. Warm!',
  '“Where do fish sleep?” Most fish have no eyelids, so they rest with their eyes open, very still. And some parrotfish make a slimy bubble around themselves, like a sleeping bag!',
  '“Do giraffes ever lie down?” Not very much. Giraffes take lots of tiny naps, often standing up. {name} tries sleeping standing up. Luna tries too. Wobble!',
  '“Do flamingos really sleep on one leg?” Often, yes, and scientists are still learning why. {name} stands on one leg. Luna stands on three. Wobble, wobble, flump!',
  '“Do otters hold hands?” Sea otters sometimes hold paws while they sleep, floating on their backs, so they don’t drift apart. {name} holds Luna’s paw. Luna’s tail thumps twice.',
  '“Do bats sleep upside down?” Yes, they hang by their feet and wrap their wings around them like a blanket. {name} hangs off the pillow, just a little. Luna yawns.',
  '“Can a duck sleep with one eye open?” Yes! Ducks can rest half their brain and keep one eye open to watch for danger. Luna tries it. Both eyes close.',
  '“Who sleeps the most?” Koalas! They sleep eighteen hours a day or more, tucked in the fork of a tree. That leaves just a little time for eating leaves.',
  'The penguins huddle. The fish rest. The giraffes nap. The otters hold paws. The ducks peek. The koalas snooze. And Luna, who copied everything, is already snoring softly.',
  'One last question, very quietly. Who is ready for bed? {name} is. Both eyes closed, both feet tucked in, one paw held, just like the otters. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s bedtime. {name} is in pajamas with the moon buttons, and Luna the star pup copies everything {name} does, even brushing teeth. The light goes off. Then {name} sits straight up. “Wait! Does a penguin wear pajamas?”',
  'No! Penguins don’t need pajamas. They have thick feathers, packed tight and overlapping like roof tiles, with a warm layer of fat underneath. Their pajamas are built right in.',
  'In the coldest, darkest Antarctic winter, emperor penguins huddle close together in a big group and take turns in the warm middle. {name} and Luna try it under the quilt. Toasty!',
  '“Where do fish sleep?” Most fish have no eyelids, so they rest with their eyes open, floating very still. And some parrotfish make a slimy bubble around themselves at night, like a sleeping bag!',
  '“Do giraffes ever lie down?” Not very much. Giraffes take lots of tiny naps, often standing up, keeping a lookout. {name} tries sleeping standing up. Luna copies, of course. Wobble, wobble!',
  '“Do flamingos really sleep on one leg?” Often, yes, and scientists are still learning why. {name} stands on one leg, arms out. Luna stands on three legs. Wobble, wobble, flump, onto the pillow!',
  '“Do otters hold hands?” Sea otters sometimes hold paws while they sleep, floating on their backs in the sea, so they don’t drift apart. {name} holds Luna’s paw. Luna’s tail thumps twice, then slower.',
  '“Do bats sleep upside down?” Yes, they hang by their feet and wrap their wings around them like a cozy blanket. {name} hangs off the pillow, just a little. Luna yawns an enormous yawn.',
  '“Can a duck sleep with one eye open?” Yes! A duck can rest half its brain and keep one eye open to watch for foxes. Luna tries it. First one eye closes. Then the other.',
  '“Who sleeps the most?” Koalas! They sleep eighteen hours a day or more, tucked in the fork of a tree. Their leafy food gives them very little energy, so they rest and rest.',
  'Far away, the penguins huddle. The fish rest. The giraffes nap. The otters hold paws. The ducks peek. The koalas snooze. And Luna, who copied everything, is already snoring softly.',
  'One last question, very, very quietly. Who is ready for bed? {name} is. Both eyes closed, both feet tucked in, one paw held, just like the otters. Goodnight, {name}. Goodnight.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s bedtime. {name} is in pajamas with the moon buttons, and Luna the star pup copies everything {name} does, even brushing teeth and fluffing the pillow. The light goes off. Then {name} sits straight up. “Wait! Does a penguin wear pajamas?”',
  'No! Penguins don’t need pajamas. They have thick feathers, packed tight and overlapping like the tiles on a roof, with a warm layer of fat underneath. Their pajamas are built right in, and they never have to find the matching pair.',
  'In the coldest, darkest Antarctic winter, emperor penguins huddle close together in a big group, shuffling slowly so everyone gets a turn in the warm middle. {name} and Luna try it under the quilt. Shuffle, shuffle. Toasty!',
  '“Where do fish sleep?” Most fish have no eyelids, so they rest with their eyes open, floating very still near the bottom or tucked by a rock. And some parrotfish make a slimy bubble around themselves at night, like a sleeping bag!',
  '“Do giraffes ever lie down?” Not very much. Giraffes take lots of tiny naps, often standing up, so they can keep a lookout across the grassland. {name} tries sleeping standing up. Luna copies, of course. Wobble, wobble!',
  '“Do flamingos really sleep on one leg?” Often, yes, and scientists are still learning exactly why. {name} stands on one leg with both arms out. Luna stands very proudly on three legs. Wobble, wobble, flump, onto the soft pillow!',
  '“Do otters hold hands?” Sea otters sometimes hold paws while they sleep, floating on their backs in the sea, so they don’t drift apart in the night. {name} holds Luna’s paw. Luna’s tail thumps twice, then slower, then stops.',
  '“Do bats sleep upside down?” Yes, they hang by their feet from cave ceilings and wrap their wings around them like a cozy blanket. {name} hangs off the pillow, just a little bit. Luna yawns an enormous, squeaky yawn.',
  '“Can a duck sleep with one eye open?” Yes! A duck can let half of its brain rest and keep one eye open to watch for foxes. Luna tries it, very bravely. First one eye closes. Then, slowly, the other.',
  '“Who sleeps the most?” Koalas! They sleep eighteen hours a day or more, tucked in the fork of a eucalyptus tree. Their leafy food gives them very little energy, so they rest, and rest, and rest some more.',
  'Far away, the penguins huddle. The fish rest. The giraffes nap. The otters hold paws. The ducks peek. The koalas snooze. And Luna, who copied absolutely everything tonight, is already snoring softly into the quilt.',
  'One last question, so quiet it is almost a whisper. Who is ready for bed? {name} is. Both eyes closed, both feet tucked in, one paw held, just like the otters. No more questions until morning. Goodnight, {name}. Goodnight.',
];

export default {
  id: 'does-a-penguin-wear-pajamas',
  title: 'Does a Penguin Wear Pajamas?',
  mood: 'bedtime',
  genre: 'learn',
  voice: 'curious-why',
  touches: ['ask-why', 'slow-down'],
  blurb:
    'At bedtime, {name} has questions. Do penguins wear pajamas? Where do fish sleep? Real sleepy animal facts, and a copycat star pup who gets sleepier with every answer.',
  lesson: 'Every animal has its own way to rest, and asking questions helps us learn.',
  artStyle:
    'Soft, sleepy watercolor and colored-pencil picture-book art on cream paper: a dim bedroom with a moon-shaped night-light and a patchwork quilt, and dreamy round vignettes for each animal, floating in the dark like thought bubbles: emperor penguins huddled on blue ice, a parrotfish in a glimmering bubble, a giraffe napping on the savanna, a flamingo on one leg in a pink lagoon, two sea otters holding paws on silver water, bats wrapped in their wings in a cave, a duck with one eye open on a pond, a koala asleep in a eucalyptus tree. The child wears pajamas with little moon buttons; Luna is a small grey wolf pup with a glowing gold star on her head who copies every pose. Navy, lavender and warm lamp-gold; the pages get darker and calmer toward the end.',
  scenes: [
    '{name} sitting up in bed with a question; Luna copying, ears up.',
    'Penguins in thick feathers, looking very snug.',
    'Emperor penguins huddled; {name} and Luna huddled under the quilt.',
    'A sleepy fish with open eyes; a parrotfish in a bubble.',
    'A giraffe napping standing up; {name} and Luna wobbling.',
    'A flamingo on one leg; {name} and Luna flopping onto the pillow.',
    'Two sea otters holding paws, floating; {name} holding Luna’s paw.',
    'Bats wrapped in their wings; {name} tipping off the pillow a little.',
    'A duck with one eye open; Luna’s eyes slowly closing.',
    'A koala asleep in a tree fork.',
    'All the animals asleep in little round pictures; Luna snoring.',
    '{name} asleep, holding Luna’s paw, under the moon night-light.',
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
      ask: 'How should {name} get warm and cozy, like a penguin?',
      options: [
        {
          icon: '🐧',
          label: 'Huddle with Luna',
          line: '{name} snuggles up close to Luna.',
        },
        {
          icon: '🦶',
          label: 'Wiggle warm toes',
          line: '{name} wiggles ten toes under the quilt.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'Standing on one leg is wobbly! What should {name} do now?',
      options: [
        {
          icon: '🛏️',
          label: 'Flop on the pillow',
          line: '{name} flops onto the soft pillow. Flump.',
        },
        {
          icon: '🦩',
          label: 'Try the other leg',
          line: '{name} tries the other leg. Wobble, flump!',
        },
      ],
    },
  ],
} satisfies StarterStory;
