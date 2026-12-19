import type { PageTexts, StarterStory } from '../types';

// A true story told by Plato the lion, who roars when his feelings get big and
// is learning to pause and ask a question instead: how Plato of Athens learned
// from Socrates, the teacher who asked questions, and started the Academy in an
// olive grove. The first and last pages are the namesake star notes.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A star! Plato is named after a thinker!',
  'Hi, {name}! I’m Plato. ROAR!',
  'Long ago, a boy in Greece.',
  'He wrestled! Big shoulders!',
  'A teacher with bare feet!',
  'He asked big questions!',
  'Stop. Think. Ask.',
  'Plato wrote it all down.',
  'A school under olive trees!',
  'Friends think together.',
  'We still ask big questions!',
  'A star for you! An olive-leaf crown!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Fun star! Plato the lion is named after a real thinker. Let’s find out who!',
  'Hi, {name}! I’m Plato. When I’m upset, I roar. I’m learning to ask instead.',
  'Long ago in Athens, in Greece, a boy was born.',
  'He loved to wrestle. People say his nickname, Plato, meant “broad.”',
  'One day he met Socrates, a teacher with bare feet.',
  'Socrates did not give answers. He asked big questions!',
  'Plato listened and thought. A good question helps you understand.',
  'Plato wrote the questions and answers down in books.',
  'Then he started a school under the olive trees.',
  'There, friends talked about numbers, stars and big questions.',
  'Today a school can be called an academy, after Plato’s school.',
  'Now you know! Plato the lion earns an olive-leaf crown!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Fun star! Did you know? Plato the lion was named after a real thinker named Plato. Let’s find out why!',
  'Hi, {name}! I’m Plato. I have BIG feelings. When I’m upset, I roar! I’m learning a new way: paws down, breathe slow, ask a question.',
  'About twenty-four hundred years ago, in the sunny city of Athens, in Greece, a boy was born. People say his real name was Aristocles.',
  'He loved to wrestle! People say “Plato” was a nickname that meant “broad,” maybe for his broad shoulders. Nobody knows for sure.',
  'One day, young Plato met a teacher named Socrates. Socrates walked around the market in bare feet, talking with everyone.',
  'Socrates did not tell people the answers. He asked questions! What is brave? What is fair? What makes a good friend?',
  'Plato listened, and thought, and asked questions back. He learned that a good question helps you understand. Even a lion can try it!',
  'Plato did not want those talks to be forgotten. So he wrote them down, like little plays, with Socrates as the star.',
  'Then Plato had a big dream: a place to think together. He started a school in a grove of olive trees. It was called the Academy.',
  'At the Academy, friends talked about numbers, stars and big questions. One student, Aristotle, stayed for twenty years!',
  'Today, people still read Plato’s books. And a school can still be called an academy, after his school in the olive trees.',
  'Now you know why I’m called Plato! Paws down, breathe slow, ask a question. You earned me an olive-leaf crown, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Fun star! Did you know? Plato the lion was named after a real thinker named Plato, who started one of the first schools. Turn the page to find out how!',
  'Hi, {name}! I’m Plato. I have BIG feelings. When I’m upset, I roar so loudly that the leaves shake! I’m learning a new way. It goes: paws down, breathe slow, ask a question, then I’ll know.',
  'About twenty-four hundred years ago, in the sunny city of Athens, in Greece, a boy was born. People say his real name was Aristocles. That is a lot of name for a little boy!',
  'He grew up strong, and he loved to wrestle. People say “Plato” was a nickname that meant “broad,” maybe because of his broad shoulders. Nobody knows for sure, but the nickname stuck forever.',
  'One day, young Plato met a teacher named Socrates. Socrates did not have a classroom. He walked around the busy market in bare feet, talking with anyone who would stop.',
  'Socrates did not tell people the answers. He asked questions instead! What is brave? What is fair? What makes a good friend? Then he asked, “Are you sure?” and everybody had to think again.',
  'Plato listened, and thought, and asked questions back. He stayed close to Socrates for years. He learned that a good question helps you understand much better than a loud voice does. Hmm. Even a lion can try that!',
  'Plato did not want those wonderful talks to be forgotten. So he wrote them down, like little plays. In almost every one, Socrates is the star, asking question after question.',
  'Then Plato had a big dream: a place where people could think together. Just outside Athens, there was a quiet grove of olive trees. There he started his school. It was called the Academy.',
  'At the Academy, friends talked about numbers, shapes, stars and big questions. A young man named Aristotle came to learn, and he stayed for twenty years! He became a famous thinker too.',
  'Today, people all over the world still read Plato’s books and argue kindly about his ideas. And a school can still be called an academy, after his school in the olive trees.',
  'Now you know why I’m called Plato! When my feelings get big, {name}, I try it his way: paws down, breathe slow, ask a question, then I’ll know. You earned me an olive-leaf crown!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Fun star! Did you know? Plato the lion was named after a real thinker named Plato, who lived in Greece long ago. He loved big questions so much that he started a school for them, one of the first schools of its kind. Turn the page to find out how!',
  'Hi, {name}! I’m Plato. I have BIG feelings. When I’m upset, I roar so loudly that the leaves shake and the birds fly off! I’m learning a new way, and I made it into a rhyme. It goes: paws down, breathe slow, ask a question, then I’ll know.',
  'About twenty-four hundred years ago, in the sunny city of Athens, in Greece, a boy was born. Old stories say his real name was Aristocles. That is a lot of name for a little boy! He grew up in a city full of plays, poems, markets and people who loved to talk.',
  'He grew up strong, and he loved to wrestle. People say “Plato” was a nickname that meant “broad,” and that his wrestling coach gave it to him because of his broad shoulders. Nobody knows for sure, but the nickname stuck forever.',
  'One day, young Plato met a teacher named Socrates. Socrates did not have a classroom or a desk. He walked around the busy market in bare feet and a plain old cloak, talking with anyone who would stop: bakers, builders, poets and children.',
  'Socrates did not tell people the answers. He asked questions instead! What is brave? What is fair? What makes a good friend? When someone answered, he asked, “Are you sure? How do you know?” and everybody had to think all over again.',
  'Plato listened, and thought, and asked questions back. He stayed close to Socrates for years. He learned that saying “I don’t know yet” is a fine place to start, and that a good question helps you understand much better than a loud voice does. Hmm. Even a lion can try that!',
  'Plato did not want those wonderful talks to be forgotten. So he wrote them down, like little plays, with people talking back and forth. In almost every one, Socrates is the star, asking question after question. Plato wrote dozens of them, and we still have them today.',
  'Then Plato had a big dream: a place where people could think together, day after day. Just outside the walls of Athens, there was a quiet grove of olive trees. There he started his school. It was called the Academy, after the name of the grove.',
  'At the Academy, friends talked about numbers, shapes, stars and big questions, and nobody had to agree right away. A young man named Aristotle came to learn when he was seventeen, and he stayed for twenty years! He became a famous thinker too.',
  'Plato’s school went on for hundreds of years. Today, people all over the world still read his books and argue kindly about his ideas. A school can still be called an academy, after the olive grove. And the famous story of the lost island of Atlantis? It comes from Plato’s books!',
  'Now you know why I’m called Plato! When my feelings get big, {name}, I try it the thinker’s way: paws down, breathe slow, ask a question, then I’ll know. A question is quieter than a roar, and it works much better. And look: you earned me an olive-leaf crown!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Fun star! Did you know? Plato the lion was named after a real thinker named Plato, who lived in Greece long ago. He loved big questions so much that he started a school for them under the olive trees, one of the first schools of its kind anywhere. Turn the page to find out how a young wrestler became one of the most famous thinkers in the world!',
  'Hi, {name}! I’m Plato. I have BIG feelings. When I’m upset, I roar so loudly that the leaves shake and the birds fly off, and afterwards I feel a bit silly. I’m learning a new way, and I made it into a rhyme so I can find it fast. It goes: paws down, breathe slow, ask a question, then I’ll know. I learned it from this true story.',
  'About twenty-four hundred years ago, in the sunny city of Athens, in Greece, a boy was born. Old stories say his real name was Aristocles, the same as his grandfather’s. That is a lot of name for a little boy! He grew up in a city full of plays, poems, markets and people who loved to talk, and he learned music, poetry and sports, as boys in Athens did.',
  'He grew up strong, and he loved to wrestle. People say “Plato” was a nickname that meant “broad,” and that his wrestling coach gave it to him because of his broad shoulders. Other people say it was for his wide forehead, or for his big, wide way of writing. Nobody knows for sure. Whoever started it, the nickname stuck so well that almost nobody remembers the other name.',
  'One day, young Plato met a teacher named Socrates. Socrates did not have a classroom or a desk, and he did not ask for any money. He walked around the busy market in bare feet and a plain old cloak, talking with anyone who would stop: bakers, builders, poets and children. He liked to say that he did not know much at all, which is a funny thing for a teacher to say.',
  'Socrates did not tell people the answers. He asked questions instead! What is brave? What is fair? What makes a good friend? When someone answered, he asked, “Are you sure? How do you know?” and everybody had to think all over again. Some people found that annoying. Plato found it wonderful. It felt like wrestling, but with ideas instead of arms.',
  'Plato listened, and thought, and asked questions back. He stayed close to Socrates for years. He learned that saying “I don’t know yet” is a fine place to start, and that a good question helps you understand much better than a loud voice does. Hmm. A loud voice. I know somebody with one of those. Even a lion can learn to ask first and roar later, or not at all!',
  'Plato did not want those wonderful talks to be forgotten. So he wrote them down, like little plays, with people talking back and forth, joking, getting muddled and trying again. In almost every one, Socrates is the star, asking question after question. Plato wrote dozens of them. People copied them out by hand, again and again, and that is why we still have them today.',
  'Then Plato had a big dream: a place where people could think together, day after day, for as long as they liked. Just outside the walls of Athens, there was a quiet grove of olive trees with paths for walking. There, when he was about forty, he started his school. It was called the Academy, after the name of the grove. No bells, no desks, just shade and ideas.',
  'At the Academy, friends talked about numbers, shapes, stars and big questions, and nobody had to agree right away. People say there was a sign over the door telling visitors to learn their shapes first, though nobody knows if that is true. A young man named Aristotle came to learn when he was seventeen, and he stayed for twenty years! He became a famous thinker too.',
  'Plato’s school went on for hundreds of years. Today, people all over the world still read his books and argue kindly about his ideas. A school can still be called an academy, after the olive grove. And the famous story of the lost island of Atlantis? It comes from Plato’s books! Whenever you ask a big question, you are doing just what Plato and Socrates loved to do.',
  'Now you know why I’m called Plato! When my feelings get big, {name}, I try it the thinker’s way: paws down, breathe slow, ask a question, then I’ll know. Sometimes the question is just, “Why am I so cross?” and the answer is, “I am hungry.” A question is quieter than a roar, and it works much better. And look: you earned me an olive-leaf crown!',
];

export default {
  id: 'the-olive-tree-school',
  title: 'The Olive Tree School: The True Story of Plato',
  mood: 'daytime',
  genre: 'trueWriters',
  namesake: {
    friend: 'Plato the lion',
    person:
      'Plato of Athens (about 2,400 years ago), the thinker who wrote down Socrates’ questions and founded the Academy',
    unlocks: 'olive-leaf-crown',
  },
  blurb:
    'Plato the lion tells the true story of the thinker he was named after: Plato of Athens, a young wrestler who learned from Socrates to ask big questions and then started a school under the olive trees. {name} picks a big question to ask.',
  lesson:
    'True facts: Plato learned from Socrates, who taught by asking questions, wrote those talks down, and founded the Academy in an olive grove near Athens, one of the first schools of its kind; when a feeling gets big, pausing to ask a question helps.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). Plato is a big, soft golden lion with a fluffy mane that puffs up huge when his feelings are big and settles down smooth when he pauses and breathes; he narrates from a sunny rock at the side of each page, sometimes with one paw raised like a pupil with a question. His calming rhyme is hand-lettered on a little ribbon whenever it appears. The history pages show Athens in ancient Greece about twenty-four hundred years ago: white stone buildings with columns on a hill, a busy market square with pots, figs and olives, a sandy wrestling ground, and a quiet grove of silvery-green olive trees. The thinker Plato is drawn as a strong young man with broad shoulders and curly dark hair, later with a beard; Socrates is a cheerful older man with a round nose, a simple cloak and bare feet. Writing is on scrolls and wax tablets. No soldiers or weapons anywhere. The first and last pages are glowing star cards: a big golden star frame with Plato the lion’s picture inside and sparkles.',
  scenes: [
    'Star note: a big glowing golden star card with Plato the lion smiling inside it, sparkles all around, and a small sketch of a bearded Greek thinker holding a scroll beside him.',
    'Plato the lion on a sunny rock, mane puffed up enormous mid-roar, then a small second picture of him with one paw raised and his mane settling; he waves at the child.',
    'The city of Athens long ago, white buildings on a hill in the sun, and a curly-haired boy looking out over the rooftops.',
    'A sandy wrestling ground: the boy, now a strong young man with broad shoulders, in a friendly wrestling hold with a pal, a coach laughing and pointing at his shoulders.',
    'The busy market square: Socrates, a cheerful older man with bare feet and a simple cloak, chatting with a ring of young people; young Plato at the edge, curious.',
    'Socrates with one finger raised, big friendly question marks floating up like bubbles over the listeners’ heads, everyone thinking hard.',
    'Young Plato sitting on a low wall with his chin on his fist, thinking; beside the picture, Plato the lion breathing out slowly, paws down, his rhyme on a ribbon.',
    'Plato at a small table writing on a long scroll, tiny speech bubbles of Socrates and friends rising from the scroll like a little play.',
    'A quiet grove of silvery-green olive trees outside the city walls, a simple gateway, and Plato welcoming the first students in.',
    'Students under the olive trees: some drawing shapes in the sand, some pointing at the sky, a serious teenage Aristotle arriving with a bundle of scrolls.',
    'A modern school with the word “Academy” over the door beside the ancient olive grove, and a soft sketch of a mysterious island in the sea in one corner.',
    'Star note: the golden star card again with Plato the lion wearing a new crown of olive leaves, his mane smooth and calm, one paw raised to ask a question, the child cheering beside him.',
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
      ask: 'Socrates loved big questions. Which one would {name} ask: what is brave, or what makes a good friend?',
      options: [
        {
          icon: '🦁',
          label: 'What is brave?',
          line: '“What is brave?” asks {name}. Ooh. That is a real Socrates question!',
        },
        {
          icon: '🤝',
          label: 'What makes a good friend?',
          line: '“What makes a good friend?” asks {name}. Ooh. That is a real Socrates question!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Plato’s school was under the olive trees. Where would {name} make a thinking spot: under a tree, or by a window?',
      options: [
        {
          icon: '🌳',
          label: 'Under a tree',
          line: '“Under a tree!” says {name}. Just like Plato’s school!',
        },
        {
          icon: '🪟',
          label: 'By a window',
          line: '“By a window!” says {name}. A fine spot for big thoughts!',
        },
      ],
    },
  ],
  voice: 'feelings-song',
  touches: ['feelings-strategy', 'ask-why', 'shout-along'],
} satisfies StarterStory;
