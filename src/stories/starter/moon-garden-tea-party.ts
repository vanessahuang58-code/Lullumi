import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Shh, {name}. Tiptoe.',
  'A moon garden!',
  'Hello, Mrs. Prickles.',
  'Warm milk tea.',
  'Moth guests.',
  'Owl says hoo.',
  'One happy thing.',
  'Yawn… yawn.',
  'Petal blankets.',
  'Goodnight, garden.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It is night, and everyone is asleep. {name}, Lumi and Dream tiptoe out into the garden.',
  'The moon is bright. Some white flowers sleep all day and open up at night. Look! They are opening now.',
  'Mrs. Prickles the hedgehog sits at a little table. “Welcome to my tea party,” she whispers.',
  'She pours warm milk with honey into tiny cups. She has little cakes too.',
  'Some soft moths fly in. They are guests too! Then a snail comes, very slowly, just in time for cake.',
  'Old Owl lands on the gate. “Hoo, hoo,” he says. That means, “Good evening, friends.”',
  '“Let’s each tell one happy thing from today,” says Mrs. Prickles. Everyone thinks and smiles.',
  'They tell their happy things, one by one. Then the guests start to yawn. It’s getting late.',
  'Mrs. Prickles gives everyone a soft white petal. She tucks it in around them, like a little blanket.',
  'The moon glows, and the flowers sway. Goodnight, moon garden. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'When everyone is asleep, {name}, Lumi the fox and Dream the bunny tiptoe out into the garden in their pajamas.',
  'Under the moon, the night flowers are opening: white moonflowers, sweet jasmine, glowing silver petals. These flowers sleep all day and wake up at night.',
  'At a toadstool table sits Mrs. Prickles the hedgehog. “Welcome to the Moon Garden Tea Party,” she whispers.',
  'She pours warm milk with honey into acorn cups. There are tiny cakes that twinkle like stars.',
  'Soft, dusty moths flutter in, and a snail arrives very slowly, just in time for cake.',
  'Old Owl lands on the gate. “Hoo, hoo,” he says, which means, “Good evening, friends.”',
  '“Let’s each share one happy thing from today,” says Mrs. Prickles. Everyone smiles and thinks.',
  'One by one, they share. As they do, the guests start to yawn. Big, slow, cozy yawns.',
  'Mrs. Prickles tucks everyone in under soft white petals, like little blankets.',
  'The moon glows. The flowers sway. Goodnight, Moon Garden. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'When the house is quiet and everyone is asleep, {name}, Lumi the fox and Dream the bunny tiptoe out into the garden in their pajamas and slippers. The grass is cool and damp.',
  'Under the big round moon, the night flowers are opening, one by one: white moonflowers as big as plates, sweet-smelling jasmine and little silver petals that glow softly in the dark.',
  'At a table made from a toadstool sits Mrs. Prickles the hedgehog, wearing a lacy shawl. “Welcome,” she whispers, “to the Moon Garden Tea Party. We only meet when the moon is round.”',
  'She pours warm milk with honey into little acorn cups, carefully, so it doesn’t spill. On a leaf plate, there are tiny honey cakes that twinkle like stars when you bite them.',
  'Soft, dusty moths flutter in and settle around the table, folding their wings. A snail arrives, very, very slowly, just in time for the last little cake. “Worth the wait,” he says.',
  'Old Owl lands on the garden gate with a soft whoosh of feathers. “Hoo, hoo,” he says, which in owl means, “Good evening, my friends. What a lovely night.”',
  '“Now,” says Mrs. Prickles, “let’s each share one happy thing from today.” Dream shares her carrot. Lumi shares a sunny nap. {name} thinks and smiles and shares a happy thing too.',
  'One by one, the guests share their happy things. And as they do, everyone begins to yawn. The moths yawn. The snail yawns. Even Old Owl yawns a big, slow, cozy yawn.',
  'Mrs. Prickles gathers soft white petals from the moonflowers and tucks everyone in, one by one, like little blankets. “Sleep well,” she whispers to each of them.',
  'The moon glows. The flowers sway gently in the breeze. The garden breathes in and out. Goodnight, Moon Garden. Goodnight, Mrs. Prickles. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'When the house is quiet and everyone is asleep, {name}, Lumi the fox and Dream the bunny tiptoe out into the garden in their pajamas and slippers. The grass is cool and damp, and the air smells of night.',
  'Under the big round moon, the night flowers are opening, one by one: white moonflowers as big as dinner plates, sweet-smelling jasmine tumbling over the wall and little silver petals that glow softly in the dark.',
  'At a table made from a wide toadstool sits Mrs. Prickles the hedgehog, wearing a lacy shawl over her spines. “Welcome,” she whispers, “to the Moon Garden Tea Party. We only meet when the moon is perfectly round.”',
  'She pours warm milk with honey into little acorn cups, slowly and carefully, so not a drop is spilled. On a leaf plate, there are tiny honey cakes that twinkle like stars when you take a bite.',
  'Soft, dusty moths flutter in and settle around the table, folding their wings like little cloaks. A snail arrives, very, very slowly, just in time for the very last little cake. “Worth the wait,” he says contentedly.',
  'Old Owl lands on the garden gate with a soft whoosh of feathers. “Hoo, hoo,” he says, which in owl language means, “Good evening, my friends. What a lovely, peaceful night it is.”',
  '“Now,” says Mrs. Prickles gently, “let’s each share one happy thing from today.” Dream shares a crunchy carrot. Lumi shares a sunny nap. {name} thinks for a moment, smiles and shares a happy thing too.',
  'One by one, around the table, the guests share their happy things. And as they do, everyone begins to yawn. The moths yawn. The snail yawns. Even Old Owl yawns a big, slow, cozy yawn, though owls are meant to be awake.',
  'Mrs. Prickles gathers soft white petals from the moonflowers and tucks everyone in, one by one, like little silky blankets. “Sleep well, dear ones,” she whispers to each of them, patting the petals smooth.',
  'The moon glows softly. The flowers sway in the gentle breeze. The whole garden seems to breathe in, and out, and in, and out. Goodnight, Moon Garden. Goodnight, Mrs. Prickles. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'When the house is quiet and everyone is asleep, {name}, Lumi the fox and Dream the bunny tiptoe out into the garden in their pajamas and slippers. The grass is cool and damp under their feet, and the air smells of night and honeysuckle.',
  'Under the big round moon, the night flowers are opening, one by one, as if waking up: white moonflowers as big as dinner plates, sweet-smelling jasmine tumbling over the old stone wall and little silver petals that glow softly in the dark like tiny lamps.',
  'At a table made from a wide, flat toadstool sits Mrs. Prickles the hedgehog, wearing a lacy shawl over her spines and a pair of tiny spectacles. “Welcome,” she whispers, “to the Moon Garden Tea Party. We only ever meet when the moon is perfectly round.”',
  'She pours warm milk with honey into little acorn cups, slowly and carefully, so not a single drop is spilled. On a leaf plate, there are tiny honey cakes that twinkle like stars when you take a bite, and taste a little bit like dreams.',
  'Soft, dusty moths flutter in and settle around the table, folding their wings like little velvet cloaks. A snail arrives, very, very slowly, just in time for the very last little cake. “Well worth the wait,” he says contentedly, nibbling.',
  'Old Owl lands on the garden gate with a soft whoosh of feathers and blinks his round golden eyes. “Hoo, hoo,” he says, which in owl language means, “Good evening, my friends. What a lovely, peaceful night it is.”',
  '“Now,” says Mrs. Prickles gently, “let’s each share one happy thing from today, before we rest.” Dream shares a crunchy carrot. Lumi shares a long, sunny nap. {name} thinks for a quiet moment, smiles and shares a happy thing too.',
  'One by one, around the toadstool table, the guests share their happy things. And as they do, everyone begins to yawn. The moths yawn. The snail yawns. Even Old Owl yawns a big, slow, cozy yawn, even though owls are supposed to stay awake all night.',
  'Mrs. Prickles gathers soft white petals from the moonflowers and tucks everyone in, one by one, like little silky blankets. “Sleep well, dear ones,” she whispers to each of them, patting the petals smooth and straightening the edges.',
  'The moon glows softly overhead. The flowers sway in the gentle breeze. The whole garden seems to breathe in, and out, and in, and out, slow and calm. Goodnight, Moon Garden. Goodnight, Mrs. Prickles. Goodnight, {name}.',
];

export default {
  id: 'moon-garden-tea-party',
  title: 'Tea Party in the Moon Garden',
  mood: 'bedtime',
  genre: 'sleepy',
  blurb:
    'When the house is asleep, {name} tiptoes into the garden, where night flowers are opening and Mrs. Prickles the hedgehog is pouring warm honey milk for a very quiet tea party.',
  lesson: 'Sharing one happy thing at the end of the day is a cozy way to say goodnight.',
  artStyle:
    'Hushed, enchanting bedtime picture-book art in soft watercolor and glowing gouache: a moonlit cottage garden with white moonflowers as big as plates, jasmine tumbling over an old stone wall, softly glowing silver petals, a toadstool tea table, a hedgehog in a lacy shawl and tiny spectacles pouring warm milk into acorn cups, tiny twinkling honey cakes on a leaf plate, dusty velvet moths, a slow snail, an old owl on the gate with golden eyes, guests tucked under white petals. Moonlit blues, soft silver, creamy white and honey gold. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny, both in pajamas. Calm, cozy and slow.',
  scenes: [
    'A quiet house at night; the child, Lumi the orange fox and Dream the white bunny tiptoeing into the garden in pajamas and slippers.',
    'Night flowers opening under a big round moon; glowing silver petals.',
    'Mrs. Prickles the hedgehog in a lacy shawl at a toadstool table, welcoming them.',
    'Warm honey milk poured into acorn cups; tiny twinkling cakes on a leaf.',
    'Velvet moths settling around the table; a snail arriving for the last cake.',
    'Old Owl landing on the garden gate with golden eyes.',
    'Everyone around the table sharing happy things; the child smiling.',
    'The guests yawning: moths, snail and Owl.',
    'Mrs. Prickles tucking everyone under white moonflower petals.',
    'The sleeping moonlit garden, flowers swaying gently.',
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
      ask: 'What should {name} try first: a sip of warm milk, or a tiny twinkly cake?',
      options: [
        {
          icon: '🥛',
          label: 'Warm milk',
          line: '{name} sips the warm milk with both hands, warm and cozy.',
        },
        {
          icon: '🧁',
          label: 'A tiny cake',
          line: '{name} nibbles a tiny twinkly cake. It tastes like a little star.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'How should {name} say hello to Old Owl: a quiet wave, or a soft “hoo, hoo”?',
      options: [
        {
          icon: '👋',
          label: 'A quiet wave',
          line: '{name} gives Old Owl a quiet wave. He blinks slowly back. Hello.',
        },
        {
          icon: '🦉',
          label: 'Hoo, hoo',
          line: '“Hoo, hoo,” whispers {name}. Old Owl blinks slowly. He understood.',
        },
      ],
    },
  ],
} satisfies StarterStory;
