import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Post! From {name}!',
  '“Play? Woof!” —W',
  '“Tea at four.” —P',
  'Crash! Chase! Woof!',
  '“Not a game!” —P',
  'Squeak! Squeak!',
  'Nice. Not nice.',
  '“Help!” —P',
  '“Choose!” —Owl',
  '“Friend or not?”',
  '“I can’t see!” —W',
  'A clip from {name}!',
  '“I CAN SEE!”',
  '“Sorry.” —W',
  '“You chase? No, I chase!”',
  'Zoom, Daffodella!',
  'Tea for all, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'SIGN: Hello, everyone! {name} brings the letters now, here on Burrow Lane!',
  'Dear Neighbour, I live next door. I’m a big, fluffy dog. Do you want to play? From Wilberforce.',
  'Dear Wilberforce, come and have tea with me! But please don’t break my cups. I’m a hare. From Daffodella.',
  'Dear Daffodella, I’m sorry. My tail broke your cups. But it was so fun to chase you! From Wilberforce.',
  'Dear Wilberforce, it was NOT fun for me. You ran after me, and you took my scarf! From Daffodella.',
  'Dear Daffodella, but I’m your friend! Here’s my toy carrot. It squeaks! From Wilberforce.',
  'LIST by Daffodella: He licked my nose. Nice! He sat on my lettuce. Not nice! He chased me. NOT NICE! Maybe I’ll write to Aunt Nebula. She helps people with their problems.',
  'Dear Aunt Nebula, my neighbour is nice to me, and then he chases me. Is he my friend or not? From Muddled. (That’s Daffodella!)',
  'Dear Muddled, it’s hard to trust him if he’s nice and then not nice. Tell him to pick one! From Aunt Nebula.',
  'Dear Wilberforce, are you my friend or not? A friend is nice all the time. Please pick! From Daffodella.',
  'Dear Daffodella, I pick friend! But I didn’t know you were scared. I can’t see very well. From Wilberforce.',
  'Dear Wilberforce, I know why! Your fringe is too long. That’s the hair in front of your eyes. Here’s a clip for it. From {name}.',
  'Dear Everybody, I CAN SEE! But oh no. Now I can see that Daffodella is scared of me. From Wilberforce.',
  'Dear Daffodella, I’m so sorry. Now I’ll be nice ALL the time. And I’ll ask you first. From Wilberforce.',
  'Dear Wilberforce, that’s okay. Let’s play chase! But this time, I’ll chase YOU! From Daffodella.',
  'Dear {name}, Daffodella is SO fast! This is the best game ever! From Wilberforce.',
  'SIGN: Come and have tea! Please wipe your paws. It’s for Daffodella, Wilberforce and {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'SIGN on the comet post box: New Letter Carrier on Burrow Lane: {name}! Ring the bell twice.',
  'Dear Neighbour, I am Wilberforce, a very big, very fluffy dog. Here is a daisy. Play? Your best pal, W.',
  'Dear Mr. Slobberknot, Come to tea at four. Wipe your paws. Mind my forty-one teacups! Daffodella Thimblefoot, a hare.',
  'Dear Daffodella, Sorry about cups twelve to nineteen. My tail did it. Chasing you was the best game EVER! W.',
  'Dear Wilberforce, It was not a game to me. You licked my ear, then ran off with my scarf. P.',
  'Dear Daffodella, I AM your friend! Here is my squeaky carrot. Squeak! W. P.S. Sorry about the lettuce.',
  'LIST by Daffodella: 1. Licked my nose. Nice. 2. Sat on my lettuce. Not nice. 3. Chased me. NOT NICE!',
  'Dear Aunt Nebula, My neighbour brings me presents, then chases me. Is he my friend or not? From Muddled.',
  'MOON GAZETTE: Dear Muddled, A pal who is sweet, then rough, is hard to trust. Ask him to choose! Aunt Nebula.',
  'Dear Wilberforce, If you are my friend, why chase me? If not, why bring carrots? You can’t be both. Choose. P.',
  'Dear Daffodella, I thought you were laughing! I can’t see much, really. I choose friend, but how? Sadly, W.',
  'Dear Wilberforce, Every day you bump into the post box. Your fringe covers your eyes! Here is a clip. From {name}.',
  'Dear Everybody, I CAN SEE! And Daffodella’s ears are flat. That means scared. And those cups… that was me.',
  'Dear Daffodella, I’m sorry. Now I choose friend ALL the time. My new rule: look first, then ask. W.',
  'Dear Wilberforce, Sorry accepted. I love the glued cups. Let’s play chase. But this time, I chase YOU. P.',
  'Dear {name}, Daffodella is SO fast! I have not caught her once. Best game ever! Wagging, W.',
  'SIGN: Tea at four! Wipe paws. Mind the wonky cups. Guests: Daffodella, Wilberforce and our Letter Carrier, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'NOTICE on the comet post box: Welcome, new Letter Carrier on Burrow Lane, {name}! Letters by star-scooter, twice a day. Do NOT feed the post box.',
  'Dear New Neighbour, I am Wilberforce, a dog. I am very big and VERY fluffy. Here is a daisy. Want to play? Your best pal (probably), W. P.S. Woof.',
  'Dear Mr. Slobberknot, Thank you for the daisy. It is slightly chewed. Come to tea at four. Wipe your paws. Mind my forty-one teacups. Daffodella Thimblefoot.',
  'Dear Daffodella, Tea was GREAT! Sorry about teacups twelve to nineteen. My tail did it. Then I chased you round the garden. Best game EVER! W. P.S. WOOF.',
  'Dear Wilberforce, It was not a game to me. You licked my ear (nice), then ran off with my best scarf (not nice). Are you my friend or not? Damply, Daffodella.',
  'Dear Daffodella, FRIEND! Obviously! Here is my favourite squeaky carrot. Squeak, squeak. Your best pal (extremely), W. P.S. Sorry about the lettuce.',
  'A LIST by Daffodella. Things Wilberforce did today: 1. Brought a carrot. Nice. 2. Sat on my lettuces. Not nice. 3. Chased me up Clover Hill. NOT NICE.',
  'Dear Aunt Nebula, My neighbour licks my ear, then chases me and grabs my things. Is he my friend or not? Yours, Muddled of Burrow Lane.',
  'MOON GAZETTE: Dear Muddled, A pal who is sweet, then rough, is harder to trust than a grump. At least the grump is clear! Ask him to choose. Aunt Nebula.',
  'Dear Wilberforce, If you are my friend, why do you chase me? If you are not, why bring me carrots? You cannot be both. Please choose. Daffodella.',
  'Dear Daffodella, I thought you were laughing when I chased you! I can’t see much at all, really. I choose FRIEND, but how? Sadly, W. P.S. This splodge is drool.',
  'A note from {name}: Dear Wilberforce, Twice a day you bump into the post box. I think I know why. Your fringe covers your eyes! Here is a hair clip.',
  'Dear EVERYBODY, I CAN SEE! And Daffodella’s ears are flat. That means scared. Oh no. Cups twelve to nineteen. A squashed lettuce. That was me. W.',
  'Dear Daffodella, I am sorry. Now I choose friend ALL the time. My rules: 1. Look first. 2. Ask, “Is this fun for you too?” 3. Glue. Wilberforce.',
  'Dear Wilberforce, Apology accepted. The glued cups are wonky, and I love them. Let’s play chase. But this time, I chase YOU. Hares are fast. Fondly, Daffodella.',
  'POSTCARD: Dear {name}, Daffodella is VERY fast. Hares can run as fast as a car in town! I have not caught her once. Best game ever. Wagging, W.',
  'SIGN on Burrow Lane: TEA AT FOUR. Wipe paws. Mind the cups (all forty-one, slightly wonky). Guests: Daffodella, Wilberforce, Aunt Nebula and our Letter Carrier, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'NOTICE on the comet post box: Welcome, new Letter Carrier on Burrow Lane, {name}! Letters by star-scooter, twice a day. Ring the bell twice. Do NOT feed the post box.',
  'Dear New Neighbour, Hello! I am Wilberforce, a dog. I am very big and VERY fluffy. Here is a daisy. Want to play? Your best pal (probably), Wilberforce. P.S. Woof.',
  'Dear Mr. Slobberknot, Thank you for the daisy. It is slightly chewed. Come to tea on Tuesday at four. Wipe your paws. Mind my forty-one teacups. Yours politely, Daffodella Thimblefoot.',
  'Dear Daffodella, Tea was GREAT! Sorry about teacups twelve to nineteen. My tail did it. Then I chased you round the garden, the best game EVER. Again tomorrow? W. P.S. WOOF.',
  'Dear Wilberforce, It was not a game to me. You licked my ear (nice). Then you grabbed my best scarf and ran off (not nice). Which are you, friend or not? Damply, Daffodella.',
  'Dear Daffodella, FRIEND! Obviously! I gave you a big hug, didn’t I? Today I brought my favourite squeaky carrot. Squeak, squeak. Your best pal (extremely), W. P.S. Sorry about the lettuce.',
  'A LIST by Daffodella. Things Wilberforce did today: 1. Brought a carrot. Nice. 2. Sat on my lettuces. Not nice. 3. Licked my nose. Nice. 4. Chased me up Clover Hill. NOT NICE.',
  'Dear Aunt Nebula, I read your page in the Moon Gazette. My neighbour licks my ear, then chases me and grabs my things. Is he my friend or not? Yours, Muddled.',
  'MOON GAZETTE: Dear Muddled, A pal who is sweet one minute and rough the next is harder to trust than a grump. At least the grump is clear! Ask him to choose. Hoots, Aunt Nebula.',
  'Dear Wilberforce, If you are my friend, why do you chase me and grab my things? If you are not, why bring me carrots? You cannot be both. Please choose. Waiting, Daffodella.',
  'Dear Daffodella, I did not know! I thought you were laughing when I chased you. I can’t really tell. I can’t see much at all. I choose FRIEND, but how? Sadly, W. P.S. This splodge is drool.',
  'A note from {name}, clipped to the chewed gate: Dear Wilberforce, Twice a day you bump into the post box. I think I know why. Your fringe covers your eyes! Here is a hair clip.',
  'Dear EVERYBODY, I CAN SEE! Sky! Clouds! And Daffodella. Her ears are flat and her whiskers shake. That means scared. Oh no. Cups twelve to nineteen. A squashed lettuce. That was me.',
  'Dear Daffodella, I am sorry for the chasing, the scarf, the lettuce and the cups. Now I choose friend ALL the time. My rules: 1. Look first. 2. Ask, “Is this fun for you too?” 3. Glue.',
  'Dear Wilberforce, Apology accepted. The glued cups are very wonky, and I love them. Shall we play chase? But this time, I chase YOU. Hares are very fast. Fondly, Daffodella.',
  'POSTCARD: Dear {name}, Daffodella is VERY fast. Hares can run as fast as a car in town! I have not caught her once. Best game ever. And now we are friends ALL the time. Wagging, W.',
  'SIGN on Burrow Lane: TEA TODAY AT FOUR. Wipe paws. Mind the cups (all forty-one, slightly wonky). Guests: Daffodella, Wilberforce, Aunt Nebula and our very own Letter Carrier, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'NOTICE on the comet-shaped post box: Please welcome our new Letter Carrier on Burrow Lane, {name}! Letters by star-scooter, twice a day. Ring the bell twice. Do NOT feed the post box.',
  'Dear New Neighbour, Hello! I am Wilberforce, a dog. I am very big and VERY fluffy. I live at Number 3, with the chewed gate. Here is a daisy. Want to play? Your best pal (probably), Wilberforce. P.S. Woof.',
  'Dear Mr. Slobberknot, Thank you for the daisy. It is slightly chewed. You may come to tea on Tuesday at four. Please wipe your paws. I own forty-one teacups. Please mind them. Yours politely, Daffodella Thimblefoot.',
  'Dear Daffodella, Tea was GREAT! Sorry about teacups twelve to nineteen. My tail did it. Then I chased you round and round the garden, the best game EVER. Again tomorrow? Your best pal, W. P.S. WOOF.',
  'Dear Wilberforce, It was not a game to me. First you licked my ear (nice). Then you grabbed my best scarf and ran off with it (not nice). It came back soggy. Which are you, friend or not? Damply, Daffodella.',
  'Dear Daffodella, FRIEND! Obviously! I gave you a hug, didn’t I? A big one. Today I brought you my favourite squeaky carrot. Squeak, squeak. Your best pal (extremely), Wilberforce. P.S. Sorry about the lettuce.',
  'A LIST, by Daffodella Thimblefoot. Things Wilberforce did today: 1. Brought a squeaky carrot. (Nice.) 2. Sat on my lettuces. (Not nice.) 3. Licked my nose. (Nice.) 4. Chased me up Clover Hill. (NOT NICE.)',
  'Dear Aunt Nebula, I read your advice page in the Moon Gazette every week. My neighbour brings me presents and licks my ear. Then he chases me and grabs my things. Is he my friend or not? Yours, Muddled.',
  'MOON GAZETTE, Ask Aunt Nebula: Dear Muddled, A pal who is sweet one minute and rough the next is harder to trust than a grump. At least the grump is clear! Ask him to choose. Hoots, Aunt Nebula.',
  'Dear Wilberforce, If you are my friend, why do you chase me and grab my things? And if you are not my friend, why do you bring me carrots? You cannot be both. Please choose. Yours, waiting, Daffodella.',
  'Dear Daffodella, I did not know! I thought you were laughing when I chased you. I can’t really tell. I can’t see much at all, actually. I choose FRIEND, but I don’t know how. Sadly, W. P.S. This splodge is drool.',
  'A note from {name}, clipped to the chewed gate: Dear Wilberforce, I bring your post twice a day, and twice a day you bump into the post box. I think I know why. Your fringe covers your eyes! Here is a hair clip.',
  'Dear EVERYBODY, I CAN SEE! Sky! Clouds! The post box (sorry, post box)! And Daffodella. Her ears are flat and her whiskers shake. That means scared. Oh no. And cups twelve to nineteen, and a squashed lettuce. That was me.',
  'Dear Daffodella, I am sorry for the chasing, the scarf, the lettuce and the cups. From now on I choose friend, ALL the time. My new rules: 1. Look first. 2. Ask, “Is this fun for you too?” 3. Glue.',
  'Dear Wilberforce, Apology accepted. The glued cups are very wonky, and I love them. Tea on Tuesday? Also, I would like to play chase. But this time, I chase YOU. Hares are very fast. Fondly, Daffodella.',
  'POSTCARD: Dear {name}, Daffodella is VERY fast. Hares can run as fast as a car in town! I have not caught her once, and she has caught me thirty times. Best game ever. We are friends ALL the time now. Wagging, W.',
  'SIGN on Burrow Lane: TEA TODAY AT FOUR. Wipe paws. Mind the cups (all forty-one, slightly wonky). Chase after cake. Guests: Daffodella, Wilberforce, Aunt Nebula and our very own Letter Carrier, {name}.',
];

export default {
  id: 'wilberforce-slobberknot-is-your-best-pal-probably',
  title: 'Wilberforce Slobberknot Is Your Best Pal (Probably)',
  mood: 'daytime',
  genre: 'fablesTogether',
  voice: 'letters',
  touches: ['opposite-pals', 'grumpy-heart', 'kind-heroes'],
  source: { tale: 'The Dog and the Hare', origin: 'Aesop’s Fables (Townsend no. 182)' },
  blurb:
    'Wilberforce the enormous fluffy dog brings presents, licks ears, chases, and grabs scarves, all before lunch. Daffodella the very proper hare would like to know which kind of neighbour he is. {name}, the new Letter Carrier, reads the clues on every envelope and spots the real problem.',
  lesson: 'A real friend is kind all the time, not sweet one minute and rough the next.',
  artStyle:
    'Collage picture book made of real-looking paper: every page is a letter, note, list, postcard, newspaper clipping or sign laid on a tabletop or pinned to a gate, with each writer’s own paper and handwriting, plus small painted vignettes in cut-paper and watercolor beside it showing what really happened. Palette: clover green, buttercup yellow, postbox red and soft lilac, with a night-blue Moon Gazette masthead dotted with stars. Wilberforce Slobberknot is an enormous shaggy grey-and-white sheepdog with a thick fringe flopping completely over his eyes, a huge plumed wagging tail, a red collar with a bone tag and a squeaky orange carrot toy; he writes on torn brown paper in giant wobbly crayon, with paw prints and drool splodges. Daffodella Thimblefoot is a slim golden-brown hare with very long ears, reading glasses on a pearl chain, a lace collar and a long striped scarf; she writes on lilac notepaper in neat ink and keeps forty-one teacups on a dresser. Aunt Nebula is a round, wise grey owl with a star-speckled shawl in the Moon Gazette’s advice column. The child is the Letter Carrier with a red satchel, a postie cap and a star-scooter. Burrow Lane has Number 3 (chewed gate) and Number 4 (neat hedge) and a comet-shaped post box Wilberforce keeps bumping into. Visual gag: in every vignette until the hair clip, Wilberforce cannot see, so he bumps into the post box, steps on lettuces and knocks cups while beaming. After the clip (strawberry or rocket, as chosen) his big brown eyes appear for the first time.',
  scenes: [
    'A notice pinned to the comet-shaped post box on Burrow Lane; the child in a postie cap on a star-scooter with a red satchel.',
    'A torn brown-paper letter in giant crayon with a chewed daisy taped on; vignette: Wilberforce bumping into the post box, fringe over his eyes.',
    'A neat lilac letter on a tray; vignette: Daffodella in reading glasses polishing forty-one teacups on a dresser.',
    'A crayon letter with paw prints; vignette: teacups flying off a table as a huge tail wags, then Wilberforce chasing a startled Daffodella round the garden.',
    'A lilac letter with a wet blotch; vignette: Wilberforce running off with Daffodella’s long striped scarf, then handing it back soggy.',
    'A crayon letter with a squeaky carrot drawn on; vignette: Wilberforce proudly holding the carrot while sitting squarely on her lettuce patch.',
    'Daffodella’s numbered list with ticks and crosses; vignette strip of each thing happening, Daffodella looking dizzy.',
    'Daffodella writing to the Moon Gazette by candlelight; the child waiting with the satchel.',
    'A clipping from the star-speckled Moon Gazette with Aunt Nebula the owl in a shawl; a tiny drawing of hidden teacups.',
    'A firm lilac letter with “Please choose” underlined twice; Daffodella sealing it with a stamp.',
    'A crayon letter with a big drool splodge; vignette: Wilberforce slumped, fringe drooping, bumping into the gate.',
    'The child clipping a note to the chewed gate and holding up a hair clip; the post box in the background with a Wilberforce-shaped dent.',
    'Wilberforce with his fringe clipped up and big brown eyes wide, seeing for the first time: broken cups, squashed lettuce, Daffodella’s flat ears.',
    'A long crayon apology with a numbered rules list; vignette: Wilberforce carefully gluing teacups, tongue out in concentration.',
    'A lilac letter with a little smiley drawing; vignette: Daffodella in running shoes, stretching, a cheeky grin.',
    'A postcard to the child; vignette: Daffodella zooming past a puffing, grinning Wilberforce, motion lines everywhere.',
    'A painted sign on Burrow Lane; a garden tea party with wonky glued cups, Wilberforce, Daffodella, Aunt Nebula and the child, all laughing.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 7,
      ask: 'Daffodella is very muddled. What should {name} say: “Write to Aunt Nebula!” or “Have a cup of tea first”?',
      options: [
        {
          icon: '🦉',
          label: 'Write to Aunt Nebula',
          line: '“Write to Aunt Nebula!” says {name}. So Daffodella does.',
        },
        {
          icon: '🍵',
          label: 'Tea first',
          line: '“Tea first,” says {name}. Then Daffodella writes.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'Which hair clip should {name} give Wilberforce: a strawberry clip or a rocket clip?',
      options: [
        {
          icon: '🍓',
          label: 'Strawberry clip',
          line: 'Click! The strawberry clip holds the fringe up.',
        },
        {
          icon: '🚀',
          label: 'Rocket clip',
          line: 'Click! The rocket clip holds the fringe up.',
        },
      ],
    },
  ],
} satisfies StarterStory;
