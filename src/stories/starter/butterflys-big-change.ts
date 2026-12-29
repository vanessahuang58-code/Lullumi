import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A tiny egg, {name}!',
  'Hello, Munch!',
  'Munch, munch!',
  'Too tight! Pop!',
  'Bigger and bigger!',
  'A chrysalis!',
  'Wait… wait…',
  'Crack! Wings!',
  'Flap, flap!',
  'Taste with feet!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} finds a tiny egg on a leaf. It is as small as a dot. What could be inside?',
  'A tiny caterpillar comes out of the egg! “I’m Munch,” he says. “What will I be when I grow up?”',
  'Munch eats leaves all day and all night. Munch, munch, munch! Eating helps him grow.',
  'Munch grows so fast that his skin gets too tight. So he wriggles out of it! There is new skin under the old skin.',
  'Munch eats more and more, and he grows bigger and bigger. Now he is a sleepy caterpillar.',
  'Munch hangs upside down. He makes a hard green shell around himself. It is called a chrysalis. Then he hangs very still.',
  'It looks like nothing is happening. But inside the shell, Munch is changing! They wait and wait.',
  'Crack! The shell opens. Out comes Munch. He isn’t a caterpillar now. He is a butterfly!',
  'His new wings are wet. He sits in the sun until they are dry. Then flap, flap! He can fly!',
  'Munch lands on Dream’s nose. Butterflies taste with their feet! “Hmm,” he says. “You are not a flower.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In the garden, {name}, Lumi the fox and Dream the bunny find a tiny egg, no bigger than a pinhead, under a milkweed leaf.',
  'Out wiggles a teeny caterpillar. His first meal is his own eggshell! “I’m Munch,” he says. “I wonder what I’ll be when I grow up.”',
  'Munch eats milkweed leaves all day and all night. Munch, munch, munch! “Maybe I’ll be a dragon,” he says.',
  'Munch grows so fast that his skin gets too tight. So he wriggles right out of it, with a new, bigger skin underneath! He does this a few times.',
  'In about two weeks, Munch is thousands of times heavier than when he hatched. “Now I’m sleepy,” he yawns.',
  'Munch hangs upside down and makes a hard green case called a chrysalis, with tiny gold dots. Then he’s very still.',
  'Inside, something amazing is happening. Munch is changing completely. Everyone waits and waits, about two weeks.',
  'Then the chrysalis turns see-through and goes crack! Out climbs Munch, with crumpled orange and black wings.',
  'Munch pumps his wings and waits for them to dry in the sun. Then, flap, flap! He’s a monarch butterfly! Not a dragon.',
  'Munch lands on Dream’s nose. Butterflies taste with their feet! “Hmm,” says Munch. “Bunny. Not a flower.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In the garden, {name}, Lumi the fox and Dream the bunny peek under a milkweed leaf with a magnifying glass. There’s a tiny, pale egg, no bigger than a pinhead, with little ridges on it.',
  'A few days later, out wiggles a teeny caterpillar. His very first meal is his own eggshell! “Hello,” he says. “I’m Munch. I wonder what I’ll be when I grow up.”',
  'Munch eats milkweed leaves all day and all night. Munch, munch, munch! He grows stripes of yellow, black and white. “Maybe I’ll be a dragon,” he says, between bites. “Or a pirate.”',
  'Munch grows so fast that his skin gets too tight, like a too-small sweater. So he wriggles right out of it, and there’s a new, bigger skin underneath! Caterpillars do this a few times as they grow.',
  'In about two weeks, Munch is thousands of times heavier than he was when he hatched. Imagine a baby growing as big as a whale! “Now,” Munch yawns, “I feel very sleepy.”',
  'Munch hangs upside down from a twig in the shape of a letter J. Then he wriggles out of his skin one last time, and underneath is a smooth, green case called a chrysalis, dotted with tiny gold spots.',
  'Inside, something amazing is happening. Munch’s body is changing completely, rebuilding itself into something new. Everyone waits and watches, for about two weeks. “Is he a dragon yet?” whispers Lumi.',
  'One morning, the chrysalis turns see-through, and they can see orange and black inside. Crack! Out climbs Munch, holding on tight, with damp, crumpled wings.',
  'Munch pumps his wings to stretch them out, then waits for them to dry in the sun. Then, flap, flap, flutter! He’s a beautiful monarch butterfly! “Not a dragon,” he laughs. “Even better.”',
  'Munch drinks nectar through a tongue that curls up like a party blower. Then he lands on Dream’s nose. Butterflies taste with their feet! “Hmm,” says Munch. “Bunny. Definitely not a flower.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In the garden, {name}, Lumi the fox and Dream the bunny peek under a milkweed leaf with a magnifying glass. There, stuck to the leaf, is a tiny, pale egg, no bigger than a pinhead, with little ridges running down it.',
  'A few days later, out wiggles a teeny caterpillar. His very first meal is his own eggshell! “Hello,” he squeaks. “I’m Munch. I’m hungry. And I wonder what I’ll be when I grow up.”',
  'Munch eats milkweed leaves all day and all night. Munch, munch, munch! Soon he has stripes of yellow, black and white. “Maybe I’ll be a dragon,” he says, between bites. “Or a pirate. Or a dragon pirate.”',
  'Munch grows so fast that his skin gets too tight, like a sweater that’s much too small. So he wriggles right out of it, and there’s a new, bigger skin waiting underneath! Caterpillars do this a few times as they grow, which is called molting.',
  'In about two weeks, Munch is thousands of times heavier than he was when he hatched. That’s like a baby growing as big as a whale! “Now,” Munch yawns, “I feel very, very sleepy.”',
  'Munch hangs upside down from a twig, curled like a letter J. Then he wriggles out of his skin one last time, and underneath is a smooth, green case called a chrysalis, dotted with tiny shiny gold spots, like a little jade lantern.',
  'Inside the chrysalis, something amazing is happening. Munch’s body is changing completely, rebuilding itself into something brand new. This big change is called metamorphosis. Everyone waits and watches, for about two weeks. “Is he a dragon yet?” whispers Lumi.',
  'One morning, the chrysalis turns see-through, and they can see orange and black patterns folded inside. Crack! Out climbs Munch, holding on tight, with damp, crumpled wings, like a brand-new umbrella.',
  'Munch pumps his wings to stretch them out, then waits patiently for them to dry in the warm sun. Then, flap, flap, flutter! He’s a beautiful monarch butterfly! “Not a dragon,” he laughs. “Even better.”',
  'Munch drinks flower nectar through a long tongue that curls up like a party blower when he’s finished. Then he lands on Dream’s nose. Butterflies taste with their feet! “Hmm,” says Munch thoughtfully. “Bunny. Definitely not a flower.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In the garden, {name}, Lumi the fox and Dream the bunny peek under a milkweed leaf with a magnifying glass. There, glued to the leaf, is a tiny, pale egg, no bigger than a pinhead, with delicate little ridges running down it like the lines on a pumpkin.',
  'A few days later, out wiggles a teeny caterpillar. His very first meal is his own eggshell, crunch by crunch! “Hello,” he squeaks. “I’m Munch. I’m very hungry. And I wonder what I’ll be when I grow up.”',
  'Munch eats milkweed leaves all day and all night. Munch, munch, munch! Soon he has bold stripes of yellow, black and white. “Maybe I’ll be a dragon,” he says, between bites. “Or a pirate. Or possibly a dragon pirate.”',
  'Munch grows so fast that his skin gets too tight, like a sweater that’s much too small. So he wriggles right out of it, and there’s a new, bigger skin waiting underneath! Caterpillars do this a few times as they grow, and it’s called molting.',
  'In about two weeks, Munch is thousands of times heavier than he was when he first hatched. That’s like a human baby growing as big as a whale! “Now,” Munch yawns, stretching all his little legs, “I feel very, very sleepy.”',
  'Munch hangs upside down from a twig, curled like the letter J. Then he wriggles out of his skin one last time, and underneath is a smooth, green case called a chrysalis, dotted with tiny shiny gold spots, like a little jade lantern.',
  'Inside the chrysalis, something truly amazing is happening. Munch’s body is changing completely, taking itself apart and rebuilding into something brand new. This big change is called metamorphosis. Everyone waits and watches, for about two weeks. “Is he a dragon yet?” whispers Lumi.',
  'One morning, the chrysalis turns see-through, and they can see orange and black patterns folded up inside like a secret letter. Crack! Out climbs Munch, holding on tight, with damp, crumpled wings, like a brand-new umbrella that hasn’t been opened.',
  'Munch slowly pumps his wings to stretch them out, then waits patiently for them to dry and harden in the warm sun. Then, flap, flap, flutter! He’s a beautiful monarch butterfly! “Not a dragon,” he laughs, looping through the air. “Even better.”',
  'Munch drinks sweet flower nectar through a long tongue that curls up like a party blower when he’s finished. Then he lands right on Dream’s nose. Butterflies taste with their feet! “Hmm,” says Munch thoughtfully, tapping. “Bunny. Definitely not a flower.”',
];

export default {
  id: 'butterflys-big-change',
  title: 'A Butterfly’s Big Change',
  mood: 'daytime',
  genre: 'learn',
  blurb:
    '{name} finds a tiny egg under a leaf. Out wiggles Munch, a caterpillar who eats and eats and hopes to become a dragon. But something even more amazing is going to happen.',
  lesson:
    'True facts: caterpillars shed their skin as they grow, change completely inside a chrysalis, and butterflies taste with their feet.',
  artStyle:
    'Close-up, wonder-filled nature picture-book art in crisp watercolor and colored pencil with dramatic magnified scale: a milkweed leaf as big as a field, a tiny ridged pale egg under a magnifying glass, a striped yellow, black and white caterpillar with a sweet face munching leaves, wriggling out of old skin, hanging in a J shape, a jade-green chrysalis with gold dots like a lantern, the chrysalis turning see-through with orange-and-black wings inside, a monarch butterfly drying crumpled wings in sunshine, a curled tongue like a party blower, a butterfly standing on a bunny’s nose. Leafy greens, monarch orange, jade and gold. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Gentle, amazing and accurate.',
  scenes: [
    'The child, Lumi the orange fox and Dream the white bunny peering through a magnifying glass at a tiny egg under a milkweed leaf.',
    'A teeny caterpillar hatching and eating its eggshell.',
    'Munch, now striped, munching milkweed leaves and imagining being a dragon.',
    'Munch wriggling out of his old skin, too tight like a small sweater.',
    'A big plump caterpillar yawning; a picture comparing a baby and a whale.',
    'Munch hanging in a J shape; a jade-green chrysalis with gold dots.',
    'The friends waiting and watching the still chrysalis.',
    'The chrysalis turned see-through; a butterfly with crumpled wings climbing out.',
    'A monarch butterfly drying its wings in the sun, then flying in loops.',
    'Munch drinking nectar with a curled tongue, then standing on Dream’s nose.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'What should {name} guess Munch will become: a dragon, or something else?',
      options: [
        {
          icon: '🐉',
          label: 'A dragon!',
          line: '“A dragon!” guesses {name}. Munch grins. “Maybe!”',
        },
        {
          icon: '🤔',
          label: 'Something else',
          line: '“I think something else,” says {name}, smiling. Munch keeps munching.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'How should {name} wait for the chrysalis to open: draw a picture of it every day, or count the days on a calendar?',
      options: [
        {
          icon: '🖍️',
          label: 'Draw every day',
          line: '{name} draws the chrysalis every day. It looks the same… but inside, it isn’t!',
        },
        {
          icon: '📅',
          label: 'Count the days',
          line: '{name} crosses off days on a calendar. One, two, three…',
        },
      ],
    },
  ],
} satisfies StarterStory;
