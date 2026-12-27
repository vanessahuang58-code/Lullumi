import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Gaspard. Wolf-sized.',
  'Whoa! “I’m ENORMOUS!”',
  'Roll call! And {name}!',
  '“Bigger than a lion!”',
  'Eek! Squelch!',
  '“HELP!” Tall order!',
  'Dig, dig! Reach!',
  '{name}’s torch. Big! Small!',
  'Heave! Heave! POP!',
  '“Shadows fib.”',
  'Tiny shadow! “I shrank!”',
  'Wolf-sized. Just right!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Gaspard is a wolf. He wants to be big! He uses chalk to see how tall he is. “I’m still as big as a wolf,” he says.',
  'The sun goes down. Now his shadow is very, very long! “Look how big I am!” he shouts. “I’m HUGE!”',
  'Here’s a team that helps people. There’s a lion, a giraffe and a mole. {name} is on the team too, with a big flashlight!',
  '“I’ll never need your help,” says Gaspard. “I’m bigger than a lion!”',
  'The lion stands behind him. Her shadow is even bigger! Eek! Gaspard jumps back. He falls into Gulp Gully, a muddy hole!',
  'Now he’s stuck in the mud. “HELP!” he shouts. “We’ll get you out!” says the team. “No problem!”',
  'The mole digs little steps. The giraffe reaches down with her long neck. But it’s dark, and the steps are slippery.',
  '{name} moves the flashlight. Gaspard’s shadow gets big! Then it gets small! “The light makes it change,” says {name}. “But you stay the same.”',
  'Gaspard climbs into a net. They all pull. Heave, heave… POP! Out comes one very muddy wolf!',
  '“I thought I was so big that I didn’t need anyone,” says Gaspard. “But I did need you. Thank you!”',
  'The next day at noon, his shadow is tiny. “Did I get small?” {name} points up at the sun. Oh! Gaspard laughs.',
  '“I’m as big as a wolf,” he says. “That’s just right.” Now he’s on the team too! “No problem!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Hushpebble Ridge, Gaspard the wolf measures himself on everything with his chalk. Every mark says: “Wolf-sized. Again.”',
  'At sunset, his shadow stretches all the way down the hill, long as a train. “I’m ENORMOUS!” He chalks it on a boulder.',
  'Team Tall Order, roll call! Chief Mudmane the lioness, Big Lifter. Quenby the giraffe, Reacher. Spadeley the mole, Digger. {name}, Torch Keeper!',
  'Gaspard struts past their station. “I’ll never need you lot! Look at my shadow. I’m bigger than any lion!”',
  'Chief Mudmane steps up behind him. Her shadow swallows his whole! Gaspard squeaks, jumps back… and falls into Gulp Gully. Squelch!',
  'He’s stuck on a muddy ledge. “Help! I mean, I’m fine. HELP!” “Mission: wolf in the gully! Tall order? No problem!”',
  'Spadeley digs little steps. Quenby reaches down with her lantern. But the gully is dark, and the steps keep sliding.',
  '{name} points the torch low, and Gaspard’s shadow grows huge! Then high, and it shrinks to a pebble. “Shadows change,” says {name}. “Wolves don’t.”',
  'Gaspard climbs into the Hug Net, and everyone pulls together. Heave, heave, POP! Out comes one very muddy wolf.',
  '“I thought being big meant I didn’t need anyone,” says Gaspard. Chief Mudmane chuckles. “My shadow fooled me once too.”',
  'At noon the next day, Gaspard’s shadow is a tiny puddle. “I’ve shrunk!” {name} points at the sun, right overhead. Gaspard laughs.',
  'He chalks a new mark: “Wolf-sized. Just right.” Roll call! Gaspard, Measurer, with chalk! Tall order? No problem!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Hushpebble Ridge lives Gaspard Notchworth, a skinny grey wolf with chalk on a string. He measures himself on everything: rocks, gates, fence posts. Every mark says: “Wolf-sized. Again.”',
  'One evening the sun sinks low, and Gaspard’s shadow stretches all the way down the hill, long as a train. “I’m ENORMOUS!” He chalks it on the biggest boulder.',
  'At Pawprint Station, it’s roll call for Team Tall Order! Chief Mudmane the lioness, Big Lifter. Quenby the giraffe, Reacher. Spadeley the mole, Digger. And {name}, Torch Keeper!',
  'Gaspard struts past the station with his chest puffed out. “I’ll never need you lot,” he calls. “Have you seen my shadow? I’m bigger than any lion!”',
  'Something large steps up behind him. Chief Mudmane’s shadow swallows his whole, like a blanket over a sock. Gaspard squeaks, leaps backwards… and tumbles into Gulp Gully. Squelch!',
  'He’s stuck on a muddy ledge, paws sinking. “Help! I mean… I’m fine. HELP!” Chief Mudmane blows her whistle. “Mission: wolf in the gully! Tall order? No problem!”',
  'Spadeley digs little steps down the side. Quenby bends her long neck into the gully with her lantern. But the gully is deep and dark, and the steps keep sliding.',
  '{name} points the big torch low. Gaspard’s shadow on the gully wall shoots up, huge. Then {name} lifts the torch high, and it shrinks to a pebble. “Shadows change,” says {name}. “Wolves don’t.”',
  '“So I was never enormous?” “Nope. Wolf-sized,” says Spadeley kindly. Gaspard climbs into the Hug Net, and everyone pulls. Heave, heave, POP! Out comes one very muddy wolf.',
  'Gaspard drips. “I thought being big meant I didn’t need anyone.” Chief Mudmane chuckles. “My shadow once said I was taller than a mountain. I walked straight into a pond.”',
  'At noon the next day, Gaspard looks down and yelps. His shadow is a tiny puddle under his paws. “I’ve shrunk!” {name} points up at the sun, right overhead. Gaspard laughs.',
  'He chalks a new mark on the boulder: “Wolf-sized. Just right.” Then, roll call! Gaspard Notchworth, Measurer, marking every edge of Gulp Gully so nobody falls in. Tall order? No problem!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Hushpebble Ridge, under a lilac sky with two little moons, lives Gaspard Notchworth, a skinny grey wolf with chalk on a string round his neck. He measures himself on everything. Every mark says: “Wolf-sized. Again.”',
  'One evening the sun sinks low, and Gaspard’s shadow stretches all the way down the hill, long as a train. He gasps. “Look at me! I’m ENORMOUS!” He chalks it on the biggest boulder.',
  'Down at Pawprint Station, it’s roll call for Team Tall Order! Chief Zanzibella Mudmane, lioness, Big Lifter, with the Hug Net. Quenby the giraffe, Reacher. Spadeley the mole, Digger. And {name}, Torch Keeper!',
  'Gaspard struts past the station with his chest puffed out and his shadow trailing behind him like a cape. “I’ll never need you lot,” he calls. “Have you seen my shadow? I’m bigger than any lion!”',
  'Something large steps up behind him. Chief Mudmane’s shadow swallows his shadow whole, like a blanket over a sock. Gaspard spins round, squeaks, leaps backwards… and tumbles into Gulp Gully. Squelch.',
  'He’s stuck on a muddy ledge halfway down, paws sinking. “Help! I mean… I’m fine. HELP!” Chief Mudmane blows her whistle. “Mission: wolf in the gully! Tall order? No problem!”',
  'Spadeley digs neat little steps down the side. Quenby bends her long neck right into the gully and holds her lantern near Gaspard. But the gully is deep and dark, and the steps keep sliding.',
  '{name} points the big torch low. Gaspard’s shadow on the gully wall shoots up, huge. Then {name} lifts the torch high, and the shadow shrinks to a pebble. “Shadows change,” says {name}. “Wolves don’t.”',
  '“So I was never enormous?” “Nope. Wolf-sized,” says Spadeley kindly. Chief Mudmane lowers the Hug Net, Gaspard climbs in, and everyone pulls together. Heave, heave, POP! Out comes one very muddy wolf.',
  'Gaspard drips quietly. “I thought being big meant I didn’t need anyone.” Chief Mudmane chuckles. “My shadow once told me I was taller than a mountain. I believed it and walked straight into a pond.”',
  'At noon the next day, Gaspard looks down and yelps. His shadow is a tiny puddle under his paws. “I’ve shrunk!” {name} points up at the sun, right overhead. Gaspard laughs till his tail wags.',
  'He chalks a new mark on the boulder: “Wolf-sized. Just right.” Then, roll call! Gaspard Notchworth, Measurer, with his chalk, marking every edge of Gulp Gully so nobody falls in. Tall order? No problem!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'On Hushpebble Ridge, under a lilac sky with two little moons, lives Gaspard Notchworth, a skinny grey wolf with a stick of chalk on a string round his neck. He measures himself on everything: rocks, gates, fence posts. Every mark says the same: “Wolf-sized. Again.”',
  'One evening the sun sinks low, and Gaspard’s shadow stretches all the way down the hill, long as a train. He gasps. “Look at me! I’m ENORMOUS!” He chalks it on the biggest boulder, in letters taller than his ears.',
  'Down at Pawprint Station, the practice bell clangs. “Team Tall Order, roll call!” Chief Zanzibella Mudmane, lioness, Big Lifter, with the Hug Net. Quenby Highsmith, giraffe, Reacher, with her lantern. Spadeley Diggory, mole, Digger, with his spoon-spade. And {name}, Torch Keeper!',
  'Gaspard struts past the station with his chest puffed out and his shadow trailing behind him like a royal cape. “I’ll never need you lot,” he calls. “Have you seen my shadow? I’m bigger than any lion on this ridge!”',
  'Something large steps up behind him. Chief Mudmane’s shadow swallows his shadow whole, like a blanket over a sock. Gaspard spins round, squeaks a very small squeak, leaps backwards… and tumbles over the edge into Gulp Gully. Squelch.',
  'He’s stuck on a muddy ledge halfway down, paws sinking, chalk swinging. “Help! I mean… I’m absolutely fine. HELP!” Chief Mudmane blows her whistle. “Mission: wolf in the gully! Tall order? No problem!”',
  'Spadeley digs a row of neat little steps down the side. Quenby bends her long neck right into the gully and holds her lantern near Gaspard’s nose. But the gully is deep and dark, and the muddy steps keep sliding away.',
  '{name} points the big torch low. Gaspard’s shadow on the gully wall shoots up, enormous. Then {name} lifts the torch high, and the shadow shrinks to the size of a pebble. “Shadows change,” says {name}. “Wolves don’t.”',
  '“So I was never enormous?” “Nope. Wolf-sized,” says Spadeley kindly. Chief Mudmane lowers the Hug Net, Gaspard climbs in, and the whole team pulls together. Heave, heave, POP! Out comes one very muddy, very quiet wolf.',
  'Gaspard drips onto the grass. “I thought being big meant I didn’t need anyone.” Chief Mudmane chuckles. “My shadow once told me I was taller than a mountain. I believed it, stopped looking where I was going, and walked straight into a pond.”',
  'At noon the next day, Gaspard looks down and yelps. His shadow is a tiny dark puddle right under his paws. “I’ve shrunk! I’m a puppy!” {name} points up at the sun, right overhead. Gaspard laughs till his tail wags.',
  'He chalks a new mark on the boulder: “Wolf-sized. Just right.” Then, roll call! Gaspard Notchworth, Measurer, with his chalk, marking every edge of Gulp Gully so nobody ever falls in again. Tall order? No problem!',
];

export default {
  id: 'gaspard-notchworth-is-enormous-at-teatime',
  title: 'Gaspard Notchworth Is Enormous at Teatime',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'rescue-mission',
  touches: ['rescue-team', 'kind-heroes', 'oops-to-wow'],
  source: { tale: 'The Wolf Who Admired His Shadow', origin: 'Aesopic tradition' },
  blurb:
    'At sunset, Gaspard the wolf’s shadow says he’s ENORMOUS, so he tells Team Tall Order he’ll never need rescuing. Then the lioness in charge steps up behind him. Good thing {name} is the Torch Keeper.',
  lesson: 'Don’t let a big shadow fool you. Know your real size, and be happy with it.',
  artStyle:
    'Soft chalk pastel on deep plum and charcoal-grey paper, so every picture looks drawn in chalk like Gaspard’s marks, with smudgy glowing light and long dramatic shadows that are part of the joke. Palette: lilac and apricot sunset skies, chalk white, mossy green, warm mud brown, and a bright tomato red for Team Tall Order’s vests. Hushpebble Ridge is a grassy ridge of round pebbles under a lilac sky with two little moons; Gulp Gully is a deep, muddy crack beside it; Pawprint Station is a round red hut with a big bell and a paw-shaped door. Gaspard Notchworth is a skinny, long-legged grey wolf with a narrow face, a scruffy tuft on his chest and a white stick of chalk dangling on a string round his neck; chalk height marks are on every rock, gate and post he passes. Chief Zanzibella Mudmane is a huge, calm lioness with a wide golden mane, a red rescue vest and a silver whistle. Quenby Highsmith is a giraffe in a red neck-band carrying a little lantern in her mouth or on her horn-knobs. Spadeley Diggory is a round velvet mole with pink paws, a red vest and a spoon-shaped spade. The child wears a red Torch Keeper vest and carries a big wind-up torch. The Hug Net is a squashy red net like a hammock.',
  scenes: [
    'Gaspard chalking a height mark on a fence post that already has a dozen marks all at exactly the same height, labelled “wolf-sized”.',
    'Sunset: Gaspard’s shadow stretching all the way down the hill like a long train; Gaspard chalking ENORMOUS in giant letters on a boulder.',
    'Pawprint Station roll call: the lioness, giraffe, mole and the child standing in a line in red vests with their gadgets.',
    'Gaspard strutting past the station with his chest puffed out and his long shadow trailing like a cape; the team watching, unimpressed.',
    'The lioness’s enormous shadow swallowing Gaspard’s; Gaspard mid-squeak, leaping backwards over the edge of Gulp Gully.',
    'Gaspard stuck on a muddy ledge halfway down the gully, paws sinking; the lioness blowing her whistle at the top.',
    'Spadeley digging steps that slide away; Quenby’s neck bent down into the gully with a lantern near Gaspard’s nose.',
    'The child shining the torch: on the gully wall Gaspard’s shadow is huge on one side, pebble-sized on the other.',
    'The whole team pulling the red Hug Net up; Gaspard popping out of the gully covered in mud.',
    'Gaspard dripping on the grass with a towel; the lioness chuckling and pointing at a picture in her mind of herself in a pond.',
    'Noon: Gaspard staring in horror at a tiny round shadow under his paws; the child pointing at the sun straight overhead.',
    'Gaspard in a red vest chalking lines along the edge of Gulp Gully; the boulder now reads “Wolf-sized. Just right.” with ENORMOUS crossed out.',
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
      ask: 'Gaspard fell into Gulp Gully! What should {name} do first?',
      options: [
        {
          icon: '🔦',
          label: 'Shine the torch',
          line: '{name} shines the big torch down. There he is!',
        },
        { icon: '🔔', label: 'Ring the bell', line: '{name} rings the rescue bell. Clang, clang!' },
      ],
    },
    {
      afterPage: 9,
      ask: 'Gaspard is muddy and very quiet. What should {name} do?',
      options: [
        { icon: '🤗', label: 'Give a hug', line: '{name} gives Gaspard a big, muddy hug.' },
        { icon: '🧺', label: 'Bring a towel', line: '{name} brings Gaspard a fluffy towel.' },
      ],
    },
  ],
} satisfies StarterStory;
