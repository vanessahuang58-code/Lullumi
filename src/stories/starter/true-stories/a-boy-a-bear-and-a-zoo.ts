import type { PageTexts, StarterStory } from '../types';

// The true story of A. A. Milne, told over breakfast by Barnaby the sleepy
// bear: a boy's toy animals, a real black bear called Winnipeg at the London
// Zoo, and the pretend games a father wrote down.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Good morning, Barnaby! Good morning, {name}!',
  'A papa named Alan.',
  'A boy. A teddy bear.',
  'A real bear! Winnie!',
  'Teddy gets a new name.',
  'More toys! Let’s pretend!',
  'Sticks off the bridge! Plop!',
  'Papa writes it all down.',
  'The toys are in a library.',
  'What will your toys do, {name}?',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Barnaby yawns. Mornings are grumpy. “Tell the bear story,” says {name}.',
  'Long ago in London lived a writer named Alan Milne.',
  'His little boy, Christopher Robin, got a teddy bear.',
  'At the zoo lived a real, gentle bear named Winnie.',
  'So the teddy got a new name: Winnie-the-Pooh!',
  'More toys came. The boy played pretend with them all.',
  'In the country, they dropped sticks off a bridge. Plop!',
  'Papa Alan watched the games and wrote them down.',
  'Now the real toys live in a big library.',
  '“Not grumpy now,” says Barnaby. “{name}, what will your toys do today?”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It is breakfast time. Barnaby the bear yawns under his nightcap. Mornings make him grumpy. “Tell me the bear story,” says {name}. Barnaby opens one eye.',
  '“About a hundred years ago,” says Barnaby, “a writer named Alan Milne lived in London. He wrote funny things for grown-ups.”',
  '“Alan had a little boy named Christopher Robin. On his first birthday, the boy got a teddy bear. They went everywhere together.”',
  '“At the London Zoo lived a real black bear named Winnie. She came from Canada. She was so gentle! Christopher Robin loved to visit her.”',
  '“So the boy gave his teddy a new name, after the real bear: Winnie-the-Pooh!” {name} giggles. “Pass the honey, please,” says Barnaby.',
  '“More toys moved in: a donkey, a small pig, a kangaroo and a tiger. Christopher Robin and his mama gave them all voices.”',
  '“The family had a farmhouse near a forest. The boy climbed trees there. On a little bridge, he and Papa dropped sticks into the stream. Plop!”',
  '“Papa Alan watched and listened. Then he wrote the pretend games into stories. An artist came to draw the toys and the forest.”',
  '“The book was called ‘Winnie-the-Pooh.’ Children everywhere loved it. Today the real toys live in a big library in New York.”',
  'Barnaby is not grumpy any more. He pats the toy on the table. “Every toy has a story, {name},” says Barnaby. “What will yours do today?”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It is breakfast time. Barnaby the bear yawns under his nightcap and frowns at his porridge. Mornings make him grumpy. “Tell me the bear story,” says {name}, setting a toy on the table. Barnaby opens one eye.',
  '“Fine,” says Barnaby. “About a hundred years ago, a writer named Alan Milne lived in London. He wrote plays and funny things for grown-ups. Nobody thought he would write for children.”',
  '“Alan had a little boy named Christopher Robin. On his first birthday, the boy got a teddy bear from a big London shop. Boy and bear went everywhere together, even down the stairs to breakfast.”',
  '“At the London Zoo lived a real black bear named Winnie. She came from Canada, and her name was short for Winnipeg, a city there. She was so gentle that Christopher Robin loved to visit her again and again.”',
  '“So the boy gave his teddy a new name, after the real bear: Winnie. He added ‘Pooh,’ the name of a swan he once met. Winnie-the-Pooh!” {name} giggles. “Pass the honey, please,” says Barnaby.',
  '“More toys moved into the nursery: a gloomy-looking donkey, a small pig, a kangaroo with a baby, and a stripy tiger. Christopher Robin and his mama gave every one of them a voice.”',
  '“The family had a farmhouse in the country, near a big forest. The boy climbed trees and hid inside a hollow one. On a little wooden bridge, he and Papa dropped sticks into the stream. Plop!”',
  '“Papa Alan watched and listened. Then he wrote the pretend games into stories. His friend, an artist named Ernest Shepard, came to draw the real toys and the real forest.”',
  '“The book was called ‘Winnie-the-Pooh.’ Children everywhere loved it, and they still do. Today the real toys live in a big library in New York, where children can visit them.”',
  'Barnaby has finished his porridge, and he is not grumpy any more. He pats the toy on the table. “Every toy has a story, {name},” says Barnaby. “Somebody just has to watch, and listen. What will yours do today?”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It is breakfast time. Barnaby the bear yawns under his nightcap and frowns at his porridge. Mornings make him grumpy. “Tell me the bear story,” says {name}, setting a toy on the table next to the honey pot. Barnaby opens one eye. “The true one?” he grumbles. “The true one,” says {name}.',
  '“Fine,” says Barnaby. “About a hundred years ago, a writer named Alan Alexander Milne lived in London. People called him A. A. Milne. He wrote plays and funny pieces for a magazine for grown-ups. Nobody thought he would ever write for children. Not even Alan.”',
  '“Then Alan had a little boy named Christopher Robin. On his first birthday, in 1921, the boy got a teddy bear from a big London shop. At first the bear was called Edward. Boy and bear went everywhere together, even down the stairs to breakfast.”',
  '“At the London Zoo lived a real black bear named Winnie. A kind animal doctor had brought her from Canada as a cub, and he named her Winnipeg, after his home city. She was so gentle that children could come close. Christopher Robin loved to visit her again and again.”',
  '“So the boy gave his teddy a new name, after the real bear: Winnie. He added ‘Pooh,’ which was the name of a swan he had met on holiday. Winnie-the-Pooh!” {name} giggles. “A bear named after a bear and a swan,” says Barnaby. “Pass the honey, please.”',
  '“More toys moved into the nursery. There was a gloomy-looking donkey, who was a Christmas present. There was a small pig, a kangaroo with a baby in her pocket, and a stripy tiger. Christopher Robin and his mama played with them and gave every one a voice of its own.”',
  '“The family had a farmhouse in the country, right beside a big forest of pine trees and heather. The boy climbed trees and hid inside a hollow one. On a little wooden bridge, he and Papa dropped sticks into the stream, then ran to see whose stick came out first. Plop!”',
  '“Papa Alan watched and listened. Then he wrote the pretend games down as stories, the kind you tell at bedtime. His friend, an artist named Ernest Shepard, came to the farmhouse to draw the real toys and the real forest.”',
  '“In 1926 the book came out. It was called ‘Winnie-the-Pooh.’ Children everywhere loved it, and they still do, in dozens of languages. Today the real toys live in a big library in New York, where children can visit them. The forest and the bridge are still there too.”',
  'Barnaby has finished his porridge, and he is not grumpy any more. He pats the toy on the table. “Every toy has a story, {name},” says Barnaby. “Alan’s trick was simple. He watched a child play, and he listened, and he wrote it down. So. What will yours do today?”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It is breakfast time. Barnaby the bear yawns under his nightcap and frowns at his porridge. Mornings make him grumpy, and this one is no different. “Tell me the bear story,” says {name}, setting a toy on the table next to the honey pot. Barnaby opens one eye. “The true one?” he grumbles. “The true one,” says {name}. Barnaby sighs, but his ears perk up a little. He likes this story.',
  '“Fine,” says Barnaby. “About a hundred years ago, a writer named Alan Alexander Milne lived in London. People called him A. A. Milne. He wrote plays for the theater and funny pieces for a magazine for grown-ups, and he was rather well known for it. Nobody thought he would ever write for children. Not even Alan. Then somebody small came along and changed his mind.”',
  '“Alan had a little boy named Christopher Robin. On his first birthday, in 1921, the boy got a teddy bear from a big London shop. At first the bear was simply called Edward, which is the long way of saying Teddy. Boy and bear went everywhere together: to tea, to bed and even down the stairs, with the bear dragged along behind by one paw.”',
  '“At the London Zoo lived a real black bear named Winnie. A kind animal doctor had brought her from Canada when she was a cub, and he named her Winnipeg, after his home city. Winnie for short. She was so gentle that children were allowed to come close, and Christopher Robin loved to visit her again and again. She was his favorite animal in the whole zoo.”',
  '“So the boy gave his teddy a grand new name, after the real bear: Winnie. Then he added ‘Pooh,’ which was the name of a swan he had met on holiday.” {name} giggles. “Winnie-the-Pooh!” “Exactly,” says Barnaby. “A toy bear named after a real bear and a swan. It makes no sense at all, and it is perfect. Pass the honey, please.”',
  '“More toys moved into the nursery. There was a gloomy-looking donkey, who was a Christmas present, and whose neck drooped a little more every year. There was a small pig from a neighbor, a kangaroo with a baby in her pocket, and a stripy tiger. Christopher Robin and his mama played with them for hours and gave every one a voice of its own.”',
  '“The family had a farmhouse in the country, right beside a big forest of pine trees, sandy paths and heather. The boy climbed trees and hid inside a hollow one, which made a fine house for a boy and a bear. On a little wooden bridge, he and Papa dropped sticks into the stream on one side, then ran across to see whose stick came out first. Plop!”',
  '“Papa Alan watched and listened. Then he wrote the pretend games down as stories, the kind you tell at bedtime. He made up a few extra animals, too, from the creatures in the forest. His friend, an artist named Ernest Shepard, came to the farmhouse to draw the real toys, the real trees and the real bridge.”',
  '“First came a book of poems. Then, in 1926, the story book came out. It was called ‘Winnie-the-Pooh.’ Children everywhere loved it, and they still do, in dozens of languages. Today the real toys live in a big library in New York, a little worn from so much love, where children can visit them. The forest and the bridge are still there too.”',
  'Barnaby has finished his porridge, and he is not grumpy any more. He pats the toy on the table. “Every toy has a story, {name},” says Barnaby. “Alan’s trick was simple. He did not go looking far away for something to write about. He watched a child play, and he listened, and he wrote it down with love. So. What will yours do today?”',
];

export default {
  id: 'a-boy-a-bear-and-a-zoo',
  title: 'A Boy, a Bear and a Zoo: The True Story of A. A. Milne',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'Over breakfast, grumpy-in-the-morning Barnaby the bear tells {name} the true story of A. A. Milne, whose famous stories came from his son’s toy animals and a real, gentle black bear called Winnipeg at the London Zoo.',
  lesson:
    'True facts: A. A. Milne’s stories grew from his son Christopher Robin’s real toys; the bear’s name came from Winnipeg, a real black bear at the London Zoo; the toys are kept in the New York Public Library. Watching and listening to play can turn it into a story.',
  artStyle:
    'Soft, homely history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). The frame story is a sunny breakfast table: Barnaby is a sleepy brown bear in a striped nightcap with a porridge bowl and a honey pot, and the child’s own toy sits on the table. The history scenes are 1920s England in gentle creams, greens and browns: a London town house nursery, the old London Zoo with a real black bear, a brick-and-tile farmhouse in Sussex, a pine-and-heather forest, a small wooden footbridge over a stream. The toys are drawn as plain, well-loved 1920s stuffed animals (a golden-brown teddy bear with no clothes, a grey donkey, a small pig, a kangaroo, a tiger) in Lullumi’s own style; never copy the book illustrations or any film design.',
  scenes: [
    'A sunny breakfast table: Barnaby the brown bear in a striped nightcap frowning sleepily at his porridge, a honey pot, and the child setting a toy on the table.',
    'A 1920s London study: a man with a pipe at a writing desk covered in papers, a theater poster on the wall.',
    'A nursery staircase: a small boy in a smock walking down, pulling a plain golden-brown teddy bear behind him by one paw.',
    'The old London Zoo: a real, gentle black bear sitting calmly, a small boy and his father smiling at her from close by.',
    'The boy in the nursery holding up his teddy bear proudly; through the window, a white swan gliding on a pond.',
    'A nursery floor with well-loved stuffed toys in a row: a grey donkey, a small pig, a kangaroo with a baby and a tiger; the boy and his mother kneeling, making them talk.',
    'A small wooden footbridge over a stream in a pine and heather forest; the boy and his father leaning over the rail, two sticks floating below.',
    'A farmhouse sitting room: the father writing in an armchair while an artist with a sketchbook draws the teddy bear propped on a stool.',
    'A grand library hall with a glass case, the outlines of old well-loved stuffed toys inside, children looking in with their hands on the glass.',
    'Back at the breakfast table: Barnaby smiling with an empty bowl, his paw patting the child’s toy, morning sun through the window.',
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
      ask: 'Winnie the real bear was gentle. Would {name} wave to her, or blow her a kiss?',
      options: [
        {
          icon: '👋',
          label: 'Wave',
          line: '“Hello, Winnie!” {name} waves. “Now guess what the boy did next,” says Barnaby.',
        },
        {
          icon: '😘',
          label: 'Blow a kiss',
          line: '“Mwah, Winnie!” {name} blows a kiss. “Now guess what the boy did next,” says Barnaby.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Plop! Which stick would {name} drop off the bridge: a long one or a short one?',
      options: [
        {
          icon: '📏',
          label: 'A long stick',
          line: '“A long one!” says {name}. Plop! Away it floats. “And all that time,” says Barnaby, “somebody was watching.”',
        },
        {
          icon: '🌿',
          label: 'A short stick',
          line: '“A short one!” says {name}. Plop! Away it floats. “And all that time,” says Barnaby, “somebody was watching.”',
        },
      ],
    },
  ],
  voice: 'family-talk',
  touches: ['grumpy-heart', 'big-little-moments', 'pretend-turns-real'],
} satisfies StarterStory;
