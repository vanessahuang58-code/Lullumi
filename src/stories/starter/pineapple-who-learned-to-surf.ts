import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Kalo naps. Zzz.',
  'Surf lesson, {name}!',
  'Plop! Hang loose!',
  'Splash! Try again!',
  'Wipeout! Hang loose!',
  'Hello, turtle. Not too close.',
  'Spin! Try again!',
  'Look at the beach.',
  'Up… slow…',
  'Ride it in!',
  'Flowers and shave ice!',
  'Aloha, Kalo!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi are on a beach in Hawaii. They meet Kalo. Kalo is a pineapple! Kalo loves to nap on a towel.',
  'Auntie Makana teaches people to surf. When you surf, you stand on a board and ride on a wave! {name}, Lumi and Kalo want to learn.',
  'First, they try it on the sand. Kalo stands up on the board… and falls over. Plop! Kalo isn’t mad. “Hang loose, try again.” That means take it easy!',
  'Now they go in the water. Splash! A wave knocks Kalo off the board. Kalo isn’t mad. “Hang loose, try again.”',
  'Kalo tries to stand up. But that was too fast! Splash! Kalo falls in. “Hang loose, try again.”',
  'A big sea turtle swims by! We don’t touch sea turtles. We give them lots of room. So Kalo waves from far away.',
  'Now the wind blows. It pushes the big leaves on Kalo’s head, and Kalo spins around and around! “Hang loose, try again.”',
  '{name} watches Auntie Makana surf. She never looks down at her feet. She looks at the beach. She looks where she wants to go! But Kalo always looks down.',
  'Here comes a little wave! Kalo stands up slowly. This time, Kalo looks at the beach and not down.',
  'It works! Kalo rides the wave all the way to the sand! {name} rides one too. Hooray!',
  'Auntie Makana gives Kalo a necklace made of flowers. It’s called a lei. Then everyone eats cold, sweet shaved ice.',
  'Splash! Now Lumi falls off the board. And what does Kalo say? “Hang loose, try again.” Aloha! That means hello, goodbye and love.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Waikīkī Beach in Hawaii, a pineapple named Kalo naps on a striped towel. A little crab moves into Kalo’s leafy crown. Kalo doesn’t notice.',
  'Auntie Makana, the surf teacher, wears a flower lei. “People in Hawaii were surfing these waves long, long ago,” she says. {name} and Lumi join the lesson.',
  'First, practice on the sand. Paddle, paddle, pop up! Kalo pops up… and dozes off, and tips over. Plop. Did Kalo fuss? Nope. “Hang loose, try again.”',
  'Now into the warm water. Paddle, paddle. A wave splashes Kalo right off the board. Did Kalo grumble? Not one bit. “Hang loose, try again.”',
  'Kalo stands up way too fast. WIPEOUT! Lumi does too. Splash! Did Kalo sulk? Not even a little. “Hang loose, try again.”',
  'A big sea turtle swims by. Kalo wants to say hello up close. “Give the turtle lots of room,” says Auntie Makana. “We never touch.” So Kalo waves from far away.',
  'Then the wind catches Kalo’s leafy crown like a sail and spins Kalo round and round! The crab holds on tight. “Hang loose, try again.”',
  '{name} watches Auntie Makana surf. Kalo always looks down at the board. But Auntie Makana always looks at the beach, right where she wants to go.',
  'A small wave rolls in. Kalo paddles, pops up slowly, knees bent and loose, eyes on the beach. Loose is easy for Kalo. Kalo is the loosest pineapple in Hawaii.',
  'And Kalo rides the wave all the way to the sand! {name} rides the next one, wobbly but happy. Hooray! The crab waves a claw.',
  'Auntie Makana puts a lei on Kalo’s crown. {name} and Lumi get rainbow shave ice. Everyone makes the hang-loose sign, thumb and pinky out.',
  'Then Lumi wipes out, splash, and comes up with seaweed on both ears. Kalo just smiles. “Hang loose, try again.” Aloha, Kalo. Aloha means hello, goodbye and love.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Waikīkī Beach in Hawaii, with a big green mountain behind, a pineapple named Kalo naps on a striped towel. A little crab moves into Kalo’s leafy crown, unpacks and settles in. Kalo doesn’t notice.',
  'Auntie Makana, the surf teacher, wears a lei of yellow flowers. “Hawaiians were surfing these waves long, long ago, even kings and queens,” she says. {name} and Lumi grab boards and join the lesson.',
  'First, practice on the sand. Paddle, paddle, pop up! Kalo pops up… gets a little too relaxed, dozes off standing, and tips over. Plop. Did Kalo fuss? Nope. Kalo just sang, “Hang loose, try again.”',
  'Now into the warm blue water. Paddle, paddle, paddle. A wave splashes Kalo right off the board and into the foam. Did Kalo grumble? Not one bit. “Hang loose, try again.”',
  'This time Kalo stands up way too fast. WIPEOUT! Lumi stands up too fast too. Splash! Splash! Did Kalo sulk? Not even a little. Kalo floated on the water and sang, “Hang loose, try again.”',
  'A big green sea turtle swims slowly by. Kalo wants to say hello up close. “Give the honu lots of room,” says Auntie Makana. “We watch, but we never touch.” So Kalo waves from far away, calm and happy.',
  'Then the wind catches Kalo’s leafy crown like a sail and spins Kalo round and round in circles! The little crab holds on very tight. Did Kalo panic? Nope. “Hang loose, try again.”',
  '{name} watches Auntie Makana ride a wave and notices something small. Kalo always looks down at the board. But Auntie Makana always looks at the beach, right where she wants to go.',
  'A small wave rolls in. Kalo paddles, pops up slowly, knees bent and loose, eyes on the beach. Being loose is easy for Kalo. Kalo is the most relaxed pineapple in all of Hawaii.',
  'And Kalo rides the wave all the way to the sand! Swoosh, slide, stop. {name} rides the next one in, wobbly but grinning. Hooray! From the leafy crown, the crab waves one tiny claw.',
  'Auntie Makana puts her lei on Kalo’s crown. {name} and Lumi get shave ice in rainbow colors, cold and sweet. Everyone makes the hang-loose sign, thumb and pinky out, the Hawaiian way.',
  'Then Lumi tries again and wipes out, splash, and comes up with seaweed on both ears. Kalo just smiles. “Hang loose, try again.” Aloha, Kalo. In Hawaii, aloha means hello, goodbye and love.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Waikīkī Beach in Hawaii, with a big green mountain called Diamond Head behind, a pineapple named Kalo naps on a striped towel. A little crab moves into Kalo’s leafy crown, unpacks and settles in. Kalo doesn’t notice.',
  'Auntie Makana, the surf teacher, wears a lei of yellow flowers. “Hawaiians were surfing these waves long, long ago, even kings and queens,” she says. “It’s our gift to the world.” {name} and Lumi grab boards and join the lesson.',
  'First, practice on the sand. Paddle, paddle, pop up! Kalo pops up… gets a little too relaxed, dozes off standing, and tips over. Plop. Did Kalo fuss? Nope. Kalo just sang, “Hang loose, try again.”',
  'Now into the warm blue water. Paddle, paddle, paddle. A wave splashes Kalo right off the board and into the bubbly white foam. Did Kalo grumble? Not one bit. Kalo just sang, “Hang loose, try again.”',
  'This time Kalo stands up way too fast. WIPEOUT! Lumi stands up too fast too. Splash! Splash! Did Kalo sulk? Not even a little. Kalo floated on the water like a happy cork and sang, “Hang loose, try again.”',
  'A big green sea turtle swims slowly by, flapping like it’s flying. Kalo wants to say hello up close. “Give the honu lots of room,” says Auntie Makana. “We watch, but we never touch.” So Kalo waves from far away.',
  'Then the wind catches Kalo’s leafy crown like a sail and spins Kalo round and round in circles! The little crab holds on very tight, eyes spinning too. Did Kalo panic? Nope. “Hang loose, try again.”',
  '{name} watches Auntie Makana ride a wave and notices something small. Kalo always looks down at the board, at Kalo’s own feet. But Auntie Makana always looks at the beach, right where she wants to go.',
  'A small wave rolls in. Kalo paddles, pops up slowly, knees bent and loose, eyes on the beach. Being loose is easy for Kalo. Kalo is the most relaxed pineapple in all of Hawaii, possibly the world.',
  'And Kalo rides the wave all the way to the sand! Swoosh, slide, stop. {name} rides the next one in, wobbly but grinning from ear to ear. Hooray! From the leafy crown, the crab waves one tiny claw.',
  'Auntie Makana puts her lei on Kalo’s crown. {name} and Lumi get shave ice in rainbow colors, cold and sweet and drippy. Everyone makes the hang-loose sign, thumb and pinky out, the Hawaiian way.',
  'Then Lumi tries again and wipes out, splash, and comes up with seaweed on both ears. Kalo just smiles a sleepy smile. “Hang loose, try again.” Aloha, Kalo. In Hawaii, aloha means hello, goodbye and love, all at once.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'On Waikīkī Beach in Hawaii, with a big green mountain called Diamond Head behind, a pineapple named Kalo naps on a striped towel. A little crab moves into Kalo’s leafy crown, unpacks its things and settles in. Kalo doesn’t notice. Kalo rarely notices anything before lunch.',
  'Auntie Makana, the surf teacher, wears a lei of yellow flowers. “Hawaiians were surfing these waves long, long ago, even kings and queens,” she says. “They called it he’e nalu, wave sliding. It’s our gift to the world.” {name} and Lumi grab boards and join the lesson.',
  'First, practice on the sand. Paddle, paddle, pop up! Kalo pops up… gets a little too relaxed, dozes off standing, and tips slowly over. Plop. Did Kalo fuss? Nope. Kalo just lay there in the sand and sang, “Hang loose, try again.”',
  'Now into the warm blue water. Paddle, paddle, paddle. A wave rolls in and splashes Kalo right off the board and into the bubbly white foam. Did Kalo grumble? Not one bit. Kalo just bobbed back up and sang, “Hang loose, try again.”',
  'This time Kalo stands up way too fast. WIPEOUT! Lumi stands up too fast too, because Lumi always wants to go first. Splash! Splash! Did Kalo sulk? Not even a little. Kalo floated on the water like a happy cork and sang, “Hang loose, try again.”',
  'A big green sea turtle swims slowly by, flapping its flippers like it’s flying. Kalo wants to say hello up close. “Give the honu lots of room,” says Auntie Makana. “They’re protected here. We watch, but we never touch.” So Kalo waves from far away.',
  'Then the wind catches Kalo’s leafy crown like a sail and spins Kalo round and round in circles, like a top! The little crab holds on very tight, its eyes spinning too. Did Kalo panic? Nope. “Hang loose, try again.”',
  '{name} watches Auntie Makana ride a wave and notices something small but important. Kalo always looks down at the board, at Kalo’s own feet. But Auntie Makana always looks at the beach, right where she wants to go. Surfers go where they look.',
  'A small wave rolls in. Kalo paddles, pops up slowly, knees bent and loose, eyes on the beach. Being loose is easy for Kalo. Kalo is the most relaxed pineapple in all of Hawaii, possibly the world. All that napping was practice.',
  'And Kalo rides the wave all the way to the sand! Swoosh, slide, stop. {name} rides the next one in, wobbly but grinning from ear to ear. Hooray! From the leafy crown, the crab waves one tiny claw, as if it did all the work.',
  'Auntie Makana takes off her lei and puts it on Kalo’s crown. {name} and Lumi get shave ice in rainbow colors, cold and sweet and drippy. Everyone makes the hang-loose sign, thumb and pinky out, the way people say “easy does it” in Hawaii.',
  'Then Lumi tries again and wipes out, splash, and comes up with seaweed on both ears. Kalo just smiles a sleepy smile. “Hang loose, try again.” Aloha, Kalo. In Hawaii, aloha means hello, goodbye and love, all wrapped up in one word.',
];

export default {
  id: 'pineapple-who-learned-to-surf',
  title: 'The Pineapple Who Learned to Surf',
  mood: 'daytime',
  genre: 'cultures',
  voice: 'cool-and-calm',
  touches: ['silly-food', 'feelings-strategy'],
  blurb:
    'On a beach in Hawaii, Kalo the very relaxed pineapple keeps wiping out, but never stops smiling. {name} and Lumi learn to surf alongside, and {name} spots the one small trick that helps Kalo ride all the way in.',
  lesson: 'Stay calm, keep trying, and look where you want to go.',
  artStyle:
    'Sunny, laid-back screen-print-style picture-book art with flat shapes, soft grain and a slightly faded summer palette, like a vintage surf poster. Waikīkī Beach with turquoise water, curling white waves, palm trees, a big green mountain on the horizon, striped towels and longboards standing in the sand. Kalo is a plump golden pineapple with a spiky green crown, half-closed sleepy eyes and a big easy grin; a tiny red crab lives in the crown all day. Auntie Makana is strong and smiling with long dark hair, a yellow flower lei and a blue rash shirt. A green sea turtle glides by at a respectful distance. Lumi is a small orange fox with a white-tipped tail who keeps getting seaweed on both ears. Palette: turquoise, sand, pineapple gold and hibiscus pink. Relaxed, sunny and funny.',
  scenes: [
    'Kalo napping on a striped towel; a tiny crab moving into the leafy crown.',
    'Auntie Makana in a flower lei with surfboards; the child and Lumi joining in.',
    'Practice on the sand: Kalo dozing off mid-pop-up and toppling over.',
    'A wave splashing Kalo off the board into the foam.',
    'Kalo and Lumi wiping out together in a big splash.',
    'A green sea turtle gliding past; Kalo waving from far away.',
    'The wind spinning Kalo by the crown like a top; the crab hanging on.',
    'The child watching Auntie Makana surf, looking at the beach.',
    'Kalo popping up slowly on a small wave, eyes on the shore.',
    'Kalo riding all the way to the sand; the crab waving a claw.',
    'Kalo wearing a lei; the child and Lumi with rainbow shave ice, making the hang-loose sign.',
    'Lumi with seaweed on both ears; Kalo smiling a sleepy smile at sunset.',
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
      ask: 'Which surfboard should {name} ride: the one with stripes or the one with flowers?',
      options: [
        {
          icon: '🏄',
          label: 'Stripes',
          line: '{name} paddles out on the striped board.',
        },
        {
          icon: '🌺',
          label: 'Flowers',
          line: '{name} paddles out on the flowery board.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} tell Kalo to look at while riding the wave?',
      options: [
        {
          icon: '🌴',
          label: 'The palm trees',
          line: '“Look at the palm trees,” says {name}.',
        },
        {
          icon: '⛰️',
          label: 'The green mountain',
          line: '“Look at the green mountain,” says {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
