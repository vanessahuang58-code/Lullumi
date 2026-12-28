import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A tiny grey moth.',
  'Hide it. Shh.',
  'Bigger…',
  'Bigger still…',
  'Big as an umbrella!',
  'All grey.',
  'Shoo! Flap.',
  'Nana’s swing.',
  '{name} tells. Shrink!',
  'Nana listens.',
  'Gold, and small.',
  'Bye-bye, worry!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} will go to a new school soon. In a new shoe, {name} finds a tiny grey moth. It’s a worry! “What if nobody sits with you?” it whispers.',
  '{name} hides the worry and doesn’t tell anyone. But when you hide a worry, it grows. Now it has wings!',
  'At breakfast, it sits on {name}’s spoon. It’s bigger now, as big as a bird!',
  'At the park, it flies behind {name} on the swings.',
  'At lunch, it’s as big as an umbrella! {name} can’t even eat.',
  'Its big wings hide the sun. Now everything looks grey.',
  '“Go away!” says {name}. But it doesn’t go. It just gets bigger!',
  'Nana sits down on the porch swing. {name} sits next to her.',
  '{name} tells Nana. “I’m worried that nobody will sit with me.” And look! The moth gets smaller!',
  '“I had a worry too when I was little,” says Nana. “It was as big as a bus! Let’s make a plan.” The moth gets smaller again.',
  'Now the moth is tiny. It isn’t grey. It’s gold!',
  'It flies away to the porch light. Bye-bye, worry! Worries get small when you talk about them.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In the toe of a new school shoe, {name} finds a tiny grey moth. It whispers, “What if nobody sits with you?”',
  'It is a worry. {name} hides it away and says nothing. But hidden worries grow, and this one grows wings.',
  'At breakfast it perches on the cereal spoon, as big as a sparrow. “Have you seen my glasses?” asks Nana.',
  'At the park, it follows {name} to the swings, flapping close. Every time {name} swings up, there it is.',
  'At lunch, it is as big as an umbrella. It sits on the table. {name} can’t even taste the tomato soup.',
  'Its wide grey wings cover the sun. The red slide looks grey. The yellow ducks look grey. Worries are like that.',
  '{name} tries to shoo it, and ignore it, and sing over it. The worry only flaps, and grows.',
  'Nana gives up looking for her glasses and sits on the porch swing to think. {name} climbs up beside her.',
  'Then {name} whispers it: “What if nobody sits with me?” And as the words come out, the moth begins to shrink.',
  'Nana listens. “On my first day, my worry was as big as a bus,” she says. “Let’s make a plan together.”',
  'The worry is small now, and pale gold. It lands on Nana’s head, right on her glasses. “There they are!”',
  'Then it flutters off to bump happily at the porch light. {name} waves. Worries get small when you say them.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On the last day of summer, in the toe of a brand-new school shoe, {name} finds a tiny grey moth, soft as dust. It whispers, “What if nobody sits with you?”',
  'It is a worry, the first-day kind. {name} hides it away and doesn’t tell a soul. But worries kept in the dark don’t sleep. This one grows two little grey wings.',
  'At breakfast it perches on the cereal spoon, as big as a sparrow now, blinking. “Have you seen my glasses anywhere?” asks Nana, looking under the toast. (They are on her head.)',
  'At the park, it follows {name} all the way to the swings, flapping close and dusty. Every time {name} swings up high, there it is, waiting at the top.',
  'At lunch, it is as big as an umbrella. It sits right on the table, wings folded over the bread. {name} can’t even taste the tomato soup. Nana checks the bread bin for her glasses.',
  'Its wide grey wings cover the sun. The red slide looks grey. The yellow ducks on the pond look grey. Even the strawberry ice pop looks grey. Worries are like that.',
  '{name} tries to shoo it away, and to ignore it, and to sing loudly over it. But the worry only flaps, and flaps, and grows bigger, like a kite that won’t come down.',
  'At last Nana gives up looking for her glasses and sits on the porch swing to think, humming the way she always does. {name} climbs up beside her. The swing creaks.',
  'Then {name} whispers it, very small: “What if nobody sits with me at school?” And as the words float out, one by one, the big grey moth begins to shrink.',
  'Nana listens all the way to the end. “On my first day,” she says, “my worry was as big as a bus.” Then they make a plan: look for someone sitting alone, and sit with them.',
  'The worry is tiny now, the size of a button, and pale gold instead of grey. It flutters up and lands on Nana’s head, right on top of her glasses. “Well! There they are!”',
  'Then the little gold moth flutters off to bump happily against the porch light. {name} waves goodbye. Worries grow in the dark. Said out loud, they get small enough to fly.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On the last day of summer, in the toe of a brand-new school shoe, {name} finds a tiny grey moth, soft as dust and no bigger than a fingernail. It whispers, “What if nobody sits with you?”',
  'It is a worry, the first-day-at-Cloudberry-Lane-School kind. {name} hides it away and doesn’t tell a soul. But worries kept in the dark don’t sleep. Quietly, this one grows two little grey wings.',
  'At breakfast it perches on the cereal spoon, as big as a sparrow now, blinking its dusty eyes. “Have you seen my glasses anywhere?” asks Nana, peeking under the toast rack. (They are on her head.)',
  'At the park, it follows {name} all the way to the swings, flapping close and soft and dusty. Every time {name} swings up high toward the sky, there it is, waiting at the very top.',
  'At lunch, it is as big as an umbrella. It sits right on the kitchen table, wings folded over the bread. {name} can’t even taste the tomato soup. Nana checks inside the bread bin for her glasses.',
  'Its wide grey wings cover the afternoon sun. The red slide looks grey. The yellow ducks on the pond look grey. Even a strawberry ice pop looks grey and tastes of nothing much. Worries are like that.',
  '{name} tries to shoo it away, and then to ignore it, and then to sing very loudly over it. But the worry only flaps, and flaps, and grows bigger, like a kite that will not come down.',
  'At last Nana gives up looking for her glasses and sits on the porch swing to think, humming the way she always does when she thinks. {name} climbs up beside her. The old swing creaks and rocks.',
  'Then {name} whispers it, very small: “Nana, what if nobody sits with me at school?” And as the words float out into the air, one by one, the big grey moth begins to shrink, and shrink.',
  'Nana listens all the way to the end, without hurrying. “On my first day,” she says, “my worry was as big as a bus.” Then they make a plan together: look for someone sitting alone, and sit with them.',
  'The worry is tiny now, the size of a button, and pale gold instead of grey. It flutters up and lands on Nana’s head, right on top of something shiny. Her glasses! “Well, well! There they are!”',
  'Then the little gold moth flutters off to bump happily against the porch light, the way moths do. {name} waves goodbye. Worries grow in the dark. But said out loud, they get small enough to fly away.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On the very last day of summer, in the toe of a brand-new school shoe, {name} finds a tiny grey moth, soft as dust and no bigger than a fingernail. It flutters once and whispers, “What if nobody sits with you?”',
  'It is a worry, the first-day-at-Cloudberry-Lane-School kind. {name} hides it away in the dark and doesn’t tell a single soul. But worries kept in the dark don’t sleep. Quietly, carefully, this one grows two little grey wings.',
  'At breakfast it perches on the cereal spoon, as big as a sparrow now, blinking its dusty eyes and making the milk taste grey. “Have you seen my glasses anywhere?” asks Nana, peeking under the toast rack. (They are on her head.)',
  'At the park, it follows {name} all the way to the swings, flapping close and soft and dusty, like a shadow that won’t stay on the ground. Every time {name} swings up high toward the sky, there it is, waiting at the very top.',
  'At lunch, it is as big as an umbrella. It sits right in the middle of the kitchen table, wings folded over the bread. {name} can’t even taste the tomato soup. Nana is checking inside the bread bin for her glasses, just in case.',
  'Its wide grey wings cover the afternoon sun. The red slide looks grey. The yellow ducks on the pond look grey. Even a strawberry ice pop, the best flavor, looks grey and tastes of nothing much at all. Worries are like that.',
  '{name} tries to shoo it away, and then to ignore it, and then to sing very loudly over it, the song about the bus with the squeaky wheel. But the worry only flaps, and flaps, and grows bigger, like a kite that will not come down.',
  'At last Nana gives up looking for her glasses and sits on the porch swing to think, humming the low, buzzy way she always does when she thinks. {name} climbs up beside her. The old swing creaks and rocks. The moth hangs over them both.',
  'Then {name} whispers it, very small: “Nana, what if nobody sits with me at school?” And as the words float out into the warm evening air, one by one, the big grey moth begins to shrink, and shrink, and shrink.',
  'Nana listens all the way to the end, without hurrying and without fixing. “On my first day,” she says, “my worry was as big as a bus. With a horn.” Then they make a plan together: look for someone sitting alone, and sit with them.',
  'The worry is tiny now, the size of a button, and pale gold instead of grey. It flutters up and lands softly on Nana’s head, right on top of something round and shiny. Her glasses! “Well, well, well,” says Nana. “There they are!”',
  'Then the little gold moth flutters off to bump happily against the porch light, the way moths always do. {name} waves goodbye. Worries grow bigger in the dark, it’s true. But said out loud, to someone who listens, they get small enough to fly away.',
];

export default {
  id: 'worry-that-grew-wings',
  title: 'The Little Worry That Grew Wings',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'tender-lyrical',
  touches: ['feelings-as-colors', 'feelings-strategy'],
  blurb:
    'In the toe of a new school shoe, {name} finds a tiny grey moth of a worry. Hidden away, it grows wings and follows {name} everywhere, bigger and greyer, until a talk on Nana’s porch swing shrinks it to a speck of gold.',
  lesson: 'Worries grow when we hide them and shrink when we tell someone who listens.',
  artStyle:
    'Luminous ink-and-wash illustration with a fine dip-pen line and soft washes, in the gentle, glowing feel of an old lullaby book. The worry is a fuzzy, round-bodied grey moth with big soft eyes, never scary, more lost than menacing, that grows from fingernail-size to sparrow, umbrella and kite over the pages; wherever its wings spread, the colors under them drain to soft grey, while the rest of the page stays warm. A small town with a red slide, a duck pond, a yellow kitchen with a toast rack and a bread bin, a pot of tomato soup, and a wooden porch with a creaky swing and a round porch light. Nana is a round, cheerful grandmother in a cardigan, her glasses always perched on top of her head while she hunts for them. Palette of buttery yellow, tomato red and dusk blue against moth grey, ending in pale gold. Tender and reassuring.',
  scenes: [
    'The child finding a tiny grey moth in the toe of a new school shoe.',
    'The child tucking the moth away; in the dark, it grows small grey wings.',
    'Breakfast: a sparrow-sized moth on the cereal spoon; Nana hunting under the toast rack, glasses on her head.',
    'The park: the moth waiting at the top of the swing’s arc.',
    'Lunch: an umbrella-sized moth folded over the bread; Nana peering into the bread bin.',
    'Grey wings drain the color from the red slide and the yellow ducks.',
    'The child shooing and singing loudly; the moth flapping, kite-sized.',
    'Nana humming on the creaky porch swing; the child climbing up beside her, the moth hanging above.',
    'The child whispering; the moth shrinking as the words float out.',
    'Nana listening, a little picture of a bus-sized worry in a thought bubble.',
    'A button-sized gold moth landing on Nana’s glasses on top of her head; both laughing.',
    'The gold moth bumping happily at the porch light at dusk; the child waving.',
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
      ask: 'Where should {name} hide the little worry: in a coat pocket, or under the pillow?',
      options: [
        {
          icon: '🧥',
          label: 'In a coat pocket',
          line: '{name} tucks the worry into a coat pocket and buttons it shut.',
        },
        {
          icon: '🛏️',
          label: 'Under the pillow',
          line: '{name} tucks the worry under the pillow and pats it flat.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} tell Nana about the worry: whisper it, or draw it?',
      options: [
        {
          icon: '🤫',
          label: 'Whisper it',
          line: '{name} leans close to Nana’s ear.',
        },
        {
          icon: '🖍️',
          label: 'Draw it',
          line: '{name} draws a grey moth and a school, and shows Nana.',
        },
      ],
    },
  ],
} satisfies StarterStory;
