import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Polish, polish, {name}!',
  'Calm sea. HIC!',
  'Tip! SPLOOSH!',
  'Was it YOU, Sea?',
  'Not me! Ask Crab.',
  'Not me! Ask Gulls.',
  'Not us! Ask Puffin.',
  'Not me! That way!',
  'HIC! It was me.',
  'Why, Breezle?',
  'BOO! HIC! Oops.',
  'Count buttons, {name}!',
  'One… two… twelve.',
  'Sorry, Sea.',
  'Gentle puff. Home!',
  'Polish. Look up!',
  'Splash! Ask first!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Captain Buffington. He’s a walrus. He rubs his twelve shiny buttons all day long. {name} helps him on his boat.',
  'They sail out on the sea. The water is very calm. But then a tiny cloud goes HIC! It has the hiccups!',
  'HIC! A big wind comes out! It tips the boat over. SPLOOSH! {name} and the Captain land on the beach. A starfish lands on the Captain’s head!',
  'The Captain is wet, and he’s mad. “Sea, who tipped my boat?” he shouts. “Was it YOU?”',
  '“Not me! Not me!” says the Sea. “I was flat and calm. Go and ask the Crab.”',
  '“Crab, was it YOU?” “Not me! Not me! Something blew on my flag! Go and ask the Gulls.”',
  '“Gulls, was it YOU?” “Not us! Not us! Something blew on our feathers! Go and ask the Puffin.”',
  '“Puffin, was it YOU?” “Not me! Not me! Something blew my socks away! They went THAT way.”',
  'They look behind a rock. There’s a little wind named Breezle, with nine socks! “HIC! It was me,” he says. “I’m sorry!”',
  '“Why did you do it?” asks {name}. “I drank a wave with bubbles in it,” says the little wind. “Now I have the hiccups! HIC!”',
  '“I can scare them away!” says the Captain. “BOO!” The little wind jumps. HIC! He blows the Captain right into the sand. That didn’t work!',
  'Breezle looks at the shiny buttons. {name} has an idea. “Hold your breath, and count his buttons. Count slowly.”',
  'One… two… three… He counts all the way to twelve. The hiccups are gone!',
  '“I’m sorry, Sea,” says the Captain. “I got mad at you, and it wasn’t you. I should have asked first.”',
  'Breezle blows a soft, slow puff. It pushes the boat all the way home.',
  'Now the Captain rubs one button. Then he looks up at the sky. Now he’ll see the wind when it comes!',
  'Splash! Water hits his nose. “WHO DID…” Then the Captain stops. “No. First I’ll ask.” A little fish waves. Hello!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Captain Buffington is a walrus with twelve brass buttons. All day he polishes them, rub, rub, rub. {name} is the deckhand.',
  'Out on Pebblemoon Bay, the sea is calm as soup. The Captain polishes. He does not look up. A tiny cloud puffs. HIC!',
  'HIC! A gust hits the sail. The Tidy Tub tips over. SPLOOSH! The waves roll {name} and the Captain onto the sand. A starfish lands on his cap.',
  'The Captain shakes a soggy flipper. “Sea, Sea, who tipped my boat? You looked so friendly! Was it YOU?”',
  'A huge, sleepy face rises in the waves. “Not me! Not me!” yawns the Sea. “I was flat as a pancake. Ask the Crab.”',
  '“Crab, Crab, who tipped my boat? Was it YOU?” Mrs Pinchbeck clicks. “Not me! Not me! My flag flapped. Ask the Gulls.”',
  '“Gulls, Gulls, was it YOU?” The Squawkett sisters have feathers blown backwards. “Not us! Not us! Ask the Puffin.”',
  '“Puffin, Puffin, was it YOU?” Miss Lamplough points at her empty washing line. “Not me! My socks flew THAT way!”',
  'Behind a rock hides a little round wind with puffy cheeks, holding nine socks. “Was it YOU?” “HIC! Yes. Sorry!”',
  'The Captain opens his mouth to shout. But {name} asks, “Why?” Breezle sniffs. “I gulped a bubbly wave. HIC!”',
  '“I know a cure!” says the Captain. “BOO!” Breezle jumps. HIC! The biggest gust yet blows the Captain into a sand dune.',
  '{name} notices Breezle staring at the shiny buttons. “Breezle, hold your breath and count the Captain’s buttons. Slowly.”',
  'One… two… three… Breezle’s cheeks go pink. Ten… eleven… twelve. No hiccup. Not one!',
  'The Captain turns to the Sea. “I blamed you, and I never even asked. I’m sorry.” The Sea smiles and pushes the Tidy Tub back.',
  'Breezle gives back the socks, then blows a soft, steady puff into the sail. The Tidy Tub glides home.',
  'Now the Captain polishes one button, then looks up at the sky. Polish, look. Polish, look. He has not tipped over since.',
  'Splash! Water hits his nose. “WHO…?” He stops. “First, I will find out.” A little fish waves a fin. Hello!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Captain Buffington is a walrus with a bristly moustache and twelve brass buttons on his coat. All day long he polishes them, rub, rub, rub. {name} is the deckhand.',
  'Out on Pebblemoon Bay, the sea is calm as soup. The Captain polishes button number seven and does not look up. {name} spots a tiny cloud with puffed-out cheeks. HIC!',
  'HIC! A gust slaps the sail. The Tidy Tub tips right over. SPLOOSH! The waves roll {name} and the Captain gently onto the sand. A starfish lands on his head.',
  'The Captain shakes a soggy flipper at the water. “Sea, Sea, who tipped my boat? You looked so flat and friendly, and then you threw me out! Was it YOU?”',
  'A huge, sleepy face rises in the waves, with shells for earrings. “Not me! Not me!” yawns the Sea. “I was lying flat as a pancake. Ask the Crab. She saw.”',
  '“Crab, Crab, who tipped my boat? Was it YOU?” Mrs Pinchbeck clicks her claws beside her sandcastle. “Not me! Not me! My little flag flapped like mad. Ask the Gulls.”',
  '“Gulls, Gulls, was it YOU?” The three Squawkett sisters have every feather blown backwards, like inside-out umbrellas. “Not us! Not us! Ask the Puffin on the lighthouse.”',
  '“Puffin, Puffin, was it YOU?” Miss Lamplough points a wing at her empty washing line. “Not me! Not me! Nine of my best socks flew off. They went THAT way.”',
  'Behind a rock hides a little round wind with puffy cheeks, clutching nine socks. “Wind, Wind, was it YOU?” “HIC! Yes,” says Breezle. “It was me. HIC! Sorry!”',
  'The Captain opens his mouth to shout. But {name} asks, “Why did it happen?” Breezle sniffs. “I was racing the gulls and gulped a bubbly wave. Now every hiccup is a gust!”',
  '“Ha! I know a cure,” says the Captain. He leaps out. “BOO!” Breezle jumps. HIC! The biggest gust of all blows the Captain bottom-first into a sand dune.',
  '{name} notices that Breezle keeps staring at the twelve shiny buttons. “Breezle, take a big breath, hold it, and count the Captain’s buttons. Slowly.”',
  'One… two… three… Breezle’s cheeks go pink, then purple. Ten… eleven… twelve. Phew! Everyone waits. The seaweed waits. No hiccup. Not a single one!',
  'The Captain turns to the water and takes off his hat. “Sea, I blamed you, and I never even asked. I’m sorry.” The Sea smiles and pushes the Tidy Tub back to shore.',
  'Breezle hands back all nine socks, then blows a soft, steady puff into the sail. The Tidy Tub glides home across the bay, smooth as butter.',
  'These days, the Captain polishes one button, then looks up at the sky. Polish, look. Polish, look. He has not tipped over once since.',
  'Then, splash! Cold water hits his nose. “WHO…?” He stops himself. “No. First, I will find out what happened.” A little fish waves a fin. It only wanted to say hello.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Captain Buffington is a walrus with a bristly moustache and twelve brass buttons on his coat. All day long he polishes them, rub, rub, rub, until they shine like little suns. {name} is the deckhand.',
  'Out on Pebblemoon Bay, the sea is calm as soup. The Captain polishes button number seven and does not look up once. But {name} spots a tiny cloud with puffed-out cheeks. HIC!',
  'HIC! A gust slaps the sail. The Tidy Tub tips right over. SPLOOSH! The waves roll {name} and the Captain gently onto the sand. A startled starfish lands on his head.',
  'The Captain shakes a soggy flipper at the water. “Sea, Sea, who tipped my boat? You looked so flat and friendly, and then you threw me out! Was it YOU?”',
  'A huge, sleepy face rises in the waves, wearing shells for earrings. “Not me! Not me!” yawns the Sea. “I was lying flat as a pancake, minding my fish. Ask the Crab. She saw.”',
  '“Crab, Crab, who tipped my boat? Was it YOU?” Mrs Pinchbeck clicks her claws beside her sandcastle. “Not me! Not me! My little flag flapped like mad. Ask the Gulls.”',
  '“Gulls, Gulls, was it YOU?” The three Squawkett sisters have every feather blown backwards, like inside-out umbrellas. “Not us! Not us! Ask the Puffin up on the lighthouse.”',
  '“Puffin, Puffin, was it YOU?” Miss Lamplough points a wing at her empty washing line. “Not me! Not me! Nine of my best stripy socks flew off. They went THAT way.”',
  'Behind a rock hides a little round wind with puffy cheeks, clutching nine stripy socks. “Wind, Wind, was it YOU?” “HIC! Yes,” whispers Breezle. “It was me. HIC! I’m so sorry!”',
  'The Captain opens his mouth to shout. But {name} asks first, “Why did it happen?” Breezle sniffs. “I was racing the gulls and gulped a bubbly wave. Now every hiccup comes out as a gust!”',
  '“Ha! I know the cure for hiccups,” says the Captain. He leaps out from behind the rock. “BOO!” Breezle jumps. HIC! The biggest gust of all blows the Captain bottom-first into a sand dune.',
  '{name} notices that Breezle keeps staring at the twelve shiny buttons, as if they were treasure. “Breezle, take a big breath, hold it, and count the Captain’s buttons. Slowly.”',
  'One… two… three… Breezle’s cheeks go pink, then purple. Ten… eleven… twelve. Phew! Everyone waits. Even the seaweed waits. No hiccup. Not a single one!',
  'The Captain turns to the water and takes off his hat. “Sea, I blamed you, and I never even asked what happened. I’m sorry.” The Sea smiles and pushes the Tidy Tub back to shore.',
  'Breezle hands back all nine socks, then blows a soft, steady puff into the sail. The Tidy Tub glides home across the bay, smooth as butter on warm toast.',
  'These days, the Captain still polishes his buttons, but after each one he looks up at the sky. Polish, look. Polish, look. He has not tipped over once since.',
  'Then, splash! Cold water hits his nose. “WHO…?” He stops himself. “No. First, I will find out what happened.” A little fish waves a fin. It only wanted to say hello.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Captain Buffington is a walrus with a bristly moustache and twelve brass buttons on his navy coat. All day long he polishes them, rub, rub, rub, until they shine like little suns. {name} is the trusty deckhand, in charge of the polish tin.',
  'Out on Pebblemoon Bay, under two pale daytime moons, the sea is calm as soup. The Captain polishes button number seven and does not look up once. But {name} spots a tiny cloud with puffed-out cheeks. HIC!',
  'HIC! A gust slaps the sail. The Tidy Tub tips right over. SPLOOSH! The waves roll {name} and the Captain gently onto the sand, soggy but fine. A startled starfish lands on his head like a hat.',
  'The Captain shakes a dripping flipper at the water. “Sea, Sea, who tipped my boat? You looked so flat and friendly, and then you threw me out like an old boot! Was it YOU?”',
  'A huge, sleepy face rises in the waves, wearing shells for earrings. “Not me! Not me!” yawns the Sea. “I was lying flat as a pancake, minding my own fish. Ask the Crab. She saw everything.”',
  '“Crab, Crab, who tipped my boat? Was it YOU?” Mrs Pinchbeck clicks her claws beside her prize sandcastle. “Not me! Not me! My little flag flapped like mad, all of a sudden. Ask the Gulls.”',
  '“Gulls, Gulls, was it YOU?” The three Squawkett sisters have every single feather blown backwards, like inside-out umbrellas. “Not us! Not us! We were flipped! Ask the Puffin up on the lighthouse.”',
  '“Puffin, Puffin, was it YOU?” Miss Lamplough points a wing at her empty washing line and sighs a puffin sigh. “Not me! Not me! Nine of my best stripy socks flew right off. They went THAT way.”',
  'Behind a rock hides a little round wind with puffy cheeks, clutching nine stripy socks. “Wind, Wind, who tipped my boat? Was it YOU?” “HIC! Yes,” whispers Breezle. “It was me. HIC! I’m so sorry!”',
  'The Captain opens his mouth to shout. But {name} asks first, “Why did it happen?” Breezle sniffs. “I was racing the gulls and gulped a big bubbly wave. Now every hiccup comes out as a gust, and I can’t stop!”',
  '“Ha! I know the cure for hiccups,” declares the Captain. He leaps out from behind the rock. “BOO!” Breezle jumps. HIC! The biggest gust of all blows the Captain bottom-first into a sand dune.',
  '{name} notices that Breezle keeps gazing at the twelve shiny buttons, as if they were treasure. “Breezle, take a big breath, hold it, and count the Captain’s buttons. Slowly, one at a time.”',
  'One… two… three… Breezle’s cheeks go pink, then purple, then plum. Ten… eleven… twelve. Phew! Everyone waits. Even the seaweed waits. No hiccup. Not a single one!',
  'The Captain turns to the water and takes off his cap. “Sea, I blamed you, and I never even asked what happened. I’m truly sorry.” The Sea smiles and nudges the Tidy Tub back to shore.',
  'Breezle hands back all nine socks to Miss Lamplough, then blows a soft, steady puff into the sail, not too hard and not too soft, just right. The Tidy Tub glides home across the bay, smooth as butter on warm toast.',
  'These days, the Captain still polishes his buttons, but after each one he looks up at the sky. Polish, look. Polish, look. He has not tipped over once since, and his buttons are as shiny as ever.',
  'Then, splash! Cold water smacks his nose. “WHO…?” He stops himself and takes a breath. “No. First, I will find out what happened.” A little fish pops up and waves a fin. It only wanted to say hello.',
];

export default {
  id: 'captain-buffington-wants-to-know-who-did-it',
  title: 'Captain Buffington Wants to Know Who Did It (HIC!)',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'repeat-predict',
  touches: ['grumpy-heart', 'shout-along', 'feelings-strategy'],
  source: {
    tale: 'The Shipwrecked Man and the Sea',
    origin: "Aesop's Fables (Townsend no. 307)",
  },
  blurb:
    'Captain Buffington is too busy polishing his twelve buttons to watch the sky, so when his boat tips over he blames the Sea. “Not me! Not me!” says the Sea. So who was it? {name} follows the trail of flapping flags, backwards feathers and flying socks to a very sorry little wind.',
  lesson: 'Before you blame someone, ask what really happened.',
  artStyle:
    'Breezy seaside picture-book art in watercolor and wax crayon resist, with salty textures and big skies: Pebblemoon Bay with pale sand, striped lighthouse, two faint daytime moons, turquoise and navy water, coral and butter-yellow accents. Captain Buffington is a large, round walrus with a bristly ginger-grey moustache, small tusks, a navy captain’s coat with exactly twelve brass buttons (always gleaming) and a peaked cap; his little boat, the Tidy Tub, is a round red tub with a patched white sail. The Sea is a vast, kind, sleepy face formed in the waves, with scallop-shell earrings and foam eyebrows. Mrs Pinchbeck is a small orange crab with a sandcastle and a tiny flag. The three Squawkett sisters are white gulls whose feathers stick backwards when windy. Miss Lamplough is a plump puffin in a knitted apron on the lighthouse balcony with a washing line of stripy socks. Breezle is a small, round, pale-blue cloud-wind with puffy cheeks, wisps for arms and a curl of breeze for a tail; when she hiccups, a visible swirl of gust shoots out. The child wears a yellow deckhand jumper and a sailor cap. Playful, bright and kind.',
  scenes: [
    'The Tidy Tub on calm water: Captain Buffington the walrus polishing his twelve brass buttons while the child holds the cloth and tin of polish.',
    'Wide calm sea under two pale moons; the Captain bent over button seven; the child pointing up at a tiny puff-cheeked cloud.',
    'A swirl of gust tipping the round red boat; the walrus and child tumbling softly in a wave onto the sand; a starfish flying toward his head.',
    'The Captain on the beach, starfish on his head, shaking a flipper at the water; the child wringing out a cap.',
    'A huge, sleepy face rising in the waves with shell earrings, yawning; little fish peeking from her foamy hair.',
    'Mrs Pinchbeck the crab beside her sandcastle, its tiny flag bent flat; the Captain leaning down to ask.',
    'The three Squawkett gulls on a post with every feather blown backwards like inside-out umbrellas.',
    'Miss Lamplough the puffin on the lighthouse balcony pointing at an empty washing line; one peg still swinging.',
    'Behind a rock, little round Breezle clutching nine stripy socks, cheeks puffed, a hiccup swirl shooting out.',
    'The child crouching to ask Breezle why; the Captain behind with his mouth open mid-shout; a bubbly wave drawn in a little thought cloud.',
    'The Captain leaping out shouting BOO; a giant gust; the walrus bottom-first in a sand dune, flippers waving.',
    'The child pointing at the twelve gleaming buttons; Breezle gazing at them with starry eyes, breath held.',
    'Breezle counting, cheeks pink-to-plum; numbers one to twelve floating above each button; gulls, crab and seaweed all holding still.',
    'The Captain, cap off, apologising to the Sea; the Sea smiling and nudging the Tidy Tub back to shore with a wave.',
    'Breezle handing nine socks to the puffin, then blowing a soft puff into the sail; the Tidy Tub gliding home in golden light.',
    'Back aboard: the Captain polishing one button while glancing up at the sky, the child copying him.',
    'A small fish popping up beside the boat, waving a fin; the Captain, dripping, holding up a paw to stop himself; the child laughing.',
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
      ask: 'The Captain is soggy and cross. How should {name} help: a towel, or take the starfish off?',
      options: [
        {
          icon: '🧺',
          label: 'Give him a towel',
          line: '{name} wraps the Captain in a towel.',
        },
        {
          icon: '⭐',
          label: 'Lift the starfish off',
          line: '{name} lifts the starfish off the Captain’s cap.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'How should {name} count the buttons with Breezle: out loud, or in a whisper?',
      options: [
        {
          icon: '📣',
          label: 'Count out loud',
          line: '{name} counts out loud with Breezle.',
        },
        {
          icon: '🤫',
          label: 'Count in a whisper',
          line: '{name} whispers the numbers with Breezle.',
        },
      ],
    },
  ],
} satisfies StarterStory;
