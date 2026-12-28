import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Moon-buns, {name}!',
  'Grumpy cat. Hmph!',
  'An apron? What do you see?',
  'Twitchy tail! A flour sack?',
  'Twitchy tail! A moon-bun?',
  'Twitchy tail! Flop.',
  'Not twice, cat!',
  'Grrrumble!',
  'Crumbs, {name}!',
  'Sleepy cat. What do you see?',
  'Still tail! Nibble.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s night. {name} helps to make moon-buns at the bakery. Those are buns that glow like the moon!',
  'Marjoram the cat has to keep the mice away from the buns. The mice hide from her. So she wants to trick them.',
  'She hangs on the wall like an apron! Little mice, what do you see?',
  '“We see your tail move!” So she hides in a bag of flour. Little mice, what do you see?',
  '“We see your tail move!” So she curls up like a big bun! Little mice, what do you see?',
  '“We see your tail move!” Marjoram flops down. Hmph! She can’t trick them.',
  '“You did trick us one time,” says Granny Mouse. “But now we always look for your tail!”',
  'GRRRUMBLE! That’s a little mouse’s tummy. “Is that why you want the buns?” asks {name}. “Are you hungry?”',
  '“Yes!” say the mice. So {name} puts some crumbs on a plate for them.',
  'Marjoram is so tired. She curls up where it’s warm. Little mice, what do you see?',
  '“Her tail is still! She’s really asleep!” So they come out and eat their crumbs. Nibble, nibble!',
  'The mice are full, and the buns are safe. Purr, snore, shh. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Every night, {name} helps bake glowing moon-buns at the Moonlight Bakery on Treacle Row.',
  'Marjoram the cat must keep the mice off the buns. She tricked Teacake once, so now the mice hide.',
  'So Marjoram hangs on the coat peg, pretending to be an apron. Granny Crumbsy peeks out. Little mice, what do you see?',
  '“A twitchy ginger tail!” So Marjoram lies in a flour sack like a lumpy bag. Little mice, what do you see?',
  '“A twitchy ginger tail!” So Marjoram curls up on the tray like a big moon-bun. Little mice, what do you see?',
  '“A twitchy ginger tail!” Marjoram flops down. {name} knows why: a cat’s tail twitches before a pounce.',
  '“You tricked us once,” says Granny Crumbsy. “A wise mouse is never tricked twice. We always look for the tail!”',
  'GRRRUMBLE! It’s Teacake’s tummy. {name} asks, “Why do you all want the buns so much?”',
  '“We’re hungry!” say the mice. “I’m sleepy!” says Marjoram. So {name} sets out a little plate of crumbs.',
  'Marjoram curls up by the warm oven. Her eyes close. Her tail lies still. Little mice, what do you see?',
  '“A still ginger tail. She’s really asleep!” The mice tiptoe out and nibble their crumbs. The buns stay safe.',
  'Teacake’s tummy goes quiet. Marjoram purrs in her sleep. {name} sprinkles one last sugar star. Goodnight, bakery.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Every night, the Moonlight Bakery on Treacle Row bakes moon-buns that glow like little lamps. {name} is the night helper. Marjoram Gingersnoot is the grumpy night-watch cat.',
  'She must keep the mice off the buns. Last week she pretended to be a rug and caught little Teacake, then set him out in the garden. Now the mice hide. “Hmph. I want a nap!”',
  'So Marjoram hangs on the coat peg, very still, pretending to be an apron. Granny Crumbsy peeks out through her dewdrop lens. Little mice, little mice, what do you see?',
  '“A twitchy ginger tail!” Nobody comes out. So Marjoram wriggles into a flour sack and lies there like a lumpy bag. Little mice, little mice, what do you see?',
  '“A twitchy ginger tail!” So Marjoram curls up on the baking tray, pretending to be the biggest moon-bun of all. Little mice, little mice, what do you see?',
  '“A twitchy ginger tail!” Marjoram flops down. “My tail tells on me every time!” {name} knows why: a cat’s tail twitches when a cat is planning a pounce.',
  'Granny Crumbsy taps her lens. “You tricked Teacake once. A wise mouse is only tricked once. Be an apron, a sack or the moon itself, and we’ll still look for that tail!”',
  'Then a tiny tummy goes GRRRUMBLE inside the mouse hole. It’s Teacake. {name} looks at the hungry mice and the sleepy cat, and asks, “Why do you want the buns so much?”',
  '“We’re hungry!” squeak the mice. “And I’m sleepy!” moans Marjoram. So {name} has an idea: a little plate of crumbs by the mouse hole, every single night.',
  'Marjoram grumbles yes. She turns around three times in her basket by the warm oven. Her eyes close. Her tail lies still. Little mice, little mice, what do you see?',
  '“A still ginger tail,” whispers Granny Crumbsy. “A still tail is an honest tail.” One by one, the mice tiptoe out and nibble their crumbs. The moon-buns stay round and whole.',
  'Teacake’s tummy stops rumbling. The mice curl up in their hole. Marjoram snores a tiny purring snore. {name} sprinkles the last sugar star. A sleepy bakery. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Every night, while the town sleeps, the Moonlight Bakery on Treacle Row bakes moon-buns that glow like little lamps. {name} is the night helper, and Marjoram Gingersnoot is the grumpy night-watch cat.',
  'Her job is to keep the mice off the buns. Last week she pretended to be a rug, caught little Teacake and set him out in the garden in a basket. Now the mice stay hidden. “Hmph,” sighs Marjoram. “I need a nap.”',
  'So she hooks her claws on the coat peg and hangs there, very still, pretending to be an apron. Old Granny Crumbsy peeks out through her dewdrop lens. Little mice, little mice, what do you see?',
  '“A twitchy ginger tail!” Nobody comes out. So Marjoram wriggles into an empty flour sack and lies there like a lumpy, floury bag. Little mice, little mice, what do you see?',
  '“A twitchy ginger tail!” Not one whisker moves. So Marjoram curls up on the baking tray, round and golden, pretending to be the biggest moon-bun of all. Little mice, little mice, what do you see?',
  '“A twitchy ginger tail!” Marjoram flops onto the floor. “It isn’t fair! My tail tells on me every time!” {name} knows why: a cat’s tail twitches when a cat is planning a pounce.',
  'Granny Crumbsy taps her lens. “You tricked Teacake once,” she says. “A wise mouse is only tricked once. Turn into an apron, a sack or the moon itself, and we’ll still look for that tail.”',
  'Just then, a tiny tummy goes GRRRUMBLE inside the mouse hole. It’s Teacake. {name} looks at the hungry mice, then at the sleepy cat, and asks, “Why do you want the buns so much?”',
  '“Because we’re hungry!” squeak the mice. “And I’m sleepy!” moans Marjoram. So {name} has an idea: a little plate of crumbs by the mouse hole every night, so the buns stay safe and everybody gets what they need.',
  'Marjoram grumbles, but agrees. She turns around three times in her basket by the warm oven. Her eyes close. Her whiskers droop. And her tail lies perfectly still. Little mice, little mice, what do you see?',
  '“A still ginger tail,” whispers Granny Crumbsy, peering through her lens. “A still tail is an honest tail.” One by one, the mice tiptoe out and nibble their crumbs, and the moon-buns stay round and whole.',
  'Teacake’s tummy stops rumbling. The mice curl up in their hole. Marjoram snores a tiny purring snore. {name} sprinkles the very last sugar star. Little mice, little mice, what do you see? A sleepy bakery. Goodnight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Every night, while the whole town sleeps, the Moonlight Bakery on Treacle Row bakes moon-buns that glow like little lamps. {name} is the night helper, in charge of sugar stars, and Marjoram Gingersnoot is the night-watch cat, in charge of grumbling.',
  'Her job is to keep the mice off the buns. Last week she lay flat and pretended to be a rug, scooped up little Teacake and set him out in the garden in a basket. Since then, the mice stay hidden. “Hmph,” sighs Marjoram. “A cat needs her nap.”',
  'So Marjoram makes a plan. She hooks her claws on the coat peg and hangs there, very still, pretending to be an apron. Old Granny Crumbsy peeks out through her dewdrop lens, which she uses to inspect absolutely everything. Little mice, little mice, what do you see?',
  '“A twitchy ginger tail!” squeaks Granny Crumbsy, and nobody comes out. Marjoram grumbles, unhooks herself, and wriggles into an empty flour sack, where she lies like a lumpy, floury bag. Little mice, little mice, what do you see?',
  '“A twitchy ginger tail!” Not one whisker moves. So Marjoram shakes off the flour and curls up on the baking tray, round and golden, pretending to be the biggest, glowiest moon-bun in the bakery. Little mice, little mice, what do you see?',
  '“A twitchy ginger tail!” Marjoram flops onto the floor like a dropped dishcloth. “It isn’t fair,” she groans. “My tail tells on me every single time.” {name} knows why: a cat’s tail twitches all by itself when a cat is planning a pounce.',
  'Granny Crumbsy taps her lens. “You tricked Teacake once,” she says, “and a wise mouse is only tricked once. You could turn into an apron, a flour sack or the moon itself, and we would still look for that tail.”',
  'Just then, a tiny tummy goes GRRRUMBLE inside the mouse hole. It’s Teacake, who has been smelling warm buns all night. {name} looks at the hungry mice, then at the sleepy cat, and asks the question nobody had asked: “Why do you all want the buns so much?”',
  '“Because we’re hungry!” squeak the mice. “And I’m sleepy!” moans Marjoram. So {name} has an idea: a little plate of crumbs by the mouse hole every night. The mice will leave the buns alone, the cat can nap, and everybody gets exactly what they need.',
  'Marjoram grumbles that it is a very silly idea, and agrees at once. She turns around three times in her basket by the warm oven. Her eyes close. Her whiskers droop. And for the first time all night, her tail lies perfectly still. Little mice, little mice, what do you see?',
  '“A still ginger tail,” whispers Granny Crumbsy, peering through her lens for a long, careful time. “A still tail is an honest tail. She really is asleep.” One by one, the mice tiptoe out to nibble their crumbs, and the moon-buns stay round and whole.',
  'Teacake’s tummy stops rumbling at last. The mice curl up in their hole, Marjoram snores a tiny purring snore, and {name} sprinkles the very last sugar star. Little mice, little mice, what do you see? A sleepy, quiet bakery. Goodnight.',
];

export default {
  id: 'little-mice-is-that-an-apron',
  title: 'Little Mice, Little Mice, Is That an Apron?',
  mood: 'bedtime',
  genre: 'fablesClever',
  voice: 'repeat-predict',
  touches: ['grumpy-heart', 'shout-along', 'silly-food'],
  source: { tale: 'The Cat and the Mice', origin: 'Aesop’s Fables (Townsend no. 145)' },
  blurb:
    'Marjoram Gingersnoot, night-watch cat and champion grumbler, disguises herself as an apron, a flour sack and a moon-bun. Every time, the mice spot the same thing, and so will {name}. A cosy bakery bedtime with a shout-along answer.',
  lesson:
    'If someone has tricked you before, take a good careful look before you trust them again.',
  artStyle:
    'Soft gouache with warm candlelit glows on deep plum-blue night, like an old storybook painted by lamplight. A cosy, flour-dusted bakery with copper pans, a round oven glowing orange, wooden shelves of moon-buns that each give off a pale silvery shine, and a window full of stars over Treacle Row. Palette: honey gold, ginger orange, flour white, plum and midnight blue. Marjoram Gingersnoot is a big, round, ginger tabby cat with a flour-dusted pink nose, sleepy half-closed green eyes and a blue-and-white checked baker’s apron; her long ginger tail has a white tip and is drawn with little twitch lines whenever she is plotting (it must be clearly visible poking out of every disguise). Granny Crumbsy is a tiny silver-grey old mouse with a crooked shawl and a round dewdrop lens on a string around her neck, which she holds up to one huge magnified eye. Teacake is the smallest mouse, round and caramel-brown, with very big ears and a tummy drawn with little rumble lines. The child wears pyjamas and an oversized bakery apron dotted with sugar stars.',
  scenes: [
    'Night bakery: the child sprinkling sugar stars on a tray of glowing moon-buns; Marjoram in her apron on a stool, arms folded, scowling; a mouse hole in the skirting board with three pairs of eyes.',
    'Marjoram yawning hugely by the shelves; a small inset of last week: Marjoram flat as a rug, then carrying Teacake out to the garden in a basket, Teacake looking offended.',
    'Marjoram hanging by her claws from the coat peg among real aprons, eyes squeezed shut; her ginger tail twitching below; Granny Crumbsy peering out of the hole through her dewdrop lens.',
    'Marjoram inside a lumpy flour sack labelled FLOUR, a cloud of flour around it; the white-tipped tail poking out of the top and twitching; the mice pointing.',
    'Marjoram curled on a baking tray among the moon-buns, trying to look round and golden; the biggest “bun” has a twitching ginger tail; Granny Crumbsy’ huge magnified eye in the lens.',
    'Marjoram flat on the floor like a dropped dishcloth, flour on her nose; the child kneeling beside her, pointing kindly at her still-twitching tail.',
    'Granny Crumbsy standing in the mouse-hole doorway, tapping her lens, Teacake and the other mice behind her nodding; a thought bubble shows an apron, a sack and the moon, each with a ginger tail.',
    'Close-up of the mouse hole: Teacake clutching a tummy drawn with big GRRRUMBLE lines; the child crouching at the hole asking a question.',
    'The child setting a tiny saucer of crumbs by the mouse hole; Marjoram grumbling with arms folded; the mice’s faces lighting up.',
    'Marjoram in her basket by the warm oven, eyes closed, whiskers drooping, tail lying perfectly still; Granny Crumbsy’ lens peeking out of the hole.',
    'The mice tiptoeing in a line to the saucer, nibbling crumbs; the moon-buns untouched and glowing on the shelf; Marjoram asleep in the background.',
    'Quiet bakery: mice asleep in a heap in their hole, Teacake smiling; Marjoram snoring with a tiny bubble; the child placing the last sugar star and yawning under the starry window.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'What should {name} sprinkle on the moon-buns tonight: sugar stars or silver moon dust?',
      options: [
        {
          icon: '⭐',
          label: 'Sugar stars',
          line: '{name} sprinkles sugar stars. Down in the mouse hole, little noses sniff.',
        },
        {
          icon: '🌙',
          label: 'Silver moon dust',
          line: '{name} sprinkles silver moon dust. Down in the mouse hole, little noses sniff.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} put on the mice’s plate: bun crumbs or cheese crumbs?',
      options: [
        {
          icon: '🥐',
          label: 'Bun crumbs',
          line: '{name} fills the little plate with golden bun crumbs.',
        },
        {
          icon: '🧀',
          label: 'Cheese crumbs',
          line: '{name} fills the little plate with tiny cheese crumbs.',
        },
      ],
    },
  ],
} satisfies StarterStory;
