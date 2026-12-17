import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Dear Benny: best friends! {name}',
  'Dear {name}: moon?',
  'Note: hide the bag!',
  'Sign: STAY, rocket!',
  'Whoosh! Bye, Benny!',
  'Dear swing: sad.',
  'Dear moon: hi?',
  'Blink, blink!',
  'Blink back!',
  'Boing! Love, Benny',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Dear Benny, you are my best friend. {name}',
  'Dear {name}, we are moving to the moon! Benny P.S. Joke: the moon is full!',
  'Dear suitcase, please hide under the bed.',
  'SIGN: This rocket must stay right here!',
  'Whoosh! The rocket flies. Bye, Benny!',
  'Dear swing, I miss Benny. From {name}',
  'Dear Moon, is Benny up there?',
  '{name} blinks a flashlight at the moon.',
  'A tiny light blinks back. Hi, Benny!',
  'Dear {name}, here is a moon rock! Boing!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Dear Benny, you are my best friend. We swing, we share snacks and we build the best dens. Love, {name}',
  'Dear {name}, I have big news. My mom has a new job, polishing the moon. We are moving there. Sadly, Benny P.S. When I’m nervous I tell jokes. Why did the moon skip dinner? It was full!',
  'Dear suitcase, please stay under my bed and be very quiet. From {name}. (Benny’s mom found it.)',
  'SIGN ON THE ROCKET: Do NOT fly away! Signed, {name}, Lumi and Dream, and one hundred ribbons.',
  'But the rocket goes WHOOSH! The ribbons fly behind it like a rainbow tail. Benny waves. Bye, Benny!',
  'Dear empty swing, nothing is fun today. Snacks are not yummy. I miss Benny so much. From {name}',
  'Dear Moon, you are big and round and silver. Is Benny up there? Please say hi. From {name}',
  'Then {name} has an idea. A flashlight note! {name} blinks it at the moon. On, off. On, off.',
  'Far away, a tiny light blinks back. On, off. That means “Goodnight, {name}!” They blink it every night.',
  'Dear {name}, here is my new moon house, and a moon rock. Drop it! Love, Benny. Boing, boing, boing! P.P.S. Moon joke: it’s out of this world!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Dear Benny, you are my best friend in the whole street. We swing side by side, we share snacks, and we build the best blanket dens ever. Love from {name}. P.S. Don’t forget our secret handshake.',
  'Dear {name}, I have big news, and my lip is wobbly. My mom has a new job, polishing the moon to keep it shiny. We are moving there next week. From your best friend, Benny P.S. You know I tell jokes when I’m nervous, so here is one. Why did the moon skip dinner? It was already full! (Sorry. That one wasn’t very funny. I’m very nervous.)',
  'Dear Benny’s suitcase, please hide under my bed and don’t make a sound. Thank you. From {name}. (Note from Benny’s mom: Found it! Nice try, sweetie.)',
  'BIG SIGN ON THE FENCE: This rocket is NOT allowed to take off. Signed, {name}, Lumi the fox and Dream the bunny. Holding it down: one hundred ribbons.',
  'But on moving day, the rocket goes WHOOSH! The fence posts pop out, and the ribbons flutter behind it like a rainbow tail. Benny waves from the little round window. Bye, Benny!',
  'Dear empty swing, you creak when nobody sits on you. Snacks don’t taste nice. Dens are no fun alone. I feel sad and grumpy and a bit like crying. I miss Benny. From {name}',
  'Dear Moon, I can’t sleep. You are big and round and silver tonight. Benny is up there somewhere. Can you see him? Please say hi from me. Love, {name}',
  'Then {name} has an idea: a note made of light! {name} grabs a flashlight, points it at the moon and blinks it. On, off. On, off. Lumi and Dream hold their breath.',
  'Far, far away, on the edge of the moon, a tiny light blinks back. On, off. On, off. In blink talk, that means “Goodnight, best friend!” Now they blink it to each other every night.',
  'Dear {name}, here is a drawing of my new moon house, and a moon rock for you. Drop it and see! Love, Benny. P.S. Boing! (It bounced off every wall in {name}’s room.) P.P.S. I’m not nervous anymore, so this joke is just for fun. What do moon bears eat? Crater-loaf! ({name} laughed for the first time all week.)',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Dear Benny, you are my best friend in the whole street. We swing side by side, we share our snacks, and we build the best blanket dens ever made. Love from {name}. P.S. Don’t forget our secret handshake: three wiggles.',
  'Dear {name}, I have big news, and my lip is very wobbly. My mom has a new job, polishing the moon to keep it nice and shiny. We are moving there next week. From your best friend, Benny P.S. You know I tell jokes when I’m nervous, so here is one. Why did the moon skip dinner? It was already full! (Sorry. That one wasn’t very funny. I’m very nervous.)',
  'Dear Benny’s suitcase, please hide under my bed and don’t make a single sound. You are not going anywhere. Thank you. From {name}. (Note from Benny’s mom: Found it right away! Nice try, sweetie.)',
  'BIG SIGN ON THE GARDEN FENCE: This rocket is NOT allowed to take off. Not today, not ever. Signed, {name}, Lumi the fox and Dream the bunny. Holding it down: one hundred ribbons, tied very tight.',
  'But on moving day, the rocket goes WHOOSH! The fence posts pop right out of the ground, and the ribbons flutter behind it like a long rainbow tail. Benny waves from the little round window. Bye, Benny!',
  'Dear empty swing, you creak when nobody sits on you. Snacks don’t taste nice anymore. Dens are no fun to build alone. I feel sad and grumpy and a bit like crying, all at once. I miss Benny so much. From {name}',
  'Dear Moon, I can’t sleep. You are big and round and silver tonight, hanging over the rooftops. Benny is up there somewhere. Can you see him? Please say hi from me, and tell him I miss him. Love, {name}',
  'Then {name} has an idea: a note made of light! {name} grabs a flashlight, points it right at the moon and blinks it. On, off. On, off. On, off. Lumi and Dream press their noses to the glass and hold their breath.',
  'Far, far away, on the very edge of the moon, a tiny light blinks back. On, off. On, off. In blink talk, that means “Goodnight, best friend!” Now they blink it to each other every single night, across the whole sky.',
  'Dear {name}, here is a drawing of my new moon house, and a moon rock for you. Drop it and see what happens! Love, Benny. P.S. Boing! (It bounced off every wall and the ceiling of {name}’s room. Boing, boing, boing!) P.P.S. I’m not nervous anymore, so this joke is just for fun. What do moon bears eat? Crater-loaf! ({name} laughed for the first time all week.)',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Dear Benny, you are my best friend in the whole street, maybe in the whole world. We swing side by side, we share our snacks, and we build the best blanket dens ever made. Love from {name}. P.S. Don’t forget our secret handshake: three wiggles and a growl.',
  'Dear {name}, I have big news, and my lip is very wobbly while I write it. My mom has a new job, polishing the moon to keep it nice and shiny for everybody. We are moving there next week. From your best friend forever, Benny P.S. You know I tell jokes when I’m nervous, so here is one. Why did the moon skip dinner? It was already full! (Sorry. That one wasn’t very funny. I’m very nervous.)',
  'Dear Benny’s suitcase, please hide under my bed, behind the dusty slippers, and don’t make a single sound. You are not going anywhere. Thank you very much. From {name}. (Note from Benny’s mom: Found it right away! Moms always do. Nice try, sweetie.)',
  'BIG SIGN ON THE GARDEN FENCE: This rocket is NOT allowed to take off. Not today, not tomorrow, not ever. Signed, {name}, Lumi the fox and Dream the bunny. Holding it down: one hundred colorful ribbons, tied very, very tight.',
  'But on moving day, the rocket goes WHOOSH! The fence posts pop right out of the ground, and the ribbons flutter behind it like a long rainbow tail. Benny presses his paw to the little round window and waves. Bye, Benny!',
  'Dear empty swing, you creak in the wind when nobody sits on you. Snacks don’t taste nice anymore. Dens are no fun to build alone. I feel sad and grumpy and a bit like crying, all mixed up together. I miss Benny so very much. From {name}',
  'Dear Moon, I can’t sleep at all. You are big and round and silver tonight, hanging just above the rooftops. Benny is up there somewhere. Can you see him? Please say hi from me, and tell him I still have our handshake. Love, {name}',
  'Then {name} has an idea: a note made of light! {name} grabs a flashlight, points it right at the moon and blinks it. On, off. On, off. On, off. Lumi and Dream press their noses against the cold glass and hold their breath.',
  'Far, far away, on the very edge of the moon, a tiny light blinks back. On, off. On, off. In blink talk, that means “Goodnight, best friend!” They are far apart, but they are still best friends. Now they blink it to each other every single night, across the whole sky.',
  'Dear {name}, here is a drawing of my new moon house, and a moon rock for you. Drop it and see what happens! Your best friend, Benny. P.S. Boing! (It bounced off every wall, the ceiling and the lamp of {name}’s room. Boing, boing, boing!) P.P.S. I’m not nervous anymore, so this joke is just for fun. What do moon bears eat? Crater-loaf! ({name} laughed for the first time all week.)',
];

export default {
  id: 'best-friend-who-moved-to-the-moon',
  title: 'The Best Friend Who Moved to the Moon',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    '{name}’s best friend Benny the bear is moving away, all the way to the moon! {name} hides Benny’s suitcase and ties the rocket down with ribbons, but the rocket goes WHOOSH.',
  lesson: 'When a friend moves far away, you can miss them and still stay friends.',
  artStyle:
    'Tender, whimsical picture-book art in soft watercolor and colored pencil with a storybook-space feel: a cozy street with two swings and a blanket den, a sweet bear cub and his mom, a little round-windowed rocket tied to a garden fence with a hundred colorful ribbons that flutter behind it like a rainbow tail as it lifts off, an empty swing creaking, a big silver moon over rooftops, a child at a bedroom window blinking a flashlight, a tiny light blinking back from a little house on the moon’s edge, a parcel with a moon stamp and a bouncing moon rock. Soft blues, silver, warm lamp gold and ribbon brights. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Bittersweet, hopeful and clear.',
  scenes: [
    'The child and Benny the bear cub swinging side by side and building a blanket den.',
    'Benny with a wobbly lip sharing his news; a picture of the moon in his paws.',
    'The child sneaking Benny’s suitcase under a bed; Benny’s mom finding it.',
    'The child, Lumi the orange fox and Dream the white bunny tying a hundred ribbons from a little rocket to the fence.',
    'The rocket whooshing up, fence posts popping, ribbons fluttering like a rainbow tail; Benny waving.',
    'An empty swing creaking; the child sitting sadly.',
    'Nighttime: the child at the window looking at a big silver moon.',
    'The child blinking a flashlight at the moon; Lumi and Dream with noses to the glass.',
    'A tiny light blinking back from a little house on the moon’s edge.',
    'A parcel with a moon stamp; a moon rock bouncing off walls and ceiling.',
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
      ask: 'What should {name} give Benny before he goes: a friendship bracelet, or a drawing of them together?',
      options: [
        {
          icon: '📿',
          label: 'A bracelet',
          line: '{name} ties a friendship bracelet on Benny’s paw. But {name} still wants him to stay.',
        },
        {
          icon: '🖍️',
          label: 'A drawing',
          line: '{name} draws them both on the swings. But {name} still wants Benny to stay.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What helps {name} feel a little better: a hug from Dream, or swinging slowly on Benny’s swing?',
      options: [
        {
          icon: '🤗',
          label: 'A hug from Dream',
          line: 'Dream gives {name} a soft, long hug. It helps a little bit.',
        },
        {
          icon: '🪢',
          label: 'Swing on his swing',
          line: '{name} swings slowly on Benny’s swing, remembering. It helps a little bit.',
        },
      ],
    },
  ],
} satisfies StarterStory;
