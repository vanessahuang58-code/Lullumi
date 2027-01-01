import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Why? Spin, spin!',
  'A long, long neck!',
  'Feathers! Why?',
  'Eggs! Crack!',
  'A bumpy baby. Squeak!',
  'Big footprints!',
  'Measure, Nova!',
  'Follow, follow.',
  'Bumpy family!',
  'Hug! Home!',
  'Spin, spin, home.',
  'Hello, little bird, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} has a magic jar full of questions. {name} and Nova the cat take one out. It’s about dinosaurs. The treehouse starts to spin! It takes them to see the dinosaurs!',
  'Bump! They land. A dinosaur with a very long neck is eating leaves. Why is its neck so long? So it can reach the leaves at the very top!',
  'A little dinosaur runs by. It has feathers! Some dinosaurs had feathers, just like birds do now.',
  'Crack! An egg is opening. A baby dinosaur comes out! Baby dinosaurs hatched from eggs, just like baby birds.',
  'Then they hear crying. It’s a baby dinosaur with hard bumps all over its back. The bumps keep it safe. But this baby is lost!',
  '“Where is your family?” asks {name}. {name} looks down and sees footprints in the mud. There are big ones and small ones.',
  'Nova measures them. “These ones are the biggest and the deepest,” she says. “A grown-up dinosaur made them!”',
  'So {name}, Nova and the baby follow the big footprints. They walk through the tall plants.',
  'There is the baby’s family! They are big and bumpy too, and they are eating plants.',
  'The baby runs to its mom. She bends down, and they bump noses. It’s a dinosaur hug!',
  'The treehouse creaks. It’s time to go home for dinner. {name} and Nova wave goodbye and climb in. The treehouse spins them home.',
  'They are home! A little bird lands next to them. Birds and dinosaurs are part of one big family. “Hello, little dinosaur!” says {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} keeps a magic jar of “why” questions in the treehouse. Nova the cat measures everything. {name} pulls out a dinosaur question, and the treehouse spins them back to the dinosaurs!',
  'Bump! They land. A long-neck dinosaur is eating leaves from the treetops. Why the long neck? To reach the highest leaves. Nova’s measuring tape runs out.',
  'Something small and feathery runs past. Why feathers? Some dinosaurs had feathers, and today’s birds are their relatives!',
  'In a nest of leaves, an egg wobbles. Crack! Baby dinosaurs hatched from eggs, just like baby birds do.',
  'Then, a squeak. A baby ankylosaur sits alone, covered in hard bumps. Those bumps were like armor. But this baby is lost.',
  '“Where’s your family?” asks {name}. In the mud are lots of footprints, big and small, going every which way.',
  'Nova measures them all. {name} presses a hand in the mud. Heavy animals sink deeper. These deep, round prints are grown-ups!',
  'So {name}, Nova and the baby follow the deep prints to find its family. They go through the ferns and over a stream, step by stumpy step.',
  'In a sunny clearing, a family of big, bumpy ankylosaurs is munching low plants. The baby squeaks and runs!',
  'Its mom bends down, and they bump noses. Nova measures the hug. “Just the right size,” she says.',
  'Far away, the treehouse creaks. Dinner time! {name} and Nova wave goodbye, climb in, and spin home.',
  'Back home, a little bird lands on the railing. Birds and dinosaurs are one big family. “Hello, little dinosaur,” says {name}, and writes a new why.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} keeps a jar of “why” questions in the treehouse. Nova the cat keeps a yellow tape measure, because Nova measures everything. Today {name} pulls out, “Why did dinosaurs have long necks?” The treehouse starts to spin!',
  'Bump! Outside is a warm, ferny forest from long, long ago. A long-neck dinosaur is eating leaves from the treetops. Why the long neck? To reach the highest leaves. Nova’s tape runs out halfway.',
  'Something small and feathery runs past on two legs. “Why does it have feathers?” asks {name}. Some dinosaurs really did have feathers. And today’s birds are related to dinosaurs!',
  'In a nest of leaves, an egg wobbles. Crack! Out pokes a tiny, damp head. Baby dinosaurs hatched from eggs, just like baby birds do. Nova measures the egg. “Smaller than I thought.”',
  'Then, a squeak. A baby ankylosaur sits all alone, covered in hard little bumps, with a knob on the end of its tail. Those bumps worked like armor. But this baby is lost and crying.',
  '“Where’s your family?” asks {name} gently. In the mud are lots of footprints, big and small, going every which way. Which ones belong to the baby’s family?',
  'Nova measures them all. {name} presses a hand in the mud. It barely sinks. Heavy animals sink deeper. These deep, round, stumpy prints match the baby’s feet, only much bigger. Grown-ups!',
  'So {name}, Nova and the baby follow the deep prints through giant ferns and across a shallow stream, step by stumpy step. Nova measures the stream. “Just a hop.”',
  'In a sunny clearing, a family of big, bumpy ankylosaurs is munching on low plants. Ankylosaurs ate plants that grew close to the ground. The baby squeaks and runs!',
  'The biggest one bends down, and they bump noses. Then everyone bumps noses. Nova measures the hug with her yellow tape. “Exactly the right size,” she says, and her whiskers twitch.',
  'Far away, the treehouse creaks, the way it does when dinner is ready. {name} and Nova wave goodbye to the bumpy family, climb back in, and spin home through the years.',
  'Back home, a little brown bird lands on the treehouse railing. “Hello, little dinosaur,” says {name}. Then {name} writes a new question for the jar: “Why do birds sing?”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} keeps a jar of “why” questions in the treehouse. Nova the cat keeps a yellow tape measure, because Nova measures everything, even soup. Today {name} pulls out, “Why did dinosaurs have long necks?” The treehouse starts to spin!',
  'Bump! Outside is a warm, steamy, ferny forest from long, long ago. A long-neck dinosaur is eating leaves from the treetops. Why the long neck? To reach the highest leaves. Nova’s tape runs out halfway up.',
  'Something small and feathery runs past on two quick legs. “Why does it have feathers?” asks {name}. Some dinosaurs really did have feathers. And the birds we see today are related to dinosaurs!',
  'In a nest of leaves, an egg wobbles. Crack! Out pokes a tiny, damp head, blinking. Baby dinosaurs hatched from eggs, just like baby birds do. Nova measures the egg. “Smaller than I expected.”',
  'Then, a squeak. A baby ankylosaur sits all alone, covered in hard little bumps, with a round knob on the end of its tail. Those bony bumps worked like armor. But this baby is lost, and crying.',
  '“Where’s your family?” asks {name} gently. In the soft mud are lots and lots of footprints, big and small, going every which way. Which ones belong to the baby’s family? That is the question.',
  'Nova measures them all. {name} presses a hand into the mud. It barely sinks. Heavy animals sink deeper. These deep, round, stumpy prints match the baby’s feet, only much bigger, and their edges are still wet. Grown-ups, and close!',
  'So {name}, Nova and the baby follow the deep prints through giant ferns and across a shallow stream, step by stumpy step. Nova measures the stream before crossing. “Just a hop,” she says, and hops.',
  'In a sunny clearing, a family of big, bumpy ankylosaurs is munching on low, leafy plants. Ankylosaurs ate plants that grew close to the ground. The baby squeaks and runs as fast as its short legs can go!',
  'The biggest one bends down, and they bump noses. Then everyone bumps noses with everyone. Nova measures the hug with her yellow tape. “Exactly the right size,” she says, and her whiskers twitch a little.',
  'Far away, the treehouse creaks, the way it always does when dinner is ready. {name} and Nova wave goodbye to the bumpy family, climb back in through the window, and spin home through the long, long years.',
  'Back home, a little brown bird lands on the treehouse railing and tilts its head. “Hello, little dinosaur,” says {name}. Then {name} writes a brand-new question and drops it in the jar: “Why do birds sing?”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  '{name} keeps a jar of “why” questions in the treehouse. Nova the cat keeps a yellow tape measure, because Nova measures everything, even soup, even sneezes. Today {name} pulls out, “Why did dinosaurs have such long necks?” The treehouse starts to spin!',
  'Bump! Outside is a warm, steamy, ferny forest from long, long ago. A long-neck dinosaur is eating leaves from the treetops. Why the long neck? To reach the highest leaves, where nobody else could munch. Nova’s tape runs out halfway up.',
  'Something small and feathery runs past on two quick legs. “Why does it have feathers?” asks {name}. Some dinosaurs really did have feathers, scientists have found. And the birds we see every day are related to dinosaurs!',
  'In a nest of leaves, an egg wobbles. Crack! Out pokes a tiny, damp head, blinking at the bright world. Baby dinosaurs hatched from eggs, just like baby birds do. Nova measures the egg. “Smaller than I expected,” she reports.',
  'Then, a squeak. A baby ankylosaur sits all alone, covered in hard little bumps, with a round knob on the end of its tail. Those bony bumps worked like a suit of armor. But this baby is lost, and crying big, wet tears.',
  '“Where’s your family?” asks {name} gently. In the soft mud are lots and lots of footprints, big and small, deep and shallow, going every which way. Which ones belong to the baby’s family? That is the real question.',
  'Nova measures them all. {name} presses a hand into the mud. It barely sinks. Heavy animals sink deeper. These deep, round, stumpy prints match the baby’s feet, only much bigger, and their edges are still wet. Grown-ups, and close by!',
  'So {name}, Nova and the baby follow the deep prints through giant ferns and across a shallow, chattering stream, step by stumpy step. Nova measures the stream carefully before crossing. “Just a hop,” she says, and hops.',
  'In a sunny clearing, a family of big, bumpy ankylosaurs is munching on low, leafy plants. Ankylosaurs ate plants that grew close to the ground, a bit like cows nibbling grass. The baby squeaks and runs as fast as its short legs can go!',
  'The biggest one bends down, and they bump noses. Then everyone bumps noses with everyone, which takes quite a while. Nova measures the hug with her yellow tape. “Exactly the right size,” she says, and her whiskers twitch a little.',
  'Far away, the treehouse creaks, the way it always does when dinner is ready. {name} and Nova wave goodbye to the bumpy family, climb back in through the window, and spin home through the long, long years, millions of them.',
  'Back home, a little brown bird lands on the treehouse railing and tilts its head. “Hello, little dinosaur,” says {name}. Then {name} writes a brand-new question on a strip of paper and drops it in the jar: “Why do birds sing?”',
];

export default {
  id: 'treehouse-that-visited-the-dinosaurs',
  title: 'The Treehouse That Visited the Dinosaurs',
  mood: 'daytime',
  genre: 'learn',
  voice: 'curious-why',
  touches: ['ask-why', 'pretend-turns-real'],
  blurb:
    '{name} pulls a question from the Why Jar, and the treehouse spins back to the dinosaurs, where a lost baby ankylosaur needs help finding home.',
  lesson: 'Asking why and looking closely can help someone find their way.',
  artStyle:
    'Lush, layered cut-paper collage with painted tissue and leafy textures, like a nature museum diorama made by hand. A wooden treehouse with a rope ladder, a beanbag and a glass jar full of paper question strips; then a steamy prehistoric forest of giant ferns and tall trees, a towering long-neck dinosaur, a small feathered runner, a nest of eggs, and a family of low, wide ankylosaurs with bumpy armor and round tail knobs. The baby ankylosaur is pebbly sage green with a peachy belly. Nova is a sleek gray cat with a yellow tape measure always trailing behind her. Palette of fern green, mud brown, sunny ochre and sky blue, with the yellow tape as a bright thread through every page.',
  scenes: [
    '{name} pulling a slip from the Why Jar; Nova with her tape; the treehouse spinning.',
    'A long-neck dinosaur eating treetop leaves; Nova’s tape running out.',
    'A small feathered dinosaur running past on two legs.',
    'A leafy nest with an egg cracking and a baby peeking out.',
    'A lonely baby ankylosaur with bumpy armor and a little tail knob.',
    'Muddy ground covered in footprints of every size.',
    'Nova measuring a deep footprint; {name}’s small handprint beside it.',
    'Following deep prints through giant ferns and over a stream.',
    'A family of ankylosaurs munching low plants in a sunny clearing.',
    'The baby bumping noses with its family; Nova measuring the hug.',
    'The treehouse spinning home through swirling years.',
    'A little brown bird on the treehouse railing; a new slip for the jar.',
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
      ask: 'How should {name} hold on while the treehouse spins: grab the rope ladder, or hug the beanbag?',
      options: [
        {
          icon: '🪢',
          label: 'Grab the rope',
          line: '{name} grabs the rope ladder and holds on tight. Round and round!',
        },
        {
          icon: '🛋️',
          label: 'Hug the beanbag',
          line: '{name} hugs the big squishy beanbag and holds on tight. Round and round!',
        },
      ],
    },
    {
      afterPage: 5,
      ask: 'How should {name} cheer up the lost baby: hum a song, or share a juicy fern?',
      options: [
        {
          icon: '🎵',
          label: 'Hum a song',
          line: '{name} hums a soft little song. The baby stops crying and listens.',
        },
        {
          icon: '🌿',
          label: 'Share a fern',
          line: '{name} offers a juicy fern. The baby crunches it and stops crying.',
        },
      ],
    },
  ],
} satisfies StarterStory;
