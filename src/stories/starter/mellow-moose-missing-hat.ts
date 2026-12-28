import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Where is my hat?',
  'Hats come back.',
  'Not in the pond.',
  'Beaver? No. Sticks!',
  'Look, {name}! Red!',
  'More red. Hats come back.',
  'Bonk! Hats come back.',
  'A tall, tall tree.',
  'A red nest!',
  'Eggs! Shh.',
  'Keep it, Pippa.',
  'Leaf hat. Crunch!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Mellow Moose wakes up. Every night, he hangs his red hat on a branch. But now the hat is gone!',
  'He does not stomp or shout. He chews on a twig, because chewing helps him think. He sings, “Hats come back.”',
  'The hat isn’t there. Did it fall in the pond? Moose puts his whole head in the water to look. No hat!',
  'Moose asks Beaver, “Did you take my hat?” “No,” says Beaver. “I build my house with sticks, not hats!”',
  'Then {name} finds a bit of red thread on a bush. It came from the hat! It’s a clue.',
  'There is one more red thread, and one more! They follow the threads into the woods. Moose hums, “Hats come back.”',
  'Bonk! A pinecone falls on his nose. Moose isn’t mad. He just smiles and sings, “Hats come back.”',
  'The red threads stop at a very tall tree. There is something red way up at the top!',
  '{name} looks up. It’s a bird’s nest, and it is red and woolly. It’s Moose’s hat!',
  'There are three blue eggs in the hat. A robin peeks out. “I’m sorry,” she says. “It was so soft and warm for my eggs.”',
  '“You can keep it until your babies hatch,” says Moose. “They need to stay warm.”',
  'So Moose puts a big leaf on his head for a hat. Then he thinks. When he thinks, he chews. Oops! He ate his new hat!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Mellow Moose wakes up by Hollow Pond and reaches for his red woolly hat, the one with the nibbled edge. The branch is empty!',
  'Moose does not stomp or shout. He chews a twig, the way he does when he thinks, and sings, “Hats come back, no need to fuss.”',
  'No hat anywhere. So Moose dips his whole head into the pond, just in case. Moose are very good swimmers.',
  '“Beaver, did you take my hat?” Moose asks calmly. “Not me,” says Dabney. “I build my house with sticks and mud.”',
  'Then {name} spots something on a thorny bush: a curly red thread with nibbled ends. Moose chews his hat when he thinks. A clue!',
  'There is another thread, and another, leading into the woods. Moose hums along. “Hats come back, hats come back.”',
  'Bonk! A pinecone drops on his nose. Moose just smiles. “Every winter my antlers fall off, and every spring they grow back.”',
  'The red threads lead to the tallest birch tree in the woods. Something red is up there, but it is very high.',
  'There, in the branches, is a round nest. It is red and woolly, and it looks a lot like a hat!',
  'Inside sit three sky-blue eggs. A robin named Pippa peeks out. “I’m sorry,” she says. “It was so soft and warm.”',
  '“Birds line nests with soft things to keep eggs cozy,” says {name}. Moose nods. “Keep it until your babies hatch.”',
  'So Moose wears a big maple leaf instead. He thinks about Pippa, and chews, and thinks. By lunch, the leaf hat is gone. “Hats come back,” he sings.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Every morning, Mellow Moose wakes up by Hollow Pond and reaches for his red woolly hat on the low branch. One edge is nibbled, because Moose chews his hat when he thinks. But this morning, the branch is empty. His hat is gone!',
  'Some moose might stomp. Some moose might shout. Not Mellow Moose. He chews a twig, takes a slow breath and sings, “Hats come back, hats come back, no need to fuss.”',
  'No hat at all. So Moose dips his whole head under the water, just in case. Moose are very good swimmers, and they can even eat plants from the bottom of a pond.',
  '“Beaver, did you take my hat?” Moose asks in his calmest voice. “Not me,” says Dabney, slapping her flat tail. “I build my house with sticks and mud, not hats.”',
  'Then {name} spots something caught on a thorny bush: a curly red thread with soggy, nibbled ends. “A clue!” says {name}. Moose looks a bit sheepish. “I may have chewed it loose.”',
  'There is another thread on a fern, and another on a stump, leading deep into the woods. Moose ambles behind {name}, humming, “Hats come back, hats come back.”',
  'Bonk! A pinecone drops right on his nose. Moose just smiles. “Every winter my antlers fall off, and every spring they grow right back. Things come back, {name}.”',
  'The trail of red threads ends at the tallest birch tree in the woods. Something red is tucked up near the top, but it is much too high to see.',
  'There, in the branches, is a round little nest. It is red and woolly and stretchy, and it looks a lot like a certain missing hat!',
  'Inside sit three sky-blue eggs. A robin named Pippa peeks over the edge. “I’m so sorry,” she chirps. “I needed something soft and warm, and it was just hanging there.”',
  '“Birds line their nests with soft things to keep their eggs cozy,” {name} explains. Moose thinks slowly, then nods. “Keep it, Pippa. Just until your babies hatch.”',
  'So Mellow Moose wears a big maple leaf instead. He thinks about the eggs, and chews while he thinks. By lunchtime, the leaf hat is gone. “Hats come back,” he sings. “Leaves grow back.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Every morning, Mellow Moose wakes up by Hollow Pond, stretches his long legs and reaches for his red woolly hat on the low branch. One edge is nibbled, because Moose chews his hat when he thinks. This morning, the branch is bare. His hat is gone!',
  'Some moose might stomp. Some moose might bellow. Not Mellow Moose. He chews a twig, takes one long, slow breath and sings, “Hats come back, hats come back, no need to fuss.”',
  'No hat at all. So Moose dips his whole head under the water, just in case. Moose are excellent swimmers, and they can even munch soft plants from the bottom of a pond. Still no hat.',
  '“Beaver, did you borrow my hat?” Moose asks in his calmest voice. “Not me,” says Dabney, slapping her flat tail on the water. “I build my lodge with sticks and mud. Hats would float away.”',
  'Then {name} spots something snagged on a thorny bush: a curly red thread with soggy, nibbled ends. “A clue!” whispers {name}. Moose looks a bit sheepish. “I may have chewed that loose. A very calm clue.”',
  'There is another thread on a fern, and another on a mossy stump, leading deeper into the woods. Moose ambles behind {name}, step by unhurried step, humming, “Hats come back, hats come back.”',
  'Bonk! A pinecone drops right on his nose. Moose just smiles. “Every winter, my antlers fall off, and every spring they grow right back, bigger than before. Things come back, {name}. They usually do.”',
  'The trail of red threads ends at the tallest birch tree in the woods, with bark as white as paper. Something red is tucked up near the very top, but it is much too high to see.',
  'There, wedged in the branches, is a round little nest. It is red and woolly and stretchy, with a pompom on one side, and it looks a lot like a certain missing hat!',
  'Inside sit three sky-blue eggs. A robin named Pippa peeks over the edge. “I’m so sorry,” she chirps. “I needed something soft and warm for my eggs, and it was just hanging there.”',
  '“Lots of birds line their nests with soft things, like moss and feathers, to keep their eggs cozy,” {name} explains. Moose thinks about it slowly. Then he nods. “Keep it, Pippa. Just until your babies hatch.”',
  'So Mellow Moose wears a big maple leaf instead. He thinks about the eggs, and he chews while he thinks, and by lunchtime the leaf hat is gone. “Hats come back,” he sings. “And leaves grow back.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Every morning, Mellow Moose wakes up by Hollow Pond, stretches his long, knobbly legs and reaches for his red woolly hat, which always hangs on the same low branch. One edge is nibbled, because Moose chews his hat when he thinks. But this morning, the branch is bare. His hat is gone!',
  'Some moose might stomp. Some moose might bellow so loudly that the ducks fly off. Not Mellow Moose. He chews a twig, takes one long, slow breath and sings, “Hats come back, hats come back, no need to fuss.”',
  'No hat at all. So Moose dips his whole head under the water, just in case. Moose are excellent swimmers, and they can even munch soft plants from the bottom of a pond. He comes up wearing a lily pad, but still no hat.',
  '“Beaver, did you happen to borrow my hat?” Moose asks in his calmest, politest voice. “Not me,” says Dabney, slapping her flat tail on the water. “I build my lodge with sticks and mud. A hat would just float away.”',
  'Then {name} spots something snagged on a thorny bush: one curly red thread with soggy, nibbled ends. “A clue!” whispers {name}. Moose peers at it and looks a bit sheepish. “I may have chewed that loose. Still. A very calm clue.”',
  'There is another thread on a fern, and another on a mossy stump, making a wiggly red trail deeper into the woods. Moose ambles behind {name}, step by unhurried step, humming, “Hats come back, hats come back.”',
  'Bonk! A pinecone drops right on his nose. Moose doesn’t even blink. “Every winter, my antlers fall off, {name}, and every spring they grow right back, bigger than before. Things come back. They usually do.”',
  'The trail of red threads ends at the tallest birch tree in the woods, with bark as white and peely as paper. Something red is tucked up near the very top, but it is much too high for anyone to see.',
  'There, wedged snugly in the branches, is a round little nest. It is red and woolly and stretchy, with a fluffy pompom on one side, and it looks a lot like a certain missing hat!',
  'Inside sit three sky-blue eggs. A robin named Pippa peeks over the edge and fluffs her feathers. “I’m so sorry,” she chirps. “I needed something soft and warm for my eggs, and it was just hanging there.”',
  '“Lots of birds line their nests with soft things, like moss and feathers and fluff, to keep their eggs cozy,” {name} explains. Moose thinks about it, slowly, the way he thinks about everything. Then he nods. “Keep it, Pippa. Just until your babies hatch.”',
  'So Mellow Moose wears a big maple leaf instead. He thinks about the eggs, and he chews while he thinks, and by lunchtime the leaf hat is completely gone. “Hats come back,” he sings, “when they are good and ready. And leaves grow back.”',
];

export default {
  id: 'mellow-moose-missing-hat',
  title: 'Mellow Moose’s Missing Hat',
  mood: 'daytime',
  genre: 'mysteries',
  voice: 'cool-and-calm',
  touches: ['animal-detectives'],
  blurb:
    'Mellow Moose’s red hat is gone, and he isn’t worried one bit. {name} follows a trail of red threads through the woods to the coziest answer.',
  lesson: 'Staying calm helps you follow the clues, even the ones you left yourself.',
  artStyle:
    'Loose, sunny gouache with chunky dry-brush texture and soft pencil lines showing through, like a laid-back afternoon. A green-and-gold woodland around a still pond with lily pads, ferns, mossy stumps and one tall white birch with peeling paper bark. Mellow Moose is big, brown and gangly with half-closed easygoing eyes, wide flat antlers, a twig always in his mouth and a tiny smile; his red knitted hat has a pompom and one soggy, nibbled edge. Dabney is a tidy brown beaver with a flat tail; Pippa is a round robin with an orange chest. Curly red threads make a trail across every page for small eyes to follow. Palette of moss green, warm brown, sky blue and one bright tomato red.',
  scenes: [
    'Moose by the pond reaching for an empty branch.',
    'Moose scratching his chin and singing, calm as anything.',
    'Moose with his head under the pond, lily pads floating.',
    'Dabney the beaver by a stick lodge, shaking her head.',
    '{name} pointing at a curly red thread on a thorny bush.',
    'A wiggly trail of red threads into the woods; Moose ambling behind.',
    'A pinecone bonking Moose’s nose while he smiles.',
    'A tall white birch tree with a flash of red near the top.',
    'A round red woolly nest wedged in the branches, pompom and all.',
    'Three sky-blue eggs and Pippa the robin peeking out.',
    '{name} and Moose looking up kindly at Pippa.',
    'Moose wearing a big, half-chewed maple leaf as a hat.',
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
      ask: 'Where should {name} look first: under the lily pads, or inside the hollow log?',
      options: [
        {
          icon: '🪷',
          label: 'Under the lily pads',
          line: '{name} peeks under the lily pads. Just a frog, who says hello.',
        },
        {
          icon: '🪵',
          label: 'Inside the hollow log',
          line: '{name} peeks inside the hollow log. Just a sleepy snail.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} get up high to see: sit on Moose’s antlers, or stand on his back?',
      options: [
        {
          icon: '🦌',
          label: 'Sit on the antlers',
          line: '{name} climbs up and sits on Moose’s antlers, like a big comfy chair.',
        },
        {
          icon: '🧍',
          label: 'Stand on his back',
          line: '{name} stands tall on Moose’s broad back. Moose stays very, very still.',
        },
      ],
    },
  ],
} satisfies StarterStory;
