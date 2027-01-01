import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Sunset, {name}! Walk, walk.',
  'Postcards! Worries!',
  'Bob, bob! What is it?',
  '“Palace!” “Monster!”',
  'Bob, bob! Closer!',
  '“Boat!” “Crab!”',
  'Bob, bob! Smaller!',
  'A bucket! Starfish!',
  'Ha ha! So small!',
  'Into the pool.',
  'New postcard. Cross out!',
  'Round light? Moon!',
  'Bob, bob. Yawn.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s evening at the beach. {name} is here with two friends. Albertine is a camel. Whelkins is a jerboa. That’s a tiny mouse with long legs.',
  'They both like to write. Albertine writes happy cards to her friends. Whelkins writes a list of all the things that worry him.',
  'Look! There’s something in the sea, far away. It goes bob, bob, up and down. It looks so big! What can it be?',
  '“It’s a big ship for a king!” says Albertine. “It’s a sea monster with a hundred teeth!” says Whelkins.',
  'Bob, bob! The waves push it closer. It doesn’t look so big now. What can it be?',
  '“I think it’s a fishing boat,” says Albertine. “I think it’s a crab!” says Whelkins. “A crab as big as a car!”',
  'Bob, bob! It comes closer and closer. And it looks smaller and smaller! It’s round, and it’s red. What can it be?',
  'Bump! It stops at {name}’s feet. It’s just a little red bucket! And a starfish is asleep on top.',
  'They all laugh. “It looked so big when it was far away!” says Albertine. “Maybe my worries are like that,” says Whelkins. “They look big. But they’re really small.”',
  'The starfish lives in a little pool in the rocks. They find the pool and put the starfish back in bed.',
  'Now Albertine writes a card. It says, “Today I met a bucket!” And Whelkins takes “sea monster” off his list.',
  'Now there’s a big round light, far away. What can it be? This time, they aren’t scared. They wait and see. It’s the moon!',
  'They all walk back to their little beach house. Bob, bob, goes the sleepy sea.',
  'Goodnight, Albertine. Goodnight, Whelkins. Goodnight, starfish. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At Shellcombe Strand, the sun went down. Along came {name} with Albertine the camel, and Whelkins, a tiny, hopping jerboa, walking on the sand.',
  'Albertine liked to write cheerful postcards: “The sea is grand!” Whelkins liked to write lists of worries: crabs, and waves, and soggy socks.',
  'Far out at sea, something big came bobbing by. “Bob, bob, on the silver sea, what can it be? What can it be?”',
  '“A palace ship!” cried Albertine. “With a band and a cake!” “A sea serpent!” squeaked Whelkins. “With a hundred teeth!”',
  'The waves rolled in. The shape came closer, smaller now. “Bob, bob, on the silver sea, what can it be?”',
  '“A fishing boat,” said Albertine, crossing out “palace.” “A crab,” gulped Whelkins, “as big as a car!”',
  'Closer it came, and smaller it grew, round and red. “Bob, bob, on the silver sea, what can it be? What can it be?”',
  'Bump! It nudged the toes of {name}. A little red bucket, with a starfish asleep on top!',
  '“Far away, it looked so big!” laughed Albertine. “Not knowing made it look bigger,” said Whelkins. “Maybe my worries are like that. Smaller up close.”',
  'They found the starfish’s rock pool and tucked it in, by a seaweed door. It wiggled and yawned.',
  'Albertine wrote a true postcard: “Today I met a bucket. It was the best.” Whelkins took out his worry list and crossed out “sea serpent.”',
  'Then a round gold light rose far away. They waited and watched. Up it climbed. It was the moon.',
  'Back to the beach hut they strolled, saying softly: “Bob, bob, on the silver sea, sleepy waves, goodnight to me.”',
  'Goodnight, Albertine, with your postcards. Goodnight, Whelkins, with your shorter list. Goodnight, starfish. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At Shellcombe Strand, the sun slid down, all pink and gold. Along came {name} and two travellers: Albertine the camel, tall and bold, and Whelkins the jerboa, with enormous ears.',
  'Albertine had postcards, written early: “Dear Everyone, the sea is grand!” She hadn’t seen it yet. And Whelkins had a list of worries: crabs, and waves, and soggy socks.',
  'Then far away, where sky met sea, a shape came bobbing by. Up shot Whelkins’ ears. “Bob, bob, on the silver sea, what can it be? What can it be?”',
  '“A palace ship!” cried Albertine. “With silver sails, a band and a cake as big as a whale!” But Whelkins hid behind {name}. “A sea serpent, with a hundred teeth!”',
  'The waves rolled in. The shape came closer, smaller than before. “A queen’s yacht!” sighed Albertine. “A whale!” squeaked Whelkins. “Bob, bob, on the silver sea, what can it be?”',
  'The waves rolled in again. “A fishing boat,” said Albertine, and crossed out “palace” on her postcard. “A crab,” gulped Whelkins, “as big as a car, with claws as wide as a door!”',
  'The waves rolled in once more. The shape was round and red. “A rowing boat?” “A shark?” But their voices were getting smaller. “Bob, bob, on the silver sea, what can it be?”',
  'Then bump! It nudged the toes of {name}: a little red sand bucket, lost from someone’s day, with a starfish snoozing on top. “It’s just a bucket! Look and see!”',
  '“From far away it looked so grand!” laughed Albertine. “And scary!” said Whelkins. “Things look bigger far away, my worries and your wishes too.” “Next time, we’ll wait and see.”',
  'They found the starfish’s rock pool, where the little limpets snore, and tucked it in gently, by a seaweed door. It wiggled, yawned, and dreamed until the dawn.',
  'Albertine wrote a brand-new postcard: “Dear Everyone, today I met a bucket. It was the best by far.” And Whelkins took his worry list and crossed out “serpent.”',
  'Then far away, a round light rose, all gold above the sea. “What can it be?” whispered Whelkins. This time, they waited. Up it climbed. It was the moon, saying goodnight.',
  'Back they strolled with sandy toes to their striped beach hut by the dune, saying softly, under the moon: “Bob, bob, on the silver sea, sleepy waves, goodnight to me.”',
  'Goodnight, Albertine, with your postcards in a stack. Goodnight, Whelkins, with your shorter list. Goodnight, little starfish. And goodnight, {name}, sleepy as can be.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At Shellcombe Strand, the sun slid down, all pink and gold. Along came {name} and two travellers: Albertine the camel, parasol held high, and Whelkins the jerboa, ears up to the sky.',
  'Albertine had a suitcase full of postcards, written early: “Dear Everyone, the sea is grand!” She hadn’t seen it, really. And Whelkins had a list of worries: crabs, and waves, and soggy socks.',
  'Far away, where sky met sea, a shape came bobbing by. Up shot Whelkins’ ears. Albertine let out a sigh. “Bob, bob, on the silver sea, what can it be? What can it be?”',
  '“A palace ship!” cried Albertine. “With silver sails and a cake as big as a whale!” But Whelkins hid behind {name}. “A sea serpent, coming here for tea!”',
  'The waves rolled in. The shape came closer, smaller than before. “A queen’s yacht!” sighed Albertine. “A whale!” squeaked Whelkins. “With a roar!” “Bob, bob, on the silver sea, what can it be?”',
  'The waves rolled in again. “A fishing boat,” said Albertine, and crossed out “palace” on her postcard. “A crab,” gulped Whelkins, “as big as a car, with claws as wide as a door!”',
  'The waves rolled in once more. The shape bobbed closer, round and red. “A rowing boat?” “A shark?” But their voices were shrinking too. “Bob, bob, on the silver sea, what can it be?”',
  'Then bump! It nudged the toes of {name}, and there it lay: a little red sand bucket, lost from someone’s day, with a starfish snoozing on top. “It’s just a bucket! Look and see!”',
  '“From far away it looked so grand!” laughed Albertine. “And scary!” said Whelkins. “Things look bigger far away, my worries and your wishes too.” “Next time, we’ll wait and see what’s true.”',
  'They found the starfish’s rock pool, where the little limpets snore, and tucked it in so gently, by a wavy seaweed door. It gave a sleepy wiggle, and a tiny starfish yawn.',
  'Albertine wrote a brand-new postcard: “Dear Everyone, today I met a bucket and a star. The bucket wasn’t grand at all. It was the best by far.” And Whelkins crossed out “serpent.”',
  'Then far away, a round light rose, all gold above the sea. “What can it be?” whispered Whelkins. This time, they waited. Up it climbed, so round and bright. It was the moon, saying goodnight.',
  'Back they strolled with sandy toes to their striped beach hut by the dune, and softly said beneath the moon: “Bob, bob, on the silver sea, sleepy waves, goodnight to me.”',
  'Goodnight, Albertine, with your postcards in a stack. Goodnight, Whelkins, with your worry list, much shorter. Goodnight, little starfish, in your pool. And goodnight, {name}, sleepy as can be.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'The sun slid down at Shellcombe Strand, all peachy pink and gold, as two travellers strolled with {name}: tall Albertine the camel, parasol held high, and Whelkins the jerboa, with ears up to the sky.',
  'Albertine had a suitcase full of postcards, written early: “Dear Everyone, the sea is grand!” (She hadn’t seen it, really.) And Whelkins had a list of worries: crabs, and waves, and soggy socks, and seagulls while he slept.',
  'Then far away, where sky met sea, a shape came bobbing by. Up shot Whelkins’ ears. Albertine let out a dreamy sigh. “Bob, bob, on the silver sea, what can it be? What can it be?”',
  '“A palace ship!” cried Albertine. “With silver sails, a band, and a cake as big as a whale!” But Whelkins hid behind {name}, as small as small could be. “A sea serpent with a hundred teeth is coming here for tea!”',
  'The waves rolled in. The shape came closer, smaller than before. “A queen’s yacht!” sighed Albertine, and wrote one postcard more. “A whale!” squeaked Whelkins. “Bob, bob, on the silver sea, what can it be? What can it be?”',
  'The waves rolled in again. The shape was smaller still. “A fishing boat,” said Albertine, and crossed out “palace” with her quill. “A crab,” gulped Whelkins, “as big as a car, with claws as wide as a door!”',
  'The waves rolled in once more. The shape bobbed closer, round and red. “A rowing boat,” said Albertine. “A shark’s fin,” Whelkins said. But both their voices were shrinking too. “Bob, bob, on the silver sea, what can it be?”',
  'Then bump! It nudged the toes of {name}, and there it lay: a little red sand bucket, lost from someone’s sunny day, with a starfish snoozing on the top. “It’s just a bucket! Look and see!”',
  '“From far away it looked so grand!” laughed Albertine, and blushed. “And scary,” Whelkins giggled. “Things look bigger far away, my worries and your wishes too.” “Next time,” said Albertine, “we’ll wait and see what’s true.”',
  'They found the starfish’s rock pool, where the little limpets snore, and tucked it in so gently, by a wavy seaweed door. It gave a sleepy wiggle and a tiny yawn, and curled up to dream until the dawn.',
  'Albertine wrote a brand-new postcard: “Dear Everyone, today I met a bucket and a star. The bucket wasn’t grand at all. It was the best by far.” And Whelkins crossed out “serpent” from his list.',
  'Then far away, a round light rose, all gold above the sea. “A palace?” whispered Albertine. “A monster?” whispered Whelkins. “Wait and see,” said {name}. Up it climbed, so round and bright. It was the moon, come to say goodnight.',
  'Back they strolled, with yawns and sandy toes, to their striped beach hut by the dune, and softly, softly said their rhyme beneath the big round moon: “Bob, bob, on the silver sea, sleepy waves, goodnight to me.”',
  'So goodnight, Albertine, with your postcards in a stack. Goodnight, Whelkins, with a worry list that’s shorter coming back. Goodnight, little starfish. Goodnight, bucket, red and free. And goodnight, {name}, as sleepy as can be.',
];

export default {
  id: 'albertine-humpleby-sees-something-enormous',
  title: 'Albertine Humpleby Sees Something Enormous',
  mood: 'bedtime',
  genre: 'fablesCareful',
  voice: 'rhyme-chant',
  touches: ['shout-along', 'opposite-pals', 'slow-down'],
  source: { tale: 'The Seaside Travelers', origin: "Aesop's Fables (Townsend no. 124)" },
  blurb:
    'Albertine the camel has written her postcards before she has seen anything. Whelkins the jerboa has a list of worries as long as his ears. Something is bobbing far out at sea, and it looks ENORMOUS. Bob, bob, chant along with {name}: what can it be?',
  lesson:
    'Things far away often look bigger than they are, so wait and look closely before you get too excited or too worried.',
  artStyle:
    'Dreamy watercolor and soft pastel on textured paper, with wet-in-wet skies and salt-sprinkled sparkle on the sea, getting darker and calmer page by page. Palette: sunset peach, rose and apricot fading to dusky lilac, deep sea blue and silver moonlight, with one bright pop of red for the bucket. Albertine Humpleby is a tall, elegant, slightly dramatic camel with long eyelashes, a striped seaside parasol, a tiny brown suitcase bursting with postcards and a pencil she writes with in mid-air. Whelkins is a tiny sand-colored jerboa with huge, expressive ears that shoot up when worried and droop when calm, long hopping feet and a curling paper worry list he carries like a scroll. Their dreamed-up guesses (a palace ship, a sea serpent, a giant crab) appear as faint, funny pencil sketches in the sky above them, shrinking with every page. The child walks between them, barefoot on the sand.',
  scenes: [
    'Sunset on a wide beach; the child walking between tall Albertine the camel with her parasol and tiny Whelkins the jerboa with huge ears.',
    'Albertine writing postcards from her bursting suitcase; Whelkins unrolling a long worry list that trails along the sand.',
    'A tiny dark shape far out where sky meets sea; Whelkins’ ears shooting straight up.',
    'A grand pencil-sketch palace ship floating in the sky above Albertine; a sketchy, toothy sea serpent above Whelkins, who hides behind the child.',
    'The shape a little closer and smaller; dreamed-up sketches of a queen’s yacht and a roaring whale.',
    'Albertine crossing out “palace” on a postcard; a sketch of a car-sized crab above trembling Whelkins.',
    'The shape now small, round and red in the shallow waves; the sky sketches tiny and fading.',
    'A little upside-down red sand bucket nudging the child’s toes, with a pink starfish asleep on top.',
    'Albertine laughing and blushing; Whelkins giggling with his ears flopped soft.',
    'A moonlit rock pool with limpets and a wavy seaweed door; the starfish tucked in, yawning.',
    'Albertine writing a new postcard by lantern light; Whelkins crossing out “serpent” and drawing a star.',
    'A huge golden moon rising over the sea; all three waiting side by side.',
    'The three strolling back over the dunes to a striped beach hut, yawning, under the moon.',
    'Inside the beach hut: Albertine asleep beside her stack of postcards, Whelkins curled in a slipper, the child asleep; moonlight on the bucket by the door.',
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
      ask: 'What does {name} think is bobbing out there: a little boat or a big turtle?',
      options: [
        {
          icon: '⛵',
          label: 'A little boat',
          line: '“A little boat?” guesses {name}.',
        },
        {
          icon: '🐢',
          label: 'A big turtle',
          line: '“A big turtle?” guesses {name}.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} carry the sleepy starfish home: in the red bucket, or on Albertine’s hump?',
      options: [
        {
          icon: '🪣',
          label: 'In the red bucket',
          line: '{name} carries the starfish in the bucket.',
        },
        {
          icon: '🐪',
          label: 'On Albertine’s hump',
          line: 'The starfish rides home on Albertine’s hump.',
        },
      ],
    },
  ],
} satisfies StarterStory;
