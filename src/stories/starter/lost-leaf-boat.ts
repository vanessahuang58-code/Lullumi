import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Dot naps. Zzz.',
  'Away floats the leaf!',
  '{name} and Lumi follow.',
  'Gold grass. Blue sky.',
  'Splish! Still asleep.',
  'Red trees, gold trees.',
  'Round and round.',
  'A big, still pond.',
  'Hello, duck!',
  'Up the grass bridge.',
  'Home on a finger.',
  'Fly, Dot. Home!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Dot is a tiny ladybug. She loves to nap. Today she is asleep on a big red leaf.',
  'Oh! The leaf falls into the water. It floats away like a little boat, with Dot on it! And she’s still asleep!',
  '{name} and Lumi walk next to the water, so they can watch Dot. Don’t worry, Dot.',
  'The water takes Dot past the green grass. The sun is warm.',
  'Then there’s a tiny waterfall. Splish! The leaf goes down it. And Dot? She’s still asleep!',
  'Now the leaf floats into the woods. The trees are turning red and gold.',
  'Look, {name}. When you started to walk, it was summer. Now it’s fall!',
  'The water takes the leaf out into a big, quiet pond. It’s too far to reach! But a brown duck swims in the pond. And a tall bird called a heron stands there on one leg. He looks very serious.',
  'The kind brown duck swims over. She pushes the leaf with her nose, all the way back to the grass.',
  'A little mouse holds out a long piece of grass, like a bridge. Dot wakes up. She yawns and walks across it.',
  'She walks onto {name}’s finger. They all go home, slowly.',
  'At home, Dot opens her wings and flies away. Goodbye, Dot! She’s going to take a nap.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At the bottom of your garden, {name}, lives Dot the ladybug. She can nap anywhere. Today she naps on a big maple leaf.',
  'Oh! The leaf slips into the brook. Away it floats, a little red boat with a little red ladybug, fast asleep.',
  'So you follow along the bank, {name}, with Lumi trotting beside you. Lumi sniffs every flower. You keep your eyes on Dot.',
  'The brook carries her past summer grass, gold and warm and buzzing. Dot snores a tiny snore, like a seed in a pod.',
  'Here is a little waterfall, only as tall as you. Splish! Down goes the leaf. And Dot? Still asleep. Of course.',
  'Now the brook runs into the woods. Look up, {name}. The maples are turning: red, orange, gold, like a sky on fire.',
  'Summer is behind you. Fall is all around. And the leaf boat turns slowly, round and round, as if it wants to see it all.',
  'At last, the brook opens into a wide, still pond. The leaf drifts into the middle, very small on all that water. A brown duck paddles by. A serious heron stands on one leg.',
  'The brown duck paddles over. Gently, gently, she nudges the leaf with her bill, all the way to the grassy shore.',
  'A field mouse holds out a long blade of grass, like a bridge. Dot wakes, yawns and climbs up. Then she walks onto your finger.',
  'Home you go, slowly, Dot riding on your finger in the sun. Her wings were wet from the brook. Now they are warm and dry.',
  'At your rosebush, Dot climbs to the very tip of your finger, opens her wings, and flies home. And then? She takes a nap.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At the bottom of your garden, {name}, where the roses grow, lives a ladybug called Dot. Dot can nap anywhere: on a petal, on a thorn, once on a bumblebee. Today she naps on a big maple leaf.',
  'Oh! The leaf slips off the bank and into the brook. Away it floats, a little red boat carrying a little red ladybug, fast asleep and not worried one bit.',
  'So you follow along the bank, {name}, with Lumi trotting beside you. Lumi stops to sniff every flower and every stone. You keep your eyes on Dot.',
  'The brook carries her past the meadow, where summer is still humming: tall gold grass, buzzing bees, a warm smell like hay. Dot snores a tiny snore, like a seed rattling in a pod.',
  'Here is a little waterfall, no taller than you. The leaf tips over the edge… splish! It bobs back up. And Dot? Still asleep. Of course she is.',
  'Now the brook runs into the woods, and look up, {name}. The maple trees are turning: red and orange and gold, as if someone painted the whole wood while you weren’t looking.',
  'Summer is behind you now, and fall is all around. The leaf boat spins slowly, round and round, as if it wants to see every color before it goes.',
  'At last the brook spills out into a wide, still pond. The leaf drifts to the very middle, tiny on all that water. A heron stands on one leg, waiting for a bus that never comes.',
  'A brown duck paddles over. Gently, gently, she nudges the leaf with her bill, the way you might push a toy boat, all the way to the grassy shore.',
  'A field mouse holds out a long blade of grass, like a bridge. Dot wakes, yawns, and climbs it, step by tiny step. Then she walks right onto your finger.',
  'Home you go, slowly, back through the gold and red, with Dot riding on your finger in the sun. Her wings were wet from the brook. Ladybugs can’t fly with wet wings. But now they are warm and dry.',
  'At your rosebush, Dot climbs to the very tip of your finger, the highest place, the way ladybugs do. She opens her wings, and flies home. And then? You guessed it. A nap.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At the bottom of your garden, {name}, where the roses grow, lives a ladybug called Dot. Dot can nap anywhere: on a petal, on a thorn, once on a bumblebee who didn’t notice. Today she naps on a big maple leaf by the brook.',
  'Oh! The leaf slips off the bank and into the water. Away it floats, a little red boat carrying a little red ladybug, fast asleep and not worried one bit. Somebody has to worry, so you do.',
  'So you follow along the bank, {name}, with Lumi trotting beside you. Lumi stops to sniff every flower, every stone, every interesting smell. You keep your eyes on that little red dot.',
  'The brook carries her past the meadow, where summer is still humming: tall gold grass, buzzing bees, a warm smell like hay and honey. Dot snores a tiny snore, like a seed rattling in a pod.',
  'Here is a little waterfall, no taller than you. The leaf tips over the edge, and you hold your breath… splish! It bobs back up, spinning. And Dot? Still asleep. Of course she is.',
  'Now the brook runs into the woods, and look up, {name}. The maple trees are turning: red and orange and gold, as if someone painted the whole wood in the night while you weren’t looking.',
  'Summer is behind you now, and fall is all around. Leaves come drifting down to join Dot’s boat. It spins slowly, round and round, as if it wants to see every color before it goes.',
  'At last the brook spills out into a wide, still pond. The leaf drifts to the very middle, tiny on all that water. On the far side, a heron stands on one leg, as if waiting for a bus that never comes.',
  'A brown duck paddles over, smooth as a cloud. Gently, gently, she nudges the leaf with her flat bill, the way you might push a toy boat in the bath, all the way to the grassy shore.',
  'A field mouse holds out a long blade of grass, like a bridge. Dot wakes at last, stretches six legs, yawns, and climbs it, step by tiny step. Then she walks right onto your finger. Hello, Dot.',
  'Home you go, slowly, back through the gold and the red, with Dot riding on your finger in the sun. Her wings were wet from the brook, and ladybugs can’t fly with wet wings. But your walk was slow, and now they are warm and dry.',
  'At your rosebush, Dot climbs to the very tip of your finger, the highest place, the way ladybugs always do. She opens her spotted wings and flies home to her rose. And then? You guessed it. A nap.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'At the bottom of your garden, {name}, where the roses grow, lives a ladybug called Dot. Dot can nap anywhere: on a petal, on a thorn, once on the back of a bumblebee who never noticed. Today she has chosen a big maple leaf on the edge of the brook. Perfect.',
  'Oh! The leaf slips off the bank and into the water. Away it floats, a little red boat carrying a little red ladybug, fast asleep and not worried one bit. Somebody has to worry, so you do, just a little, and you hurry after her.',
  'So you follow along the bank, {name}, with Lumi trotting beside you. Lumi stops to sniff every flower, every stone, every wonderfully interesting smell, and then has to run to catch up. You keep your eyes on that little red dot.',
  'The brook carries her past the meadow, where summer is still humming: tall gold grass, fat buzzing bees, a warm smell like hay and honey. Dot snores a tiny snore, like a seed rattling in a pod. You never knew ladybugs could snore.',
  'Here is a little waterfall, no taller than you. The leaf slides to the edge, and you hold your breath, and Lumi holds Lumi’s breath too… splish! The leaf bobs back up, spinning. And Dot? Still asleep. Of course she is.',
  'Now the brook runs into the woods, and look up, {name}, look up. The maple trees are turning: red and orange and gold and a pink you have no name for, as if someone painted the whole wood in the night while you weren’t looking.',
  'Summer is behind you now, and fall is all around, crunching under your feet. Leaves come drifting down to keep Dot company. Her boat spins slowly, round and round, as if it wants to see every single color before it goes.',
  'At last the brook spills out into a wide, still pond, and the leaf drifts to the very middle, tiny on all that silver water. On the far side, a heron stands on one leg, very serious, as if waiting for a bus that never comes.',
  'A brown duck paddles over, smooth as a cloud. Gently, gently, she nudges the leaf with her flat bill, the way you might push a toy boat across the bath, all the way to the grassy shore. She doesn’t want a thank-you. She gives a small quack anyway.',
  'A field mouse holds out a long blade of grass, like a bridge. Dot wakes at last, stretches all six legs, yawns the smallest yawn in the world, and climbs it, step by tiny step. Then she walks right onto your finger. Hello, Dot. Hello.',
  'Home you go, slowly, back through the gold and the red and the humming meadow, with Dot riding on your finger in the sun. Her wings were wet from the brook, and ladybugs can’t fly with wet wings. But your walk was slow and kind, and now they are warm and dry.',
  'At your rosebush, Dot climbs to the very tip of your finger, the highest place, the way ladybugs always do before they fly. She opens her spotted wings, and up she goes, home to her rose. And then? You guessed it. A nap. A long, warm, rosy one.',
];

export default {
  id: 'lost-leaf-boat',
  title: 'The Lost Leaf Boat',
  mood: 'daytime',
  genre: 'adventure',
  voice: 'tender-lyrical',
  touches: ['slow-down'],
  blurb:
    'Dot the ladybug can nap anywhere, and today she naps right off the bank on a maple-leaf boat. {name} and Lumi follow her down the brook, from humming summer meadow into a wood turning red and gold.',
  lesson: 'Going slowly and gently gives the world time to show you its wonders, and to help.',
  artStyle:
    'Luminous loose watercolor with soft ink lines and lots of white paper, tender and wonder-filled: a cottage garden rosebush, a clear brook with round pebbles, a gold summer meadow full of bees, a tiny gentle waterfall, a maple wood glowing red, orange and gold, and a wide silver pond. Dot is a tiny round red ladybug with seven black spots and sleepy half-closed eyes, curled on a big five-pointed maple leaf; Lumi is a small orange fox with a white-tipped tail, nose always in a flower. A kind brown duck, a field mouse with a long blade of grass, and a very serious heron standing on one leg. The colors shift page by page from green-gold summer to red-gold fall. Calm and warm.',
  scenes: [
    'Dot the ladybug asleep on a big maple leaf beside a rosebush and brook.',
    'The leaf slipping into the brook, carrying sleeping Dot away.',
    '{name} following along the bank; Lumi sniffing a flower.',
    'The leaf boat drifting past a golden summer meadow full of bees.',
    'The leaf tipping over a tiny waterfall; Dot still asleep.',
    'The brook entering a wood of red, orange and gold maples.',
    'Falling leaves swirling around the spinning leaf boat.',
    'A tiny leaf on a wide silver pond; a heron on one leg far away.',
    'A brown duck gently nudging the leaf to shore with her bill.',
    'A field mouse holding out a grass-blade bridge to {name}’s finger.',
    '{name} walking home through the gold wood with Dot on a fingertip.',
    'Dot flying from {name}’s fingertip to her rosebush.',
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
      ask: 'What should {name} call out to Dot: “Hold on!” or “We’re coming!”?',
      options: [
        {
          icon: '🤲',
          label: 'Hold on, Dot!',
          line: '“Hold on, Dot!” calls {name}. Dot snores.',
        },
        {
          icon: '🏃',
          label: 'We’re coming!',
          line: '“We’re coming, Dot!” calls {name}. Dot snores.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Who should {name} ask for help: the serious heron, or the brown duck?',
      options: [
        {
          icon: '🦩',
          label: 'The heron',
          line: '{name} asks the heron. The heron just stands there. So {name} asks the duck.',
        },
        {
          icon: '🦆',
          label: 'The brown duck',
          line: '{name} asks the brown duck. “Of course,” she quacks.',
        },
      ],
    },
  ],
} satisfies StarterStory;
