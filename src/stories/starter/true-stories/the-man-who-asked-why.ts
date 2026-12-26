import type { PageTexts, StarterStory } from '../types';

// A true story guided by Bramble the hedgehog, who worries that her questions
// are silly: Socrates of Athens, who spent his days in the marketplace asking
// big questions, and never wrote a book. Told as why after why.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Bramble has a question, {name}.',
  'Long ago. A boy. Socrates!',
  'Bare feet. Old cloak.',
  'Off to the market!',
  'Why? Why? Why?',
  'He did not know either!',
  'Buzz, buzz, little fly!',
  'No book! Not one!',
  'Teachers ask why, too.',
  'Ask away, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Bramble the hedgehog has a question for {name}. But what if it is silly?',
  'Long ago in sunny Greece, there lived a boy named Socrates.',
  'Socrates grew up. He walked in bare feet and wore one old cloak.',
  'Every day he went to the busy market. He did not go to shop.',
  'He went to ask questions. “What is brave?” And then: “Why?”',
  'Socrates did not know the answers either. That is why he asked!',
  'Some people got grumpy. Socrates buzzed on, like a busy little fly.',
  'Socrates never wrote a book. His students wrote down what he said.',
  'Today teachers still ask “Why?” to help children think.',
  'Why is a wonderful word. No question is silly, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Bramble the hedgehog has a question for {name}. But her prickles are all bunched up. “What if my question is silly?” she whispers.',
  'Why worry, Bramble? Almost 2,500 years ago, in the sunny city of Athens in Greece, there lived a boy named Socrates who loved questions.',
  'Why was he easy to spot when he grew up? He walked everywhere in bare feet and wore the same old cloak. He did not care about fancy things.',
  'Why did he go to the busy marketplace every day? Not for olives. Not for fish. He went to talk with people.',
  'He asked big questions. “What does it mean to be brave?” Someone would answer. Then Socrates would smile and ask, “Why?”',
  'Why did he ask so much? Because Socrates said he did not know the answers either! Asking was his way of finding out.',
  'Why did some people get grumpy? Questions can be hard work! Socrates said he was like a little buzzing fly that keeps a sleepy horse awake.',
  'Why can’t we read a book by Socrates? He never wrote one! His students, like Plato, wrote down his talks for us.',
  'Why do teachers ask so many questions today? They learned it from Socrates. A good question helps you think for yourself.',
  'Bramble’s prickles go soft. “Why is the moon round?” she asks out loud. See, {name}? No question is silly. Why not ask one too?',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Bramble the hedgehog has a question for {name}. But her prickles are all bunched up. “What if my question is silly?” she whispers. “What if everyone laughs?”',
  'Why worry, Bramble? Almost 2,500 years ago, in the sunny city of Athens in Greece, there lived a boy named Socrates. His father cut stone, and his mother helped babies be born. And Socrates? He loved questions.',
  'Why was he easy to spot when he grew up? He walked everywhere in bare feet, even on cold days, and wore the same old cloak. He had a round, turned-up nose, and he made jokes about it himself.',
  'Why did he go to the busy marketplace every day? Not for olives. Not for fish. Not for a new pot. Socrates went to talk with people: bakers, soldiers, poets, anyone at all.',
  'He asked big questions. “What does it mean to be brave?” “What makes a good friend?” Someone would answer. Then Socrates would smile, think it over and ask, “Why?”',
  'Why did he ask so much? Because Socrates said he did not know the answers either! He said the one thing he knew for sure was how much he did not know. Asking was his way of finding out.',
  'Why did some people get grumpy? Thinking hard is hard work! Socrates said he was like a little buzzing fly that keeps a big, sleepy horse awake. But many young people loved his questions and followed him everywhere.',
  'Why can’t we read a book by Socrates? He never wrote one. Not a single page! Luckily, his students remembered. One of them, named Plato, wrote down the talks like little plays.',
  'Why do teachers ask so many questions today? They learned it from Socrates! Instead of just telling you the answer, a good question helps you think it out for yourself.',
  'Bramble’s prickles go soft. “Why is the moon round?” she asks, right out loud. Nobody laughs. See, {name}? No question is silly. Socrates would be very pleased. Why not ask one too?',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Bramble the hedgehog has a question for {name}. But her prickles are all bunched up, the way they get when she worries. “What if my question is silly?” she whispers. “What if everyone laughs? What if there is no answer at all?”',
  'Why worry, Bramble? Almost 2,500 years ago, in the sunny city of Athens in Greece, there lived a boy named Socrates. His father was a stonecutter, and his mother was a midwife, which means she helped babies be born. And Socrates? More than anything, he loved questions.',
  'Why was he easy to spot when he grew up? He walked everywhere in bare feet, even on cold days, and wore the same old cloak all year. He had a round, turned-up nose and big eyes, and he made jokes about his looks himself. Fancy things did not interest him one bit.',
  'Why did he go to the busy marketplace every day? Not for olives. Not for fish. Not for a new pot. Socrates went to talk with people: bakers, soldiers, poets, shoemakers, anyone at all. The marketplace was where the whole city met.',
  'He asked big questions. “What does it mean to be brave?” “What makes a good friend?” “What is fair?” Someone would answer, quite sure of it. Then Socrates would smile, think it over and gently ask, “Why?” And after that answer, another “Why?”',
  'Why did he ask so much? Because Socrates said he did not know the answers either! He said the one thing he knew for sure was how much he did not know. People say he sometimes stood still for hours, just thinking, while everyone walked around him.',
  'Why did some people get grumpy? Thinking hard is hard work, and nobody likes to find out they were wrong! Socrates said he was like a little buzzing fly that keeps a big, sleepy horse awake. But many young people loved his questions and followed him all over the city.',
  'Why can’t we read a book by Socrates? He never wrote one. Not a single page! He liked talking face to face much more. Luckily, his students remembered. One of them, named Plato, wrote down the talks like little plays, with Socrates asking the questions.',
  'Why do teachers ask so many questions today? They learned it from Socrates! Asking question after question to help someone think is even named after him. Instead of just telling you the answer, a good question helps you find it for yourself.',
  'Bramble’s prickles go soft. “Why is the moon round?” she asks, right out loud. Nobody laughs. Somebody says, “Good question!” See, {name}? No question is silly. Every “why” is a little door, and Socrates spent his whole life opening them. Why not open one too?',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Bramble the hedgehog has a question for {name}. But her prickles are all bunched up, the way they get when she worries. “What if my question is silly?” she whispers. “What if everyone laughs? What if there is no answer at all? What if I should just keep quiet?” Oh, Bramble. There once was a man who would have loved every one of those questions.',
  'Why worry, Bramble? Almost 2,500 years ago, in the sunny city of Athens in Greece, there lived a boy named Socrates. His father was a stonecutter, and his mother was a midwife, which means she helped babies be born. Athens was full of new buildings, plays and ideas, and people loved to talk. And Socrates? More than anything in the world, he loved questions.',
  'Why was he easy to spot when he grew up? He walked everywhere in bare feet, even on cold days, and wore the same old cloak all year round. He had a round, turned-up nose and big eyes, and he cheerfully made jokes about his own looks. Fancy clothes, gold and fine dinners did not interest him one bit. Ideas did.',
  'Why did he go to the busy marketplace every single day? Not for olives. Not for fish. Not for a new pot. Socrates went to talk with people: bakers, soldiers, poets, shoemakers, anyone at all who would stop for a moment. The marketplace was where the whole city met, so it was the perfect place to find someone to think with.',
  'He asked big questions. “What does it mean to be brave?” “What makes a good friend?” “What is fair?” Someone would answer, quite sure of it. Then Socrates would smile, think it over and gently ask, “Why?” And after that answer, another “Why?” Bit by bit, both of them would see that the question was much bigger than it looked.',
  'Why did he ask so much? Because Socrates said he did not know the answers either! He said the one thing he knew for sure was how much he did not know, and that knowing this is where being wise begins. People say he sometimes stood still for hours and hours, just thinking, while everyone walked around him like a river around a rock.',
  'Why did some people get grumpy? Thinking hard is hard work, and nobody likes to find out they were wrong in front of their friends! Socrates said he was like a little buzzing fly that keeps a big, sleepy horse awake. But many young people loved his questions. They followed him all over the city, listening, arguing and laughing.',
  'Why can’t we read a book by Socrates? He never wrote one. Not a single page! He liked talking face to face much more. Luckily, his students remembered. One of them, named Plato, wrote down the talks like little plays, with Socrates asking the questions. Socrates said he was a bit like his mother: she helped babies be born, and he helped ideas be born.',
  'Why do teachers ask so many questions today? They learned it from Socrates! Asking question after question to help someone think is called the Socratic method, after him. Instead of just handing you the answer, a good question lets you find it for yourself. And an answer you find yourself is one you never forget.',
  'Bramble’s prickles go soft. “Why is the moon round?” she asks, right out loud. Nobody laughs. Somebody says, “Good question!” and somebody else says, “I was wondering that too.” See, {name}? No question is silly. Every “why” is a little door, and Socrates spent his whole life opening them, barefoot and smiling. Why not open one too?',
];

export default {
  id: 'the-man-who-asked-why',
  title: 'The Man Who Asked Why: The True Story of Socrates',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'Bramble the hedgehog is afraid her question is silly, so she and {name} meet Socrates, the barefoot thinker of ancient Athens who asked “Why?” in the marketplace all day and never wrote a single book.',
  lesson:
    'True facts: Socrates lived in Athens almost 2,500 years ago, taught by asking questions, wrote nothing himself and is known through students such as Plato; asking “why” is how thinking starts, and no question is silly.',
  artStyle:
    'Warm, cheerful history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). Bramble is a small round hedgehog whose prickles bunch up tight when she worries and lie soft when she is calm. The history pages show ancient Athens almost 2,500 years ago: white stone columns, a hill with a temple far off, a busy open-air marketplace with olives, fish, clay pots and striped awnings, all in honey, terracotta and sky-blue washes. Socrates is a friendly, round-faced man with a turned-up nose, a short beard, bare feet and one plain old cloak, always smiling with a hand raised mid-question. Little golden question marks float through the pictures like fireflies.',
  scenes: [
    'Bramble the hedgehog beside the child, prickles bunched up tight, a tiny golden question mark hovering shyly over her head.',
    'Ancient Athens in the sun: a boy watching his father chip at a block of stone, a temple on a hill far behind.',
    'Grown-up Socrates strolling down a street in bare feet and an old cloak, smiling, his turned-up nose in the air.',
    'A busy marketplace with stalls of olives, fish and clay pots; Socrates walking straight past them toward a group of people.',
    'Socrates chatting with a baker and a soldier, golden question marks floating up between them.',
    'Socrates standing perfectly still, thinking, chin in hand, while the crowd flows around him; a bird has landed on his head.',
    'A big sleepy horse with one eye opening as a tiny fly buzzes by; young people following Socrates and laughing.',
    'A young student, Plato, sitting under a tree writing on a scroll while Socrates talks nearby.',
    'A cozy classroom today: a teacher asking a question and children with hands up, golden question marks over their heads.',
    'Bramble with her prickles lying soft, asking her question out loud under a round moon, the child beside her, question marks glowing like lanterns.',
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
      ask: 'Which big question would {name} ask in the marketplace: what is brave, or what makes a good friend?',
      options: [
        {
          icon: '🦁',
          label: 'What is brave?',
          line: '“What is brave?” asks {name}. Ooh, a big one! And guess what Socrates would say?',
        },
        {
          icon: '🤝',
          label: 'What is a friend?',
          line: '“What makes a good friend?” asks {name}. Ooh, a big one! And guess what Socrates would say?',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What will {name} ask “why” about first: the sky, or a bug?',
      options: [
        {
          icon: '🌤️',
          label: 'The sky',
          line: '“Why is the sky blue?” asks {name}. That gives Bramble a brave idea.',
        },
        {
          icon: '🐞',
          label: 'A bug',
          line: '“Why do ladybugs have spots?” asks {name}. That gives Bramble a brave idea.',
        },
      ],
    },
  ],
  voice: 'curious-why',
  touches: ['ask-why', 'feelings-strategy', 'you-can-be'],
} satisfies StarterStory;
