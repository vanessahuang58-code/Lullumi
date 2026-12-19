import type { PageTexts, StarterStory } from '../types';

// A true book about ancient Rome told by Barnaby the bear, who is always
// sleepy and grumpy in the mornings: a huge city on seven hills, long straight
// roads, aqueducts carrying water, warm public baths, the Pantheon's concrete
// dome, Roman numerals, street-food counters, and the Latin words and month
// names we still use.
//
// Facts checked against: Britannica, "ancient Rome," "Roman road system,"
// "aqueduct," "thermae," "Pantheon," "Roman numeral" and "July"; Smithsonian
// Magazine on the thermopolium found at Pompeii (2020). Left out: battles,
// gladiators and the volcano.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Yaaawn. Hi, {name}. I’m Barnaby.',
  'A big, busy city!',
  'Long, straight roads!',
  'Water on bridges!',
  'Warm baths! Ahhh!',
  'A round roof! A hole!',
  'I, II, III, IV, V!',
  'Hot food! Yum!',
  'Ursus! That’s me!',
  'Good morning, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Yaaawn. Hi, {name}. I’m Barnaby the bear. Mornings make me grumpy. Let’s visit ancient Rome.',
  'Long ago, Rome was a giant city on seven hills, full of busy people.',
  'The Romans built long, straight stone roads, all the way across the land.',
  'They built tall stone bridges called aqueducts to carry water to the city.',
  'They went to big public baths, with hot rooms, warm rooms and cold pools. Ahhh!',
  'They built a temple with a giant round roof, and a big hole on top to let in the sun.',
  'They wrote numbers with letters: I, V and X. You can see them on clocks today!',
  'They bought hot food at street counters, like a snack shop!',
  'They spoke Latin. In Latin, “bear” is “ursus.” That’s me!',
  'Roads, baths and snacks. Maybe mornings aren’t so bad, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Yaaawn. Hi, {name}. I’m Barnaby the bear. Mornings make me grumpy, and this one is extra early. But I heard the ancient Romans had warm baths. Let’s go see.',
  'About 2,000 years ago, Rome was a giant city built on seven hills in Italy. About a million people lived there!',
  'The Romans built long, straight stone roads, more than 50,000 miles of them, so people and carts could travel far. Some are still used today!',
  'They built tall stone bridges called aqueducts. Water flowed along the top, gently downhill, from the mountains to the city fountains.',
  'Romans loved the public baths, with a hot room, a warm room and a cold pool. People went there to wash, swim and chat with friends. Ahhh, warm!',
  'They built the Pantheon, a temple with a giant round concrete roof and a big round hole on top to let in the sunshine. It’s nearly 1,900 years old and still standing!',
  'Romans wrote numbers with letters: I for one, V for five and X for ten. You can still see them on clocks and in book chapters today!',
  'In Roman towns, people bought hot food at street counters, a bit like a snack shop. Some counters still have their painted pictures!',
  'Romans spoke Latin, and lots of our words come from it. In Latin, “bear” is “ursus.” The Great Bear in the stars is “Ursa Major.” That’s me, but bigger!',
  'Roads, water, warm baths and snacks. Do you know what, {name}? Maybe mornings aren’t so bad after all. Especially with a warm bath.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Yaaawn. Hi, {name}. I’m Barnaby the bear. Mornings make me grumpy, and this one is extra early, and my nightcap is crooked. Hmph. But I heard the ancient Romans had warm baths and hot snacks. Let’s go and see if that’s true.',
  'About 2,000 years ago, Rome was a giant city built on seven hills by a river in Italy. About a million people lived there, in houses and in tall apartment buildings, and the streets were busy from early morning.',
  'The Romans built long, straight stone roads, more than 50,000 miles of them, so people, carts and messengers could travel far. They put stone markers along the way to show the distance. Some Roman roads are still used today!',
  'They built tall stone bridges called aqueducts. Water flowed along a channel on the top, sloping gently downhill all the way, from the mountains to fountains, homes and baths in the city.',
  'Romans loved the public baths, with a hot steamy room, a warm room and a cold pool. People went there to wash, swim, exercise, read and chat with friends. Ahhh, warm! Now this is my kind of place.',
  'They built the Pantheon, a temple with a giant round concrete roof and a big round hole on top to let in the sunshine, and sometimes the rain. It’s nearly 1,900 years old and still standing!',
  'Romans wrote numbers with letters: I for one, V for five, X for ten, L for fifty and C for a hundred. You can still see Roman numerals on clocks and in book chapters today!',
  'In Roman towns, people bought hot food at street counters, a bit like a snack shop, with big pots set into the counter. Some counters still have their bright painted pictures of ducks and chickens!',
  'Romans spoke Latin, and lots of our words come from it. In Latin, “bear” is “ursus.” The Great Bear in the stars is called “Ursa Major.” That’s me, but bigger! Even the months July and August are named after Roman leaders.',
  'Roads, water, warm baths and hot snacks. Do you know what, {name}? Maybe mornings aren’t so bad after all. Especially mornings with a warm bath. Now, where did I put my towel?',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Yaaawn. Hi, {name}. I’m Barnaby the bear. Mornings make me grumpy, and this one is extra early, my nightcap is crooked, and my toast was cold. Hmph. But I heard the ancient Romans had warm baths and hot snacks. Let’s go and see if that’s true. Slowly.',
  'About 2,000 years ago, Rome was a giant city built on seven hills beside the river Tiber in Italy. About a million people lived there, in houses and in tall apartment buildings, and the streets were noisy and busy from very early in the morning. Too early, if you ask me.',
  'The Romans built long, straight stone roads, more than 50,000 miles of them, so people, carts and messengers could travel far. They laid layers of gravel and stone, and put milestones along the way to show the distance. Some Roman roads are still used today!',
  'They built tall stone bridges called aqueducts. Water flowed along a channel on the top, sloping very gently downhill the whole way, from the mountains to fountains, homes and baths in the city. No pumps, just clever planning.',
  'Romans loved the public baths, with a hot steamy room, a warm room and a cold pool. Fires under the floor kept it toasty. People went there to wash, swim, exercise, read and chat with friends. Ahhh, warm! Now this is my kind of place.',
  'They built the Pantheon, a temple with a giant round concrete roof and a big round hole on top, called the oculus, which means “eye,” to let in the sunshine, and sometimes the rain. It’s nearly 1,900 years old and still standing, thanks to very strong Roman concrete!',
  'Romans wrote numbers with letters: I for one, V for five, X for ten, L for fifty, C for a hundred and M for a thousand. So XII is twelve! You can still see Roman numerals on clocks, in book chapters and at the end of films today.',
  'In Roman towns, people bought hot food at street counters, a bit like a snack shop, with big clay pots set into the counter to keep things warm. Some counters still have their bright painted pictures of ducks and chickens on the front!',
  'Romans spoke Latin, and lots of our words come from it. In Latin, “bear” is “ursus.” The Great Bear in the stars is called “Ursa Major.” That’s me, but bigger and sparklier! Even the months July and August are named after two Roman leaders, Julius and Augustus.',
  'Roads, water, warm baths, round roofs and hot snacks. Do you know what, {name}? Maybe mornings aren’t so bad after all. Especially mornings with a warm bath and a snack. Now, where did I put my towel?',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Yaaawn. Hi, {name}. I’m Barnaby the bear. Mornings make me grumpy, and this one is extra early, my nightcap is crooked, my toast was cold, and a bird sang right outside my window. Loudly. Hmph. But I heard the ancient Romans had warm baths and hot snacks. Let’s go and see if that’s true. Slowly.',
  'About 2,000 years ago, Rome was a giant city built on seven hills beside the river Tiber in Italy. About a million people lived there, in houses and in tall apartment buildings, and the streets were noisy and busy from very early in the morning, with carts, sellers and shouting. Too early, if you ask me.',
  'The Romans built long, straight stone roads, more than 50,000 miles of them, so people, carts and messengers could travel far. They laid layers of sand, gravel and big flat stones, curved in the middle so rain ran off, and put milestones along the way to show the distance. Some Roman roads are still used today!',
  'They built tall stone bridges called aqueducts. Water flowed along a channel on the top, sloping very, very gently downhill the whole way, sometimes for dozens of miles, from the mountains to fountains, homes and baths in the city. No pumps at all, just clever planning and careful measuring.',
  'Romans loved the public baths, with a hot steamy room, a warm room and a cold pool. Fires under the floor sent warm air through gaps beneath the tiles to keep it toasty. People went there to wash, swim, exercise, read, play games and chat with friends. Ahhh, warm! Now this is my kind of place.',
  'They built the Pantheon, a temple with a giant round concrete roof and a big round hole on top, called the oculus, which means “eye,” to let in the sunshine, and sometimes the rain, which drains away through little holes in the floor. It’s nearly 1,900 years old and still standing, thanks to very strong Roman concrete!',
  'Romans wrote numbers with letters: I for one, V for five, X for ten, L for fifty, C for a hundred and M for a thousand. So XII is twelve, and MM is two thousand! You can still see Roman numerals on clocks, in book chapters and at the end of films today.',
  'In Roman towns, people bought hot food at street counters, a bit like a snack shop, with big clay pots set into the counter to keep stews and drinks warm. Some counters still have their bright painted pictures of ducks and chickens on the front, so you know what’s cooking!',
  'Romans spoke Latin, and lots of our words come from it, like “animal,” “bonus” and “video.” In Latin, “bear” is “ursus.” The Great Bear in the stars is called “Ursa Major.” That’s me, but bigger and sparklier! Even the months July and August are named after two Roman leaders, Julius and Augustus.',
  'Roads, water, warm baths, round roofs and hot snacks. Do you know what, {name}? Maybe mornings aren’t so bad after all. Especially mornings with a warm bath and a snack, and a friend to share them with. Now, where did I put my towel? And is it nap time yet?',
];

export default {
  id: 'ancient-rome-roads-and-baths',
  title: 'Ancient Rome: Roads, Baths and Snacks',
  mood: 'daytime',
  genre: 'ancientWorlds',
  blurb:
    'Barnaby the bear is grumpy in the morning, so he visits ancient Rome, where people built long straight roads, aqueducts, warm public baths, the Pantheon’s giant dome, Roman numerals and street-food counters. {name} helps Barnaby find out that mornings aren’t so bad.',
  lesson:
    'True facts: ancient Rome, about 2,000 years ago, was a city of about a million people on seven hills; Romans built over 50,000 miles of roads, aqueducts, heated public baths and the concrete-domed Pantheon; they wrote Roman numerals, sold hot food at street counters, spoke Latin (ursus = bear; Ursa Major = Great Bear), and July and August are named after Julius Caesar and Augustus.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with an ancient Roman palette: terracotta red, marble white, olive green, warm stone gold and Mediterranean blue, with a little mosaic border. Barnaby is a big round brown bear in a striped pajama nightcap that sits crooked, always mid-yawn in the mornings, hugging a small teddy bear; he narrates from a corner of each page. The pages show ancient Rome: the city on seven hills at sunrise, a long straight stone road with a milestone, a tall arched aqueduct, steamy public baths with a warm pool, the Pantheon’s dome with sunlight through its round hole, Roman numerals on a stone, a painted street-food counter with clay pots, Latin words and the Great Bear stars. Peaceful.',
  scenes: [
    'Barnaby the bear yawning in his crooked nightcap at sunrise, grumpy; the child offering him a cup of something warm.',
    'Ancient Rome on its seven hills at sunrise, with red roofs, tall apartment buildings and busy streets.',
    'A long, straight stone road stretching over the hills, with a milestone and a cart rolling along.',
    'A tall stone aqueduct of many arches carrying water across a valley toward the city.',
    'Steamy Roman baths with a warm pool and mosaic floors; Barnaby sighing happily in the warm water.',
    'Inside the Pantheon, a beam of sunshine pouring through the round hole in the giant dome.',
    'Roman numerals I, V, X, L and C carved in stone, and a clock face with Roman numerals; the child counting.',
    'A Roman street-food counter painted with ducks and chickens, big clay pots of warm food; Barnaby sniffing.',
    'The Latin word “ursus” glowing, and the Great Bear constellation in the sky looking just like Barnaby.',
    'Barnaby wrapped in a towel, smiling, with the child, the sun high over Rome.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'At the Roman baths, which pool should {name} try first: the warm pool, or the cold pool?',
      options: [
        {
          icon: '♨️',
          label: 'Warm pool',
          line: '{name} slides into the warm pool. Ahhh! Barnaby sighs, “Good choice.”',
        },
        {
          icon: '🧊',
          label: 'Cold pool',
          line: '{name} jumps in the cold pool. Brrr! Barnaby is suddenly wide awake.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'The snack counter smells so good! What should {name} pick: warm bread, or honey cakes?',
      options: [
        {
          icon: '🍞',
          label: 'Warm bread',
          line: '{name} picks warm bread and shares it with Barnaby. Munch, munch.',
        },
        {
          icon: '🍯',
          label: 'Honey cakes',
          line: '“Honey cakes!” says {name}. Barnaby’s eyes go very, very wide.',
        },
      ],
    },
  ],
  voice: 'wry-first-person',
  touches: ['talks-to-reader', 'grumpy-heart', 'ask-why'],
} satisfies StarterStory;
