import type { PageTexts, StarterStory } from '../types';

// The true story of Astrid Lindgren of Sweden, told as a chat between Bramble
// the worried hedgehog and the child at the foot of a tree: a tree-climbing
// girl, a sick daughter who asked for a story about "Pippi Longstocking," and
// a writer who still climbed trees as an old lady.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Bramble and {name}. A tree!',
  'Astrid climbs! Astrid plays!',
  'Astrid loves stories.',
  'Karin is sick. “A story, please!”',
  'Pippi Longstocking! A funny name!',
  'Slip! Astrid must rest.',
  'She writes. “No,” they say.',
  'She tries again. First prize!',
  'Old Astrid climbs a tree!',
  'Bramble climbs too, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '“What if we fall, {name}?” asks Bramble. “Astrid never worried about trees.”',
  '“Astrid lived on a farm in Sweden. She climbed and played all day.”',
  '“She loved stories. A friend read her a fairy tale. Wow!”',
  '“Astrid grew up. Her little girl, Karin, was sick in bed.”',
  '“Karin said, ‘Tell me about Pippi Longstocking!’ What a funny name!”',
  '“Astrid told the story. Later she slipped on ice and had to rest.”',
  '“So she wrote the story down. But a book maker said no.”',
  '“Astrid fixed it up and tried again. She won first prize!”',
  '“And when Astrid was old? She still climbed trees!”',
  '“What if I try one branch?” says Bramble. “Come on, {name}!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Bramble the hedgehog looks up at the tree. “What if we fall, {name}? What if it wobbles? Astrid never worried about trees.” “Who is Astrid?” asks {name}.',
  '“Astrid Lindgren grew up on a farm in Sweden, long ago,” says Bramble. “She climbed trees and played all day with her brother and sisters.”',
  '“Did she like stories?” asks {name}. “Astrid loved them! When she was little, a friend read her a fairy tale in a kitchen. Astrid never forgot it.”',
  '“Astrid grew up and had a little girl named Karin. One day Karin was sick in bed. ‘Tell me a story,’ she said.”',
  '“‘Tell me about Pippi Longstocking!’ Karin made that name up right then. What if you had to tell a story about a name like that?”',
  '“Astrid did! A funny name needed a funny, strong girl. Then one winter, Astrid slipped on the ice. She had to rest in bed.”',
  '“What if she got bored?” says Bramble. “She did not. She wrote the Pippi stories down for Karin’s birthday. But a book maker said no.”',
  '“Astrid did not fuss. She made the story better and sent it to a contest. It won first prize!” “Hooray!” says {name}.',
  '“Children all over the world love her books. And Astrid? She still climbed trees when she was an old lady!”',
  'Bramble looks up again. “What if... I try just one branch?” “I’ll hold your paw,” says {name}. Up the two friends go!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Bramble the hedgehog looks up at the tree. “What if we fall, {name}? What if it wobbles? Astrid never worried like this.” “Who is Astrid?” asks {name}. “Sit down,” says Bramble. “Down here. I’ll tell you.”',
  '“Astrid Lindgren grew up on a farm in Sweden, more than a hundred years ago,” says Bramble. “She had a brother and two sisters. They climbed trees, jumped in the hay and played from morning to night.” “No worrying?” asks {name}. “None!”',
  '“Did she like stories?” asks {name}. “Astrid loved them! When she was about five, a friend read her a fairy tale in a farm kitchen. It felt like magic. After that, Astrid read every book she could find.”',
  '“Astrid grew up, moved to the city and had a little girl named Karin. One winter, when Karin was seven, she was sick in bed for a long time. ‘Tell me a story,’ she said.” “What story?” asks {name}.',
  '“That’s just it! Karin said, ‘Tell me about Pippi Longstocking!’ She made that name up right then. What if somebody gave YOU a name like that and said, go on, tell the story?”',
  '“Astrid did it! Such a funny name needed a funny girl, the strongest girl in the world. Karin wanted more and more. Then, a few years later, Astrid slipped on the ice and hurt her foot. She had to rest in bed.”',
  '“What if she got bored?” says Bramble. “She did not. She wrote the Pippi stories down and gave them to Karin for her tenth birthday. She sent them to a book maker too. The book maker said no.”',
  '“Astrid did not fuss. She worked on the story to make it better and sent it to a contest. It won first prize!” “Hooray!” says {name}. “And so ‘Pippi Longstocking’ became a real book.”',
  '“Children all over the world love her books. She wrote lots more. And Astrid? She still climbed trees when she was an old lady! She said no rule says old ladies can’t.”',
  'Bramble looks up at the tree again and takes a big breath. “What if... I try just one branch?” “I’ll hold your paw,” says {name}. Up the two friends go. One branch. It does not wobble at all.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Bramble the hedgehog looks up at the tree and curls her toes. “What if we fall, {name}? What if it wobbles? What if a squirrel laughs at me? Astrid never worried like this.” “Who is Astrid?” asks {name}. “Sit down,” says Bramble. “Down here, on the nice flat ground. I’ll tell you.”',
  '“Astrid Lindgren grew up on a farm in Sweden, more than a hundred years ago,” says Bramble. “She had a brother and two sisters, and they lived in a red house. They climbed trees, jumped in the hay and played from morning to night. One game was crossing a whole room without touching the floor.” “No worrying?” asks {name}. “None!”',
  '“Did she like stories?” asks {name}. “Astrid loved them! When she was about five, a friend named Edit read her a fairy tale in a farm kitchen. It felt like magic. After that, Astrid read every book she could find, and at school she wrote such good stories that her teacher read one aloud.”',
  '“Astrid grew up, moved to the city of Stockholm, worked in an office and had a little girl named Karin. One winter, when Karin was seven, she was sick in bed for a long time. Every evening she begged, ‘Tell me a story!’” “What story?” asks {name}.',
  '“That’s just it! One evening Karin said, ‘Tell me about Pippi Longstocking!’ She made that name up right then, out of nowhere. Astrid did not ask who that was. What if somebody gave YOU a name like that and said, go on, tell the story?”',
  '“Astrid did it! Such a funny name needed a funny girl, the strongest girl in the world, who was kind and did things her own way. Karin and her friends asked for more and more. Then, a few years later, Astrid slipped on the ice and hurt her foot. She had to rest in bed.”',
  '“What if she got bored?” says Bramble. “She did not. She sat in bed and wrote the Pippi stories down, and gave them to Karin for her tenth birthday. She sent a copy to a book maker too. And the book maker said no.” “Oh no,” says {name}.',
  '“Astrid did not fuss. She worked on the story to make it better and sent it to a contest for children’s books. It won first prize!” “Hooray!” says {name}. “And so, in 1945, ‘Pippi Longstocking’ became a real book. Children loved it at once.”',
  '“Today children all over the world read her books, in more than a hundred languages. She wrote dozens more. And Astrid? She still climbed trees when she was an old lady! She said no rule says old ladies can’t climb trees.” Bramble giggles. “Imagine!”',
  'Bramble looks up at the tree again and takes a big breath. “Astrid said yes to a funny name, and yes to trying again. What if... I try just one branch?” “I’ll hold your paw,” says {name}. Up the two friends go. One branch. It does not wobble at all.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Bramble the hedgehog looks up at the tree and curls her toes. “What if we fall, {name}? What if it wobbles? What if a squirrel laughs at me? What if I get up and can’t get down? Astrid never worried like this.” “Who is Astrid?” asks {name}. “Sit down,” says Bramble. “Down here, on the nice flat ground, where nothing wobbles. I’ll tell you. It’s all true.”',
  '“Astrid Lindgren grew up on a farm in Sweden, more than a hundred years ago,” says Bramble. “She had a brother and two sisters, and they lived in a red house. They climbed trees and rooftops, jumped in the hay and played from morning to night. One game was crossing a whole room without touching the floor. There was even a hollow old tree to climb inside.” “No worrying?” asks {name}. “None!”',
  '“Did she like stories?” asks {name}. “Astrid loved them! When she was about five, a friend named Edit read her a fairy tale in a farm kitchen, about a giant and a fairy. It felt like magic. After that, Astrid read every book she could find, and at school she wrote such good stories that her teacher read one aloud, and it was even printed in the town newspaper.”',
  '“Astrid grew up, moved to the big city of Stockholm, worked in an office and had a little girl named Karin. One winter, when Karin was seven, she was sick in bed for a long time. Every evening she begged, ‘Tell me a story!’ and Astrid sat on the edge of the bed and made one up.” “What story?” asks {name}. Bramble wiggles her nose.',
  '“That’s just it! One evening Karin said, ‘Tell me about Pippi Longstocking!’ She made that name up right then, out of nowhere. Astrid did not ask who that was. She just began. What if somebody gave YOU a name like that and said, go on, tell the story? I would worry about getting it wrong. Astrid did not worry one bit.”',
  '“Such a funny name needed a funny girl, Astrid thought: the strongest girl in the world, who was kind and brave and did things her own way. Karin and her friends asked for more and more, for years. Then, one snowy evening a few years later, Astrid slipped on the ice and hurt her foot. Ouch! She had to rest in bed for a while.”',
  '“What if she got bored?” says Bramble. “She did not. She sat in bed and wrote the Pippi stories down at last, in quick squiggly office writing called shorthand. She made a neat copy for Karin’s tenth birthday. She sent a copy to a book maker too. And the book maker said no.” “Oh no,” says {name}. “Don’t worry,” says Bramble, which is funny, coming from Bramble.',
  '“Astrid did not fuss. She worked on the story to make it better, and the next year she sent it to a contest for children’s books. It won first prize!” “Hooray!” says {name}. “And so, in 1945, ‘Pippi Longstocking’ became a real book. Some grown-ups thought the girl in it was too wild. Children loved her at once, and they still do.”',
  '“Today children all over the world read Astrid’s books, in more than a hundred languages. She wrote dozens more, and she answered piles of letters from children. She spoke up for being kind to children and to animals. And Astrid? She still climbed trees when she was an old lady! She said no rule says old ladies can’t climb trees.” Bramble giggles. “Imagine!”',
  'Bramble looks up at the tree again and takes a big breath. “Astrid said yes to a funny name, and yes to trying again, and yes to trees. What if... I try just one branch?” “I’ll hold your paw,” says {name}. Up the two friends go. One branch. Bramble opens one eye, then the other. It does not wobble at all. “What if,” she whispers, “we try one more?”',
];

export default {
  id: 'a-funny-name-for-a-story',
  title: 'A Funny Name for a Story: The True Story of Astrid Lindgren',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'At the foot of a tree, worried Bramble the hedgehog tells {name} the true story of Astrid Lindgren of Sweden, who made up a story when her sick daughter asked about “Pippi Longstocking,” and who climbed trees even as an old lady.',
  lesson:
    'True facts: Astrid Lindgren invented her famous story when her daughter Karin, home sick, asked for a tale about “Pippi Longstocking,” a name Karin made up; a publisher said no before it won a contest in 1945; she loved climbing trees all her life. Saying yes to a silly idea, and trying again, can lead somewhere wonderful.',
  artStyle:
    'Fresh, playful history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). The frame story is the foot of a big, friendly climbing tree: Bramble is a small brown hedgehog with worried eyebrows, and the child sits beside her; on each page they are drawn a little closer to the first branch. The history scenes show Sweden from the 1910s to the 1970s in falu-red, birch white, meadow green and snowy blue: a red wooden farmhouse with white trim, apple trees, hay barns, a cozy 1940s Stockholm apartment with a child’s bed, snowy city streets, a writing pad of shorthand squiggles. Astrid is shown as a lively girl with short fair hair, then a slim, smiling woman, then a cheerful white-haired lady in a tree. Do not draw Pippi Longstocking or any character from Astrid Lindgren’s books or their films; the story Astrid tells is shown only as swirls of color, stars and laughter rising from her hands.',
  scenes: [
    'Bramble the hedgehog at the foot of a big climbing tree, looking up nervously with curled toes, the child beside her pointing at the first branch.',
    'A red wooden farmhouse with white trim in the Swedish countryside, four children tumbling through the yard, one girl high in a tree, another jumping into hay.',
    'A farm kitchen long ago: an older girl reading aloud from a book at the table, a small girl of five listening with wide eyes, a soft glow rising from the pages.',
    'A cozy 1940s city bedroom in winter: a little girl propped on pillows in bed, her mother sitting on the edge of the bed, snow at the window.',
    'The mother with her hands raised, beginning a story; swirls of color, stars and laughter rise from her hands while the little girl in bed claps.',
    'A snowy Stockholm street at evening with a slippery patch of ice; then the same woman resting in bed with her foot on a pillow, a writing pad on her knees.',
    'A home-made book tied with ribbon beside a birthday cake with ten candles; next to it, an envelope returned with a polite “No.”',
    'The woman holding a letter and jumping for joy in her kitchen; on the table a first-prize ribbon and a stack of plain-covered new books.',
    'A cheerful white-haired old lady in a skirt climbing a tree and laughing, a friend below holding her handbag; letters from children fluttering like leaves.',
    'Bramble and the child sitting together on the first branch of their tree, Bramble peeking through one eye, the child holding her paw.',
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
      ask: 'What a funny name! Can {name} make up a funny name too? Should it be a long one, or a short one?',
      options: [
        {
          icon: '📏',
          label: 'A long name',
          line: '{name} makes up a long, long name. Bramble giggles. “That needs a story too! Now, back to Astrid.”',
        },
        {
          icon: '🤏',
          label: 'A short name',
          line: '{name} makes up a short, snappy name. Bramble giggles. “That needs a story too! Now, back to Astrid.”',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'The book maker said no. What should Astrid do, {name}: make the story even better, or climb a tree to think?',
      options: [
        {
          icon: '✏️',
          label: 'Make it better',
          line: '“Make it better!” says {name}. “That is just what she did,” says Bramble.',
        },
        {
          icon: '🌳',
          label: 'Climb a tree',
          line: '“Climb a tree and think!” says {name}. “Astrid would have liked that,” says Bramble. “And then she got to work.”',
        },
      ],
    },
  ],
  voice: 'pals-dialogue',
  touches: ['feelings-strategy', 'opposite-pals', 'you-can-be'],
} satisfies StarterStory;
