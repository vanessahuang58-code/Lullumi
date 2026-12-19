import type { PageTexts, StarterStory } from '../types';

// A true story told by Barnaby the bear, who is always sleepy and grumpy in
// the mornings: how Theodore Roosevelt, a sickly boy who loved animals, grew
// strong, became president, refused an unfair bear hunt that gave the world
// the teddy bear, filled the White House with pets and saved wild places.
//
// Facts checked against: National Park Service, "Theodore Roosevelt and
// Conservation" (https://www.nps.gov/thro/learn/historyculture/theodore-roosevelt-and-conservation.htm)
// and "The Story of the Teddy Bear" (https://www.nps.gov/thrb/learn/historyculture/storyofteddybear.htm);
// Theodore Roosevelt Center, "Pets"; Britannica, "Theodore Roosevelt". Left
// out: hunting, war, the bear's fate after the 1902 trip.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Yawn. Hi, {name}. I’m Barnaby.',
  'A boy! Teddy!',
  'Bugs! Shells! Bones!',
  'Strong! President!',
  'A bear. No! Not fair!',
  'A teddy bear!',
  'A pony in the elevator!',
  'Save the trees!',
  'Big stone faces!',
  'Hug! Bully!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Yawn. Hi, {name}. I’m Barnaby. Mornings make me grumpy. But teddy bears make me happy!',
  'Long ago, a boy named Teddy was sick a lot. He loved animals and books.',
  'He made his own little museum of bugs, shells and bones!',
  'Teddy worked hard to grow strong. Then he became president!',
  'On a trip, men tied up a bear for him. Teddy said, “No! That’s not fair!”',
  'A toy maker made a soft bear and called it Teddy’s bear. The teddy bear!',
  'The White House was full of pets. A pony even rode the elevator!',
  'Teddy saved forests, parks and islands for wild animals.',
  'Today his face is carved on a giant mountain!',
  'Bully! That means great. Now I’m not grumpy, {name}. Hug?',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Yaaawn. Hi, {name}. I’m Barnaby the bear. Mornings make me grumpy. But did you know teddy bears are named after a real person?',
  'About 160 years ago in New York City, a boy named Theodore Roosevelt was born. People called him Teddy. He was sick a lot, and sometimes it was hard to breathe.',
  'Teddy loved animals. He made his own little museum at home, full of shells, bugs, mice and bones, each with a label!',
  'Teddy worked hard to grow strong. He hiked, rowed and climbed. When he grew up, he became president of the United States!',
  'One day on a trip in the woods, some men caught a bear and tied it to a tree for Teddy. He said, “No! That’s not fair to the bear!”',
  'A newspaper drew a cartoon of it. Then a toy shop made a soft, cuddly bear and called it “Teddy’s bear.” That’s the teddy bear!',
  'Teddy’s family filled the White House with pets: dogs, guinea pigs, a badger, a snake, and a pony that once rode the elevator!',
  'Teddy loved wild places. He saved huge forests, parks and islands, so animals and people could enjoy them forever.',
  'Today, Teddy’s face is carved into a giant mountain called Mount Rushmore, next to three other presidents.',
  'Teddy liked to shout “Bully!” when things were great. Teddy bears are bully! I’m not grumpy anymore, {name}. Hug?',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Yaaawn. Hi, {name}. I’m Barnaby the bear. Mornings make me grumpy, and my nightcap is always crooked. But I have a secret that makes me smile: teddy bears are named after a real person! Want to hear about him?',
  'About 160 years ago in New York City, a boy named Theodore Roosevelt was born. Everyone called him Teddy. He was often sick, with asthma that made it hard to breathe, so he spent lots of time reading about animals.',
  'Teddy loved animals so much that, when he was nine, he made his own museum at home. He called it the Roosevelt Museum of Natural History. It was full of shells, bugs, mice and bones, all with neat labels!',
  'Teddy worked very hard to grow strong. He exercised, hiked, rowed and climbed mountains. When he grew up, he became president of the United States, at 42, the youngest president ever!',
  'In 1902, on a trip in the woods of Mississippi, some men caught a bear and tied it to a tree so the president could have it. Teddy said, “No! That’s not fair to the bear!”',
  'A newspaper drew a funny cartoon about it. Then a toy shop owner named Morris Michtom and his wife Rose sewed a soft, cuddly bear and called it “Teddy’s bear.” That’s how the teddy bear was born!',
  'Teddy and his six children filled the White House with pets: dogs, cats, guinea pigs, a badger, a snake, and a pony named Algonquin, who once rode the elevator upstairs to cheer up a sick boy!',
  'Teddy loved wild places, and he worried that forests and animals were disappearing. So he protected huge areas of land: national parks, forests, and even islands just for birds.',
  'Today, Teddy’s face is carved into a giant mountain called Mount Rushmore, and millions of people visit the wild places he saved.',
  'Teddy liked to shout “Bully!” when something was great. And teddy bears are definitely bully! See, {name}? I’m not grumpy anymore. Even in the morning. Hug?',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Yaaawn. Hi, {name}. I’m Barnaby the bear. Mornings make me grumpy, my nightcap is always crooked, and I can’t find my other slipper. But I have a secret that always makes me smile: teddy bears are named after a real person! Want to hear about him?',
  'About 160 years ago in New York City, a boy named Theodore Roosevelt was born. Everyone called him Teddy. He was often sick, with asthma that made it hard to breathe at night, so he spent lots of time in bed reading about animals and adventures.',
  'Teddy loved animals so much that, when he was nine, he started his own museum in his bedroom. He called it the Roosevelt Museum of Natural History. It was full of shells, bugs, mice, birds’ nests and bones, all with neat little labels.',
  'Teddy worked very hard to grow strong. He exercised every day, hiked, rowed boats and climbed mountains. When he grew up, he became president of the United States in 1901. At 42, he was the youngest president ever!',
  'In 1902, on a trip in the woods of Mississippi, some men caught a bear and tied it to a tree so the president could have it as a prize. Teddy looked at the bear and said, “No! That’s not fair to the bear!”',
  'A newspaper artist drew a funny cartoon about it. Then a toy shop owner named Morris Michtom and his wife Rose sewed a soft, cuddly stuffed bear, put it in their window, and called it “Teddy’s bear.” Everyone wanted one. That’s how the teddy bear was born!',
  'Teddy and his six children filled the White House with pets: dogs, cats, guinea pigs, a badger named Josiah, a snake, a macaw, and a pony named Algonquin. Once, when Teddy’s son Archie was sick in bed, his brothers sneaked the pony up in the elevator to cheer him up!',
  'Teddy loved wild places, and he worried that forests and animals were disappearing. So, as president, he protected huge areas of land: national parks, national forests, and even special islands just for birds.',
  'Today, Teddy’s face is carved into a giant mountain called Mount Rushmore, next to three other presidents. And every year, millions of people visit the forests and parks he saved.',
  'Teddy liked to shout “Bully!” when something was great. And teddy bears are definitely bully! See, {name}? I’m not grumpy anymore, and it’s still morning. Want a teddy bear hug?',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Yaaawn. Hi, {name}. I’m Barnaby the bear. Mornings make me grumpy, my nightcap is always crooked, I can never find my other slipper, and someone has opened the curtains again. Grumble. But I have a secret that always makes me smile: teddy bears are named after a real person! Want to hear about him?',
  'About 160 years ago in New York City, a boy named Theodore Roosevelt was born. Everyone called him Teddy. He was often sick, with asthma that made it hard to breathe at night, so he spent lots of time propped up in bed reading about animals, explorers and adventures.',
  'Teddy loved animals so much that, when he was nine, he started his own museum in his bedroom. He grandly called it the Roosevelt Museum of Natural History. It was full of shells, bugs, mice, birds’ nests and bones, each with a neat little label. His family was not always thrilled about the mice.',
  'Teddy decided to make his body as strong as his brain. He exercised every day, hiked, rowed boats and climbed mountains. When he grew up, he became president of the United States in 1901. At just 42 years old, he was the youngest president ever!',
  'In 1902, on a trip in the woods of Mississippi, some men caught a black bear and tied it to a tree so that the president could claim it as a prize. Teddy took one look at the bear and said, “No! That’s not fair to the bear!” And he would not do it.',
  'A newspaper artist named Clifford Berryman drew a funny cartoon about it. Then a toy shop owner named Morris Michtom and his wife Rose sewed a soft, cuddly stuffed bear, put it in their shop window, and called it “Teddy’s bear.” Everyone wanted one. That’s how the teddy bear was born!',
  'Teddy and his six lively children filled the White House with pets: dogs, cats, guinea pigs, a badger named Josiah, a snake, a macaw, and a pony named Algonquin. Once, when Teddy’s son Archie was sick in bed, his brothers sneaked the pony up in the White House elevator to cheer him up!',
  'Teddy loved wild places, and he worried that forests were being cut down and animals were disappearing. So, as president, he protected huge areas of land, more than any president before him: national parks, national forests, and even special islands where only birds were in charge.',
  'Today, Teddy’s face is carved into a giant granite mountain called Mount Rushmore, next to three other presidents. He also won the Nobel Peace Prize for helping two countries make peace. And every year, millions of people explore the forests and parks he saved.',
  'Teddy liked to shout “Bully!” whenever something was great. And teddy bears are definitely bully! See, {name}? I’m not grumpy anymore, and it’s still morning. Still a bit yawny, though. Want a teddy bear hug before my second nap?',
];

export default {
  id: 'teddy-roosevelt-and-the-very-first-teddy-bear',
  title: 'Teddy Roosevelt and the Very First Teddy Bear',
  mood: 'daytime',
  genre: 'trueLeaders',
  blurb:
    'Grumpy-in-the-mornings Barnaby the bear can’t stop smiling about this true story: Teddy Roosevelt, a sickly boy with a bedroom museum, grew up to be president, said no to an unfair bear hunt, and gave the world the teddy bear. {name} visits a White House full of pets.',
  lesson:
    'True facts: Theodore Roosevelt (1858-1919) was a sickly, animal-loving boy who became the youngest US president in 1901, refused to claim a tied-up bear in 1902 (inspiring the teddy bear), kept many White House pets, and protected huge wild areas as national parks, forests and bird reserves. Being fair to animals matters.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with a cosy early-1900s palette: teddy-bear honey brown, forest green, sky blue, brick red and warm cream. Barnaby is a big round brown bear in a striped pajama nightcap that sits crooked, always mid-yawn in the mornings, hugging a small teddy bear; he narrates from a corner of each page. The history pages show America about 160 to 115 years ago: little Teddy with round glasses in bed with books, his bedroom museum of labelled shells and bones, grown Teddy with glasses and a big moustache hiking and rowing, a black bear tied to a tree in the woods (safe and calm) with Teddy holding up his hand to say no, a newspaper cartoon, a little toy shop window with the first teddy bear, the White House full of pets with a pony squeezing into an elevator, and wide wild places: forests, canyons and a bird island.',
  scenes: [
    'Barnaby the bear mid-yawn in his crooked nightcap, hugging a small teddy bear; the child holding up another teddy bear to match.',
    'A tall New York City house long ago; little Teddy with round glasses propped up in bed, reading a book about animals by lamplight.',
    'Teddy’s bedroom museum: shelves of shells, bugs in boxes, bird nests and bones, each with a neat label; Teddy proudly holding a mouse; Barnaby peeking in.',
    'Grown Teddy with glasses and a big moustache rowing a boat and climbing a mountain, then standing on the White House steps as president.',
    'Woods in Mississippi: a calm black bear tied loosely to a tree; Teddy holding up his hand firmly, saying no; the other men looking surprised.',
    'A newspaper cartoon of Teddy and the little bear; then a small toy shop window with a soft brown stuffed bear sitting under a sign that says TEDDY’S BEAR.',
    'The White House overflowing with pets: dogs, guinea pigs, a badger, a parrot, and a spotted pony squeezing into the elevator; the child laughing and holding the door.',
    'Wide wild places: tall forests, a great canyon and a little island full of pelicans; Teddy with his hat off, smiling at the view.',
    'Mount Rushmore with four giant carved faces; the child and Barnaby looking up at Teddy’s face with his glasses.',
    'Barnaby and the child in a big teddy bear hug in a sunny morning bedroom, Barnaby’s nightcap crooked, both smiling.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 7,
      ask: 'Which White House pet should {name} visit first: the pony who rode the elevator, or the badger?',
      options: [
        {
          icon: '🐴',
          label: 'The pony',
          line: '{name} rides the elevator with the pony. Ding! Going up!',
        },
        {
          icon: '🦡',
          label: 'The badger',
          line: '{name} says hello to the badger, who sniffs politely and wiggles its nose.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Teddy saved wild places. Which one would {name} protect: a tall forest, or an island full of birds?',
      options: [
        {
          icon: '🌲',
          label: 'A tall forest',
          line: '“The tall forest!” says {name}. The trees whoosh a thank-you.',
        },
        {
          icon: '🐦',
          label: 'A bird island',
          line: '“The bird island!” says {name}. A hundred pelicans flap a thank-you.',
        },
      ],
    },
  ],
  voice: 'wry-first-person',
  touches: ['talks-to-reader', 'grumpy-heart', 'ask-why'],
} satisfies StarterStory;
