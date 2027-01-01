import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Rain, rain, {name}.',
  'I’m bored!',
  'A gray blob!',
  'Gray toys!',
  'Gray Lumi!',
  'Gray house!',
  'Squish! Big blob!',
  'Ears! A bunny ship?',
  'Pirates! Colors!',
  'Grandpa’s blob!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It is raining. {name}, Lumi and Dream can’t play outside. There is nothing to do.',
  '“I’m bored,” says {name} with a big sigh. “So bored.”',
  'Plop! A big gray blob lands on the sofa. It is the Boredom Blob! It comes when people are bored.',
  'Everything the blob touches turns gray. It touches the toys. Now all the toys are gray!',
  '“I’m so bored,” says Lumi. That makes the blob grow. It touches Lumi, and Lumi’s tail turns gray too!',
  'Every time someone says “bored,” the blob gets bigger. Now the whole house is gray!',
  'Now the blob is as big as the room! Everyone is stuck in the soft, squishy blob.',
  'Dream’s long ears flop over the blob. They look like the sail on a ship! {name} starts to laugh.',
  '“Let’s play pirates!” says {name}. They pretend the blob is a ship. POP! All the colors come back!',
  'No one is bored now. Then Grandpa says, “I’m bored.” Plop! A tiny gray blob lands on his newspaper.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s a rainy Saturday. {name}, Lumi the fox and Dream the bunny look out of the window. Drip, drip, drip.',
  '“I’m bored,” sighs {name}. “There’s nothing to do.” Lumi and Dream sigh too.',
  'PLOP! A big gray blob lands on the sofa. It’s the Boredom Blob! It yawns a huge, gray yawn.',
  'Everything the blob touches turns gray. The toys, the crayons, even the cookies. They taste gray too!',
  '“So, so bored,” says Lumi. The blob gets bigger, and Lumi’s orange tail turns gray!',
  'Every time someone says “bored,” the blob grows. Soon the whole house is gray and droopy.',
  'Now the blob fills the whole room, squishy and gray, like a giant pillow. Nobody can move!',
  'Then Dream’s ears flop over the blob, like a sail. {name} giggles. “Hey! It looks like a ship!”',
  '{name} jumps on top. “Pirates, ahoy!” POP! Colors burst back. The blob becomes a ship, then a dragon, then a fort!',
  'The house is bright again. Then Grandpa yawns, “I’m bored.” Plop! A tiny gray blob lands on his newspaper.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s a rainy Saturday, and the rain won’t stop. {name}, Lumi the fox and Dream the bunny press their noses against the window. Drip, drip, drip. The garden is one big puddle.',
  '“I’m bored,” sighs {name}, flopping on the rug. “There’s nothing to do.” “I’m bored too,” sighs Lumi. “Me three,” sighs Dream.',
  'PLOP! A big gray blob drops from the ceiling and lands on the sofa. It’s the Boredom Blob! It looks around and yawns an enormous, gray, rumbly yawn. “Hello,” it mumbles. “What a dull day.”',
  'Everything the blob touches turns gray. It flops on the toy box, and the toys turn gray. It rolls over the crayons, and they turn gray. It even sits on the cookies, and they taste gray too!',
  '“I’m so, so bored,” moans Lumi. The blob jiggles and grows bigger, and Lumi’s bright orange tail slowly turns gray, from the tip to the bottom!',
  'Every time somebody says the word “bored,” the blob grows. Soon the curtains are gray, the walls are gray, and even the goldfish is a gray fish, blowing gray bubbles.',
  'Now the blob fills the whole living room, squishy and gray and warm, like a giant pillow. Nobody can move! They’re stuck in a big bored squish.',
  'Then Dream wriggles, and her long ears flop over the top of the blob, sticking up like a sail. {name} giggles. “Hey! Look! It looks like a pirate ship!”',
  '{name} climbs on top. “Pirates, ahoy! Hoist the sail!” POP! Colors burst back into the room. The blob turns into a ship, then a dragon, then a cozy blanket fort! Every new idea makes more color!',
  'Soon the whole house is bright and noisy and fun again. Then Grandpa looks up from his chair, yawns and says, “I’m bored.” PLOP! A tiny gray blob lands right on his newspaper.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s a rainy Saturday, and the rain shows no sign of stopping. {name}, Lumi the fox and Dream the bunny press their noses against the window. Drip, drip, drip. The garden has turned into one big brown puddle.',
  '“I’m bored,” sighs {name}, flopping down on the rug like a starfish. “There’s nothing to do.” “I’m bored too,” sighs Lumi. “Me three,” sighs Dream, ears drooping.',
  'PLOP! A big gray blob drops from the ceiling and lands on the sofa with a squelch. It’s the Boredom Blob! It looks around the room and yawns an enormous, gray, rumbly yawn. “Hello,” it mumbles. “What a dull, dull day.”',
  'Everything the blob touches turns gray. It flops onto the toy box, and the toys turn gray. It rolls over the crayons, and they turn gray. It even sits on the plate of cookies, and now they taste gray too!',
  '“I’m so, so bored,” moans Lumi. The blob jiggles happily and grows bigger, and Lumi’s bright orange tail slowly turns gray, starting at the tip and creeping all the way down.',
  'Every time somebody says the word “bored,” the blob grows. Soon the curtains are gray, the walls are gray, and even the goldfish is a gray fish, blowing gray bubbles in a gray bowl.',
  'Now the blob fills the whole living room, squishy and gray and warm, like a giant pillow that nobody asked for. Nobody can move at all! They’re stuck in one big, bored, gray squish.',
  'Then Dream wriggles, and her long ears flop over the top of the blob, sticking up straight like a sail. {name} giggles for the first time all day. “Hey! Look! It looks like a pirate ship!”',
  '{name} climbs on top. “Pirates, ahoy! Hoist the sail!” POP! Colors burst back into the room. The blob turns into a ship, then a dragon, then a cozy blanket fort! Every new idea makes more color appear!',
  'Soon the whole house is bright and noisy and full of fun again, even with the rain outside. Then Grandpa looks up from his armchair, yawns and says, “I’m bored.” PLOP! A tiny gray blob lands right on his newspaper.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s a rainy Saturday, and the rain shows absolutely no sign of stopping. {name}, Lumi the fox and Dream the bunny press their noses against the steamy window. Drip, drip, drip. The garden has turned into one big brown puddle, and even the ducks look fed up.',
  '“I’m bored,” sighs {name}, flopping down on the rug like a starfish. “There’s nothing to do. Nothing at all.” “I’m bored too,” sighs Lumi. “Me three,” sighs Dream, her long ears drooping to the floor.',
  'PLOP! A big gray blob drops from the ceiling and lands on the sofa with a squelch. It’s the Boredom Blob! It looks slowly around the room and yawns an enormous, gray, rumbly yawn. “Hello,” it mumbles. “What a dull, dull, dreary day.”',
  'Everything the blob touches turns gray. It flops onto the toy box, and the toys turn gray. It rolls over the crayons, and every single one turns gray. It even sits on the plate of chocolate cookies, and now they taste gray too, like cardboard!',
  '“I’m so, so, so bored,” moans Lumi. The blob jiggles happily and grows bigger, and Lumi’s bright orange tail slowly turns gray, starting at the very tip and creeping all the way down, like ink soaking into paper.',
  'Every time somebody says the word “bored,” the blob grows a little bit bigger. Soon the curtains are gray, the walls are gray, and even the goldfish is a gray fish, blowing gray bubbles in a gray bowl.',
  'Now the blob fills the whole living room, squishy and gray and warm, like a giant pillow that nobody asked for. Nobody can move at all! They’re stuck in one enormous, bored, gray squish, with only their heads poking out.',
  'Then Dream wriggles, and her long ears flop over the top of the blob, sticking up straight like a sail in the wind. {name} giggles for the very first time all day. “Hey! Look at that! It looks just like a pirate ship!”',
  '{name} scrambles on top. “Pirates, ahoy! Hoist the sail! Land on the starboard bow!” POP! Colors burst back into the room like fireworks. The blob turns into a ship, then a snoring dragon, then a cozy blanket fort! Every new idea makes more color appear!',
  'Soon the whole house is bright and noisy and full of fun again, even with the rain still drumming outside. Then Grandpa looks up from his armchair, yawns a big yawn and says, “I’m bored.” PLOP! A tiny gray blob lands right on top of his newspaper.',
];

export default {
  id: 'boredom-blob',
  title: 'The Boredom Blob',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'On a rainy Saturday, {name} sighs, “I’m bored.” PLOP! A big gray blob lands on the sofa, and everything it touches turns gray, even the cookies!',
  lesson: 'Feeling bored is okay; it’s often the moment right before a great idea.',
  artStyle:
    'Imaginative, funny picture-book art in watercolor and ink where gray and color fight it out: a rainy Saturday living room, a big squishy gray blob with a sleepy face yawning on the sofa, toys, crayons, cookies, curtains and a goldfish drained to gray, a fox’s orange tail slowly turning gray, the blob filling the whole room like a giant pillow with heads poking out, then bursting with color as it becomes a pirate ship with bunny-ear sails, a snoring dragon and a blanket fort, and a tiny gray blob on Grandpa’s newspaper. Grays at first, then joyful bursts of every color. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Playful and clear.',
  scenes: [
    'A rainy window; the child, Lumi the orange fox and Dream the white bunny with noses on the glass.',
    'The child flopped on the rug like a starfish, sighing; friends sighing too.',
    'A big gray blob with a sleepy face landing on the sofa and yawning.',
    'Toys, crayons and cookies turning gray where the blob touches them.',
    'Lumi’s orange tail turning gray from the tip down.',
    'Gray curtains, walls and a gray goldfish blowing gray bubbles.',
    'The blob filling the room like a giant pillow; heads poking out.',
    'Dream’s ears flopping up like a sail; the child giggling.',
    'Color bursting back as the blob becomes a pirate ship, a dragon and a blanket fort.',
    'A bright, happy room; a tiny gray blob landing on Grandpa’s newspaper.',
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
      ask: 'What should {name} say to the Boredom Blob: “Go away!” or “Want to play?”',
      options: [
        {
          icon: '🙅',
          label: 'Go away!',
          line: '“Go away!” says {name}. The blob just yawns and rolls toward the toy box.',
        },
        {
          icon: '🎲',
          label: 'Want to play?',
          line: '“Want to play?” asks {name}. “Too boring,” it mumbles, and rolls toward the toy box.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} try to wiggle while stuck in the blob: toes, or nose?',
      options: [
        {
          icon: '🦶',
          label: 'Wiggle toes',
          line: '{name} wiggles some toes inside the squishy blob. It’s ticklish, but nobody can move!',
        },
        {
          icon: '👃',
          label: 'Wiggle nose',
          line: '{name} twitches like a bunny, nose and all. But nobody can move!',
        },
      ],
    },
  ],
} satisfies StarterStory;
