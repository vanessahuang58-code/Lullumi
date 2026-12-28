import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! Badges!',
  '“Yes! Yes! Yes!”',
  'Galumph! SLURP!',
  '“Horse, help?” “My mane!”',
  '“Bull, help?” “Nap!”',
  '“Goat, help?” “Knees!”',
  '“Ram, help?” “Frizz!”',
  '“Calf, help?” “Too little!”',
  'Thump-thump. Alone.',
  'Creak. “In. Quick.”',
  'Oh! It was him!',
  'Sniff, sniff! Stinky slipper!',
  'FETCH! Galumph-galumph!',
  'A true friend. Hmph!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! This is Primula. She’s a hare. She says she has a hundred best friends! But not grumpy Mr. Grubbage next door.',
  'Primula helps everyone. She does their hair, and she pushes their carts. “We’ll be best friends forever!” they all say.',
  'Uh-oh! Here come four huge puppies! They want to chase her and lick her. SLURP! Her heart goes thump-thump.',
  'She runs to the horse. “Can you carry me away?” “Sorry, no,” says the horse. “You’ll mess up my hair. Ask the bull.”',
  '“Bull, can you help me?” “I’m too busy,” he says. “I’m having a nap. Ask the goat.” Thump-thump.',
  '“Goat, can you help me?” “My knees hurt today,” says the goat. “Ask the ram.” The puppies are getting closer!',
  '“Ram, can you help me?” “No. Dogs make my wool all messy,” says the ram. “Ask the calf.”',
  '“Calf, can you help me?” “I’m just a baby cow!” he says. “I’m too little. Ask a grown-up!” SLURP! Here they come!',
  'She has a hundred friends, but nobody will help. Primula sits down. She’s all alone, and she’s scared. Thump-thump.',
  'Creak! A door opens. It’s grumpy Mr. Grubbage, the badger from next door! “Come in,” he says. “Quick!”',
  'Primula goes in. There’s her lost scarf! He fixed it for her. He fixed her gate too! He was helping her the whole time.',
  'Sniff, sniff! The puppies are at the door. {name} has an idea. Dogs love stinky things. And Mr. Grubbage has a very stinky slipper!',
  '{name} throws it far, far away. FETCH! All four puppies run after it. They’re gone. Phew!',
  '“You helped me when it was hard,” says Primula. “You’re a TRUE friend.” “Hmph,” says Mr. Grubbage. But he’s smiling!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! Primula Hopscotch the hare has a hundred best friends. She gives each one a daisy badge. Not grumpy Mr. Grubbage next door, though.',
  'Primula says yes to everyone. She braids manes, pushes carts and tells jokes. “Best friends forever!” everybody cheers.',
  'Galumph, galumph! Here come the Galumph Pups, four huge, slobbery puppies. “CHASE!” SLURP! Primula’s heart goes thump-thump. She sings her little song.',
  '“Lady Swishington, carry me away?” asks Primula. The horse tosses her mane. “Darling, I’d love to. But my braids! Ask the bull.”',
  'Mr. Snortle the bull yawns. “Terribly busy. Napping. Ask the goat, she has horns.” Thump-thump. Primula sings her song again.',
  'Nanny Rattleknees the goat wobbles. “Oh, my knees are rattly today. Ask the ram, dear.” Galumph, galumph, closer!',
  'Rambert the ram pats his curls. “Dogs make my wool go frizzy. Ask the calf.” Every friend still wears a daisy badge.',
  'Little Moozle the calf hides behind a bucket. “I’m too little! The grown-ups should help!” SLURP! The pups are nearly here.',
  'A hundred best friends, and nobody comes. Primula sits by the hedge and sings her song, very small.',
  'Creak! A round door opens. It’s grumpy Mr. Grubbage the badger. “In. Quick. Don’t make it a habit.”',
  'Inside, Primula sees her lost scarf, mended, on his peg. And her gate tools. He fixed her squeaky gate! It was him, all along.',
  'Sniff, sniff! The pups are at the door. {name} remembers a dog fact: dogs love stinky smells. Mr. Grubbage’s slipper is VERY stinky!',
  '{name} throws the slipper far across the meadow. FETCH! The Galumph Pups galumph happily after it. Phew!',
  '“Lots of friends are fun,” says Primula, “but a true friend helps when it’s hard.” She gives Mr. Grubbage a TRUE FRIEND badge. “Hmph,” he says. He wears it proudly.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! On Twosun Meadow lives Primula Hopscotch, a hare with daisy chains on her long ears. She has a hundred best friends, and each one wears her homemade daisy badge. Except grumpy Mr. Grubbage next door. He’s too grumpy.',
  'Primula says yes to everyone. She braids manes, pushes carts and tells jokes all day. “Best friends forever!” everybody cheers. In the background, Mr. Grubbage quietly oils her squeaky gate.',
  'Galumph, galumph! Over the hill come the Galumph Pups, four enormous, slobbery puppies. “CHASE! CHASE!” SLURP! Primula’s heart goes thump-thump. So she sings her little song: “Thump-thump, says my heart. Ears down, that’s a start.”',
  '“Lady Swishington, please carry me away!” cries Primula. The horse tosses her braided mane. “Darling, I’d LOVE to. But my braids! They took all morning. Ask the bull, he’s strong.”',
  'Mr. Snortle the bull opens one eye. “Terribly busy,” he yawns. “Napping. Ask the goat, she has horns.” Thump-thump goes the let-down feeling. Primula sings: “Breathe in slow, breathe out long.”',
  'Nanny Rattleknees the goat wobbles about. “Oh, my knees are ever so rattly today, dear. Ask the ram.” Behind them: galumph, galumph, closer and closer!',
  'Rambert the ram pats his fluffy curls. “Dogs make my wool go frizzy. You understand. Ask the calf.” Every single friend is still wearing a daisy badge.',
  'Little Moozle the calf hides behind a bucket. “I’m too little! The grown-ups should help!” SLURP! A big pink tongue swishes past Primula’s ear. The pups are nearly here.',
  'A hundred best friends, and nobody comes. Primula sits under the hedge, ears flat, and sings her song, very small: “Thump-thump, says my heart. Ears down, that’s a start…”',
  'Creak! A little round door opens in the bank. It’s grumpy Mr. Grubbage the badger, in his stripy dressing gown. “In,” he says. “Quick. And don’t make it a habit.”',
  'Inside, Primula sees her lost scarf, neatly mended, on his peg. And an oil can, the one for her squeaky gate. “It was you,” she whispers. “All along.” Mr. Grubbage goes pink. “Hmph.”',
  'Sniff, sniff, SNIFF! The pups are snuffling at the door. {name} remembers a real dog fact: dogs’ noses love stinky smells. And Mr. Grubbage’s old slipper is VERY stinky.',
  '{name} throws the slipper far, far across the meadow. FETCH! The Galumph Pups spin round and galumph happily after it, tails whirling. Phew! Thump… thump… calm.',
  '“Lots of friends are fun,” says Primula, “but a true friend helps when it’s hard.” She gives Mr. Grubbage the very first TRUE FRIEND badge. “Hmph,” he says. “I’ll wear it on the inside.” He wears it on the outside.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! On Twosun Meadow lives Primula Hopscotch, a hare with daisy chains on her long ears. She has a hundred best friends, and each one wears her homemade daisy badge. Except grumpy Mr. Grubbage next door. He’s much too grumpy.',
  'Primula says yes to everyone. She braids manes, pushes carts, fetches buckets and tells jokes all day. “Best friends forever!” everybody cheers. In the background, Mr. Grubbage quietly oils her squeaky gate.',
  'Galumph, galumph! Over the hill come the Galumph Pups, four enormous, slobbery puppies. “CHASE! CHASE!” SLURP! Primula’s heart goes thump-thump. So she sings her little song: “Thump-thump, says my heart. Ears down, that’s a start.”',
  '“Lady Swishington, please carry me away!” cries Primula. The horse tosses her braided mane. “Darling, I’d simply LOVE to. But my braids! They took all morning. Ask the bull, he’s terribly strong.”',
  'Mr. Snortle the bull opens one eye. “Terribly busy,” he yawns. “Napping, you see. Ask the goat, she has horns.” Thump-thump goes the let-down feeling. Primula sings: “Breathe in slow, breathe out long. Little hare, still strong.”',
  'Nanny Rattleknees the goat wobbles about on her bony legs. “Oh, my knees are ever so rattly today, dear. Listen. Rattle, rattle. Ask the ram.” Behind them: galumph, galumph, closer and closer!',
  'Rambert the ram pats his fluffy curls. “Dogs make my wool go terribly frizzy. You understand. Ask the calf.” Every single friend is still wearing a daisy badge. Not one of them is helping.',
  'Little Moozle the calf hides behind a bucket. “I’m too little! The grown-ups should help!” SLURP! A big pink tongue swishes past Primula’s ear. The pups are nearly here, tails going like windmills.',
  'A hundred best friends, and nobody comes. Primula sits under the hedge, ears flat, and sings her song, very small and wobbly: “Thump-thump, says my heart. Ears down, that’s a start…”',
  'Creak! A little round door opens in the grassy bank. It’s grumpy Mr. Grubbage the badger, in his stripy dressing gown and one slipper. “In,” he says. “Quick. And don’t make it a habit.”',
  'Inside, Primula sees her lost scarf, neatly mended, hanging on his peg. And an oil can, the very one for her squeaky gate. “It was you,” she whispers. “All along.” Mr. Grubbage goes pink. “Hmph.”',
  'Sniff, sniff, SNIFF! The pups are snuffling at the door. {name} remembers a real dog fact: dogs have amazing noses, and they LOVE stinky smells. And Mr. Grubbage’s other slipper is VERY stinky.',
  '{name} throws the slipper far, far across the meadow. FETCH! The Galumph Pups spin round and galumph happily after it, tails whirling, ears flapping. Phew! Thump… thump… calm.',
  '“Lots of friends are fun,” says Primula, “but a true friend helps when it’s hard.” She gives Mr. Grubbage the very first TRUE FRIEND badge. “Hmph,” he says. “I’ll wear it on the inside.” He wears it on the outside, polished.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! On Twosun Meadow, under two warm suns, lives Primula Hopscotch, a hare with daisy chains looped on her long ears. She has a hundred best friends, and each one wears her homemade daisy badge. Except grumpy Mr. Grubbage next door. He’s much too grumpy.',
  'Primula says yes to everyone, every time. She braids manes, pushes carts, fetches buckets and tells jokes all day long. “Best friends forever!” everybody cheers. In the background, nobody notices Mr. Grubbage quietly oiling her squeaky gate.',
  'Galumph, galumph! Over the hill come the Galumph Pups, four enormous, slobbery puppies with ears like tablecloths. “CHASE! CHASE!” SLURP! Primula’s heart goes thump-thump. So she sings her little song: “Thump-thump, says my heart. Ears down, that’s a start.”',
  '“Lady Swishington, please carry me away!” cries Primula. The horse tosses her beautifully braided mane. “Darling, I’d simply LOVE to. But my braids! They took all morning. Ask the bull instead, he’s terribly strong.”',
  'Mr. Snortle the bull opens one sleepy eye. “Terribly busy,” he yawns. “Napping, you see. Very important. Ask the goat, she has horns.” Thump-thump goes the let-down feeling. Primula sings: “Breathe in slow, breathe out long. Little hare, still strong.”',
  'Nanny Rattleknees the goat wobbles about on her bony legs. “Oh, my knees are ever so rattly today, dear. Listen. Rattle, rattle. You’d better ask the ram.” Behind them: galumph, galumph, closer and closer!',
  'Rambert the ram pats his fluffy white curls. “Dogs make my wool go terribly frizzy. You understand, of course. Ask the calf.” Every single friend is still wearing a daisy badge. And not one of them is helping.',
  'Little Moozle the calf hides behind a bucket, which is smaller than she is. “I’m too little! The grown-ups should help!” SLURP! A big pink tongue swishes past Primula’s ear. The pups are nearly here, tails going like windmills.',
  'A hundred best friends, and nobody comes. Primula sits under the hedge, ears flat, daisy chains drooping, and sings her song, very small and wobbly: “Thump-thump, says my heart. Ears down, that’s a start…”',
  'Creak! A little round door opens in the grassy bank. It’s grumpy Mr. Grubbage the badger, in his stripy dressing gown and only one slipper. “In,” he grumbles. “Quick. And don’t go making it a habit.”',
  'Inside, Primula sees her lost scarf, neatly mended, hanging on his peg. And an oil can, the very one for her squeaky gate. And her runaway wheelbarrow wheel, fixed. “It was you,” she whispers. “All along.” Mr. Grubbage goes pink. “Hmph.”',
  'Sniff, sniff, SNIFF! The pups are snuffling at the door. {name} remembers a real dog fact: dogs have amazing noses, thousands of times better than ours, and they LOVE stinky smells. And Mr. Grubbage’s other slipper is VERY stinky.',
  '{name} throws the slipper far, far across the meadow, higher than the treetops. FETCH! The Galumph Pups spin round and galumph happily after it, tails whirling, ears flapping. Phew! Thump… thump… calm.',
  '“Lots of friends are fun,” says Primula, “but a true friend is the one who helps when it’s hard.” She gives Mr. Grubbage the very first TRUE FRIEND badge. “Hmph,” he says. “I’ll wear it on the inside.” He wears it on the outside, polished.',
];

export default {
  id: 'primula-hopscotch-has-a-hundred-best-friends',
  title: 'Primula Hopscotch Has a Hundred Best Friends (Thump-Thump)',
  mood: 'daytime',
  genre: 'fablesTogether',
  voice: 'feelings-song',
  touches: ['feelings-strategy', 'grumpy-heart'],
  source: { tale: 'The Hare With Many Friends', origin: 'Aesopic tradition' },
  blurb:
    'Primula Hopscotch has handed out a hundred daisy badges, so when four huge, slobbery puppies come galumphing, help should be easy. The horse has her braids, the bull has his nap, the goat has her knees… Sing the thump-thump song with {name}, and meet the grumpy neighbour who never got a badge.',
  lesson: 'Lots of friends are fun, but a true friend is the one who helps when it’s hard.',
  artStyle:
    'Warm, sunny picture-book art in soft colored pencil and watercolor on creamy paper, with hand-lettered song lines floating in little daisy-edged banners whenever the thump-thump song is sung. Palette: buttercup yellow, meadow green, peachy pink and sky blue, with two small suns in the sky. Primula Hopscotch is a slim, leggy brown hare with very long ears looped with daisy chains, big worried amber eyes and a satchel full of homemade daisy badges; when worried, her ears lie flat and her heart shows as two little red thump lines. Mr. Grubbage is a short, stout, grizzled badger in a stripy maroon dressing gown, with bushy grumpy eyebrows, quietly fixing things in the background of early pages (an oil can by the gate, a mended scarf). Lady Swishington is a tall, glossy chestnut horse with an elaborate braided mane full of ribbons. Mr. Snortle is a huge sleepy black bull lying in clover. Nanny Rattleknees is a skinny old white goat with knobbly knees and motion lines when they rattle. Rambert is a ram with enormous fluffy curls. Little Moozle is a tiny brown-and-white calf hiding behind a bucket that is too small. The Galumph Pups are four giant, floppy, slobbery bloodhound puppies with ears like tablecloths, all tongue and wagging tail, never fierce. Every friend visibly wears a daisy badge while saying no.',
  scenes: [
    'Twosun Meadow under two suns: Primula the hare handing daisy badges to a long line of animals and the child; Mr. Grubbage’s round badger door in the bank next door, no badge.',
    'Primula braiding a mane, pushing a cart and telling a joke; tiny in the background, Mr. Grubbage oiling her squeaky gate.',
    'Four enormous, slobbery Galumph Pups bounding over the hill; Primula’s ears flat, little thump lines over her heart, a song banner floating.',
    'Lady Swishington the horse tossing her braided mane, wearing a daisy badge, pointing a hoof toward the bull.',
    'Mr. Snortle the bull lying in clover with one eye open, daisy badge on; Primula singing in a song banner.',
    'Nanny Rattleknees the goat wobbling with rattle lines at her knees; the pups bigger on the horizon.',
    'Rambert the ram patting his huge curls, daisy badge pinned in the fluff, pointing toward the calf.',
    'Little Moozle the calf hiding behind a too-small bucket; a giant pink puppy tongue swishing past Primula’s ear.',
    'Primula alone under the hedge, ears flat, daisy chains drooping, a small wobbly song banner.',
    'A little round door creaking open in the grassy bank: grumpy Mr. Grubbage in his stripy dressing gown and one slipper, beckoning.',
    'Inside the cozy burrow: Primula spotting her mended scarf on a peg, the oil can and the fixed wheelbarrow wheel; Mr. Grubbage turning pink.',
    'Big puppy noses snuffling under the door; the child holding up a very stinky slipper with wavy smell lines.',
    'The slipper flying over the pond and haystacks; the Galumph Pups galumphing happily after it, tails whirling.',
    'Primula pinning a TRUE FRIEND badge on Mr. Grubbage, who grumbles but wears it on the outside, polished to a shine.',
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
      ask: 'The pups are coming! What should {name} do with Primula: sing the thump-thump song, or take a big slow breath?',
      options: [
        {
          icon: '🎵',
          label: 'Sing the song',
          line: '{name} sings along: “Thump-thump, says my heart.” Then Primula hops off to find help.',
        },
        {
          icon: '🌬️',
          label: 'Take a slow breath',
          line: '{name} breathes in slow and out long. Then Primula hops off to find help.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'The stinky slipper is ready! Where should {name} throw it: over the pond or over the haystacks?',
      options: [
        {
          icon: '🦆',
          label: 'Over the pond',
          line: '{name} winds up and throws the slipper over the pond.',
        },
        {
          icon: '🌾',
          label: 'Over the haystacks',
          line: '{name} winds up and throws the slipper over the haystacks.',
        },
      ],
    },
  ],
} satisfies StarterStory;
