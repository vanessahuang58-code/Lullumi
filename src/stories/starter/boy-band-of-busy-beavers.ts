import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Chomp, chomp, pat!',
  'Slap! Twang! Blub!',
  'TOO LOUD!',
  'TOO LOUD! Again!',
  'Sad beavers. Nibble.',
  '{name} listens. Ribbit!',
  'Come and play!',
  'Quack! Ribbit! Slap!',
  '{name}: jingle, jingle!',
  'Ping! A tiny note.',
  'Mrs. Heron dances.',
  '“Acceptable.” Yay!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'These are four busy beavers. They work all day. They bite the wood and make a dam in the pond. Chomp, chomp, pat, pat!',
  'At night, they’re a band! Timber slaps his flat tail like a drum. Chip and Birch play guitars made of sticks. Nibs, the littlest one, sings!',
  'They play and play. SLAP! TWANG! But everyone in the pond is asleep! They all wake up. The frogs and the ducks shout, “TOO LOUD!”',
  'The next night, the beavers try to be quiet. But they get too excited. SLAP! “TOO LOUD!” shouts the pond.',
  'In the morning, {name} sees that the beavers are sad. Chip is worried. When he’s worried, he chews! He chews his guitar until it’s tiny.',
  'That night, {name} hides by the pond and listens. The band plays very softly. What does {name} hear? Ribbit, ribbit!',
  'The frogs are singing along! The ducks are too! “They’re not mad,” says {name}. “They want to play with you!”',
  'So the beavers ask everyone to be in the band. Ribbit! Quack! SLAP! “Is it too loud?” “No! It’s TOO GOOD!”',
  'The beavers make something for {name} to play too. It’s a tambourine! You shake it, and it goes jingle, jingle!',
  'At the end of the song, Chip plays his tiny guitar. Ping! It’s a tiny, high, pretty sound. It’s just right!',
  'Mrs. Heron is a tall bird. She’s always grumpy. But now she dances on one leg all night!',
  '“It was okay,” says Mrs. Heron. When Mrs. Heron says that, it means she loves it!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Meet the Busy Beavers: Timber, Chip, Birch and little Nibs. All day they build their dam. Chomp, chomp, pat, pat!',
  'All night, they’re a band! Timber slaps his flat tail like a drum. Chip and Birch strum stick guitars. Nibs sings bubbles. Blub-a-dub!',
  'SLAP! TWANG! BLUB! The whole pond wakes up. The frogs, the ducks and Mrs. Heron all shout, “TOO LOUD!” Shout it with them!',
  'The next night, they try to play softer. But Timber gets excited, and his tail goes SLAP! “TOO LOUD!” shouts the pond.',
  'In the morning, {name} finds the beavers on a log, very sad. Chip nibbles when he’s worried. His guitar is getting smaller.',
  'That night, {name} hides in the reeds and listens. The frogs croak on the beat. The ducks paddle in time. Ribbit, quack, ribbit, quack!',
  'Even Mrs. Heron’s foot is tapping in her sleep! “They’re not cross,” says {name}. “They want to play too!”',
  'So the beavers invite the whole pond. Frogs go ribbit. Ducks go quack. Slap, twang, blub! “TOO LOUD?” “No! TOO GOOD!”',
  'The beavers make {name} a tambourine from a birch ring and acorn caps. Shake it high! Shake it low! Jingle, jingle!',
  'At the end of the song, Chip’s tiny chewed guitar plays the highest, twinkliest note in the pond. Ping! It’s perfect.',
  'And Mrs. Heron? She dances on one leg all night long. She doesn’t wobble once. Stand on one leg like Mrs. Heron!',
  'In the morning, she says just one word: “Acceptable.” From Mrs. Heron, that means she loved it. Slap, twang, hooray!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Meet the Busy Beavers: Timber, Chip, Birch and little Nibs! All day long, they build their dam with sticks and mud. Chomp, chomp, pat, pat! Chomp, chomp, pat, pat! Pat your knees with them!',
  'But all night long, they’re a BAND! Timber slaps his flat tail like a drum. Chip and Birch strum guitars made of sticks. Little Nibs sings with his mouth full of bubbles. Blub-a-dub-dub!',
  'SLAP! TWANG! BLUB! The whole pond wakes up. The frogs pop up. The ducks flap. Mrs. Heron opens one eye. And they all shout together, “TOO LOUD!” Shout it with them!',
  'The next night, the beavers promise to play softer. But Timber gets excited, and when Timber gets excited, his tail just goes. SLAP! “TOO LOUD!” shouts the whole pond again.',
  'In the morning, {name} finds the four beavers on a log, very sad. Chip nibbles things when he’s worried, and he has nibbled his stick guitar down to the size of a pencil.',
  'That night, {name} hides in the reeds with a flashlight turned off, and listens. The frogs croak right on the beat. The ducks paddle in time. Ribbit, quack, ribbit, quack!',
  'And Mrs. Heron, asleep on one leg, is tapping her other foot. “They’re not really cross,” whispers {name}. “They’re left out. They want to play too!”',
  'So the beavers invite the whole pond. The frogs croak the low part. The ducks quack the high part. Slap, twang, blub! Ribbit, quack! “TOO LOUD?” asks Timber. “No! TOO GOOD!”',
  'The beavers chew {name} a tambourine from a ring of birch and twelve acorn caps. {name} becomes the tambourine star of the pond! Shake it high! Shake it low! Jingle, jingle, jingle!',
  'At the very end of the song, everyone goes quiet. Then Chip plays his tiny chewed-up guitar. It makes the highest, twinkliest note in the whole pond. Ping! It’s perfect.',
  'And Mrs. Heron? She dances on one leg all night long. Not one wobble. The frogs try it and fall in. Splash! Can you stand on one leg like Mrs. Heron?',
  'In the morning, Mrs. Heron says just one word to the band: “Acceptable.” From Mrs. Heron, that means she loved it. Then she pins up a sign: CONCERT TONIGHT. TOO GOOD.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Meet the Busy Beavers: Timber, Chip, Birch and little Nibs! All day long, they build their dam across the pond with sticks and mud. Chomp, chomp, pat, pat! Chomp, chomp, pat, pat! Pat your knees with them!',
  'But all night long, they’re a BAND! Timber slaps his flat tail like a drum. Chip and Birch strum guitars made of sticks and stretched-out reeds. Little Nibs sings with his mouth full of bubbles. Blub-a-dub-dub!',
  'SLAP! TWANG! BLUB! The whole pond wakes up. The frogs pop up. The ducks flap. Mrs. Heron, who is very particular about her sleep, opens one eye. And they all shout together, “TOO LOUD!” Shout it with them!',
  'The next night, the beavers promise to play much softer. But Timber gets excited, and when Timber gets excited, his tail just goes on its own. SLAP! “TOO LOUD!” shouts the whole pond again, even louder.',
  'In the morning, {name} finds the four beavers sitting on a log, very sad. Chip nibbles things when he’s worried, and he has nibbled his stick guitar all the way down to the size of a pencil.',
  'That night, {name} hides in the tall reeds with a flashlight turned off, and listens very carefully. The frogs croak right on the beat. The ducks paddle their feet in time. Ribbit, quack, ribbit, quack!',
  'And Mrs. Heron, fast asleep on one leg, is tapping her other foot to the music. “They’re not really cross,” whispers {name}. “They’re left out. They want to be in the band too!”',
  'So the beavers invite the whole pond. The frogs croak the low part. The ducks quack the high part. Slap, twang, blub! Ribbit, quack! “Is it TOO LOUD?” asks Timber nervously. “No!” shouts the pond. “TOO GOOD!”',
  'The beavers chew {name} a tambourine from a ring of birch wood and twelve jingly acorn caps. {name} becomes the tambourine star of the pond! Shake it high! Shake it low! Jingle, jingle, jingle, freeze!',
  'At the very end of the song, everyone goes quiet. Then Chip plays his tiny, nibbled-down guitar. It makes the highest, twinkliest note in the whole pond, like a star going ping. Ping! It’s perfect.',
  'And Mrs. Heron? She dances on one leg all night long, without one single wobble. The frogs try it too and fall straight in. Splash, splash, splash! Can you stand on one leg like Mrs. Heron?',
  'In the morning, Mrs. Heron says just one word to the band: “Acceptable.” From Mrs. Heron, that means she loved it very much. Then she pins a sign to a tree: CONCERT TONIGHT. NOT TOO LOUD. TOO GOOD.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Meet the Busy Beavers: Timber, Chip, Birch and little Nibs! All day long, they build their dam across Muddlewick Pond with sticks and mud and a great deal of chewing. Chomp, chomp, pat, pat! Chomp, chomp, pat, pat! Pat your knees with them!',
  'But all night long, they’re a BAND! Timber slaps his flat tail on the water like a drum. Chip and Birch strum guitars made of sticks and stretched-out reeds. Little Nibs sings with his mouth full of bubbles. Blub-a-dub-dub! Nobody knows the words, including Nibs.',
  'SLAP! TWANG! BLUB! The whole pond wakes up. The frogs pop up. The ducks flap. Mrs. Heron, who is very particular about her sleep and owns a tiny eye mask, lifts it with one wing. And they all shout together, “TOO LOUD!” Shout it with them!',
  'The next night, the beavers promise to play much, much softer. But Timber gets excited, and when Timber gets excited, his tail just goes all on its own, like a hiccup. SLAP! “TOO LOUD!” shouts the whole pond again, even louder than before.',
  'In the morning, {name} finds the four beavers sitting on a log, very sad, not even chewing breakfast. Except Chip. Chip nibbles things when he’s worried, and he has nibbled his stick guitar all the way down to the size of a pencil.',
  'That night, {name} hides in the tall reeds with a flashlight turned off, and listens very carefully, the way a detective would. The frogs croak right on the beat. The ducks paddle their feet in time. Ribbit, quack, ribbit, quack! Interesting.',
  'And Mrs. Heron, fast asleep on one leg in her eye mask, is tapping her other foot to the music. Tap, tap, tap. “They’re not really cross,” whispers {name}. “They’re left out. They want to be in the band too!”',
  'So the beavers invite the whole pond. The frogs croak the low part. The ducks quack the high part. Slap, twang, blub! Ribbit, quack! “Is it TOO LOUD?” asks Timber nervously, holding his tail still with both paws. “No!” shouts the pond. “TOO GOOD!”',
  'The beavers chew {name} a tambourine from a ring of birch wood and twelve jingly acorn caps, still a bit damp. {name} becomes the tambourine star of the whole pond! Shake it high! Shake it low! Jingle, jingle, jingle, and FREEZE!',
  'At the very end of the song, everyone goes quiet. Then Chip lifts his tiny, nibbled-down guitar and plucks it once. It makes the highest, twinkliest note in the whole pond, like a star going ping. Ping! It’s perfect. Chip’s worrying made it just right.',
  'And Mrs. Heron? She dances on one leg all night long, without one single wobble, eye mask pushed up like a headband. The frogs try it too and fall straight in. Splash, splash, splash! Can you stand on one leg like Mrs. Heron? Count to five!',
  'In the morning, Mrs. Heron says just one word to the band: “Acceptable.” From Mrs. Heron, that means she loved it very, very much. Then she pins a neat sign to the willow tree: CONCERT TONIGHT. NOT TOO LOUD. TOO GOOD. BRING YOUR OWN LEG.',
];

export default {
  id: 'boy-band-of-busy-beavers',
  title: 'The Busy Beaver Boy Band',
  mood: 'daytime',
  genre: 'funny',
  voice: 'sing-along',
  touches: ['star-on-stage', 'shout-along'],
  blurb:
    'Four beavers build a dam by day and play in a band by night, and the whole pond shouts “TOO LOUD!” Until {name} hides in the reeds and hears what the pond really wants.',
  lesson: 'Sometimes people who complain just want to be invited in.',
  artStyle:
    'Lively ink-line and flat bright color art with bold outlines and lots of motion lines, like a playful cartoon songbook: a muddy brown pond at twilight with a stick-and-mud dam, tall reeds, lily pads and a weeping willow. Four round brown beavers with big orange front teeth: Timber is the biggest with a wide flat tail, Chip is skinny and nervous with a tiny nibbled stick guitar, Birch wears a leaf headband, little Nibs blows bubbles when he sings. Mrs. Heron is a tall, elegant grey heron with a tiny lavender eye mask who stands on one leg and never smiles. Green frogs, a family of ducks, a birch-ring tambourine with acorn caps. Funny, warm and noisy, never scary.',
  scenes: [
    'Four beavers building a dam by day, chomping sticks and patting mud.',
    'The beaver band at night: tail-slap drums, stick guitars, bubble singing.',
    'Frogs, ducks and Mrs. Heron in her eye mask shouting TOO LOUD.',
    'Timber’s tail slapping by itself; the pond shouting again.',
    'Four sad beavers on a log; Chip’s guitar nibbled to a pencil.',
    'The child hiding in the reeds, listening to frogs croak on the beat.',
    'Mrs. Heron asleep on one leg, tapping the other foot.',
    'The whole pond playing together: frogs, ducks and beavers.',
    'The child shaking a birch-ring tambourine with acorn caps.',
    'Chip plucking one twinkly note on his tiny guitar.',
    'Mrs. Heron dancing on one leg; frogs falling into the pond.',
    'Mrs. Heron pinning a neat sign to the willow tree.',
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
      ask: 'What should {name} help the beavers call their first song?',
      options: [
        {
          icon: '🪵',
          label: 'Log Rock',
          line: '“This one is called Log Rock!” shouts Timber. One, two, three, four!',
        },
        {
          icon: '🦫',
          label: 'Chomp Chomp Boogie',
          line: '“This one is called Chomp Chomp Boogie!” shouts Timber. One, two, three, four!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} play the new tambourine?',
      options: [
        {
          icon: '🙌',
          label: 'Shake it up high',
          line: '{name} shakes the tambourine up high, all through the song.',
        },
        {
          icon: '🦵',
          label: 'Tap it on a knee',
          line: '{name} taps the tambourine on one knee, all through the song.',
        },
      ],
    },
  ],
} satisfies StarterStory;
