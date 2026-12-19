import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about the octopus, guided by Bramble the hedgehog, a
// worrier who curls into a ball: an octopus has eight arms with suckers that
// can taste, three hearts and blue blood, and no bones, so it can squeeze
// through tiny gaps; it changes colour and texture in a blink, squirts ink to
// slip away, opens jars and solves puzzles, carries coconut shells as a
// house, and most of its brain cells are in its arms.
//
// Facts checked against: Smithsonian Ocean, "Octopuses"; National Geographic
// Kids, "Octopus"; Monterey Bay Aquarium, "Giant Pacific Octopus"; Finn et
// al. (2009), Current Biology, "Defensive tool use in a coconut-carrying
// octopus"; Smithsonian Magazine on octopus arm neurons.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}. I’m Bramble. I worry.',
  'Eight wiggly arms!',
  'Three hearts! Blue blood!',
  'Squish! Squeeze!',
  'Now you see it... now you don’t!',
  'Ink! Zoom!',
  'Open the jar!',
  'A shell house!',
  'Thinking arms!',
  'I have a plan too, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}. I’m Bramble the hedgehog. I worry a lot, and I curl up in a ball. Oh! Who’s that?',
  'It’s an octopus! It has eight wiggly arms, covered in sticky suckers.',
  'An octopus has three hearts, and its blood is blue!',
  'An octopus has no bones. It can squeeze through a teeny-tiny hole!',
  'An octopus can change colour in a blink, to hide on rocks or sand.',
  'If it’s scared, an octopus squirts a cloud of ink and zooms away!',
  'Octopuses are very clever. Some can open jars to get a snack!',
  'One kind of octopus carries coconut shells to use as a little house.',
  'An octopus’s arms can think a little bit on their own!',
  'The octopus has tricks for feeling safe. I have a trick too, {name}: breathe, and uncurl.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}. I’m Bramble the hedgehog. I worry about lots of things: big waves, loud noises, crabs with pinchy claws. When I worry, I curl up into a prickly ball. Oh! Something is peeking out of that rock. Who’s that?',
  'It’s an octopus! It has eight wiggly arms, each covered in round suckers that grip, and can even taste things!',
  'An octopus has three hearts, and its blood is blue, not red. Three hearts! That’s a lot of love.',
  'An octopus has no bones at all. It can squeeze its soft body through a gap as small as its eye!',
  'An octopus can change its colour and even its bumps in a blink, to match rocks, sand or seaweed. Now you see it, now you don’t!',
  'If an octopus feels scared, it squirts a dark cloud of ink and zooms away, while the ink hides it. Whoosh!',
  'Octopuses are very clever. In aquariums, some have learned to unscrew jars to get the snack inside!',
  'One kind of octopus carries coconut shells around, and hides inside them like a little house.',
  'Most of an octopus’s brain cells are in its arms, so each arm can think and feel a little bit on its own!',
  'The octopus has lots of tricks for feeling safe. Maybe I can have a trick too, {name}: take a big breath, count to three, and slowly uncurl. There. I did it!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}. I’m Bramble the hedgehog. I worry about lots of things: big waves, loud noises, crabs with pinchy claws, and whether I left my lunch on the beach. When I worry, I curl up into a tight, prickly ball. Oh! Something is peeking out of that rock pool with one big golden eye. Who’s that?',
  'It’s an octopus! It has eight wiggly arms, each covered in round suckers. The suckers can grip, pull and hold, and they can even taste things! Imagine tasting your sandwich with your fingers.',
  'An octopus has three hearts: two pump blood through its gills, and one pumps it around the body. And its blood is blue, not red, because of the copper in it. Three hearts! That’s a lot of love.',
  'An octopus has no bones at all. Its only hard part is its little beak. So it can squeeze its whole soft body through a gap about the size of that beak, like toothpaste through a hole!',
  'An octopus can change its colour and even the bumps on its skin in a blink, to match rocks, sand, coral or seaweed. It’s one of the best hiders in the whole sea. Now you see it, now you don’t!',
  'If an octopus feels scared, it squirts a dark cloud of ink into the water. While the cloud hides it, the octopus shoots away by squirting water out of a tube, like a jet. Whoosh!',
  'Octopuses are very clever. In aquariums, some have learned to unscrew jars to get the snack inside, solve puzzles, and even sneak out of their tanks at night to visit the neighbours!',
  'One kind, the veined octopus, collects coconut shells from the sea floor, carries them along, and hides inside them like a little house when it needs to. It was one of the first animals without a backbone seen using tools!',
  'Here’s the strangest thing: most of an octopus’s brain cells are not in its head, but in its arms. So each arm can feel, taste and even decide a few things on its own!',
  'The octopus has lots of tricks for feeling safe: hiding, changing colour, inking and squeezing. Maybe I can have a trick too, {name}. When I worry, I’ll take a big breath, count to three, and slowly uncurl. There. I did it! Not so prickly after all.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}. I’m Bramble the hedgehog. I worry about lots of things: big waves, loud noises, crabs with pinchy claws, whether I left my lunch on the beach, and whether the lunch is worried about me. When I worry, I curl up into a tight, prickly ball. Oh! Something is peeking out of that rock pool with one big golden eye. Who’s that?',
  'It’s an octopus! It has eight wiggly arms, each covered in rows of round suckers, up to hundreds on every arm. The suckers can grip, pull and hold, and they can even taste things they touch! Imagine tasting your sandwich with your fingers before you eat it.',
  'An octopus has three hearts: two pump blood through its gills, where it breathes, and one pumps it around the rest of the body. And its blood is blue, not red, because it carries oxygen with copper instead of iron. Three hearts! That’s a lot of love.',
  'An octopus has no bones at all. Its only hard part is its little parrot-like beak. So it can squeeze its whole soft body through a gap about the size of that beak, like toothpaste through a hole, even if the octopus is as big as a dog!',
  'An octopus can change its colour and even the bumps on its skin in a blink, using millions of tiny colour sacs. It can match rocks, sand, coral or seaweed, and even flash stripes when it’s excited. It’s one of the best hiders in the whole sea. Now you see it, now you don’t!',
  'If an octopus feels scared, it squirts a dark cloud of ink into the water. While the cloud hides it and confuses whoever is chasing it, the octopus shoots away backwards by squirting water out of a tube, like a jet. Whoosh!',
  'Octopuses are very clever. In aquariums, some have learned to unscrew jars to get the snack inside, solve puzzles, recognise the people who feed them, and even sneak out of their tanks at night to visit the neighbours’ tanks!',
  'One kind, the veined octopus, collects coconut shell halves from the sea floor, stacks them, carries them along on tiptoe, and then hides inside them like a little house when it needs to. It was one of the first animals without a backbone ever seen using tools!',
  'Here’s the strangest thing of all: about two out of every three of an octopus’s brain cells are not in its head, but in its arms. So each arm can feel, taste and even decide a few things on its own, like eight helpful friends working together.',
  'The octopus has lots of tricks for feeling safe: hiding, changing colour, inking and squeezing. Maybe I can have a trick too, {name}. When I worry, I’ll take a big breath, count to three, and slowly uncurl, one prickle at a time. There. I did it! Not so prickly after all.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}. I’m Bramble the hedgehog. I worry about lots of things: big waves, loud noises, crabs with pinchy claws, whether I left my lunch on the beach, and whether the lunch is worried about me. When I worry, I curl up into a tight, prickly ball and stay there for a while. Oh! Something is peeking out of that rock pool with one big golden eye. Something with... lots of arms. Who’s that?',
  'It’s an octopus! It has eight wiggly arms, each covered in rows of round suckers, up to hundreds on every arm. The suckers can grip, pull and hold, strong enough to open a clam, and they are covered in taste sensors, so they can taste whatever they touch! Imagine tasting your sandwich with your fingers before you eat it.',
  'An octopus has three hearts: two pump blood through its gills, where it breathes, and one pumps it around the rest of the body. That third heart even takes a little rest when the octopus swims. And its blood is blue, not red, because it carries oxygen with copper instead of iron. Three hearts! That’s a lot of love.',
  'An octopus has no bones at all. Its only hard part is its little parrot-like beak. So it can squeeze its whole soft body through a gap about the size of that beak, like toothpaste through a hole, even if the octopus is as big as a dog. The giant Pacific octopus can have arms longer than you are tall!',
  'An octopus can change its colour and even the bumps on its skin in a blink, using millions of tiny colour sacs it squeezes and stretches. It can match rocks, sand, coral or seaweed, and even flash stripes and spots when it’s excited. The mimic octopus can even pretend to be other animals, like a flatfish or a sea snake. Now you see it, now you don’t!',
  'If an octopus feels scared, it squirts a dark cloud of ink into the water. While the cloud hides it and muddles the smell for whoever is chasing it, the octopus shoots away backwards by squirting water out of a tube called a siphon, like a little jet engine. Whoosh!',
  'Octopuses are very clever. In aquariums, some have learned to unscrew jars to get the snack inside, solve mazes and puzzles, recognise the people who feed them, squirt water at people they don’t like, and even sneak out of their tanks at night to visit the neighbours’ tanks!',
  'One kind, the veined octopus, collects coconut shell halves from the sea floor, stacks them, carries them along by walking on tiptoe, and then hides inside them like a little house when it needs to. It was one of the first animals without a backbone ever seen using tools! Scientists were amazed.',
  'Here’s the strangest thing of all: about two out of every three of an octopus’s brain cells are not in its head, but in its arms. So each arm can feel, taste and even decide a few things on its own, like eight helpful friends working together, while the head keeps the big plan.',
  'The octopus has lots of tricks for feeling safe: hiding, changing colour, inking and squeezing. It doesn’t stop being careful, it just has a plan. Maybe I can have a plan too, {name}. When I worry, I’ll take a big breath, count to three, and slowly uncurl, one prickle at a time. There. I did it! Not so prickly after all.',
];

export default {
  id: 'the-octopus-and-its-eight-arms',
  title: 'The Octopus and Its Eight Arms',
  mood: 'daytime',
  genre: 'learnOceans',
  blurb:
    'Bramble the hedgehog worries and curls into a ball, until she meets an octopus with three hearts, blue blood, eight tasting arms and lots of clever tricks for feeling safe: changing colour, squirting ink, squeezing through tiny gaps and hiding in coconut shells. {name} helps Bramble find a trick of her own.',
  lesson:
    'True facts: an octopus has eight arms with suckers that can taste, three hearts and blue (copper-based) blood; it has no bones, only a beak, so it can squeeze through tiny gaps; it changes colour and skin texture to hide; it squirts ink and jets away; octopuses open jars and solve puzzles; veined octopuses carry coconut shells as shelters; about two-thirds of an octopus’s neurons are in its arms.',
  artStyle:
    'Soft, gentle science picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with a rock-pool palette: coral orange, sea teal, sandy gold, seaweed green and ink purple, with a little sucker-dot border. Bramble is a small round hedgehog with soft brown prickles and a worried little face; she curls into a prickly ball when she is nervous and uncurls when she feels brave. The pages show a curious orange octopus peeking from a rock pool, close-ups of curling arms with suckers, three little hearts glowing inside the octopus, the octopus squeezing through a tiny gap, the octopus changing colour against coral and sand, a cloud of ink and the octopus jetting away, an octopus unscrewing a jar, a veined octopus tiptoeing with coconut shells, the eight arms each with a tiny thought bubble, and Bramble uncurling on a rock. Peaceful.',
  scenes: [
    'Bramble the hedgehog curled in a prickly ball on a beach rock; the child kneeling beside her as an octopus eye peeks out of a rock pool.',
    'A curious orange octopus waving its eight wiggly arms, round suckers in rows; the child waving back.',
    'The octopus with three little hearts glowing inside it, and a drop of blue blood; Bramble amazed.',
    'The soft octopus squeezing its whole body through a tiny gap between two rocks, like toothpaste.',
    'The octopus changing colour and bumps to match pink coral and then sandy floor; the child searching for it.',
    'A dark cloud of ink in the water as the octopus jets away backwards. Whoosh!',
    'An octopus in an aquarium unscrewing a jar lid to get a crab snack inside; Bramble clapping.',
    'A veined octopus tiptoeing across the sand carrying two coconut shell halves, then hiding inside them.',
    'The octopus with each of its eight arms wearing a tiny thought bubble, all helping at once.',
    'Bramble slowly uncurling on a sunny rock, taking a big breath, the child cheering, the octopus waving goodbye.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'The octopus wants to play hide and seek! Where should {name} look first: by the pink coral, or on the sandy floor?',
      options: [
        {
          icon: '🪸',
          label: 'Pink coral',
          line: '{name} looks by the coral. Is that coral... blinking? Found you!',
        },
        {
          icon: '🏖️',
          label: 'Sandy floor',
          line: '{name} looks on the sand. Is that sand... wiggling? Found you!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Bramble wants a hiding house like the octopus. Which should {name} give her: a coconut shell, or a big seashell?',
      options: [
        {
          icon: '🥥',
          label: 'Coconut shell',
          line: '{name} gives Bramble a coconut shell. She peeks out and giggles. Cosy!',
        },
        {
          icon: '🐚',
          label: 'Big seashell',
          line: '{name} gives Bramble a big seashell. She tucks in and giggles. Cosy!',
        },
      ],
    },
  ],
  voice: 'feelings-song',
  touches: ['talks-to-reader', 'feelings-strategy', 'ask-why'],
} satisfies StarterStory;
