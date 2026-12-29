import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Dad’s labels. Neat!',
  'Paper. Pom-pom. Eyes.',
  'Mew! It’s alive!',
  'Snippet sticks too!',
  'Stick! Stick! Stick!',
  'Dad’s slipper. Stuck.',
  'Uh-oh. Snippet’s stuck!',
  'Chasing that tail…',
  'Warm water. Unstick!',
  'A bed, says {name}.',
  'Curl up. Purr.',
  'SLIPPER (STUCK).',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Dad has a box of things for making art. It’s very neat. Every jar has a label that tells what’s in it.',
  '{name} makes a kitten out of paper. It has a fluffy pom-pom for a tail and big googly eyes.',
  'Then the kitten blinks! “Mew!” It’s alive! Dad is so surprised that he drops his glue.',
  '{name} names the kitten Snippet. Snippet sees Dad stick a label on a jar. That looks fun! Snippet wants to stick things too!',
  'Snippet gets the glue. Snippet glues a spoon to a bowl. Snippet glues a banana to the bread!',
  'Then Snippet glues Dad’s slipper to the floor. Dad’s foot is still in it! “Well,” says Dad. “That’s stuck.”',
  'Oh no! Now Snippet is stuck too! “Mew,” says Snippet, in a very small voice.',
  '{name} looks at Snippet. Snippet isn’t being bad. Snippet is just tired. Snippet needs a soft place to sleep.',
  '“Warm water makes the glue let go,” says Dad. They put warm water on it. Drip, drip. Snippet is free!',
  '“Let’s make you a bed,” says {name}. They can make it out of soft pom-poms! Dad knows just which jar they’re in.',
  'They glue the pom-poms together, one by one. Now it’s a soft, round bed. Snippet curls up in it. Purr.',
  'But Dad’s slipper is still stuck to the floor! So Dad makes a new label for it. It says, “SLIPPER (STUCK).”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Saturday, Dad opens the craft box. Every jar has a label: BUTTONS (RED). BUTTONS (OTHER). “Right,” says Dad. “What are we making?”',
  '{name} folds a paper body, sticks on an orange pom-pom tail, two googly eyes and three pipe-cleaner whiskers. “Very round,” says Dad.',
  'The kitten blinks one googly eye. Then the other. “Mew!” Dad drops the glue stick. “Did that kitten just…?” “Mew!”',
  '{name} names the kitten Snippet. Snippet watches Dad stick a new label on the glue: GLUE. Snippet’s eyes go wide. “Mew-stick! Mew-stick!”',
  'Snippet glues the spoon to the bowl. Snippet glues the banana to the bread. Snippet glues the dish towel to the window.',
  'Then Snippet glues Dad’s slipper to the floor, with Dad’s foot still in it. “Well,” says Dad. “That’s stuck.”',
  'Everything rolls together into one big sticky heap. Then Snippet glues Snippet to the top. “Mew,” says Snippet, very small.',
  '{name} watches Snippet wriggle and try to chase that pom-pom tail. Snippet isn’t naughty. Snippet is tired and wants somewhere cozy.',
  '“Warm water unsticks craft glue,” says Dad. They dab and wipe, and drip by drip, everything comes apart. Snippet is free!',
  '“Making is best when it’s for someone,” says {name}. “Let’s make you a bed.” Dad’s pom-pom jars are sorted by color. For once, that helps!',
  'One pom-pom, one tiny dab. One pom-pom, one tiny dab. Snippet builds a soft round bed and curls up inside. Purr.',
  'Snippet sleeps in the craft box now. Dad’s slipper is still glued to the floor. So Dad makes a label for it: SLIPPER (STUCK).',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Saturday morning, Dad opens the craft box. Every jar has a neat label: BUTTONS (RED). BUTTONS (OTHER). STRING (DO NOT TANGLE). “Right,” says Dad. “What are we making?” “A kitten,” says {name}.',
  '{name} folds a paper body, sticks on an orange pom-pom tail, two wobbly googly eyes and three pipe-cleaner whiskers. Dad tilts his head. “Lovely,” he says. “Very… round.”',
  'The kitten blinks one googly eye. Then the other. “Mew!” Dad drops the glue stick. “Did that kitten just say mew?” “Mew!” says the kitten again, to be clear.',
  '{name} names the kitten Snippet. Snippet watches Dad press a fresh label onto the glue pot: GLUE. Snippet’s googly eyes go wide. Sticking things onto things! “Mew-stick! Mew-stick!”',
  'Snippet glues the spoon to the cereal bowl. Snippet glues the banana to the bread. Snippet glues the dish towel to the window, the post to the door, and a button to the toaster. A label that says BUTTONS (RED) ends up on the banana.',
  'Then Snippet glues Dad’s slipper to the floor, with Dad’s foot still inside it. Dad looks down. He wiggles. “Well,” says Dad. “That’s very stuck.”',
  'Spoons, string, bread and buttons roll together into one big sticky heap. Then, with a happy hop, Snippet glues Snippet to the very top. “Mew,” says Snippet, very small.',
  '{name} watches Snippet wriggle and try to reach that orange pom-pom tail. Snippet isn’t being naughty. Snippet is just a very new kitten who is tired and wants somewhere cozy.',
  '“Warm water unsticks craft glue,” says Dad. They dab and wipe with warm cloths, and drip by drip, the spoons, the bread and the buttons come apart. Snippet is free!',
  '“Making is best when it’s for someone,” {name} tells Snippet. “So let’s make something for you. A bed!” And Dad’s pom-pom jars are sorted by color, so picking is easy. “See?” says Dad. “Labels.”',
  'One pom-pom, one tiny dab. One pom-pom, one tiny dab. Slowly, Snippet builds a soft, round, rainbow bed. Then Snippet turns around three times, curls up inside, and purrs.',
  'Now Snippet sleeps in the craft box every night. And Dad? His slipper is still glued to the kitchen floor. So Dad does what Dad does best. He makes a label: SLIPPER (STUCK).',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Saturday morning, Dad opens the craft box. Every jar inside has a neat label: BUTTONS (RED). BUTTONS (OTHER). STRING (DO NOT TANGLE). “Right,” says Dad, rubbing his hands. “What are we making?” “A kitten,” says {name}.',
  '{name} folds a paper body, sticks on an orange pom-pom tail, two wobbly googly eyes and three pipe-cleaner whiskers. Dad tilts his head one way, then the other. “Lovely,” he says. “Very… round.”',
  'The kitten blinks one googly eye. Then the other. “Mew!” Dad drops the glue stick. “Did that kitten just say mew?” “Mew!” says the kitten again, just to be clear. Dad sits down rather suddenly.',
  '{name} names the kitten Snippet. Snippet watches Dad press a fresh label onto the glue pot: GLUE. Snippet’s googly eyes go very wide. Sticking things onto other things! “Mew-stick! Mew-stick!” Snippet wants to stick too, right now, everywhere.',
  'Snippet glues the spoon to the cereal bowl. Snippet glues the banana to the bread. Snippet glues the dish towel to the window, the post to the door, and a shiny button to the toaster, like a nose. A label that says BUTTONS (RED) ends up on the banana.',
  'Then Snippet glues Dad’s slipper to the floor, with Dad’s foot still inside it. Dad looks down. He wiggles. He tugs. “Well,” says Dad calmly. “That is very, very stuck.”',
  'Spoons, string, bread and buttons roll together into one enormous sticky heap in the middle of the kitchen. Then, with a happy hop, Snippet glues Snippet to the very top. “Mew,” says Snippet, very small.',
  '{name} watches Snippet wriggle and stretch to reach that orange pom-pom tail. Snippet isn’t being naughty at all. Snippet is just a very new kitten who is tired out and wants somewhere cozy to be.',
  '“Good news. Warm water unsticks craft glue,” says Dad. They dab and wipe with warm, soapy cloths, and drip by drip, the spoons, the bread and the buttons come apart. Snippet tumbles free!',
  '“Making is best when it’s for someone,” {name} tells Snippet gently. “So let’s make something for you. A bed!” And because Dad sorts his pom-poms by color, picking is easy. “See?” says Dad, a little proud. “Labels.”',
  'One pom-pom, one tiny dab. One pom-pom, one tiny dab. Slowly, carefully, Snippet builds a soft, round, rainbow bed. Then Snippet turns around three times, curls up inside, and purrs like a little engine.',
  'Now Snippet sleeps in the craft box every night and only makes things for other people. And Dad? His slipper is still glued to the kitchen floor. So Dad does what Dad does best. He makes a neat label: SLIPPER (STUCK).',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'On Saturday morning, Dad opens the craft box. Every jar inside has a neat little label: BUTTONS (RED). BUTTONS (OTHER). STRING (DO NOT TANGLE). “Right,” says Dad, rubbing his hands together. “What are we making?” “A kitten,” says {name}.',
  '{name} folds a paper body, sticks on an orange pom-pom tail, two wobbly googly eyes and three bendy pipe-cleaner whiskers. Dad tilts his head one way, then the other. “Lovely,” he says at last. “Very… round.”',
  'The kitten blinks one googly eye. Then the other. “Mew!” Dad drops the glue stick. “Did that kitten just say mew?” “Mew!” says the kitten again, just to be perfectly clear. Dad sits down on a chair rather suddenly.',
  '{name} names the kitten Snippet. Snippet watches Dad press a fresh label onto the glue pot: GLUE. Snippet’s googly eyes go very wide. So that’s what people do! They stick things onto other things! “Mew-stick! Mew-stick!” Snippet wants to stick too, right now, everywhere.',
  'Snippet glues the spoon to the cereal bowl. Snippet glues the banana to the bread. Snippet glues the dish towel to the window, the post to the door, and a shiny button to the front of the toaster, like a nose. A label that says BUTTONS (RED) ends up on the banana, which is not a button, and not red.',
  'Then Snippet glues Dad’s slipper to the floor, with Dad’s foot still inside it. Dad looks down. He wiggles. He tugs. He tugs again. “Well,” says Dad, very calmly, the way dads do. “That is very, very stuck.”',
  'Spoons, string, bread and buttons roll together into one enormous, wobbly, sticky heap in the middle of the kitchen. Then, with a happy hop, Snippet glues Snippet to the very top of it. “Mew,” says Snippet, very small.',
  '{name} watches Snippet wriggle and stretch, trying to reach that orange pom-pom tail. And suddenly {name} understands. Snippet isn’t being naughty at all. Snippet is just a very new kitten who is tired out and wants somewhere cozy to be.',
  '“Good news,” says Dad. “Warm water unsticks craft glue.” They dab and wipe with warm, soapy cloths, and drip by drip, the spoons, the bread and the buttons let go of each other. Snippet tumbles free into {name}’s hands!',
  '“Making is best when it’s for someone,” {name} tells Snippet gently. “So let’s make something for you. A bed!” And because Dad sorts his pom-poms by color, every shade is ready in its own jar. “See?” says Dad, a little proud. “Labels.”',
  'One pom-pom, one tiny dab. One pom-pom, one tiny dab. Slowly and carefully, Snippet builds a soft, round, rainbow bed with a little dip in the middle. Then Snippet turns around three times, curls up inside, and purrs like a tiny engine.',
  'Now Snippet sleeps in the craft box every night and only makes things for other people, one dab at a time. And Dad? His slipper is still glued to the kitchen floor. So Dad does what Dad does best. He makes a neat little label: SLIPPER (STUCK).',
];

export default {
  id: 'craft-box-kitten',
  title: 'The Craft Box Kitten',
  mood: 'daytime',
  genre: 'magic',
  voice: 'family-talk',
  touches: ['tiny-world', 'draw-your-way'],
  blurb:
    'On a Saturday at the kitchen table, {name} makes a kitten out of paper and pom-poms, and it comes to life wanting to glue everything to everything.',
  lesson: 'Making things is best when it’s slow, careful and for someone.',
  artStyle:
    'Bright cut-paper collage with real textures: torn construction paper, crinkled tissue, felt and actual pom-pom fluff, layered on a warm, sunny kitchen painted in loose watercolor. Snippet is a small folded-paper kitten, pale cream with crayon stripes, an orange pom-pom tail, mismatched googly eyes and three bendy pipe-cleaner whiskers. Dad is tall, calm and very tidy in a striped jumper, with a little label-maker in his pocket and one tartan slipper; every jar in the craft box wears a neat white label (BUTTONS (RED), STRING (DO NOT TANGLE)), and the last page shows a label on the stuck slipper. The sticky heap is a funny tower of spoons, bread, string and buttons with glue drips shown as shiny clear blobs. Palette: tomato red, mustard, sky blue and pom-pom pastels on a white table. Cheerful, playful, a little messy, nothing scary.',
  scenes: [
    'Dad opening a very tidy craft box full of neatly labeled jars.',
    '{name} sticking an orange pom-pom tail onto a folded paper kitten.',
    'The paper kitten blinking its googly eyes; Dad dropping the glue stick.',
    'Snippet hugging the big glue pot, squeaking.',
    'A spoon glued to a bowl, a banana glued to bread, a towel on the window.',
    'Dad’s slipper glued to the floor with his foot inside.',
    'A giant sticky heap with Snippet stuck on top.',
    '{name} watching Snippet stretch for that pom-pom tail.',
    'Dad and {name} dabbing everything with warm soapy cloths.',
    'A basket of rainbow pom-poms on the table.',
    'Snippet curled up asleep in a round pom-pom bed.',
    'Dad hopping on one foot past his stuck slipper, which now wears a label: SLIPPER (STUCK).',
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
      ask: 'What should {name} hand Snippet first: the glitter, or the glue stick?',
      options: [
        {
          icon: '✨',
          label: 'The glitter',
          line: 'Shake, shake! {name} hands Snippet the glitter. Snippet wants glue too.',
        },
        {
          icon: '🧴',
          label: 'The glue stick',
          line: 'Twist! {name} hands Snippet the glue stick.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Which pom-poms should {name} give Snippet first: the pink ones, or the blue ones?',
      options: [
        {
          icon: '🩷',
          label: 'The pink ones',
          line: '{name} passes Snippet a soft pink pom-pom.',
        },
        {
          icon: '🩵',
          label: 'The blue ones',
          line: '{name} passes Snippet a soft blue pom-pom.',
        },
      ],
    },
  ],
} satisfies StarterStory;
