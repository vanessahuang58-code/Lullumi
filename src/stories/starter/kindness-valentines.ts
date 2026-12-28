import type { PageTexts, StarterStory } from './types';

/** Ages 4-5 at the hardest level and ages 6-7 at the easiest share these words. */
const fourToFiveChallenging: PageTexts = [
  'It’s Valentine’s Day! {name}, Lumi the fox and Dream the bunny make heart cards at the kitchen table, with glitter, stickers and lace. They write kind words on every one: “You make me smile.” “Thank you for helping.”',
  'They’re going to give the cards to their friends. But when they open the front door, WHOOSH! A big gust of wind lifts the whole stack and scatters the cards all over town, like pink butterflies.',
  '“After them!” says {name}. The first card lands on grumpy Mr. Goose, who honks at everyone. He reads, “You make me smile.” And, very slowly, he smiles. Then he shares his bread with the ducks.',
  'The next card lands on the bus driver. She reads, “Thank you for helping.” She toots a happy tune on her horn, and waits extra long for a man running to catch the bus.',
  'Another card flutters into the bakery. The baker reads it, laughs, and gives a heart-shaped cookie to every child who walks past. Soon the whole street smells of warm cookies.',
  'Everywhere the cards land, someone does something kind for someone else. Doors are held open. Hands are held. Hellos are said. The whole town feels warm and cozy, even in February.',
  'But at the end of the day, the cards are all gone. “We didn’t get to give a single one to our friends,” says {name}, a little sad. Dream’s ears droop. Lumi sighs.',
  'Then {name} notices something. Mr. Goose is holding a pen in his beak. The bus driver is writing on a napkin. The baker is cutting out a paper heart. “What are they all making?” wonders {name}.',
  'Knock, knock! On the doorstep is a big pile of valentines, addressed to {name}, Lumi and Dream. From the baker, the bus driver, Mr. Goose, and the whole town: “Thank you for the kindness!”',
  '“Kindness always comes back around,” says {name}, smiling. They pin every card on the wall. And Mr. Goose keeps sending {name} a valentine every single day, even in the middle of July.',
];

/** Ages 6-7 at the middle level and ages 8-9 at the easiest share these words. */
const sixToSevenHarder: PageTexts = [
  'It’s Valentine’s Day! {name}, Lumi the fox and Dream the bunny make heart cards at the kitchen table, with glitter, stickers and lacy paper. They write kind words on every one: “You make me smile.” “Thank you for helping.”',
  'They’re going to give the cards to all their friends. But when they open the front door, WHOOSH! A big gust of wind lifts the whole stack and scatters the cards all over town, like a flock of pink butterflies.',
  '“After them!” shouts {name}. The first card lands on grumpy Mr. Goose, who honks at everyone. He reads, “You make me smile.” And, very slowly, he smiles. Then he shares his bread with the ducks.',
  'The next card lands on the bus driver. She reads, “Thank you for helping.” She toots a happy tune on her horn, and waits extra long for a man who is running to catch the bus.',
  'Another card flutters into the bakery. The baker reads it, laughs, and gives a heart-shaped cookie to every child who walks past. Soon the whole street smells of warm, sugary cookies.',
  'Everywhere the cards land, someone does something kind for someone else. Doors are held open. Hands are held. Hellos are said. The whole town feels warm and cozy, even in chilly February.',
  'But at the end of the day, the cards are all gone. “We didn’t get to give a single one to our friends,” says {name}, feeling a little sad. Dream’s ears droop. Lumi sighs.',
  'Then {name} notices something. Mr. Goose is holding a pen in his beak. The bus driver is writing on a napkin. The baker is cutting out a paper heart. “What are they all making?” wonders {name}.',
  'Knock, knock! On the doorstep is a big pile of valentines, addressed to {name}, Lumi and Dream. They’re from the baker, the bus driver, Mr. Goose, and the whole town: “Thank you for the kindness!”',
  '“Kindness always comes back around,” says {name}, smiling. They pin every card on the wall. And Mr. Goose keeps sending {name} a valentine every single day, even in the middle of July.',
];

/** Ages 6-7 at the hardest level and ages 8-9 at the middle level share these words. */
const sixToSevenChallenging: PageTexts = [
  'It’s Valentine’s Day! {name}, Lumi the fox and Dream the bunny make heart cards at the kitchen table, with glitter, sparkly stickers and lacy paper, until their paws are all sticky. They write kind words on every one: “You make me smile.” “Thank you for helping.” “You are wonderful.”',
  'They’re going to give the cards to all their friends. But when they open the front door, WHOOSH! A big gust of wind lifts the whole stack right out of {name}’s hands and scatters the cards all over town, like a flock of pink and red butterflies.',
  '“After them!” shouts {name}. The first card lands on grumpy Mr. Goose by the pond, who honks at absolutely everyone. He reads, “You make me smile.” And, very slowly, he smiles. Then he shares his bread with the ducks.',
  'The next card lands on the windshield of the bus. The bus driver reads, “Thank you for helping.” She toots a happy tune on her horn, beep-beep-be-beep, and waits extra long for a man who is running to catch the bus.',
  'Another card flutters in through the bakery door. The baker reads it, laughs a big floury laugh, and gives a heart-shaped cookie to every child who walks past. Soon the whole street smells of warm, sugary cookies.',
  'Everywhere the cards land, someone does something kind for someone else, and then that person does something kind too. Doors are held open. Hands are held. Hellos are said. The whole town feels warm and cozy, even in chilly February.',
  'But at the end of the day, the cards are all gone, every single one. “We didn’t get to give a single valentine to our friends,” says {name}, feeling a little sad. Dream’s ears droop. Lumi sighs a long sigh.',
  'Then {name} notices something curious. Mr. Goose is holding a pen in his beak. The bus driver is writing on a napkin. The baker is carefully cutting out a paper heart. “What are they all making?” wonders {name}.',
  'Knock, knock! On the doorstep is a big, tottering pile of valentines, addressed to {name}, Lumi and Dream. They’re from the baker, the bus driver, Mr. Goose, and the whole town, and they all say: “Thank you for the kindness!”',
  '“Kindness always comes back around,” says {name}, smiling the biggest smile. They pin every card on the wall, until it’s covered in hearts. And Mr. Goose keeps sending {name} a valentine every single day, even in the middle of July.',
];

export default {
  id: 'kindness-valentines',
  title: 'The Kindness Valentines',
  mood: 'daytime',
  genre: 'seasons',
  blurb:
    'On Valentine’s Day, a gust of wind blows your whole stack of homemade cards all over town! Everyone who catches one does something kind, and then something surprising happens.',
  lesson:
    'A little kindness spreads from person to person, and it always finds its way back to you.',
  artStyle:
    'Warm, cheerful Valentine’s Day picture-book art with cut-paper, glitter and lace textures: a cozy kitchen table covered in handmade heart cards, a gust of wind scattering cards over a snowy-roofed little town like pink and red butterflies, a grumpy goose by a pond softening into a smile, a bus driver tooting a happy tune, a bakery with heart-shaped cookies, townsfolk holding doors and hands, a doorstep piled high with valentines, a wall covered in hearts. Rosy pinks, cherry reds and creamy whites with wintry blues. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Sweet, funny and heartwarming.',
  scenes: [
    'A cozy kitchen: the child, Lumi the orange fox and Dream the white bunny making glittery heart cards.',
    'A gust of wind at the front door scattering the cards over town like pink butterflies.',
    'Grumpy Mr. Goose by the pond reading a heart card and slowly smiling; ducks getting bread.',
    'A bus driver reading a card, tooting a happy tune and waiting for a running man.',
    'A baker laughing and handing heart-shaped cookies to children.',
    'The whole town doing kind things: doors held open, hands held, people waving hello.',
    'The friends at the end of the day with empty hands, feeling a little sad.',
    'Mr. Goose with a pen in his beak, the bus driver writing on a napkin, the baker cutting a paper heart.',
    'A doorstep piled high with valentines addressed to the friends.',
    'A wall covered in heart cards; Mr. Goose delivering another valentine on a sunny July day.',
  ],
  text: {
    '2-3': {
      simple: [
        'Heart cards!',
        'Whoosh! Wind!',
        'Goose smiles!',
        'Beep, beep!',
        'Cookies! Yum!',
        'Kind, kind, kind!',
        'All gone.',
        'Hmm, what’s that?',
        'Knock, knock! Cards!',
        'Love you, {name}!',
      ],
      harder: [
        '{name}, Lumi and Dream make heart cards.',
        'Whoosh! The cards blow away!',
        'Grumpy Goose gets a card.',
        'The bus driver smiles.',
        'The baker gives out cookies!',
        'Everyone is kind!',
        'Oh! The cards are all gone.',
        'Everyone is making something.',
        'A big pile of cards for {name}!',
        'Kindness comes back to {name}!',
      ],
      challenging: [
        'The friends make heart cards with kind words.',
        'Whoosh! The wind blows the cards all over town!',
        'Grumpy Mr. Goose reads a card and smiles.',
        'The bus driver toots a happy tune. Beep!',
        'The baker gives heart cookies to every child!',
        'Everyone who gets a card does something kind.',
        'But the cards are gone. {name} feels sad.',
        'Everyone in town is making something…',
        'Knock, knock! Valentines for {name}!',
        'Kindness always comes back around!',
      ],
    },
    '4-5': {
      simple: [
        'It’s Valentine’s Day! {name}, Lumi and Dream make lots of cards. They write something kind on every one.',
        'They open the door to go out. Whoosh! The wind grabs the cards and blows them all over town!',
        'One card lands on Mr. Goose. He is always grumpy. But the card says, “You make me smile.” So he smiles, and he shares his bread!',
        'One card lands on the bus. The driver reads it. It makes her so happy that she toots a song!',
        'One card goes into the bakery. The baker reads it and gives everyone a heart cookie!',
        'The cards make people feel good inside. And when people feel good, they do something kind too!',
        'But now all the cards are gone. {name} has none left to give to friends. {name} feels a little sad.',
        'Then {name} looks around. Mr. Goose has a pen. The baker is cutting out a paper heart. What are they making?',
        'Knock, knock! There’s a big pile of cards at the door. They’re all for {name}, Lumi and Dream! “Thank you for being so kind!”',
        'When you give kindness away, it comes back to you! And now Mr. Goose sends a card every single day.',
      ],
      harder: [
        'It’s Valentine’s Day! {name}, Lumi and Dream make heart cards with glitter and kind words.',
        'But when they open the door, WHOOSH! The wind blows the cards all over town, like pink butterflies!',
        'The first card lands on grumpy Mr. Goose. “You make me smile,” it says. And he smiles! He shares his bread.',
        'The bus driver reads, “Thank you for helping.” She toots a happy tune and waits for a running man. The whole bus sings along!',
        'A card flutters into the bakery. The baker laughs and gives every child a heart-shaped cookie!',
        'The kind words make people feel happy inside, so they do something kind too. Soon the whole town feels warm and cozy.',
        'But at the end of the day, the cards are all gone. “Now we don’t have any for our friends,” says {name} sadly.',
        'Then {name} notices: Mr. Goose has a pen, the bus driver is writing, and the baker is cutting out a heart!',
        'Knock, knock! There’s a big pile of valentines on the step, all for {name}, Lumi and Dream. “Thank you for the kindness!”',
        '“When you’re kind, it comes back around to you,” says {name}. And Mr. Goose sends a valentine every day, even in July!',
      ],
      challenging: fourToFiveChallenging,
    },
    '6-7': {
      simple: fourToFiveChallenging,
      harder: sixToSevenHarder,
      challenging: sixToSevenChallenging,
    },
    '8-9': {
      simple: sixToSevenHarder,
      harder: sixToSevenChallenging,
      challenging: [
        'It’s Valentine’s Day! {name}, Lumi the fox and Dream the bunny spend the whole morning making heart cards at the kitchen table, with glitter, sparkly stickers and lacy paper, until their paws are completely sticky. They write kind words on every single one: “You make me smile.” “Thank you for helping.” “You are wonderful.”',
        'They’re planning to give the cards to all their friends. But the moment they open the front door, WHOOSH! A big, mischievous gust of wind lifts the whole stack right out of {name}’s hands and scatters the cards all over town, like a flock of pink and red butterflies.',
        '“After them!” shouts {name}, and off they run. The first card lands on grumpy Mr. Goose by the pond, who honks at absolutely everyone, every day. He reads, “You make me smile.” And, very slowly, as if he’s out of practice, he smiles. Then he shares his bread with the ducks.',
        'The next card lands flat on the windshield of the bus. The bus driver peels it off and reads, “Thank you for helping.” She toots a happy tune on her horn, beep-beep-be-beep, and waits extra long for a man who is running, out of breath, to catch the bus.',
        'Another card flutters in through the bakery door and lands on a tray of buns. The baker reads it, laughs a big floury laugh, and gives a heart-shaped cookie to every child who walks past. Soon the whole street smells of warm, sugary cookies.',
        'Everywhere the cards land, someone does something kind for someone else, and then that person does something kind too, like ripples in a pond. Doors are held open. Hands are held. Hellos are said. The whole town feels warm and cozy, even in chilly February.',
        'But at the end of the day, the cards are all gone, every single one. “We didn’t manage to give a single valentine to our friends,” says {name}, feeling a little bit sad. Dream’s ears droop. Lumi sighs a long, wobbly sigh.',
        'Then {name} notices something curious all over town. Mr. Goose is holding a pen in his beak. The bus driver is writing on a napkin. The baker is carefully cutting out a paper heart with her tongue poking out. “What on earth are they all making?” wonders {name}.',
        'Knock, knock! On the doorstep is a big, tottering pile of valentines, addressed to {name}, Lumi and Dream. They’re from the baker, the bus driver, Mr. Goose, and practically the whole town, and every one of them says: “Thank you for the kindness!”',
        '“Kindness always comes back around,” says {name}, smiling the biggest smile. They pin every card on the wall, until it’s completely covered in hearts. And Mr. Goose keeps sending {name} a valentine every single day, even in the middle of July.',
      ],
    },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'What should {name} put on the biggest card: a glittery rainbow, or a drawing of Lumi and Dream?',
      options: [
        {
          icon: '🌈',
          label: 'A glittery rainbow',
          line: '{name} makes a glittery rainbow heart. There’s glitter everywhere, even on Lumi’s nose.',
        },
        {
          icon: '🦊',
          label: 'Lumi and Dream',
          line: '{name} draws Lumi and Dream holding hands inside a big heart. They both say, “Aww!”',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What kind thing should {name} do while chasing the cards: help someone carry groceries, or pick up litter?',
      options: [
        {
          icon: '🛍️',
          label: 'Carry groceries',
          line: '{name} helps an old lady carry her groceries. She gives {name} a peppermint and a wink.',
        },
        {
          icon: '🧹',
          label: 'Pick up litter',
          line: '{name} picks up litter in the park. A squirrel watches, then helps by dropping in a candy wrapper too.',
        },
      ],
    },
  ],
} satisfies StarterStory;
