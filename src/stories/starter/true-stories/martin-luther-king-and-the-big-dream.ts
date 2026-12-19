import type { PageTexts, StarterStory } from '../types';

// A true story told by Nova the cat, who likes people to ask before they hug
// her and cares a lot about being treated with respect: how Martin Luther
// King Jr. used his big voice and peaceful ways to help change unfair rules
// in America, and shared his dream with the whole country.
//
// Facts checked against: The King Center, "About Dr. King"
// (https://thekingcenter.org/about-tkc/martin-luther-king-jr/); Britannica,
// "Martin Luther King, Jr." (https://www.britannica.com/biography/Martin-Luther-King-Jr)
// and "Montgomery bus boycott" (https://www.britannica.com/event/Montgomery-bus-boycott);
// Nobel Prize, "The Nobel Peace Prize 1964". The childhood friend story is
// from his own writing. Left out: jail, violence, his death.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! I’m Nova.',
  'A boy! Martin!',
  'Can’t play? Unfair!',
  'A big, big voice!',
  'Walk, walk! No bus!',
  'March! Hold hands!',
  'I have a dream!',
  'My dream too!',
  'Fair rules now!',
  'Together! Kind!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Nova. I like friends to ask before they hug me.',
  'Long ago in America, a boy named Martin loved words and big ideas.',
  'Unfair rules said some kids could not play or go to school together.',
  'Martin grew up and became a preacher with a big, warm voice.',
  'People stopped riding the unfair buses. They walked for a whole year!',
  'Martin led peaceful marches. No hitting, no hurting. Just walking together.',
  'He told a huge crowd, “I have a dream!” A dream of fairness for all.',
  'What a good dream, {name}! Big dreams can change the world.',
  'Because of Martin and many brave people, unfair rules changed.',
  'Everyone should be treated with kindness and respect. Even cats!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! I’m Nova the cat. I like my friends to ask before they hug me. Being treated with respect matters a lot!',
  'About 95 years ago in Atlanta, in America, a boy named Martin Luther King Jr. was born. He loved words, books and singing.',
  'Back then, unfair rules kept Black people and white people apart. One day, Martin’s friend wasn’t allowed to play with him anymore. Martin felt so sad.',
  'Martin grew up to be a preacher. He had a big, warm voice, and he used it to say, “Everyone should be treated fairly!”',
  'On the buses in one city, Black riders had unfair rules. So people stopped riding. They walked, for over a year, until the rules changed!',
  'Martin led peaceful marches. He said, “No hitting. No hurting. We can change things by being calm, brave and kind.”',
  'In 1963, he spoke to a giant crowd in Washington. He said, “I have a dream,” a dream that all children could be friends.',
  'What a wonderful dream, {name}! Martin knew that big dreams, shared out loud, can change the world.',
  'Because of Martin and many brave people, unfair rules changed. He even won a big prize for peace.',
  'Now there’s a special day to remember Martin every January. Everyone deserves kindness and respect, {name}. And cats like to be asked first!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! I’m Nova the cat. I like my friends to ask before they hug me or pick me up. Being treated with respect matters a lot to me. This true story is about someone who cared about respect for everybody.',
  'About 95 years ago, in the city of Atlanta in America, a boy named Martin Luther King Jr. was born. He loved words so much that he said them out loud just to hear how they sounded!',
  'Back then, in many places in America, unfair rules kept Black people and white people apart. When Martin was little, his white friend’s parents said the boys couldn’t play together anymore. Martin felt so hurt and sad.',
  'Martin grew up to be a preacher, like his father. He had a big, warm, wonderful voice, and he used it to tell everyone, “All people should be treated fairly and with respect!”',
  'In the city of Montgomery, the buses had unfair rules for Black riders. After a brave woman named Rosa Parks refused to give up her seat, people stopped riding the buses. They walked and shared rides for over a year, until the rules changed!',
  'Martin led peaceful marches, with people walking together, singing and holding signs. He said, “No hitting. No hurting. We can change things by being calm, brave and kind.”',
  'In 1963, more than 200,000 people gathered in Washington, D.C. Martin stood up and said, “I have a dream!” He dreamed that one day, children of every color would hold hands as friends.',
  'What a wonderful dream, {name}! Martin knew that a dream shared out loud can grow, as more and more people start dreaming it too.',
  'Because of Martin and many, many brave people who worked together, unfair laws were changed. In 1964, Martin won the Nobel Peace Prize.',
  'Now, every January, America has a special holiday to remember Dr. King. Everyone deserves kindness, fairness and respect, {name}. And by the way, cats like to be asked before a hug. Thank you!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! I’m Nova the cat. I like my friends to ask before they hug me or pick me up, because being treated with respect matters a lot to me. This true story is about someone who wanted respect and fairness for absolutely everybody.',
  'About 95 years ago, in the city of Atlanta in America, a boy named Martin Luther King Jr. was born. He loved words so much that he said big ones out loud just to hear how they sounded, and he dreamed of one day having a voice that people would listen to.',
  'Back then, in many places in America, unfair rules kept Black people and white people apart, at schools, in restaurants, even at drinking fountains. When Martin was little, his white friend’s parents said the two boys couldn’t play together anymore. Martin felt so hurt and confused.',
  'Martin grew up to be a preacher, like his father and grandfather. He had a big, warm, wonderful voice, and he used it to tell everyone, “All people should be treated fairly and with respect, no matter the color of their skin!”',
  'In the city of Montgomery, the buses had unfair rules for Black riders. After a brave woman named Rosa Parks refused to give up her seat, Martin helped lead the people in a bus boycott. They walked, biked and shared rides for over a year, until the rules changed!',
  'Martin led many peaceful marches, with thousands of people walking together, singing songs and holding signs. He had learned from Gandhi in India. “No hitting. No hurting,” he said. “We can change things by being calm, brave and kind.”',
  'In 1963, more than 200,000 people gathered in Washington, D.C., for a giant march. Martin stood in front of the Lincoln Memorial and said, “I have a dream!” He dreamed that one day, children of every color would hold hands as sisters and brothers.',
  'What a wonderful dream, {name}! Martin knew that a dream shared out loud can grow and grow, as more and more people start dreaming it too. That’s how big changes begin.',
  'Because of Martin and many, many brave people who worked together, new laws were passed that made unfair rules against the law. In 1964, Martin won the Nobel Peace Prize. He was only 35!',
  'Now, every January, America has a special holiday to remember Dr. King, and lots of people spend it helping others. Everyone deserves kindness, fairness and respect, {name}. And by the way, cats like to be asked before a hug. Thank you for asking!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! I’m Nova the cat. I like my friends to ask before they hug me, pick me up or squish my cheeks, because being treated with respect matters a lot to me. Some friends think that’s fussy. I think it’s fair. This true story is about someone who wanted respect and fairness for absolutely everybody.',
  'About 95 years ago, in the city of Atlanta in America, a boy named Martin Luther King Jr. was born. He loved words so much that he collected big ones and said them out loud just to hear how they sounded. He told his mother that one day he would have big words too.',
  'Back then, in many places in America, unfair rules kept Black people and white people apart: at schools, in restaurants, on buses, even at drinking fountains. When Martin was six, his white best friend’s parents said the two boys couldn’t play together anymore. Martin felt so hurt and confused, and he never forgot it.',
  'Martin grew up to be a preacher, like his father and grandfather. He had a big, warm, wonderful voice that could make a whole room go quiet, and he used it to tell everyone, “All people should be treated fairly and with respect, no matter the color of their skin!”',
  'In the city of Montgomery, the buses had unfair rules for Black riders. After a brave woman named Rosa Parks calmly refused to give up her seat, Martin helped lead the people in a bus boycott. For 381 days, they walked, biked and shared rides instead of taking the bus, until the rules changed!',
  'Martin led many peaceful marches, with thousands of people walking together, singing songs and holding signs. He had studied the ideas of Gandhi in India. “No hitting. No hurting. No hating,” he said. “We can change things by being calm, brave and kind, even when it’s hard.”',
  'In 1963, more than 200,000 people gathered in Washington, D.C., for a giant march. Martin stood in front of the Lincoln Memorial and said, “I have a dream!” He dreamed that one day his four little children would be judged by who they were inside, and that children of every color would hold hands as sisters and brothers.',
  'What a wonderful dream, {name}! Martin knew that a dream shared out loud can grow and grow, as more and more people start dreaming it too. Dreams turn out to be a little bit catching, in the very best way. That’s how big changes begin.',
  'Because of Martin and many, many brave people who worked together, new laws were passed in 1964 and 1965 that made those unfair rules against the law. In 1964, Martin won the Nobel Peace Prize. He was only 35, the youngest person ever to win it at that time!',
  'Now, every January, America has a special holiday to remember Dr. King, and lots of people spend it helping their neighbors. Everyone deserves kindness, fairness and respect, {name}. That’s a dream worth sharing. And by the way, cats like to be asked before a hug. Thank you for asking!',
];

export default {
  id: 'martin-luther-king-and-the-big-dream',
  title: 'Martin Luther King Jr. and the Big Dream',
  mood: 'daytime',
  genre: 'trueLeaders',
  blurb:
    'Nova the cat, who likes to be asked before a hug, tells the true story of Martin Luther King Jr., who used his big, warm voice and peaceful marches to change unfair rules, and shared his dream with the whole country. {name} gets to share a dream too.',
  lesson:
    'True facts: Martin Luther King Jr. (born 1929) led the Montgomery bus boycott and peaceful marches, gave the “I Have a Dream” speech in 1963, and won the Nobel Peace Prize in 1964; America remembers him each January. Everyone deserves fairness and respect, and peaceful ways can change unfair rules.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with a hopeful palette: warm brick red, church-window blue, sunshine yellow, spring green and soft cream. Nova is a slim blue-grey cat with a white chest and a tidy tail; she narrates from a corner of each page, sometimes holding up a little “ask first” paw. The history pages show America about 95 to 60 years ago: young Martin as a bright-eyed boy with books in Atlanta, a sad moment by a fence with his friend, grown Martin as a preacher with a warm smile in a suit, people walking to work in Montgomery instead of riding the bus, peaceful marchers singing and holding hands with signs, and the huge crowd at the Lincoln Memorial reflecting pool. Calm and hopeful: no police, no anger.',
  scenes: [
    'Nova the cat holding up one paw politely as if to say “ask first”; the child smiling and holding out a hand.',
    'A brick house and church in Atlanta long ago; little Martin reading a big book out loud on the front steps, words floating out like bubbles.',
    'Two little boys on either side of a garden fence, one Black and one white, waving sadly; a grown-up calling one of them away.',
    'Grown-up Martin Luther King Jr. as a preacher in a suit, speaking warmly from a church pulpit, the congregation smiling.',
    'People walking to work along a sunny city street, an empty bus rolling past; friends sharing rides in cars; the child walking with them.',
    'A peaceful march: rows of people of many colors walking arm in arm, singing, holding signs that say FAIRNESS and FREEDOM.',
    'A huge crowd stretching along the long reflecting pool to the Lincoln Memorial; Martin at the microphone, arms open, saying “I have a dream.”',
    'Dream bubbles floating up over the crowd, each with a picture of a dream; the child looking up, dreaming a dream too.',
    'Martin smiling and holding up a golden peace medal; children of every color holding hands in a big circle around him.',
    'Nova and the child at a sunny community clean-up day, planting flowers with neighbors; Nova purring as the child asks before giving her a gentle hug.',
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
      ask: 'Nobody is riding the unfair buses. How should {name} get across town: walk with friends, or share a ride?',
      options: [
        {
          icon: '🚶',
          label: 'Walk with friends',
          line: '{name} walks across town with friends, singing all the way.',
        },
        {
          icon: '🚗',
          label: 'Share a ride',
          line: '{name} squeezes into a neighbor’s car, and they share the ride across town.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What is {name}’s dream for the world: that everyone plays together, or that everyone is kind?',
      options: [
        {
          icon: '🤝',
          label: 'Everyone plays together',
          line: '“My dream is that everyone plays together!” says {name}.',
        },
        {
          icon: '💛',
          label: 'Everyone is kind',
          line: '“My dream is that everyone is kind!” says {name}.',
        },
      ],
    },
  ],
  voice: 'tender-lyrical',
  touches: ['talks-to-reader', 'you-can-be', 'shout-along'],
} satisfies StarterStory;
