import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Princess Poppy bakes!',
  'One pinch? A big spoon!',
  'A big muffin! Poke! Pfft!',
  'The cake grows!',
  'Out the window! Meow!',
  'It floats! Up, up!',
  '“Come back, cake!”',
  '“Poke it!” says {name}.',
  'Pfft! Pfft! Pfft!',
  'Down it comes. Flump!',
  'Cake for everyone!',
  'One pinch only!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Princess Poppy loves to bake! She has a bakery in her castle. {name} and Dream help her.',
  'Tomorrow is the Queen’s birthday, so they mix up some cake batter. Poppy has a jar of magic Star Yeast. It makes cakes puff up. The jar says to use just ONE PINCH. But Poppy puts in a big spoonful!',
  'While the big cake bakes, Poppy bakes a little muffin too. It puffs up as big as a pumpkin! {name} pokes it with a straw. Pfft! The air comes out, and it gets small again.',
  'Then the oven door pops open. The cake is growing and growing! It fills the whole kitchen!',
  'It grows out of the window. It grows taller than the castle! The Queen’s cat is sitting on top of it. “Meow!”',
  'The cake is so full of air that it floats! Up it goes into the sky, like a big pink cloud!',
  'It floats away over the sea. “Come back, cake!” says Poppy. “The party is tomorrow!”',
  '{name} thinks of the muffin. “The cake is full of air! Let’s let the air out!”',
  'So {name} and Dream run up to the top of the castle. They poke the cake with straws. Pfft! Pfft! Pfft!',
  'The air comes out, and the cake comes down slowly. Flump! It lands in the garden.',
  'At the party, there is enough cake for the whole kingdom! The Queen laughs. “Best birthday ever!”',
  'Now there’s a big sign in the bakery. It says: STAR YEAST. JUST ONE PINCH. REALLY!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Princess Poppy loves baking much more than ball gowns. Her bakery is in the castle kitchen, and {name} and Dream the bunny are her helpers, in frilly aprons.',
  'Tomorrow is the Queen’s birthday, and Poppy wants to bake the fluffiest cake ever. The jar of Star Yeast says ONE PINCH ONLY. “More is better!” says Poppy, and adds a big spoonful.',
  'While the big cake bakes, Poppy makes a little test muffin. It puffs up as big as a pumpkin! {name} pokes it with a straw. Pfffft! It shrinks back down. Everyone giggles.',
  'Then the oven door bursts open with a POP! The cake is rising. It fills the oven. Then it fills the kitchen. Everyone squeezes into the corner.',
  'The cake squeezes out of the window and grows up past the castle towers. And the royal cat is riding on top of it! “Meow!”',
  'The cake is so light and fluffy that it lifts right off the ground and floats up into the sky, like a big pink cloud with sprinkles!',
  'It drifts over the castle wall toward the sea. “Come back, cake!” cries Poppy. “The Queen’s party is tomorrow!”',
  '{name} remembers the muffin. “The cake is full of Star Yeast bubbles! We just need to let the air out, like the muffin!”',
  '{name} and Dream run up the tallest tower with a bundle of straws and poke tiny holes in the floating cake. Pfffft! Pfffft! Pfffft!',
  'The cake sinks slowly, gently down, down, down, and lands in the middle of the royal garden. Flump!',
  'At the Queen’s birthday party, there is enough cake for every single person in the kingdom! The Queen laughs and laughs. “Best birthday ever!”',
  'Now Poppy’s bakery has a new sign: STAR YEAST. ONE PINCH ONLY. REALLY! And Poppy follows the recipe. Well, mostly.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Princess Poppy loves baking much more than ball gowns or crowns. Her bakery is in the castle kitchen, full of rolling pins and sprinkles, and {name} and Dream the bunny are her helpers, in matching frilly aprons.',
  'Tomorrow is the Queen’s birthday, and Poppy wants to bake the fluffiest strawberry cake in history. The little jar of magic Star Yeast says ONE PINCH ONLY. “If one pinch is good, more is better!” says Poppy, and she adds a great big spoonful.',
  'While the big cake bakes, Poppy makes a little test muffin from the same batter. It puffs up, and up, until it’s as big as a pumpkin! {name} pokes it with a straw. Pfffft! It shrinks right back down. Everyone giggles.',
  'Then the oven door bursts open with a loud POP! The cake is rising. It fills the oven. Then it fills the kitchen, pushing the chairs and the pots into the corners. Everyone squeezes against the wall.',
  'The cake squeezes out of the kitchen window and grows up, up, past the castle towers. The guards stare with their mouths open. And the royal cat is riding on top of it, like a queen! “Meow!”',
  'Then the cake, so light and so fluffy, lifts right off the ground and floats up into the sky, like a big pink cloud with sprinkles on top!',
  'It drifts slowly over the castle wall, toward the sea. “Come back, cake!” cries Poppy, waving her spatula. “The Queen’s party is tomorrow!”',
  '{name} thinks hard and remembers the test muffin. “The cake is full of Star Yeast bubbles! That’s why it floats! We just need to let some air out, like the muffin!”',
  '{name} and Dream run up the stairs of the tallest tower with a bundle of straws and lean out the window to poke tiny holes in the floating cake. Pfffft! Pfffft! Pfffft!',
  'Slowly, gently, the cake sinks down, down, down, like a feather, and lands right in the middle of the royal garden. Flump! Not a single crumb falls off.',
  'At the Queen’s birthday party, there is enough cake for every single person in the kingdom, and for all their pets too! The Queen laughs until she cries. “Best birthday ever!”',
  'Now Poppy’s bakery has a big new sign on the wall: STAR YEAST. ONE PINCH ONLY. REALLY! And Poppy follows the recipe very carefully. Well, mostly.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Princess Poppy loves baking much more than ball gowns or crowns. Her bakery is in the castle kitchen, full of rolling pins and jars of sprinkles, and {name} and Dream the bunny are her helpers, in matching frilly aprons.',
  'Tomorrow is the Queen’s birthday, and Poppy wants to bake the fluffiest strawberry cake in history. The little jar of magic Star Yeast says ONE PINCH ONLY. “If one pinch is good, more must be better!” says Poppy, and she adds a great big spoonful.',
  'While the big cake bakes, Poppy makes a little test muffin from the same batter. It puffs up, and up, and up, until it’s as big as a pumpkin! {name} pokes it with a straw. Pfffft! It shrinks right back down. Everyone giggles.',
  'Then the oven door bursts open with a loud POP! The cake is rising. It fills the oven. Then it fills the whole kitchen, pushing the chairs and the pots into the corners. Everyone squeezes flat against the wall.',
  'The cake squeezes out of the kitchen window and grows up, up, past the castle towers. The guards stare with their mouths wide open. And the royal cat is riding on top of it, like a queen on a throne! “Meow!”',
  'Then the cake, so light and so very fluffy, lifts right off the ground and floats up into the sky, like a big pink cloud with sprinkles on top!',
  'It drifts slowly over the castle wall, toward the sparkling sea. “Come back, cake!” cries Poppy, waving her spatula in the air. “The Queen’s party is tomorrow!”',
  '{name} thinks hard and remembers the test muffin. “The cake is full of Star Yeast bubbles! That’s why it floats! We just need to let some of the air out, just like the muffin!”',
  '{name} and Dream run up the winding stairs of the tallest tower with a bundle of straws and lean out the window to poke tiny holes in the floating cake. Pfffft! Pfffft! Pfffft!',
  'Slowly, gently, the cake sinks down, down, down, like a falling feather, and lands right in the middle of the royal garden. Flump! Not a single crumb falls off.',
  'At the Queen’s birthday party, there is enough cake for every single person in the kingdom, and for all their pets too! The Queen laughs until she cries. “This is the best birthday ever!”',
  'Now Poppy’s bakery has a big new sign on the wall: STAR YEAST. ONE PINCH ONLY. REALLY! And Poppy follows every recipe very, very carefully. Well, mostly.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Princess Poppy loves baking much more than ball gowns or crowns. Her bakery is in the castle kitchen, full of rolling pins, wooden spoons and jars of rainbow sprinkles, and {name} and Dream the bunny are her helpers, in matching frilly aprons.',
  'Tomorrow is the Queen’s birthday, and Poppy wants to bake the fluffiest strawberry cake in the history of the kingdom. The little jar of magic Star Yeast says ONE PINCH ONLY. “If one pinch is good, more must be better!” says Poppy, and she adds a great big spoonful.',
  'While the big cake bakes, Poppy makes a little test muffin from the same batter. It puffs up, and up, and up, until it’s as big as a pumpkin! {name} pokes it with a straw. Pfffft! It shrinks right back down to muffin size. Everyone giggles.',
  'Then the oven door bursts open with a loud POP! The cake is rising. It fills the oven. Then it fills the whole kitchen, pushing the chairs and the pots and the flour sacks into the corners. Everyone squeezes flat against the wall.',
  'The cake squeezes out of the kitchen window and grows up, up, past the castle towers. The guards stare with their mouths wide open. And the royal cat is riding on top of it, like a queen on a pink throne! “Meow!”',
  'Then the cake, so light and so very fluffy, lifts right off the ground and floats up into the sky, like a big pink cloud with sprinkles on top, casting a shadow over the whole castle.',
  'It drifts slowly over the castle wall, toward the sparkling sea. “Come back, cake!” cries Poppy, waving her spatula in the air. “Please! The Queen’s party is tomorrow!”',
  '{name} thinks hard and remembers the test muffin. “The cake is full of Star Yeast bubbles! That’s why it floats, like a balloon! We just need to let some of the air out, just like the muffin!”',
  '{name} and Dream run up the winding stairs of the tallest tower with a bundle of straws and lean out the window to poke tiny holes in the floating cake as it passes. Pfffft! Pfffft! Pfffft!',
  'Slowly, gently, the cake sinks down, down, down, like a falling feather, and lands right in the middle of the royal garden, between the fountain and the roses. Flump! Not a single crumb falls off.',
  'At the Queen’s birthday party, there is enough cake for every single person in the kingdom, and for all their pets too, with seconds! The Queen laughs until she cries. “This is the best birthday ever!”',
  'Now Poppy’s bakery has a big new sign on the wall: STAR YEAST. ONE PINCH ONLY. REALLY! And Poppy follows every recipe very, very carefully. Well, mostly. Sometimes.',
];

export default {
  id: 'princess-poppys-bakery',
  title: 'Princess Poppy’s Bakery',
  mood: 'daytime',
  genre: 'sparkle',
  blurb:
    'Princess Poppy wants to bake the fluffiest birthday cake ever, so she adds a whole spoonful of magic Star Yeast instead of a pinch. The cake grows… and grows… and floats away!',
  lesson:
    'Follow the recipe (and the instructions!), and when something goes wrong, stay calm and think about what you noticed.',
  artStyle:
    'Dreamy, sparkly picture-book art in glowing watercolor and gouache with a soft galaxy shimmer: a pastel fairy-tale castle with a cozy bakery kitchen full of rolling pins and rainbow sprinkles, a princess in a frilly apron and a little crown, a tiny jar of glittering Star Yeast, a giant fluffy pink strawberry cake growing out of a window and floating over the towers like a cloud, a royal cat riding on top, guards staring, a royal garden party, funny and warm, pinks, creams and golds. Dream is a white bunny with a pink nose.',
  scenes: [
    'Princess Poppy, the child and Dream in frilly aprons in the castle bakery.',
    'Poppy adding a big spoonful of glittering Star Yeast; the jar says ONE PINCH ONLY.',
    'A test muffin as big as a pumpkin; the child poking it with a straw; Pfffft!',
    'The oven door bursting open; the cake filling the kitchen.',
    'The cake growing out the window past the towers; the royal cat riding on top.',
    'The giant pink cake floating up into the sky like a cloud.',
    'The cake drifting toward the sea; Poppy waving her spatula.',
    'The child remembering the muffin, finger up.',
    'The child and Dream leaning from the tallest tower poking the cake with straws.',
    'The cake landing gently in the royal garden: Flump!',
    'A huge birthday party; the whole kingdom eating cake; the Queen laughing.',
    'A bakery sign: STAR YEAST. ONE PINCH ONLY. REALLY!',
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
      ask: 'What should {name} sprinkle on top of the batter: rainbow sprinkles, or tiny sugar stars?',
      options: [
        {
          icon: '🌈',
          label: 'Rainbow sprinkles',
          line: '{name} adds a shower of rainbow sprinkles. Into the oven it goes!',
        },
        {
          icon: '⭐',
          label: 'Sugar stars',
          line: '{name} adds a handful of tiny sugar stars. Into the oven it goes!',
        },
      ],
    },
    {
      afterPage: 5,
      ask: 'How should {name} help the royal cat: hold out an apron to catch her, or call her down with a fish cracker?',
      options: [
        {
          icon: '🧺',
          label: 'Apron catch',
          line: '{name} holds out an apron, and the cat hops down. Phew! But the cake keeps going…',
        },
        {
          icon: '🐟',
          label: 'Fish cracker',
          line: '{name} holds up a fish cracker, and the cat hops down. Phew! But the cake keeps going…',
        },
      ],
    },
  ],
} satisfies StarterStory;
