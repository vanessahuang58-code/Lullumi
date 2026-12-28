import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hush, {name}. Purple sea.',
  'Old Ebb. Hmph. Crunch!',
  'The lamp is dark.',
  'Nibble, nibble. Holes!',
  'Splash! Big fish!',
  'Little ones slip free.',
  'Tiny Peeplet. Stuck!',
  '“Let me go!”',
  'Small, but steady.',
  'Big fish sulk. Dim.',
  'Glow, little Peeplet!',
  'Bobble is lost!',
  'Tiny lights, come!',
  'Dot, dot, dot. Home!',
  'Keep the holes. Crunch.',
  'Glow. Yawn. Hush.',
  'Goodnight, little light.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Shh, {name}. It’s bedtime at the beach. The sky is purple, and there are two little moons.',
  'This is Ebb. He’s an old otter who catches fish. He eats crackers all day long. Crunch! “Hmph!” he says.',
  'That tall house has a big light in it. It shows the boats the way home. But tonight it’s dark! It needs fish that glow.',
  'So Ebb gets his net. He keeps his crackers in it, and he nibbles them right through the net. Now it’s full of holes!',
  'Splash! He pulls up the net. It’s full of big fish that glow! One is very fancy. Her name is Lady Glorabelle.',
  'The little fish are in the net too. But they’re so small that they can swim out of the holes. Bye-bye!',
  'One little fish gets stuck in a hole. Peeplet is as small as a pea, and glows just a little bit.',
  '“Please let me go,” says Peeplet. “I’m too small to help. Come back when I’m big!”',
  'Ebb is going to let Peeplet go. But {name} sees something. That tiny glow is so steady. It never goes out!',
  'They put the big fish in the light. But they won’t glow! “We’re too fancy to do that,” says Lady Glorabelle. Hmph!',
  '“I need a light right now,” says Ebb. “A little one is better than none.” So Peeplet swims in, and glows!',
  'But a baby seal is lost out in the fog! Bobble is stuck behind some rocks. The big fish can’t fit in there.',
  'So Peeplet calls all the little fish. They’re so small that they can swim right in between the rocks!',
  'They make a line of tiny lights. Now Bobble can see where to go! He swims by them, one by one, all the way home.',
  'Ebb looks at the holes in his net. He doesn’t fix them. “The little fish got out, and then they saved Bobble,” he says. Crunch!',
  'The light is on, and Bobble is asleep. Even Lady Glorabelle starts to glow a little. Then she yawns.',
  'Goodnight, Ebb. Goodnight, little Peeplet. Goodnight, {name}. You don’t have to be big to shine.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hush now, {name}. Come down to Brinewick Bay, where the sea turns purple at bedtime and two little moons climb up.',
  'Here is Ebb Kelpwhisker, an old grey otter with crumbs in his whiskers. He crunches a kelp cracker. “Hmph,” he says.',
  'Tonight the lamp in Lantern Rock lighthouse has gone dark. It only glows when glow-fish visit its big glass bowl.',
  'Ebb keeps his crackers in his fishing net and nibbles them right out. Nibble, nibble. Now the net is full of holes.',
  'Ebb casts the net. Splash! Up it comes, heavy with big glow-fish, and grand Lady Glorabelle Flashfin with her frilly tail.',
  'But the little glow-fish slip through the holes like sand through fingers, and swim off free. Sometimes small is just right.',
  'All except one. Peeplet, the very smallest, is stuck tail-first in a hole, glowing like a tiny green pea.',
  '“Please let me go,” says Peeplet. “I’m too small to help. Come back when I’m big and bright like the moon.”',
  'Ebb lifts his paw to toss Peeplet back. But you notice something, {name}. Peeplet’s glow is small, but it never flickers.',
  'Up in the lighthouse, the big fish sulk in the bowl. “We are far too grand to glow for a few boats,” sniffs Lady Glorabelle.',
  'Ebb looks at Peeplet. “A little light here tonight is worth more than a big light someday,” he says. In swims Peeplet, and glows.',
  'Far out in the fog, Bobble the seal pup is lost behind the Needle Rocks, where the gaps are much too narrow for big fish.',
  'Peeplet calls, and all the little glow-fish come back. One by one, they slip through the narrow gaps, like beads on a string.',
  'A path of tiny lights shines through the fog. Bobble paddles along it, dot by dot, all the way home.',
  'Ebb looks at his holey net. He does not mend it. “Some holes,” he says, “are for keeping.” Crunch.',
  'The lamp glows soft and gold. Bobble is asleep in his mother’s flippers. Even Lady Glorabelle glows a little, and yawns.',
  'Goodnight, Peeplet, small and steady and true. Goodnight, {name}. You don’t have to wait to be big to shine.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hush now, {name}. Come with me down to Brinewick Bay, where the sea turns purple at bedtime, the boats rock softly, and two little moons climb the sky like sleepy snails.',
  'Here is Ebb Kelpwhisker, an old grey otter in a patched blue vest, with cracker crumbs in his whiskers. Crunch. “Hmph,” he says to the moons. He says “hmph” to most things.',
  'Tonight the lamp in Lantern Rock lighthouse has gone dark, and the boats are still out. The lamp only glows when glow-fish come to swim in its big glass bowl, just for one night.',
  'Ebb keeps his kelp crackers in his fishing net, and he nibbles them straight out of it. Nibble, crunch, nibble. So his net is full of holes. “A net is a net,” he grumbles.',
  'He casts it into the purple water. Splash! Up it comes, heavy with big glow-fish, and grandest of all, Lady Glorabelle Flashfin, with her frilly tail and her nose in the air.',
  'But the little glow-fish slip through the holes, like sand through your fingers, and swim off free and safe. You see, {name}? Sometimes being small is exactly the right size.',
  'All except one. Peeplet, the very smallest glow-fish in the bay, is stuck tail-first in a hole, wiggling and glowing like one tiny green pea of light.',
  '“Please let me go,” says Peeplet. “I’m much too small to help anyone. Come back when I’m big, and I’ll glow as bright as the moon. I promise.”',
  'Ebb lifts his paw to toss Peeplet back into the sea. But you notice something, {name}. The big fish flash and flicker, but Peeplet’s little glow is steady. It never wobbles.',
  'Up in the lighthouse, the big fish pour into the glass bowl and sulk. “We are far too grand to glow for a few little boats,” sniffs Lady Glorabelle. The lamp stays dim.',
  'Ebb looks at Peeplet for a long time. “A little light here tonight,” he says, “is worth more than a big light someday.” So Peeplet swims into the bowl and glows, small and steady.',
  'Far out in the fog, Bobble the seal pup is lost in a bathtub boat behind the Needle Rocks. The gaps between those rocks are much too narrow for any big fish to fit through.',
  'Peeplet calls, and back come all the little glow-fish who slipped through the net. One by one they wriggle through the narrow gaps, like shining beads on a string.',
  'A path of tiny lights shines through the fog. Bobble paddles along it, dot by dot, all the way home. And Lady Glorabelle, feeling rather small herself, begins to glow at last.',
  'Ebb looks at his holey old net. He does not mend it. “Some holes,” he says, “are for keeping.” Then he nibbles one more cracker. Crunch. He doesn’t say hmph at all.',
  'The lamp glows soft and gold over the bay. Bobble is fast asleep in his mother’s flippers. The big fish yawn slow, bubbly yawns. The two little moons tuck behind a cloud.',
  'Goodnight, Peeplet, small and steady and true. Goodnight, Ebb. And goodnight, {name}, my little light. You don’t have to wait until you’re big to shine. You shine just right tonight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hush now, {name}. Come with me down to Brinewick Bay, where the sea turns purple at bedtime, the fishing boats rock softly on their ropes, and two little moons climb the sky like sleepy snails.',
  'Here is Ebb Kelpwhisker, an old grey otter in a patched blue vest, with cracker crumbs caught in his long white whiskers. Crunch. “Hmph,” he says to the moons. He says “hmph” to most things, and to most people.',
  'Tonight the great lamp in Lantern Rock lighthouse has gone dark, and three boats are still out at sea. The lamp only glows when glow-fish come to swim in its big glass bowl, just for one night, and home at dawn.',
  'Ebb keeps his salty kelp crackers in his fishing net, because he never can find a tin, and he nibbles them straight out of it. Nibble, crunch, nibble. So his net is full of holes. “A net is a net,” he grumbles.',
  'He casts it into the purple water. Splash! Up it comes, heavy and shining with big glow-fish, and grandest of them all, Lady Glorabelle Flashfin, with her frilly tail, her pearly fins and her nose in the air.',
  'But the little glow-fish slip through the holes, like sand slipping through your fingers, and swim away free and safe into the dark. You see, {name}? Sometimes being small is exactly the right size to be.',
  'All except one. Peeplet, the very smallest glow-fish in the whole bay, is stuck tail-first in one of the holes, wiggling and wriggling and glowing like one tiny green pea of light.',
  '“Please let me go,” says Peeplet in a voice like a bubble. “I’m much too small to help anyone. Come back when I’m big, and I’ll glow as bright as the moon. I promise. Cross my fins.”',
  'Ebb lifts his paw to toss Peeplet back into the sea. But you notice something, {name}. The big fish flash and flicker and fuss, but Peeplet’s little glow is steady. It never wobbles, not once.',
  'Up in the lighthouse, the big fish pour into the glass bowl and sulk. “We are far too grand to glow for a few little fishing boats,” sniffs Lady Glorabelle, and turns her frilly back. The lamp stays dim.',
  'Ebb looks at Peeplet for a long, quiet time. “A little light here tonight,” he says at last, “is worth more than a big light someday.” So Peeplet swims into the bowl and glows, small and steady and brave.',
  'Far out in the fog, Bobble the seal pup is lost in a bathtub boat behind the Needle Rocks. The gaps between those rocks are thin as pencils, much too narrow for any big fish to squeeze through.',
  'Peeplet calls, and back come all the little glow-fish who slipped through Ebb’s holey net. One by one they wriggle through the narrow gaps between the rocks, like shining beads on a string.',
  'A path of tiny lights shines through the fog. Bobble paddles along it, dot by dot by dot, all the way home. And Lady Glorabelle, feeling rather small herself for once, begins to glow at last.',
  'Ebb looks at his holey old net for a long time. He does not mend it. “Some holes,” he says, “are for keeping.” Then he nibbles one more kelp cracker. Crunch. He doesn’t say hmph at all.',
  'The lamp glows soft and gold over the sleepy bay. Bobble is fast asleep in his mother’s flippers. The big fish yawn slow, bubbly yawns in their bowl. The two little moons tuck themselves behind a cloud.',
  'Goodnight, Peeplet, small and steady and true. Goodnight, old Ebb and your holey net. And goodnight, {name}, my little light. You don’t have to wait until you’re big to shine. You shine just right tonight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hush now, {name}. Come with me down to Brinewick Bay, where the sea turns purple at bedtime, the fishing boats rock softly on their ropes, the gulls fold their wings, and two little moons climb the sky like sleepy snails.',
  'Here is Ebb Kelpwhisker, an old grey otter in a patched blue vest, with cracker crumbs caught in his long white whiskers and a weathered net over his shoulder. Crunch. “Hmph,” he says to the moons. He says “hmph” to most things, and to most people.',
  'Tonight the great lamp in Lantern Rock lighthouse has gone dark, and three boats are still out at sea. The lamp only glows when glow-fish come to swim in its big glass bowl, just for one night, and they always go home at dawn.',
  'Ebb keeps his salty kelp crackers in his fishing net, because he never can find a proper tin, and he nibbles them straight out of it, absent-mindedly. Nibble, crunch, nibble. So his net is full of holes. “A net is a net,” he grumbles.',
  'He casts it into the purple water. Splash! Up it comes, heavy and shining with big glow-fish, and grandest of them all, Lady Glorabelle Flashfin, with her frilly tail, her pearly fins and her nose held very high in the air.',
  'But the little glow-fish slip through the holes, like sand slipping through your fingers, and swim away free and safe into the dark, flicking their tails. You see, {name}? Sometimes being small is exactly the right size to be.',
  'All except one. Peeplet, the very smallest glow-fish in the whole of Brinewick Bay, is stuck tail-first in one of the holes, wiggling and wriggling and glowing like one tiny green pea of light in the dark.',
  '“Please let me go,” says Peeplet in a voice like a bubble. “I’m much too small to help anyone. Come back when I’m big, and I’ll glow as bright as the moon. I promise. Cross my fins and hope to sparkle.”',
  'Ebb lifts his paw to toss Peeplet back into the sea. But you notice something, {name}. The big fish flash and flicker and fuss like candles in a draught, but Peeplet’s little glow is steady. It never wobbles, not even once.',
  'Up in the lighthouse, the big fish pour into the glass bowl and sulk. “We are far too grand to glow for a few little fishing boats,” sniffs Lady Glorabelle, and she turns her frilly back on the sea. The lamp stays dim.',
  'Ebb looks at Peeplet for a long, quiet time, crumbs twitching on his whiskers. “A little light here tonight,” he says at last, “is worth far more than a big light someday.” So Peeplet swims into the bowl and glows, small and steady and brave.',
  'Far out in the fog, Bobble the seal pup is lost in a bathtub boat behind the Needle Rocks. The gaps between those jagged rocks are thin as pencils, much too narrow for any big fish, however grand, to squeeze through.',
  'Peeplet calls, and back come all the little glow-fish who slipped through Ebb’s holey net. One by one they wriggle through the narrow gaps between the rocks, lining up in the dark water like shining beads on a string.',
  'A path of tiny lights shines through the thick grey fog. Bobble paddles along it, dot by dot by dot, all the way home to the harbour. And Lady Glorabelle, feeling rather small herself for once, begins to glow at last.',
  'Ebb looks at his holey old net for a long, long time. He does not mend it. “Some holes,” he says softly, “are for keeping.” Then he nibbles one more kelp cracker. Crunch. And he doesn’t say hmph at all, not once.',
  'The lamp glows soft and gold over the sleepy bay. Bobble is fast asleep in his mother’s flippers, still clutching his oar. The big fish yawn slow, bubbly yawns in their bowl. The two little moons tuck themselves behind a cloud.',
  'Goodnight, Peeplet, small and steady and true. Goodnight, old Ebb and your wonderful holey net. And goodnight, {name}, my little light. You don’t have to wait until you’re big to shine. You shine just right, tonight and every night.',
];

export default {
  id: 'old-ebb-kelpwhisker-keeps-the-holes',
  title: 'Old Ebb Kelpwhisker Keeps the Holes',
  mood: 'bedtime',
  genre: 'fablesYourself',
  voice: 'tender-lyrical',
  touches: ['grumpy-heart', 'small-outsmarts-big', 'you-can-be'],
  source: {
    tale: 'The Fisherman and the Little Fish + The Fisherman and His Nets',
    origin: "Aesop's Fables (two fables woven together)",
  },
  blurb:
    'A grumpy old otter who eats his crackers straight out of his fishing net ends up with a net full of holes, and a tiny glow-fish who is sure {name} should wait till it grows up. Spoiler: the holes are the best part.',
  lesson:
    'You don’t have to wait until you’re big: a small light shining tonight is worth more than a big one someday, and small can be just the right size.',
  artStyle:
    'Soft, glowing watercolor and white gouache on deep paper, with salt-speckled textures for the sea and fog: a purple bedtime bay with two small pale moons, a stripy lighthouse on a lump of rock called Lantern Rock with a big round glass bowl at its top, and tall thin Needle Rocks out in the fog. Palette of plum, indigo, seafoam and warm lamp-gold, with the glow-fish as the brightest spots on every page. Ebb Kelpwhisker is a stooped old grey otter with long white whiskers always speckled with cracker crumbs, a patched blue vest and a brown net slung over one shoulder, its holes getting more obvious each spread; a crumpled cracker packet pokes out of it. Peeplet is a pea-sized round green glow-fish with huge eyes and a steady, perfectly round halo of light. Lady Glorabelle Flashfin is a large peach-and-pearl glow-fish with a long frilly tail, flickery glow and a lifted chin. Bobble is a round speckled seal pup in a tin bathtub boat with one small oar. The child appears in pajamas on the jetty, warmly lit.',
  scenes: [
    'The child in pajamas on a wooden jetty at bedtime, the sea purple, two little moons rising like snails.',
    'Ebb the old otter in his patched vest, crumbs in his whiskers, crunching a cracker and scowling at the moons.',
    'Lantern Rock lighthouse dark at the top, its empty glass bowl, three tiny boats far out at sea.',
    'Close-up of Ebb nibbling a cracker straight through the mesh of his net; a trail of new holes behind him.',
    'The net hauled up full of big bright glow-fish; Lady Glorabelle on top with her frilly tail and nose in the air.',
    'Little glow-fish pouring out through the holes like glowing sand, swimming away happily.',
    'Tiny Peeplet stuck tail-first in a hole, wiggling, glowing like a green pea.',
    'Peeplet pleading with big eyes; a dreamy thought-bubble of a giant moon-sized Peeplet.',
    'The child peering close: the big fish flicker wildly while Peeplet’s small glow stays perfectly round and still.',
    'The big fish sulking in the glass bowl with their backs turned; the lamp dim; Lady Glorabelle sniffing.',
    'Ebb gently tipping Peeplet into the bowl; one small steady green light at the very center.',
    'Far out in grey fog: Bobble the seal pup in his tin bathtub boat, stuck behind thin Needle Rocks.',
    'A line of tiny glow-fish threading through the narrow gaps in the rocks like beads on a string.',
    'Bobble paddling along the dotted path of lights toward the harbour; behind, Lady Glorabelle finally glowing.',
    'Ebb holding up his holey net against the moonlight, smiling for the first time, a cracker in his other paw.',
    'The lighthouse glowing gold; Bobble asleep in his mother’s flippers; big fish yawning bubbles; moons behind a cloud.',
    'A quiet bay at night: Peeplet glowing softly like a night-light, the child snuggled under the stars.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 7,
      ask: 'What should {name} whisper to tiny Peeplet, stuck in the net?',
      options: [
        {
          icon: '👋',
          label: 'Hello, little light',
          line: '“Hello, little light,” whispers {name}. Peeplet blinks.',
        },
        {
          icon: '🫧',
          label: 'Don’t be scared',
          line: '“Don’t be scared,” whispers {name}. Peeplet blinks.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'How should {name} help Peeplet call the little glow-fish back?',
      options: [
        {
          icon: '🎵',
          label: 'Hum a soft song',
          line: '{name} hums a soft song across the dark water.',
        },
        {
          icon: '💧',
          label: 'Tap the water',
          line: '{name} taps the water gently. Tap, tap, tap.',
        },
      ],
    },
  ],
} satisfies StarterStory;
