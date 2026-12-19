import type { PageTexts, StarterStory } from '../types';

// The true story of E. B. White, told as a detective case file by Cheddar the
// mouse: a farm in Maine, a real barn spider and her egg sac, a candy box
// carried to New York, and the book that came of it.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Detective Cheddar! A case, {name}!',
  'Clue one: a boy. Animals!',
  'Clue two: a mouse story!',
  'Clue three: a farm. A barn.',
  'Clue four: a spider!',
  'Clue five: a silk egg ball.',
  'Candy box. On the dresser!',
  'Surprise! Baby spiders!',
  'A book about a spider!',
  'Case closed, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Detective Cheddar here. “{name}, we have a case: the Candy Box Mystery!”',
  'Clue one: a boy named Elwyn who loved animals.',
  'Clue two: he grew up and wrote about a mouse. Good choice!',
  'Clue three: he lived on a farm with a big barn.',
  'Clue four: in the barn, he watched a spider spin.',
  'Clue five: the spider made a silk ball for her eggs.',
  'He put the egg ball in a candy box and went to the city. He set the box on his dresser.',
  'My guess was cheese. Wrong! Out came tiny baby spiders!',
  'So he wrote a book about a spider: “Charlotte’s Web.”',
  'Case closed, {name}! Good writers notice small things.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Detective Cheddar here, with my magnifying glass. “{name}, we have a true case to solve: the Mystery of the Candy Box. What was inside? Follow the clues!”',
  'Clue one. Long ago, a shy boy named Elwyn White loved animals. He had dogs, pigeons and other pets. He loved writing too.',
  'Clue two. Elwyn grew up to be a writer. He dreamed about a tiny mouse-boy and wrote “Stuart Little.” I approve!',
  'Clue three. He moved to a farm in Maine, by the sea. The barn was full of pigs, sheep and geese.',
  'Clue four. In the barn, he spotted a big gray spider spinning her web. He watched her every day.',
  'Clue five. One evening, the spider spun a little silk ball. It was a sac to keep her eggs safe.',
  'Then he had to go to New York City. He gently put the egg sac in an empty candy box and took it along. He set the box on his dresser.',
  'My guess: the box was full of cheese! Wrong. Weeks later, hundreds of tiny spiders climbed out and spun webs on his dresser.',
  'He was so amazed that he learned all about spiders. Then he wrote “Charlotte’s Web,” about a clever, kind spider.',
  'Case closed, {name}! The answer was baby spiders. And here is what we learned: great stories start when you notice something small.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Detective Cheddar here, with my magnifying glass and my notebook. “{name}, we have a true case to solve: the Mystery of the Candy Box. What was inside it? Follow the clues with me, partner!”',
  'Clue one. More than a hundred years ago, a shy boy named Elwyn White loved animals. He had dogs, pigeons and other pets, and he felt happiest in the stable. He loved writing too. He even wrote a poem about a mouse!',
  'Clue two. Elwyn grew up to be a writer for a magazine in New York. One night on a train, he dreamed about a tiny boy who looked like a mouse. Later he wrote a book about him, “Stuart Little.” I approve!',
  'Clue three. He moved to a farm in Maine, by the sea. The barn was full of pigs, sheep, geese and chickens. He did the farm chores himself, and then he wrote in a little boathouse by the water.',
  'Clue four. One day in the barn, he spotted a big gray spider spinning her web. He did not sweep her away. He watched her every day, and saw how cleverly she worked.',
  'Clue five. One evening, the spider spun a little silk ball. It was a sac to keep her eggs safe. He fetched a ladder and a lamp so he could watch her closely.',
  'Then he had to go to New York City. What about the eggs? He gently cut the egg sac loose, put it in an empty candy box, and took it along. He set the box on his dresser.',
  'My guess: the box was full of cheese! Wrong. Weeks later, hundreds of tiny spiders climbed out through the air holes. They spun little webs from his hairbrush to his mirror. He was delighted!',
  'He was so amazed that he spent a whole year learning all about spiders. Then he wrote “Charlotte’s Web,” a story about a clever, kind barn spider who is a true friend.',
  'Case closed, {name}! The answer was baby spiders. Detective’s note: this writer also helped with a famous little book about writing clearly. And here is what we learned: great stories start when you notice something small.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Detective Cheddar here, with my magnifying glass, my notebook and a cracker for later. “{name}, we have a true case to solve: the Mystery of the Candy Box. A famous writer once carried a candy box all the way from a farm to a big city. What was inside it? Follow the clues with me, partner!”',
  'Clue one. More than a hundred years ago, in 1899, a boy named Elwyn Brooks White was born near New York. He was shy, and he did not like speaking in front of his class. But he loved animals. He had dogs, pigeons and other pets, and he felt happiest in the stable. He loved writing too. When he was about nine, he won a prize for a poem about a mouse!',
  'Clue two. Elwyn grew up to be a writer for a magazine in New York. His friends called him Andy. One night on a train, he dreamed about a tiny boy who looked like a mouse. He told stories about him for years, and in 1945 they became a book, “Stuart Little.” A mouse hero. I approve!',
  'Clue three. Andy and his family moved to a farm in Maine, by the sea. The barn was full of pigs, sheep, geese and chickens, and a dachshund named Fred followed him about. He did the farm chores himself, and then he wrote in a little boathouse by the water.',
  'Clue four. One day in the barn, he spotted a big gray spider spinning her web. He did not sweep her away. He watched her day after day, and saw how cleverly she built her web and caught her dinner. Detectives call that “keeping watch.”',
  'Clue five. One autumn evening, the spider spun a little ball of silk. It was an egg sac, to keep her eggs safe and warm. He fetched a stepladder and a lamp so he could watch every bit of her careful work.',
  'Then he had to go to New York City for a while. What about the eggs? He gently cut the egg sac loose, put it in an empty candy box with air holes, and took it along. In his city bedroom, he set the box on his dresser and forgot about it.',
  'My guess: the box was full of cheese! Wrong. Weeks later, hundreds of tiny spiders climbed out through the air holes. They spun fine little webs from his hairbrush to his comb to his mirror. He was delighted, and he left them alone for days.',
  'He was so amazed that he spent a whole year learning all about spiders, and he even asked a spider scientist for help. Then he wrote “Charlotte’s Web,” a story about a clever, kind barn spider who is a true friend. It came out in 1952, and children have loved it ever since.',
  'Case closed, {name}! The answer was baby spiders. Detective’s note: this writer also fixed up his old teacher’s little book about writing clearly. People call it “Strunk and White.” And here is what we learned: great stories start when you notice something small and keep on watching.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Detective Cheddar here, with my magnifying glass, my notebook and a cracker for later. (The moon is made of cheese, by the way. That case is closed.) “{name}, we have a true case to solve: the Mystery of the Candy Box. A famous writer once carried a candy box all the way from a farm to a big city, very carefully. What was inside it? Follow the clues with me, partner, and write down your guess!”',
  'Clue one. More than a hundred years ago, in 1899, a boy named Elwyn Brooks White was born near New York, the youngest of six children. He was shy, and he dreaded speaking in front of his class. But he loved animals. He had dogs, pigeons and other pets, and he felt happiest in the stable among them. He loved writing too. When he was about nine, he won a prize for a poem about a mouse. A fine subject!',
  'Clue two. Elwyn grew up to be a writer for a magazine in New York, where he wrote short, funny, thoughtful pieces. His friends called him Andy. One night on a train, he dreamed about a tiny boy who looked like a mouse. He told stories about him to his nieces and nephews for years, and in 1945 they became a book, “Stuart Little.” A mouse hero. I approve completely!',
  'Clue three. Andy and his family moved to a farm in Maine, by the sea. The barn was full of pigs, sheep, geese and chickens, and a bossy dachshund named Fred followed him about and supervised. Andy did the farm chores himself, carrying buckets and collecting eggs. Then he wrote in a little boathouse by the water, with just a table, a bench and a typewriter.',
  'Clue four. One day in the barn, he spotted a big gray spider spinning her web. He did not sweep her away, as some people might. He watched her day after day, and saw how cleverly she built her web, mended it and caught her dinner. The more he watched, the more he admired her. Detectives call that “keeping watch.” Writers call it “paying attention.”',
  'Clue five. One cool autumn evening, the spider began to spin something new: a little ball of silk. It was an egg sac, to keep her eggs safe and warm through the winter. He fetched a stepladder and a lamp so he could watch every bit of her slow, careful work. Note that down, partner. It is the most important clue in the case.',
  'A few days later he had to go to New York City for a while. What about the eggs? He gently cut the egg sac loose, put it in an empty candy box with air holes, and took it along. In his city bedroom, he set the box on top of his dresser. Then he got busy with other things and nearly forgot about it.',
  'My guess: the box was full of cheese! Wrong. (I ate my cracker to cheer up.) Weeks later, hundreds of tiny spiders, each smaller than a pinhead, climbed out through the air holes. They spun fine little webs from his hairbrush to his comb to his mirror to his nail scissors. He was delighted, and he left them alone for days.',
  'He was so amazed that he spent a whole year learning all about spiders: how they spin, what they eat, how the babies sail away on silk threads. He even asked a spider scientist for help. Then he wrote “Charlotte’s Web,” a story about a clever, kind barn spider who is a true friend. It came out in 1952, and children have loved it ever since.',
  'Case closed, {name}! The answer was baby spiders. Detective’s note: this writer also fixed up his old teacher’s little book about writing clearly, which told writers to leave out words they do not need. People call it “Strunk and White.” So my report will be short. Great stories start when you notice something small, treat it kindly and keep on watching.',
];

export default {
  id: 'the-case-of-the-candy-box',
  title: 'The Case of the Candy Box: The True Story of E. B. White',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'Detective Cheddar the mouse and {name} follow five true clues to find out what E. B. White carried from his Maine farm to New York in a candy box, and how a real barn spider led to “Charlotte’s Web.”',
  lesson:
    'True facts: E. B. White watched a real spider and her egg sac in his barn in Maine, took the egg sac to New York where the baby spiders hatched, and then wrote “Charlotte’s Web”; he also wrote “Stuart Little” and revised the writing guide known as “Strunk and White.” Noticing small things, and being gentle with them, is where stories start.',
  artStyle:
    'Cozy, gently funny history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). Each page is laid out like a detective’s case file with a paper-clipped clue card and a number. Cheddar is a small tan mouse in a tiny detective cap with a magnifying glass, a notebook and a cracker. The history scenes show a New York suburb around 1900, New York City in the 1930s and 1940s, and a saltwater farm in Maine around 1950, in barn reds, hay golds, sea grays and soft autumn light: a big old barn with a wide doorway, real pigs, sheep and geese drawn as ordinary farm animals, a small boathouse with a typewriter, a city bedroom dresser with a hairbrush and mirror. The spider is a real, ordinary grey barn spider drawn small and friendly from a distance, never scary, and her web has no words in it. Do not draw any character from E. B. White’s books or their films.',
  scenes: [
    'Cheddar the mouse in a tiny detective cap holding up a magnifying glass to a closed candy box with a big question mark over it, the child beside him with a notebook.',
    'Clue card 1: a shy boy around 1900 sitting in a stable doorway with a dog and pigeons, writing in a notebook on his knee.',
    'Clue card 2: a man asleep by the window of a night train, a soft dream-cloud above him holding only a row of tiny footprints and a question mark.',
    'Clue card 3: a saltwater farm in Maine: a big red-brown barn, sheep, geese and an ordinary pig in a pen, a dachshund trotting after a man with a bucket, a small boathouse by the water.',
    'Clue card 4: the wide barn doorway in morning light, an ordinary web with no words in the top corner, a small grey spider at its centre, the man looking up with his hands in his pockets.',
    'Clue card 5: evening in the barn: the man on a stepladder holding a lamp, watching a small round peach-colored silk ball under the roof edge.',
    'A candy box with little air holes sitting on a city bedroom dresser beside a hairbrush, comb and mirror, a skyscraper view in the window; Cheddar sniffing the box hopefully.',
    'The dresser covered in tiny shining threads strung from hairbrush to mirror, with tiny dots of baby spiders; the man leaning in, smiling; Cheddar looking surprised with an empty cracker wrapper.',
    'The man at his boathouse table with a typewriter, spider books and sketches of webs around him, the sea outside the window.',
    'Cheddar stamping “Case Closed” on the file, the child holding the open, empty candy box, a single thread of silk floating out of the window.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'A big barn full of animals! Where should {name} look for the next clue: up high or down low?',
      options: [
        {
          icon: '⬆️',
          label: 'Up high',
          line: '“Up high!” says {name}. Good eyes, partner! Look up there, in the corner.',
        },
        {
          icon: '⬇️',
          label: 'Down low',
          line: '“Down low!” says {name}. Just hay and a sleepy pig. Now look up there, in the corner!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'The candy box is sitting on the dresser. Should Detective Cheddar and {name} peek inside now, or wait and watch?',
      options: [
        {
          icon: '👀',
          label: 'Peek now',
          line: '“Peek!” says {name}. Nothing is moving yet. So we wait... and wait...',
        },
        {
          icon: '⏳',
          label: 'Wait and watch',
          line: '“Wait and watch,” says {name}. Good detective work! So we wait... and wait...',
        },
      ],
    },
  ],
  voice: 'case-file',
  touches: ['animal-detectives', 'slow-down', 'ask-why'],
} satisfies StarterStory;
