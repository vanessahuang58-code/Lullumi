import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Signs! Arrows! Peck!',
  '“HELP. GEESE.”',
  '“TAIL BRUSHING TONIGHT!”',
  '“Hide in my shed →”',
  '“DARK. A MOTH.”',
  '“Seen a fox? Honk.”',
  '“NO FOX HERE →”',
  'Honk, honk, off!',
  'No thank you.',
  '“Hmph! Elwood.”',
  '“Your arrow said FOX.”',
  'Oh. Oh dear.',
  '“SORRY ←”',
  '“THANK YOU. ITCHY.”',
  'Brush, brush! A mitten!',
  'Goodnight, {name} ↓',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} brings the mail at night. Elwood is a bird who makes signs. He puts an arrow on every sign. That’s so you know where to go!',
  'Here’s a note for him from Saffy the fox. “HELP! Some geese want to brush my tail. Please hide me! From Saffy.”',
  'There’s a sign on a tree. “We’ll brush your tail tonight! We want to brush Saffy the most. Honk!”',
  'Elwood writes back to her. “You can hide in my shed. I won’t tell anyone that you’re here.”',
  'Saffy hides. She sends a note. “I’M IN THE SHED. IT’S SPOOKY. A MOTH IS LOOKING AT ME.”',
  'Here come the geese with their brushes. They have a note too. “Did you see a fox with a messy tail? Honk!”',
  'So Elwood makes a sign. It says “NO FOX HERE.” But he always puts an arrow on. Oops! It points right at the shed! →',
  'The geese read the words. “No fox,” they say, and they go away. Phew! But {name} sees the arrow.',
  'Saffy comes out, and she runs home. She doesn’t say thank you.',
  'Elwood is mad. He writes, “Dear Saffy, I hid you! And you didn’t even say thank you. Hmph!”',
  'She writes back, “YOUR WORDS SAID NO FOX. BUT YOUR ARROW SAID I WAS IN THE SHED! THEY COULD HAVE FOUND ME.”',
  '{name} shows Elwood the sign. He looks at the arrow. “Oh!” he says. “Oh dear! I didn’t see that.”',
  'So he makes a new sign. It says “SORRY ←”. This time, the arrow points at him.',
  '“THANK YOU,” writes Saffy. “I MEAN IT THIS TIME. AND MY TAIL REALLY ITCHES. THE GEESE CAN COME.”',
  'So the geese brush her tail. It was so messy that things were stuck in it! Out come a mitten, a spoon and a snail!',
  'Now Saffy is sleepy. Here’s one last sign. “A FOX IS SLEEPING HERE. SHHH! ↓” Goodnight, Saffy. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Hollowpine Wood, Elwood the woodpecker pecks an arrow on every sign. Tonight {name} carries the Moonlit Post.',
  'The first note has a burr stuck to it. “DEAR SIGN BIRD. HELP. GEESE. BRUSHES. HIDE ME? SAFFY (THE TANGLY ONE).”',
  'A poster on a pine: “TAIL BRUSHING TONIGHT for the Lantern Fair! All tangles welcome. ESPECIALLY SAFFY. Honk!”',
  'Elwood writes back: “Dear Miss Burrtail, hide in my woodshed →. I shall not say one word. Yours directionally, Elwood.”',
  'A note from the shed: “I AM IN. IT IS DARK. A MOTH IS LOOKING AT ME. S.”',
  'Then the geese arrive with three hairbrushes and a note. “Dear Mr Chipwhistle, have you seen a tangly fox? Honk regards.”',
  'Elwood paints a big sign: “NO FOX HERE.” Then, without thinking, he pecks an arrow. It points at the woodshed. →',
  'The geese read the words. “No fox. Honk.” They waddle away. Only {name} sees the arrow, and a tail tip.',
  'Saffy slips out of the shed and away. No note. No thank you. Just one burr on the step.',
  'Elwood writes: “Dear Miss Burrtail, I hid you! Not even a thank-you? Hmph. Yours crossly and directionally, Elwood.”',
  'Saffy writes back: “DEAR ELWOOD. YOUR WORDS SAID NO FOX. YOUR ARROW SAID FOX, IN THERE. I CANNOT THANK AN ARROW. S.”',
  '{name} holds the lantern up to the sign. Elwood stares at his arrow. “Oh,” he says. “My words and my arrow disagreed.”',
  'Elwood paints a new sign: “SORRY ←”. This time the arrow points at himself. This time the words and arrow match.',
  'Saffy writes: “DEAR ELWOOD. THANK YOU. THIS TIME I MEAN IT. ALSO, MY TAIL IS VERY ITCHY. MAYBE THE GEESE CAN COME.”',
  'At the Lantern Fair the geese brush and brush. Out of the tail come a mitten, a spoon and a sleepy snail.',
  'One last sign, painted very softly: “FOX SLEEPING HERE. SHHH ↓”. And a tiny one by the door: “Goodnight, {name}.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'A sign on the first pine says: “HOLLOWPINE WOOD →. ALL SIGNS BY E. CHIPWHISTLE →.” Elwood the woodpecker pecks an arrow on everything. Tonight {name} is carrying the Moonlit Post.',
  'The first note is crumpled, with a burr stuck to it. “DEAR SIGN BIRD. HELP. GEESE. BRUSHES. THEY WANT MY TAIL. HIDE ME? FROM SAFFY BURRTAIL (THE TANGLY ONE).”',
  'A poster is pinned to a pine: “TAIL BRUSHING TONIGHT! Get gorgeous for the Lantern Fair! All tangles welcome. ESPECIALLY SAFFY. Honk regards, the Combsworth Sisters.”',
  'Elwood writes back in his best curly letters: “Dear Miss Burrtail, hide in my woodshed →. I shall not say one word. Not one. Yours directionally, Elwood Chipwhistle.”',
  'A note pokes out under the woodshed door: “I AM IN. IT IS DARK. A MOTH IS LOOKING AT ME. IT IS A BIT BETTER NOW. S.”',
  'Then the three geese arrive with hairbrushes, ribbons and a note. “Dear Mr Chipwhistle, have you seen a fox with a VERY tangly tail? Honk regards, Henny, Honkley and Gabble.”',
  'Elwood paints a big sign that says “NO FOX HERE.” Then, out of habit, he pecks an arrow underneath. Peck, peck, peck. The arrow points straight at the woodshed. →',
  'The geese read the words. “No fox. Honk.” Off they waddle into the dark. Only {name} sees the arrow, and the orange tail tip poking out of the shed door.',
  'Quietly, Saffy slips out of the woodshed and away through the trees. No note. No thank you. Just one burr and a single orange hair on the step.',
  'Elwood writes, pecking crossly: “Dear Miss Burrtail, I hid you. I did not say one word. And you did not say one either. Not even thank you! Hmph. Elwood.”',
  'Saffy’s reply comes back fast: “DEAR ELWOOD. YOUR WORDS SAID NO FOX. YOUR ARROW SAID FOX, IN THERE. I WOULD THANK YOUR WORDS. I CANNOT THANK YOUR ARROW. S.”',
  '“What arrow?” says Elwood. {name} holds the lantern up to the sign. Elwood stares. “Oh,” he says. “Oh dear. My words said one thing, and my arrow said another.”',
  'Elwood paints a new sign: “SORRY ←”. This time the arrow points right back at himself. “There,” he says. “This time my words and my arrow say the same thing.”',
  'Saffy writes: “DEAR ELWOOD. THANK YOU. THIS TIME I MEAN IT. ALSO, MY TAIL IS VERY ITCHY. MAYBE THE GEESE CAN COME. A LITTLE. S.”',
  'At the Lantern Fair, Elwood’s sign says “TAIL BRUSHING →”, pointing the right way. The geese brush and brush. Out tumble a mitten, a spoon, three acorns and a sleepy snail.',
  'Back home, one last sign, painted very softly: “FOX SLEEPING HERE. SHHH ↓”. Saffy is curled up in her fluffy tail. And by the door: “Goodnight, {name}. From the whole wood.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'A sign on the first pine says: “HOLLOWPINE WOOD →. ALL SIGNS BY E. CHIPWHISTLE →.” Elwood the woodpecker pecks an arrow on everything, even his teacup. Tonight {name} is carrying the Moonlit Post.',
  'The first note is crumpled, with a burr stuck to it. “DEAR SIGN BIRD. HELP. GEESE. BRUSHES. THEY WANT MY TAIL. HIDE ME? FROM SAFFY BURRTAIL (THE TANGLY ONE, BY THE BIG STUMP).”',
  'A poster is pinned to a pine: “TAIL BRUSHING TONIGHT! Get gorgeous for the Lantern Fair! All tangles welcome. Big tangles. Twiggy tangles. ESPECIALLY SAFFY. Honk regards, the Combsworth Sisters.”',
  'Elwood writes back in his best curly letters: “Dear Miss Burrtail, you may hide in my woodshed →. I shall not say one word to those geese. Not one. Yours directionally, Elwood Chipwhistle.”',
  'A note pokes out under the woodshed door: “I AM IN. IT IS DARK. A MOTH IS LOOKING AT ME. I AM LOOKING BACK. IT IS A BIT BETTER NOW. S.”',
  'Then the three geese arrive with hairbrushes, ribbons and a very polite note. “Dear Mr Chipwhistle, have you seen a fox with a VERY tangly tail? We only want to help. Honk regards, Henny, Honkley and Gabble.”',
  'Elwood paints a big sign that says “NO FOX HERE.” Then, out of habit, he pecks an arrow underneath. Peck, peck, peck. And the arrow points straight at the woodshed. →',
  'The geese read the words, but not the arrow. “No fox. Honk.” Off they waddle into the dark. Only {name} sees the arrow, and the orange tail tip poking out of the shed door.',
  'Quietly, Saffy slips out of the woodshed and away through the trees. No note. No wave. No thank you. Just one burr and a single orange hair left on the step.',
  'Elwood writes a letter, pecking crossly: “Dear Miss Burrtail, I hid you. I did not say one word. And you did not say one word either. Not even thank you! Hmph. Yours crossly, Elwood.”',
  'Saffy’s reply comes back fast: “DEAR ELWOOD. YOUR WORDS SAID NO FOX. YOUR ARROW SAID FOX, IN THERE. I WOULD THANK YOUR WORDS. I CANNOT THANK YOUR ARROW. S.”',
  '“What arrow?” says Elwood. {name} holds the lantern up to the sign. Elwood stares, and his feathers droop. “Oh,” he says. “Oh dear. My words said one thing, and my arrow said another.”',
  'Elwood paints a new sign: “SORRY ←”. This time the arrow points right back at himself. “There,” he says. “This time my words and my arrow say exactly the same thing.”',
  'Saffy writes back: “DEAR ELWOOD. THANK YOU FOR HIDING ME. THIS TIME I MEAN IT. ALSO, MY TAIL IS VERY, VERY ITCHY. MAYBE THE GEESE CAN COME. A LITTLE. S.”',
  'At the Lantern Fair, Elwood’s sign says “TAIL BRUSHING →”, pointing the right way. The geese brush and brush. Out tumble a mitten, a spoon, three acorns, a lost kite and one sleepy snail.',
  'Back home, one last sign, painted very softly: “FOX SLEEPING HERE. SHHH ↓”. Saffy is curled up in her fluffy tail, and Elwood is tucked in his tree. And by the door: “Goodnight, {name}. From the whole wood.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'A sign on the first pine says: “HOLLOWPINE WOOD →. ALL SIGNS BY E. CHIPWHISTLE →.” Elwood the woodpecker pecks an arrow on everything, even his teacup and his slippers. Tonight, under two round moons, {name} is carrying the Moonlit Post.',
  'The first note is crumpled, with a burr stuck to it and a twig poking through. “DEAR SIGN BIRD. HELP. GEESE. BRUSHES. THEY WANT MY TAIL. HIDE ME? FROM SAFFY BURRTAIL (THE TANGLY ONE, BY THE BIG STUMP).”',
  'A poster is pinned to a pine with a clothes peg: “TAIL BRUSHING TONIGHT! Get gorgeous for the Lantern Fair! All tangles welcome. Big tangles. Twiggy tangles. Tangles with things living in them. ESPECIALLY SAFFY. Honk regards, the Combsworth Sisters.”',
  'Elwood writes back in his very best curly letters: “Dear Miss Burrtail, you may hide in my woodshed →. I shall not say one word to those geese. Not one single word. Yours directionally, Elwood Chipwhistle, Signs and Arrows.”',
  'A note pokes out under the woodshed door: “I AM IN. IT IS DARK. A MOTH IS LOOKING AT ME. I AM LOOKING BACK. WE ARE BOTH BEING BRAVE. IT IS A BIT BETTER NOW. S.”',
  'Then the three geese arrive with hairbrushes, ribbons and a very polite note. “Dear Mr Chipwhistle, have you seen a fox with a VERY tangly tail? We only want to help. Honk regards, Henny, Honkley and little Gabble.”',
  'Elwood paints a big sign that says “NO FOX HERE.” Then, out of pure habit, he pecks an arrow underneath. Peck, peck, peck. And the arrow points straight at the woodshed, where a moth is peeping out. →',
  'The geese read the words, but not the arrow. “No fox. Honk.” Off they waddle into the dark, brushes and all. Only {name} sees the arrow, and the orange tail tip poking out of the shed door.',
  'Quietly, Saffy slips out of the woodshed and away through the silver trees. No note. No wave. No thank you. Just one burr and a single orange hair left behind on the doorstep.',
  'Elwood writes a letter, pecking crossly at every full stop: “Dear Miss Burrtail, I hid you. I did not say one word. And you did not say one word either. Not even thank you! Hmph. Yours crossly and directionally, Elwood.”',
  'Saffy’s reply comes back very fast: “DEAR ELWOOD. YOUR WORDS SAID NO FOX. YOUR ARROW SAID FOX, IN THERE. I WOULD THANK YOUR WORDS. I CANNOT THANK YOUR ARROW. S.”',
  '“What arrow?” says Elwood. {name} holds the lantern up to the sign. Elwood stares, and his red crest droops. “Oh,” he says. “Oh dear. My words said one thing, and my arrow said quite another. No wonder.”',
  'Elwood paints a new sign: “SORRY ←”. This time the arrow points right back at himself. “There,” he says, wiping his beak. “This time my words and my arrow say exactly the same thing. Please take it, {name}.”',
  'Saffy writes back: “DEAR ELWOOD. THANK YOU FOR HIDING ME. THIS TIME I MEAN IT, AND SO DOES MY TAIL. ALSO, MY TAIL IS VERY, VERY ITCHY. MAYBE THE GEESE CAN COME. A LITTLE. S.”',
  'At the Lantern Fair, Elwood’s sign says “TAIL BRUSHING →”, pointing exactly the right way. The geese brush and brush. Out tumble a mitten, a spoon, three acorns, a lost kite and one very sleepy snail, who says thank you.',
  'Back home, one last sign, painted very softly: “FOX SLEEPING HERE. SHHH ↓”. Saffy is curled up in her fluffy tail, and Elwood is tucked into his tree. And by the door, a tiny one: “Goodnight, {name}. From the whole wood.”',
];

export default {
  id: 'no-fox-here-said-elwood-chipwhistle',
  title: 'No Fox Here, Said Elwood Chipwhistle (Peck, Peck, Peck)',
  mood: 'bedtime',
  genre: 'fablesTruth',
  voice: 'letters',
  touches: ['grumpy-heart', 'kind-heroes'],
  source: { tale: 'The Fox and the Woodcutter', origin: "Aesop's Fables (Townsend no. 128)" },
  blurb:
    'Saffy the tangly fox is hiding from three geese with hairbrushes. Elwood the sign-painting woodpecker promises not to say one word, and he doesn’t. He just paints an arrow. A moonlit story in notes and signs, delivered by {name} on the night post.',
  lesson: 'What you do says as much as what you say, so make your words and your actions match.',
  artStyle:
    'Moonlit cut-paper collage with soft chalk shading: deep blue and pine-green layered paper woods under two round cream moons, every tree wearing a hand-painted wooden sign with a fat arrow. Letters and notes appear as real paper pieces on each page: Saffy’s are crumpled, all in capitals, with burrs and twigs stuck to them; Elwood’s are neat, curly and edged with tiny pecked arrows; the geese’s are on pink paper with a feather stuck on. Elwood Chipwhistle is a small black-and-white woodpecker with a bright red crest and a paint-smeared beak, always holding a tiny paintbrush. Saffy Burrtail is a slim orange fox whose tail is an enormous tangle full of burrs, twigs, a mitten, a spoon and a snail. The Combsworth Sisters are three plump white geese in matching aprons, each carrying a hairbrush, the smallest with a ribbon. The child carries a satchel of letters and a glowing lantern.',
  scenes: [
    'Hollowpine Wood under two moons, signs with arrows on every tree (even on Elwood’s teacup); the child with a lantern and a satchel of post.',
    'A crumpled capital-letter note with a burr stuck to it; Saffy peeking from behind a stump, her tail a giant tangle.',
    'A pink poster on a pine announcing TAIL BRUSHING TONIGHT; three geese silhouettes with hairbrushes in the distance.',
    'Elwood at his workbench writing a neat curly letter, an arrow pointing at the woodshed.',
    'The dark woodshed: Saffy squeezed among logs, staring at a moth who stares back; a note poking under the door.',
    'Three geese at Elwood’s door with hairbrushes and ribbons, holding a polite pink note.',
    'Elwood painting NO FOX HERE, then pecking a big arrow that points straight at the woodshed.',
    'The geese waddling off; the child noticing the arrow, and an orange tail tip poking out of the shed door.',
    'An empty doorstep with one burr and one orange hair; Saffy’s tail disappearing between silver trees.',
    'Elwood pecking a cross letter, full stops dented into the paper.',
    'Saffy’s fast capital-letter reply, with a small drawing of an arrow and a frowning fox.',
    'The child holding the lantern up to the sign; Elwood staring at his arrow, red crest drooping.',
    'Elwood painting a new sign, SORRY with the arrow pointing back at himself.',
    'Saffy reading the sorry sign and scratching her itchy tail, writing back with a small smile.',
    'The Lantern Fair: the geese brushing Saffy’s tail as a mitten, a spoon, acorns, a kite and a sleepy snail tumble out.',
    'The woodshed at night: Saffy asleep in her fluffy tail under a FOX SLEEPING HERE sign; a tiny goodnight sign for the child by the door.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'What should {name} slip into the dark woodshed for Saffy: a lantern or a cosy sock?',
      options: [
        {
          icon: '🏮',
          label: 'A lantern',
          line: '{name} slips a little lantern into the shed.',
        },
        {
          icon: '🧦',
          label: 'A cosy sock',
          line: '{name} slips a cosy sock into the shed.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'How big should the sorry sign be, {name}: as big as a door, or as small as a stamp?',
      options: [
        {
          icon: '🚪',
          label: 'As big as a door',
          line: 'Elwood finds a plank as big as a door.',
        },
        {
          icon: '✉️',
          label: 'As small as a stamp',
          line: 'Elwood finds a chip of wood as small as a stamp.',
        },
      ],
    },
  ],
} satisfies StarterStory;
