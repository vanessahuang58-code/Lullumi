import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Squeeze! Sizzle!',
  'Rizo poses. ¡Olé!',
  'Un, dos, tres… clap!',
  'Stomp! Bonk!',
  'Twirl! Twang!',
  'FREEZE! Splash!',
  'Too long. Too bendy.',
  '{name} sees a circle.',
  'Curl up! Roll!',
  'Wiggle and roll!',
  '¡OLÉ!',
  'Dance, Rizo, dance!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is in Spain. Here people eat churros. They’re long, crunchy sticks of fried dough. You dip them in hot chocolate!',
  'Rizo is a long, straight churro. He hears people clapping, and he wants to dance! “¡Olé!” he shouts. That’s what you shout at a dance in Spain.',
  'One, two, three, clap your hands! In Spanish, that’s “un, dos, tres!” Rizo claps too. But he’s so long that he flops over. Oops!',
  'Un, dos, tres, stomp your feet! Rizo stomps. But he’s so long that he bumps into a lady and knocks her fan. Bonk!',
  'Un, dos, tres, twirl around! Rizo twirls and twirls. But he’s so long that he gets stuck in the guitar strings. Twang!',
  'FREEZE! Don’t move! Rizo stands very still. But then he wobbles… and wobbles… SPLASH! He falls in a cup of hot chocolate!',
  'Rizo climbs out. He’s sad, and he’s covered in chocolate. “I’m too long and too bendy to dance,” he says.',
  'But {name} sees something. When Rizo flops over, he bends into a circle. A circle can roll!',
  '“Curl up and roll!” says {name}. So Rizo makes himself into a circle. He rolls across the stage like a wheel! Whee!',
  'Now everybody dances! Un, dos, tres, everybody wiggle! Un, dos, tres, everybody roll!',
  'Then Rizo stops rolling. He stands up tall, and he doesn’t wobble at all. Everyone shouts, “¡OLÉ!”',
  'Now Rizo dances every morning. He claps, he stomps and he rolls. Un, dos, tres, ¡olé!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In a café under the arches of a big square in Madrid, churro dough is squeezed into hot oil. Sizzle! Cups of thick hot chocolate wait for dipping.',
  'Out comes Rizo, a long, straight churro who does EVERYTHING dramatically. He hears clapping in the square. He strikes a pose. “¡Olé!” He wants to dance flamenco!',
  'Sing it with me! Un, dos, tres, clap your hands! Clap, clap, clap-clap-clap! Rizo claps. But he is so long, he flops right over.',
  'Un, dos, tres, stomp your feet! Stomp, stomp! Rizo stomps, swings round and bonks Señora Pilar’s fan. She fans herself crossly.',
  'Un, dos, tres, twirl around! Rizo twirls, and twirls, and tangles himself in Ramón’s guitar strings. Twang, twing, twong!',
  'Now, FREEZE in a pose! Everyone freezes. Rizo poses, very dramatically, and wobbles, and wobbles… splash! Into a cup of hot chocolate.',
  'Rizo climbs out, chocolate dripping. “I’m too long and too bendy for flamenco,” he sighs. He doesn’t even say olé.',
  'But {name} has noticed something. Every time Rizo flops, he curls into a circle, just like the loop churros in the café window!',
  '“Curl up and roll!” says {name}. So Rizo curls into a loop and rolls across the stage like a wheel. Spin, spin, spin!',
  'Dance break! Un, dos, tres, everybody wiggle! Un, dos, tres, everybody roll! Señora Pilar rolls her fan. Ramón rolls his eyes, then laughs.',
  'Then Rizo stops, uncurls, and strikes his pose at exactly the right moment. And the whole square shouts back: “¡OLÉ!”',
  'Now Rizo dances in the square every morning. Un, dos, tres, clap, stomp, roll! He still says “¡Olé!” after he sneezes.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In a café under the stone arches of a big square in Madrid, churro dough is squeezed through a star-shaped nozzle into hot oil. Sizzle! That’s what gives churros their ridges. Cups of thick hot chocolate wait for dipping.',
  'Out comes Rizo, a long, straight churro who does EVERYTHING dramatically. Across the square, people are clapping a quick, sharp rhythm. Rizo strikes a pose. “¡Olé!” He wants to dance flamenco!',
  'Sing it with me! Un, dos, tres, clap your hands! Clap, clap, clap-clap-clap! Rizo claps along. But he is so long and so bendy that he flops right over, like a noodle having a nap.',
  'Un, dos, tres, stomp your feet! Stomp, stomp, stomp! Rizo stomps, swings round and bonks Señora Pilar’s fan right out of her hand. She fans herself very crossly with her other hand.',
  'Un, dos, tres, twirl around! Rizo twirls, and twirls, and twirls, and tangles himself in Ramón’s guitar strings. Twang, twing, twong! Ramón has never heard his guitar make that sound before.',
  'Now, FREEZE in a pose! Everyone freezes. Rizo strikes his most dramatic pose ever, and wobbles, and wobbles, and… splash! Right into a cup of hot chocolate. Only his feet stick out.',
  'Rizo climbs out, chocolate dripping from his ridges. “I’m too long and too bendy for flamenco,” he sighs, slumping on a saucer. He doesn’t even say olé. That’s how sad he is.',
  'But {name} has noticed something. Every time Rizo flops, he curls round into a circle, just like the loop-shaped churros in the café window. “Rizo,” says {name}, “your bendy is your dance!”',
  '“Curl up and roll!” says {name}. So Rizo curls his ends together into a loop and rolls across the stage like a wheel, faster and faster. Spin, spin, spin! The crowd gasps.',
  'Dance break! Un, dos, tres, everybody wiggle! Un, dos, tres, everybody roll! Señora Pilar spins her fan in circles. Ramón strums a rolling, tumbling tune. {name} rolls on the ground and laughs.',
  'Then Rizo stops, uncurls, and strikes his dramatic pose at exactly the right moment, on the very last beat. And the whole square shouts back, as loud as it can: “¡OLÉ!”',
  'Now Rizo dances in the square every morning, and Señora Pilar fans him when he gets hot. Un, dos, tres, clap, stomp, roll, ¡olé! He still says “¡Olé!” after he sneezes, though.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In a café under the stone arches of a big square in Madrid, churro dough is squeezed through a star-shaped nozzle into hot oil. Sizzle! That’s what gives churros their ridges. Cups of hot chocolate, so thick a spoon almost stands up, wait for dipping.',
  'Out comes Rizo, a long, straight churro who does EVERYTHING dramatically, even yawning. Across the square, people are clapping a quick, sharp flamenco rhythm. Rizo strikes a pose on the counter. “¡Olé!” He wants to dance flamenco!',
  'Sing it with me! Un, dos, tres, clap your hands! Clap, clap, clap-clap-clap! Rizo claps along. But he is so long and so bendy that he flops right over, like a noodle having a nap. The sugar on him goes everywhere.',
  'Un, dos, tres, stomp your feet! Stomp, stomp, stomp! Rizo stomps, swings round and bonks Señora Pilar’s fan right out of her hand. Señora Pilar, who fans herself even in winter, fans herself very crossly with her other hand.',
  'Un, dos, tres, twirl around! Rizo twirls, and twirls, and twirls, and tangles himself in Ramón’s guitar strings. Twang, twing, twong! Ramón has played guitar for forty years and has never heard it make that sound before.',
  'Now, FREEZE in a pose! Everyone freezes. Rizo strikes his most dramatic pose ever, one arm up, chin high, and wobbles, and wobbles, and… splash! Right into a cup of hot chocolate. Only his feet stick out.',
  'Rizo climbs out, chocolate dripping from every ridge. “I’m too long and too bendy for flamenco,” he sighs, slumping on a saucer. He doesn’t even say olé. That’s how sad he is.',
  'But {name} has been watching closely. Every time Rizo flops, he curls round into a circle, just like the loop-shaped churros in the café window. “Rizo,” says {name}, “your bendy isn’t a problem. Your bendy is your dance!”',
  '“Curl up and roll!” says {name}. So Rizo curls his two ends together into a loop and rolls across the stage like a wheel, faster and faster, sugar sparkling. Spin, spin, spin! The whole crowd gasps.',
  'Dance break! Un, dos, tres, everybody wiggle! Un, dos, tres, everybody roll! Señora Pilar spins her fan in circles. Ramón strums a rolling, tumbling tune. {name} rolls on the ground and laughs until there is sugar in both ears.',
  'Then Rizo stops, uncurls, and strikes his dramatic pose at exactly the right moment, on the very last beat of the song. For once, his pose is perfectly on time. And the whole square shouts back, as loud as it can: “¡OLÉ!”',
  'Now Rizo dances in the square every morning, and Señora Pilar fans him when he gets too warm. Un, dos, tres, clap, stomp, roll, ¡olé! He still says “¡Olé!” after he sneezes, and after he hiccups, and once after a pigeon landed on him.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In a café under the stone arches of a big square in Madrid, churro dough is squeezed through a star-shaped nozzle into bubbling oil. Sizzle! That’s what gives churros their ridges. Cups of hot chocolate, so thick that a spoon almost stands up in them, wait on the counter for dipping.',
  'Out comes Rizo, a long, straight churro who does EVERYTHING dramatically, even yawning, even blinking. Across the square, people are clapping a quick, sharp flamenco rhythm with their palms. Rizo strikes a pose on the counter. “¡Olé!” He has made up his mind: he will dance flamenco!',
  'Sing it with me! Un, dos, tres, clap your hands! Clap, clap, clap-clap-clap! Rizo claps along with all his might. But he is so long and so bendy that he flops right over, like a noodle having a nap. The sugar on him sprinkles everywhere.',
  'Un, dos, tres, stomp your feet! Stomp, stomp, stomp! Rizo stomps, swings round and bonks Señora Pilar’s painted fan right out of her hand. Señora Pilar, who fans herself even in winter, even indoors, fans herself very crossly with her other hand.',
  'Un, dos, tres, twirl around! Rizo twirls, and twirls, and twirls, and tangles himself in Ramón’s guitar strings like a sugary spider. Twang, twing, twong! Ramón has played guitar for forty years and has never heard it make that sound before.',
  'Now, FREEZE in a pose! Everyone freezes. Rizo strikes his most dramatic pose ever, one arm up, chin high, eyes closed, and wobbles, and wobbles, and wobbles… splash! Right into a cup of hot chocolate. Only his feet stick out, pointing at the sky.',
  'Rizo climbs out, chocolate dripping from every single ridge. “I’m too long and too bendy for flamenco,” he sighs, slumping on a saucer like a sad, sticky stick. He doesn’t even say olé. That’s how sad he is.',
  'But {name} has been watching closely the whole time. Every time Rizo flops, he curls round into a circle, just like the loop-shaped churros in the café window, the ones Madrid is famous for. “Rizo,” says {name}, “your bendy isn’t a problem. Your bendy is your dance!”',
  '“Curl up and roll!” says {name}. So Rizo curls his two ends together into a loop and rolls across the wooden stage like a wheel, faster and faster, sugar sparkling in the sunshine. Spin, spin, spin! The whole crowd gasps, and somebody drops a sandwich.',
  'Dance break! Un, dos, tres, everybody wiggle! Un, dos, tres, everybody roll! Señora Pilar spins her fan in circles. Ramón strums a rolling, tumbling tune he makes up on the spot. {name} rolls on the ground and laughs until there is sugar in both ears.',
  'Then Rizo stops, uncurls, and strikes his dramatic pose at exactly the right moment, on the very last beat of the song. For once in his whole life, his pose is perfectly on time. And the whole square shouts back, as loud as it can: “¡OLÉ!”',
  'Now Rizo dances in the square every morning, and Señora Pilar fans him when he gets too warm. Un, dos, tres, clap, stomp, roll, ¡olé! He still says “¡Olé!” after he sneezes, and after he hiccups, and once, very proudly, after a pigeon landed on his head.',
];

export default {
  id: 'the-dancing-churro',
  title: 'The Dancing Churro',
  mood: 'daytime',
  genre: 'cultures',
  voice: 'sing-along',
  touches: ['dance-break', 'silly-food'],
  blurb:
    'Rizo is a very dramatic churro in Madrid who wants to dance flamenco, but he’s too long and too bendy: he bonks a fan, tangles a guitar and lands in the hot chocolate. Clap, stomp and twirl along as {name} helps him find a dance that only a churro can do.',
  lesson: 'The thing you think is wrong with you might be the start of your own best move.',
  artStyle:
    'Lively, rhythmic ink-and-wash with splashes of bright watercolor and swirling motion lines, in warm terracotta, saffron, flamenco red and deep chocolate brown: a big square in Madrid ringed with stone arches and iron balconies, a café counter with a star-shaped churro press, cups of thick hot chocolate, loop-shaped churros in the window, a small wooden stage with a guitarist on a chair and a dancer in a ruffled polka-dot dress. Rizo is a long, ridged, sugar-dusted churro with expressive eyebrows and noodly arms, always mid-pose. Señora Pilar has a tall comb in her hair and a painted fan that never stops; Ramón is a gray-bearded guitarist with a patient face. Joyful, musical and silly, nothing scary.',
  scenes: [
    'A café under stone arches; churro dough squeezed into sizzling oil.',
    'Rizo striking a pose on the counter as clapping rises from the square.',
    'Rizo flopping over mid-clap like a sleepy noodle.',
    'Rizo stomping and bonking Señora Pilar’s fan away.',
    'Rizo tangled in Ramón’s guitar strings.',
    'Everyone frozen in poses; Rizo upside down in a cup of hot chocolate.',
    'Rizo slumped and dripping on a saucer.',
    '{name} pointing from Rizo to the loop churros in the window.',
    'Rizo curled in a loop, rolling across the stage like a wheel.',
    'Dance break: everyone wiggling and rolling, Pilar spinning her fan.',
    'Rizo’s perfect final pose; the whole square shouting olé.',
    'Rizo dancing in the morning sun, a pigeon on his head.',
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
      ask: 'How should {name} carry Rizo to the dancing?',
      options: [
        {
          icon: '🍦',
          label: 'In a paper cone',
          line: '{name} carries Rizo across the square in a paper cone.',
        },
        {
          icon: '🍽️',
          label: 'On a little saucer',
          line: '{name} carries Rizo across the square on a little saucer.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} do to cheer Rizo up?',
      options: [
        {
          icon: '🧻',
          label: 'Wipe off the chocolate',
          line: '{name} gently wipes the chocolate off Rizo with a napkin.',
        },
        {
          icon: '🤗',
          label: 'Give a gentle hug',
          line: '{name} gives Rizo a gentle, slightly sticky hug.',
        },
      ],
    },
  ],
} satisfies StarterStory;
