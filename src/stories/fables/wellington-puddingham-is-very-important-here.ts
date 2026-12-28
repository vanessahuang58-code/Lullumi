import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Come to supper! —Wellington',
  'Hello, {name}! —Mrs. M',
  'Yes please! Pudding?',
  'Pie! Gravy! Custard!',
  'I’m here! Sniff!',
  'HONK! Dog in custard!',
  'Plop! Parsley!',
  'Best supper ever! Ahem.',
  'Sorry. —Wellington',
  'Sorry too. —Scruffton',
  'Please? —Wellington and {name}',
  'Yes! Front door!',
  'Shh. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '“Dear Scruffton, come and have supper where I live! I’m VERY important here. From your friend, Wellington.” (They’re both dogs.)',
  'A sign in the kitchen: “You can’t come in here if I didn’t ask you! Hello, {name}! Please stir the custard. From Mrs. Marrowfat, the cook.”',
  '“Dear Wellington, yes, please! I’m so hungry! What will we have to eat? From Scruffton.”',
  '“Dear Scruffton, we’ll have pie, and gravy! And there’s a custard as big as a pond! From Wellington.”',
  '“Wellington, I’m at the back door! I can smell the gravy! I’m coming in now! From Scruffton.”',
  '“Dear {name}, HONK! There’s a dog IN my custard! Who asked him to come? I didn’t! From Mrs. Marrowfat.”',
  'She’s a goose, and she’s so mad! Plop! She throws Scruffton out of the window. He lands in the garden, in the parsley.',
  '“Dear friends, I had the best supper ever! I ate so much! From Scruffton.” (That’s a fib. He didn’t get any!)',
  '“Dear Scruffton, I’m so sorry. I’m not important here. It wasn’t my supper, so I shouldn’t have asked you. From Wellington.”',
  '“Dear Wellington, I’m sorry too. I told our friends a fib. I didn’t have any supper. I just sat in the garden. From Scruffton.”',
  '{name} helps Wellington write this: “Dear Mrs. Marrowfat, may my friend come to supper, please? He’s sorry about the custard.”',
  '“Dear Wellington, yes, he can! Thank you for asking me first. He can use the front door. From Mrs. Marrowfat.”',
  '“Dear {name}, the dogs ate so much supper! Now they’re both asleep on the mat. Goodnight! From Mrs. Marrowfat.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '“Dear Scruffton, come to the Starlight Supper tonight! I am VERY important here. Back door, seven o’clock. —Wellington, Head of the Kitchen”',
  '“KITCHEN RULES: No paws in the pots. Guests by INVITATION ONLY. And hello, {name}, my helper! Please stir the custard. —Mrs. Marrowfat”',
  '“Dear Wellington, YES PLEASE! What’s for pudding? I’m bringing my biggest tummy and my best bib. Hungrily, Scruffton Muddlechops”',
  '“Dear Scruffton, there’s star pie, moon gravy, and custard as big as a pond! Wipe your paws. Act important. —Wellington”',
  'A sign on the back door: “STAFF ONLY.” A note slides under it: “Wellington, I’m here! I smell gravy! I’m coming in! —S.”',
  '“Dear {name}, HONK! There is a strange dog IN my custard! Who invited him? Please open the window. —Mrs. Marrowfat”',
  'Whoosh, plop! Out pops Scruffton, onto a sign that says “Please do not sit on the parsley.” He is sitting on the parsley.',
  'A postcard: “Dear Pals at Bus Stop Nine, best supper EVER! So much custard, I can’t remember how I got out! —Scruffton”',
  '“Dear Scruffton, I’m sorry. I’m not Head of the Kitchen. I’m Head of the Doormat. It wasn’t my supper to give. —Wellington”',
  '“Dear Wellington, I’m sorry too. My postcard was a fib. I didn’t have supper. I had parsley. —Scruffton (Parsley Patch)”',
  '{name} helps write: “Dear Mrs. Marrowfat, please may my friend come to supper? He is sorry about the custard. —Wellington”',
  '“Dear Wellington, NOW that’s how you invite a friend: ask whose supper it is. Yes! Front door. Wipe paws. —Mrs. M”',
  '“Dear {name}, the pots are washed. The stars are out. Two full dogs are snoring on the doormat. Goodnight. —Mrs. M”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '“Dear Scruffton, tonight is the Starlight Supper at Lanternhill House. I am VERY important here. Come and eat with me! Back door, seven o’clock. Your Very Important Friend, Wellington Puddingham, Head of the Kitchen”',
  'On the kitchen door: “KITCHEN RULES. No paws in the pots. No dogs on the table. Guests by INVITATION ONLY. Welcome, {name}, my helper for tonight! Please stir the custard. —Mrs. Marrowfat, Cook”',
  '“Dear Wellington, YES PLEASE! What’s for pudding? Is there gravy? Is there MORE pudding? I’m bringing my biggest tummy and my best bib. Hungrily yours, Scruffton Muddlechops, Bus Stop Number Nine”',
  '“Dear Scruffton, there’s silver star pie, moonbeam gravy, and a custard as big as a pond! Wipe your paws and act important. —Wellington, Head of the Kitchen (well, nearly)”',
  'A sign on the back door says: “STAFF ONLY. THIS MEANS YOU, PIGEONS.” A gravy-smudged note slides underneath: “Wellington, I’m here! I can smell gravy! I’m coming in! —Scruffton”',
  '“Dear {name}, HONK! HONK! There is a strange dog IN my custard, up to his ears! Who invited him? Not me! Please open the window wide. —Mrs. Marrowfat”',
  'Whoosh, PLOP! Out pops Scruffton, into the herb garden, right next to a sign that says: “Please do not sit on the parsley.” He is sitting on the parsley. He has a cabbage leaf on his head.',
  'A postcard: “Dear Pals at Bus Stop Nine, best supper EVER! I ate so much custard, I can’t even remember how I got out! —Scruffton, very full” (He is not full. He is in the parsley.)',
  '“Dear Scruffton, I’m sorry. I am not Head of the Kitchen. I am Head of the Doormat. I invited you to a supper that wasn’t mine to give, so of course you got popped out. —Wellington”',
  '“Dear Wellington, I’m sorry too. My postcard was a big fib. I didn’t have a lovely supper. I had parsley, and a cabbage hat. Your friend, Scruffton (The Parsley Patch)”',
  '{name} has an idea, and helps Wellington write: “Dear Mrs. Marrowfat, please may my friend Scruffton come to supper? He is sorry about the custard. It’s your supper, so I’m asking you. —Wellington”',
  '“Dear Wellington, NOW that is how you invite a friend: you ask the one whose supper it is. Yes! Front door this time. Wipe paws. There is leftover custard. —Mrs. Marrowfat”',
  'A note pinned on the doormat: “Dear {name}, the pots are washed and the stars are out. Two full dogs are snoring here, and one is drooling on the other. Thank you for your help. Goodnight. —Mrs. M”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '“Dear Scruffton, tonight is the Starlight Supper at Lanternhill House, and I am VERY important here. Come and eat with me! Back door, seven o’clock sharp. Your Very Important Friend, Wellington Puddingham, Head of the Kitchen”',
  'On the kitchen door: “KITCHEN RULES. One: no paws in the pots. Two: no dogs on the table. Three: guests by INVITATION ONLY. Welcome, {name}, my helper for tonight! Please stir the custard. —Mrs. Marrowfat, Cook”',
  '“Dear Wellington, YES PLEASE! What’s for pudding? Is there gravy? Is there MORE pudding after the pudding? I’m bringing my biggest tummy and my best bib. Hungrily yours, Scruffton Muddlechops, Bus Stop Number Nine”',
  '“Dear Scruffton, there’s silver star pie, moonbeam gravy, and a wobbly custard as big as a pond! Wipe your paws and act important, like me. —Wellington, Head of the Kitchen (well, nearly)”',
  'A sign on the back door says: “STAFF ONLY. THIS MEANS YOU, PIGEONS.” A gravy-smudged note slides underneath it: “Wellington, I’m here! I can smell gravy through the keyhole! I’m coming in! —Scruffton”',
  '“Dear {name}, HONK! HONK! HONK! There is a strange dog IN my custard, right up to his ears! Who invited him? Certainly not me! Please open the window as wide as it goes. —Mrs. Marrowfat”',
  'Whoosh, PLOP! Out pops Scruffton, into the moonlit herb garden, right next to a little sign that says: “Please do not sit on the parsley.” He is sitting on the parsley. He has a cabbage leaf on his head.',
  'A postcard: “Dear Pals at Bus Stop Nine, best supper EVER! I ate so much custard, I can’t even remember how I got out! —Scruffton, extremely full” (He is not full at all. He is in the parsley.)',
  '“Dear Scruffton, I’m very sorry. I am not Head of the Kitchen. I am Head of the Doormat. I invited you to a supper that wasn’t mine to give, so of course you got popped out of the window. —Wellington”',
  '“Dear Wellington, I’m sorry too. My postcard was a big fib, because I felt silly. I didn’t have a lovely supper. I had parsley, and a cabbage hat. Your friend, Scruffton (The Parsley Patch)”',
  '{name} has an idea, and helps Wellington write a new letter: “Dear Mrs. Marrowfat, please may my friend Scruffton come to supper? He is sorry about the custard. It’s your supper, so I’m asking you. —Wellington”',
  '“Dear Wellington, NOW that is how you invite a friend: you ask the one whose supper it is. Yes, yes, YES! Front door this time, please. Wipe paws. There is plenty of leftover custard. —Mrs. Marrowfat”',
  'A note pinned on the doormat: “Dear {name}, the pots are washed and the stars are out. Two full dogs are snoring here, and one is drooling on the other one’s ear. Thank you for all your help. Goodnight. —Mrs. M”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '“Dear Scruffton, tonight is the Starlight Supper at Lanternhill House, and I am VERY important here. Very, very. Come and eat with me! Use the back door, seven o’clock sharp. Your Very Important Friend, Wellington Puddingham, Head of the Kitchen”',
  'On the kitchen door: “KITCHEN RULES. One: no paws in the pots. Two: no dogs on the table. Three: guests by INVITATION ONLY. Welcome, {name}, my helper for tonight! Please stir the custard, slowly and lovingly. —Mrs. Marrowfat, Cook”',
  '“Dear Wellington, YES PLEASE! What’s for pudding? Is there gravy? Is there MORE pudding after the pudding? I’m bringing my biggest tummy and my best bib, the one with the ducks on. Hungrily yours, Scruffton Muddlechops, Bus Stop Number Nine”',
  '“Dear Scruffton, there’s silver star pie, moonbeam gravy, and a wobbly custard as big as a pond! Wipe your paws, stand up straight, and act important, like me. —Wellington, Head of the Kitchen (well, nearly) (well, quite nearly)”',
  'A sign on the back door says: “STAFF ONLY. THIS MEANS YOU, PIGEONS.” A gravy-smudged note slides underneath it: “Wellington, I’m here! I can smell gravy through the keyhole! I can’t wait for you! I’m coming in! —Scruffton”',
  '“Dear {name}, HONK! HONK! HONK! There is a strange dog IN my custard, right up to his ears, and he is wearing a bib with ducks on! Who invited him? Certainly not me! Please open the window as wide as it goes. —Mrs. Marrowfat”',
  'Whoosh, PLOP! Out pops Scruffton, gently, into the moonlit herb garden, right next to a little sign that says: “Please do not sit on the parsley.” He is sitting on the parsley. He has a cabbage leaf on his head, and custard on his nose.',
  'A postcard: “Dear Pals at Bus Stop Nine, best supper EVER! Grand dogs, golden plates! I ate so much custard, I can’t even remember how I got out! —Scruffton, extremely full” (He is not full at all. He is still in the parsley.)',
  '“Dear Scruffton, I’m very sorry. I am not Head of the Kitchen. I am Head of the Doormat. I invited you to a supper that wasn’t mine to give, so of course you got popped out of the window. I only wanted to seem important. —Wellington”',
  '“Dear Wellington, I’m sorry too. My postcard was a big fib, because I felt silly sitting in the parsley. I didn’t have a lovely supper. I had parsley, and a cabbage hat. Still your friend, Scruffton (The Parsley Patch)”',
  '{name} has an idea, and helps Wellington write a brand-new letter in the very best handwriting: “Dear Mrs. Marrowfat, please may my friend Scruffton come to supper? He is sorry about the custard. It’s your supper, so I’m asking you. —Wellington”',
  '“Dear Wellington, NOW that is how you invite a friend: you ask the one whose supper it is. Yes, yes, YES! Front door this time, please, like a real guest. Wipe paws. There is plenty of leftover custard, and a spoon each. —Mrs. Marrowfat”',
  'A note pinned on the doormat: “Dear {name}, the pots are washed, the lanterns are low and the stars are out. Two full dogs are snoring here, and one is drooling on the other one’s ear. Thank you for all your help tonight. Goodnight, sleep tight. —Mrs. M”',
];

export default {
  id: 'wellington-puddingham-is-very-important-here',
  title: 'Wellington Puddingham Is VERY Important Here (Back Door, Seven O’Clock)',
  mood: 'bedtime',
  genre: 'fablesTruth',
  voice: 'letters',
  touches: ['grumpy-heart', 'silly-food'],
  source: {
    tale: 'The Dog and the Cook',
    origin: 'Aesop’s Fables (Townsend no. 147)',
  },
  blurb:
    'Wellington the spaniel writes to invite his friend to the Starlight Supper, signed “Head of the Kitchen”. He is not Head of the Kitchen. Told in letters, notes and one very fibby postcard, with {name} stirring the custard and helping write the letter that fixes everything.',
  lesson: 'Only offer what’s really yours to share, and tell the truth when things go wrong.',
  artStyle:
    'Cosy night-time ink-and-watercolor, with loose brown ink lines and warm washes, where every page shows a real piece of paper (a letter, a door sign, a postcard, a pinned note) laid over the scene, each written in its writer’s own handwriting: Wellington’s big loopy writing with a paw-print signature, Scruffton’s wobbly letters with gravy smudges, Mrs. Marrowfat’s neat capitals underlined three times. Lanternhill House is a tall, crooked old house on a hill with round lantern windows, a deep-blue starry sky and a big low moon; the kitchen glows amber with copper pots, a huge pond-sized bowl of yellow custard and a silver star pie. Wellington Puddingham is a plump, chestnut-and-white spaniel with enormous long floppy ears, a red neckerchief, and a basket on the doormat with a little sign saying DOORMAT. Scruffton Muddlechops is a small, wiry, shaggy grey mutt with tufty eyebrows, a bib with yellow ducks on it, and later a cabbage leaf on his head and custard on his nose. Mrs. Marrowfat is a tall white goose cook in a flour-dusted blue apron holding a wooden spoon. The herb garden has a tiny sign: Please do not sit on the parsley. Gentle, warm and funny, with the pages getting darker and calmer toward the end.',
  scenes: [
    'Wellington the spaniel at a little desk writing a loopy letter by lantern light; behind him, his basket on the doormat with a DOORMAT sign.',
    'The kitchen door with Mrs. Marrowfat’s rules pinned on it; the child in an apron stirring a huge pond-sized bowl of custard while the goose cook bustles.',
    'Scruffton at Bus Stop Number Nine reading the letter, tying on a bib with ducks, tummy rumbling.',
    'Wellington’s menu postcard with drawings of star pie, moonbeam gravy and the giant custard; Wellington practising looking important in a mirror.',
    'The back door with a STAFF ONLY sign and a grumpy pigeon; a gravy-smudged note sliding under the door; Scruffton’s nose at the keyhole.',
    'Scruffton up to his ears in the giant custard; Mrs. Marrowfat honking with wings up; the child opening the window wide.',
    'Scruffton landing softly in the moonlit herb garden, sitting right on the parsley beside the “Please do not sit on the parsley” sign, a cabbage leaf on his head.',
    'Scruffton’s postcard to his pals boasting about the supper, while the picture shows him still sitting in the parsley with custard on his nose.',
    'Wellington writing a sorry letter, ears drooping onto the paper, his DOORMAT sign in the background.',
    'Scruffton writing back from the parsley patch by moonlight, cabbage leaf still on his head.',
    'The child and Wellington writing a careful new letter together at the kitchen table.',
    'Mrs. Marrowfat reading the letter and smiling, writing an invitation card; Scruffton arriving at the front door, wiping his paws.',
    'Late night: both dogs asleep on the doormat, one drooling on the other’s ear; Mrs. Marrowfat’s note pinned beside them; lanterns low, stars out.',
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
      ask: 'How should {name} stir the giant custard: with a wooden spoon, or with a big soup ladle?',
      options: [
        {
          icon: '🥄',
          label: 'Wooden spoon',
          line: '{name} stirs the custard with a long wooden spoon. Round and round.',
        },
        {
          icon: '🍲',
          label: 'Big soup ladle',
          line: '{name} stirs the custard with a big soup ladle. Round and round.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Scruffton is out in the parsley. What should {name} pass out of the window: a warm towel, or a clean spoon?',
      options: [
        {
          icon: '🧺',
          label: 'A warm towel',
          line: '{name} passes a warm towel out of the window. Scruffton dabs his nose.',
        },
        {
          icon: '🥄',
          label: 'A clean spoon',
          line: '{name} passes a clean spoon out of the window. Scruffton licks his nose instead.',
        },
      ],
    },
  ],
} satisfies StarterStory;
