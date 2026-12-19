import type { PageTexts, StarterStory } from '../types';

// A true story told by Bramble the hedgehog, a worrier whose prickles pop up
// when she is nervous: how a very shy boy grew up to be Mahatma Gandhi, who
// changed India by peaceful ways, like spinning his own cloth and walking all
// the way to the sea to make salt.
//
// Facts checked against: Britannica, "Mahatma Gandhi"
// (https://www.britannica.com/biography/Mahatma-Gandhi) and "Salt March"
// (https://www.britannica.com/event/Salt-March); United Nations,
// "International Day of Non-Violence" (https://www.un.org/en/observances/non-violence-day).
// Gandhi wrote in his autobiography that as a boy he ran home from school so
// nobody would talk to him. Left out: prison, violence against marchers, his
// death.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! I’m Bramble.',
  'A shy boy. Run home!',
  'Unfair! Help, gently.',
  'No hitting. Be calm.',
  'Spin, spin, spin!',
  'Walk, walk, walk!',
  'Salt! From the sea!',
  'India is free!',
  'Kind and calm.',
  'Brave and gentle!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Bramble. When I worry, my prickles pop up.',
  'Long ago in India, a boy named Mohandas was very, very shy.',
  'He grew up and saw some rules were unfair. He wanted to help.',
  'He said, “No hitting. No hurting. We can be calm and brave.”',
  'He spun thread on a little wheel and made his own clothes.',
  'One rule said you could not make your own salt. So he walked to the sea!',
  'Lots of people walked too. He picked up salt from the beach.',
  'Years later, India was free to make its own rules.',
  'People called him Gandhi, the great soul. His ideas went all over the world.',
  'Brave can be gentle and quiet. My prickles go down, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! I’m Bramble the hedgehog. I worry a lot, and when I do, my prickles pop straight up. Here’s a story about someone shy, like me!',
  'About 150 years ago in India, a boy named Mohandas Gandhi was so shy that he ran home after school so nobody would talk to him.',
  'He grew up and went far away to learn to be a lawyer. Everywhere he went, he saw rules that were unfair, and he wanted to help.',
  'Back then, India was ruled by Britain, a country far away. Gandhi said, “We can change unfair rules without hitting or hurting anyone.”',
  'He sat at a little spinning wheel and spun cotton thread to make his own cloth. Soon people all over India were spinning too!',
  'An unfair rule said people in India could not make their own salt. So, in 1930, Gandhi walked all the way to the sea!',
  'He walked for 24 days. Thousands of people joined him. At the beach, he picked up a little salt, calmly and peacefully.',
  'People all over the world heard about it. Many years later, in 1947, India became free to make its own rules.',
  'People called him Mahatma, which means “great soul.” His birthday is now a day for peace all around the world.',
  'So brave doesn’t have to be loud, {name}. It can be calm and gentle. Look, my prickles are going down!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! I’m Bramble the hedgehog. I worry about lots of things, and when I do, my prickles pop straight up like a pincushion. That’s why I love this true story. It’s about someone who was shy, just like me.',
  'About 150 years ago in India, a boy named Mohandas Gandhi was so shy that he ran straight home after school, so nobody would try to talk to him.',
  'He grew up and traveled far away to London to learn to be a lawyer. Later, in South Africa and back home in India, he saw rules that were very unfair to people, and he decided to help.',
  'Back then, India was ruled by Britain, a country far away. Gandhi had a big idea: we can change unfair rules without hitting, shouting or hurting anyone. We can be calm, honest and brave together.',
  'Every day, he sat at a little spinning wheel and spun cotton into thread to make his own simple cloth. Soon people all over India were spinning too, making their own clothes instead of buying them.',
  'One unfair rule said that people in India could not make their own salt from the sea. They had to buy it and pay extra. So, in 1930, when he was 60 years old, Gandhi set off to walk all the way to the sea!',
  'He walked for 24 days, about 240 miles. Every day, more people joined, until there were thousands. At the beach, Gandhi bent down and picked up a little lump of salt, calmly and peacefully.',
  'People all over the world heard about the salt walk. Many years later, in 1947, India became free to make its own rules.',
  'People called him Mahatma, which means “great soul.” His peaceful ideas helped people in other countries too. His birthday, October 2, is now a day for peace all around the world.',
  'So now I know, {name}. Brave doesn’t have to be loud. It can be calm, gentle and quiet, like a shy boy who kept walking. Look, my prickles are going all the way down.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! I’m Bramble the hedgehog. I worry about lots of things, like thunder, and being late, and whether my socks match. When I worry, my prickles pop straight up like a pincushion. That’s why I love this true story. It’s about someone who was shy, just like me.',
  'About 150 years ago, in a seaside town in India, a boy named Mohandas Gandhi was born. He was so shy that he ran straight home after school every day, so nobody would try to talk to him.',
  'He grew up and traveled all the way to London to learn to be a lawyer. Later, working in South Africa and then back home in India, he saw rules that were very unfair to people, and he decided he had to help.',
  'Back then, India was ruled by Britain, a country far away across the sea. Gandhi had a big idea: we can change unfair rules without hitting, shouting or hurting anyone. We can refuse to follow them, calmly and honestly, all together.',
  'Every day, he sat at a little wooden spinning wheel and spun cotton into thread to make his own simple cloth. Soon people all over India were spinning too, proudly making their own clothes instead of buying cloth from far away.',
  'One unfair rule said that people in India were not allowed to make their own salt from the sea. Everyone needs salt! They had to buy it and pay extra money to the rulers. So, in 1930, when he was 60 years old, Gandhi set off to walk all the way to the sea.',
  'He walked for 24 days, about 240 miles, with a long walking stick. Every day, more and more people joined, until there were thousands. At the beach in Dandi, Gandhi bent down and picked up a little lump of salt, calmly and peacefully. Just salt!',
  'Newspapers all over the world told the story of the salt walk, and people everywhere started listening. Many years later, in 1947, India became free to make its own rules.',
  'People called him Mahatma, which means “great soul,” and many in India call him Bapu, which means “father.” His peaceful ideas helped people in other countries stand up for fairness too. His birthday, October 2, is now a day for peace all around the world.',
  'So now I know, {name}. Brave doesn’t have to be loud. It can be calm, gentle and quiet, like a shy boy who just kept walking. I can be worried and brave at the same time! Look, my prickles are going all the way down.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! I’m Bramble the hedgehog. I worry about lots of things: thunder, being late, whether my socks match, and whether worrying about my socks is making me late. When I worry, my prickles pop straight up like a pincushion. That’s why I love this true story. It’s about someone who was shy, just like me.',
  'About 150 years ago, in a seaside town called Porbandar in India, a boy named Mohandas Gandhi was born. He was so shy that he ran straight home after school every day, so nobody would try to talk to him. He wrote that himself, many years later!',
  'He grew up and sailed all the way to London to learn to be a lawyer. Later, working in South Africa for over twenty years and then back home in India, he saw rules that were very unfair to people because of where they came from. And the shy boy decided he had to help.',
  'Back then, India was ruled by Britain, a country far away across the sea. Gandhi had a big, brave idea: we can change unfair rules without hitting, shouting or hurting anyone. We can simply refuse to follow them, calmly and honestly, all together, and never give up.',
  'Every day, he sat at a little wooden spinning wheel and spun soft cotton into thread to make his own simple cloth. Soon people all over India were spinning too, proudly making their own clothes instead of buying cloth shipped from far away. The spinning wheel became a symbol of being free.',
  'One unfair rule said that people in India were not allowed to collect or make their own salt from the sea, even though the sea was right there. They had to buy it and pay extra money to the rulers. So, in 1930, when he was 60 years old, Gandhi announced that he would walk all the way to the sea.',
  'He walked for 24 days, about 240 miles, leaning on a long walking stick. Every day, more and more people joined, until a river of thousands was walking with him. At the beach in Dandi, Gandhi bent down and picked up a little lump of salt from the sand, calmly and peacefully. Just salt! And yet the whole world noticed.',
  'Newspapers everywhere told the story of the salt walk, and people all over the world started listening to India. It took many more years of patient, peaceful work, but in 1947 India became free to make its own rules.',
  'People called him Mahatma, which means “great soul,” and many in India still call him Bapu, which means “father.” His peaceful ideas helped people in other countries stand up for fairness too, like Martin Luther King Jr. in America. His birthday, October 2, is now a day for peace all around the world.',
  'So now I know, {name}. Brave doesn’t have to be loud or fierce. It can be calm, gentle and quiet, like a shy boy who just kept walking, one step at a time. I can be worried and brave at the very same time! Look at that: my prickles are going all the way down.',
];

export default {
  id: 'gandhi-and-the-long-walk-to-the-sea',
  title: 'Gandhi and the Long Walk to the Sea',
  mood: 'daytime',
  genre: 'trueLeaders',
  blurb:
    'Bramble the hedgehog, a big worrier, tells the true story of a boy so shy he ran home from school, who grew up to be Mahatma Gandhi and changed India peacefully, with a spinning wheel and a 24-day walk to the sea. {name} walks along.',
  lesson:
    'True facts: Gandhi was very shy as a boy, became a lawyer, spun his own cloth, led the 24-day Salt March in 1930 to protest an unfair salt law, and used only peaceful ways; India became independent in 1947, and October 2 is the International Day of Non-Violence. Brave can be calm and gentle.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with soft homespun colours: cotton white, dusty road ochre, sea turquoise, marigold orange and leaf green. Bramble is a small round hedgehog with a pink nose and a little satchel; her prickles stand straight up when she is worried and lie smooth when she is calm. She narrates from a corner of each page. The history pages show India about 150 to 95 years ago: young Mohandas as a shy schoolboy with a slate, grown Gandhi as a slim lawyer in a suit, then as the familiar gentle older man with round glasses, a simple white shawl and a walking stick, a wooden spinning wheel, villagers spinning, a long line of walkers on a dusty road under palm trees, and the beach at Dandi. Everything is calm and peaceful: no police, no fighting.',
  scenes: [
    'Bramble the hedgehog with every prickle standing straight up, hiding behind a big leaf; the child kneeling to say hello.',
    'A seaside town in India long ago; a small shy schoolboy hurrying home with a slate under his arm, peeking back over his shoulder.',
    'Grown-up Gandhi as a slim young lawyer in a dark suit on a ship deck, then frowning thoughtfully at a sign of unfair rules.',
    'Gandhi, now older with round glasses and a white shawl, speaking calmly to a crowd sitting peacefully on the ground.',
    'Gandhi sitting cross-legged at a wooden spinning wheel, thread spinning out; behind him, families in villages spinning too.',
    'Gandhi with his walking stick at the start of a dusty road, a few people beside him, the far-away sea drawn as a blue line on the horizon.',
    'A long, long line of walkers under palm trees, then Gandhi on a sunny beach bending to pick up a sparkly lump of salt; the child holding a little salt too.',
    'People around the world reading newspapers with a drawing of the salt walk; then a joyful crowd in India waving flags in 1947.',
    'A gentle portrait of Gandhi smiling, surrounded by peace doves and children from many countries holding hands.',
    'Bramble walking hand in hand with the child along a calm beach at sunset, her prickles smooth and flat, footprints behind them.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'It’s a very long walk to the sea. What should {name} bring: a walking stick, or a water bottle?',
      options: [
        {
          icon: '🦯',
          label: 'A walking stick',
          line: '{name} takes a long walking stick, just like Gandhi’s, and off they go.',
        },
        {
          icon: '💧',
          label: 'A water bottle',
          line: '{name} fills a water bottle to the top, and off they go.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'When something feels unfair, what peaceful thing could {name} do first: talk it out calmly, or write a letter about it?',
      options: [
        {
          icon: '🗣️',
          label: 'Talk it out',
          line: '“I’d talk it out, calmly,” says {name}. Gandhi would have liked that.',
        },
        {
          icon: '✉️',
          label: 'Write a letter',
          line: '“I’d write a letter,” says {name}. Gandhi wrote thousands of letters!',
        },
      ],
    },
  ],
  voice: 'tender-lyrical',
  touches: ['talks-to-reader', 'feelings-strategy', 'you-can-be'],
} satisfies StarterStory;
