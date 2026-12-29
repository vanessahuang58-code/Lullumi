import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A new baby!',
  'Ooh, Peanut!',
  'Waaah! Busy Mum.',
  'Millie hides the rattle.',
  'Wobbly inside.',
  '{name} listens.',
  'Sorry. Big hug.',
  'Waaah! Waaah!',
  'Millie sings.',
  'Peekaboo! Giggle!',
  'Special time.',
  'Big sister Millie.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Millie the mouse has a new baby brother. His name is Peanut.',
  'Everyone comes to see Peanut. They bring presents for him. But there’s nothing for Millie.',
  'Peanut cries a lot. Mum has to help him. “Not now, Millie,” says Mum. Millie feels left out.',
  'Millie is mad. She takes Peanut’s toy and hides it under her bed.',
  'But now Millie feels bad inside, like she has a stone in her tummy.',
  '{name}, Lumi and Dream come to see her. “It’s okay to feel left out,” says {name}. “You can tell Mum.”',
  'Millie gives the toy back and says sorry. She tells Mum how she feels. Mum gives her a big hug. “I love you so much, Millie!”',
  'Later, Peanut cries and cries. Mum can’t make him stop. Dad can’t make him stop.',
  'So Millie sings him a squeaky song. Peanut stops crying. He smiles at her!',
  '“He likes you!” says Mum. Millie plays peekaboo, and Peanut giggles.',
  'Then Peanut takes a nap. Now Mum and Millie have a story, just the two of them.',
  'Millie is a big sister now. And she is proud!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Millie the mouse has a brand-new baby brother. His name is Peanut, and he’s very small.',
  'Everyone coos over Peanut. Visitors bring presents for Peanut, but nothing for Millie.',
  'Peanut cries a lot. Mum is always busy. “Not now, Millie,” she says. Millie feels invisible.',
  'Millie feels cross. So she takes Peanut’s rattle and hides it under her bed.',
  'But then Millie gets a heavy, wobbly feeling inside, like a stone in her tummy.',
  'In the garden, {name}, Lumi and Dream find her. “It’s okay to feel jealous,” says {name}. “You could tell Mum.”',
  'Millie gives back the rattle and tells Mum how she feels. Mum hugs her tight. “There’s always room in my heart for you.”',
  'Later, Peanut cries and cries. Mum rocks him. Dad bounces him. Nothing works.',
  'Millie sings her special squeaky song. Peanut stops crying, and smiles right at her!',
  '“He likes you!” says Mum. Millie plays peekaboo. Peanut giggles and giggles.',
  'While Peanut naps, Mum and Millie have special time, just the two of them, with cheese and a story.',
  'Millie feels proud. She’s a big sister now. And when Peanut learns to crawl, he holds on to her tail.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Millie the mouse has a brand-new baby brother. His name is Peanut. He is pink and wrinkly and very, very small, and he sleeps in a walnut-shell cradle.',
  'Everyone comes to visit, and everyone coos over Peanut. “Isn’t he sweet!” Visitors bring presents for Peanut: blankets, rattles, tiny socks. But nothing for Millie.',
  'Peanut cries a lot, especially at night. Mum is always busy feeding him and rocking him. “Not now, Millie,” she says. Millie feels as if nobody can see her anymore.',
  'Millie feels cross, and sad, and left out, all at once. So when nobody is looking, she takes Peanut’s favorite rattle and hides it under her bed.',
  'But then Millie gets a heavy, wobbly feeling inside, like a stone in her tummy. She doesn’t feel better at all. She feels worse.',
  'She goes out to the garden, where {name}, Lumi the fox and Dream the bunny find her. Millie tells them everything. “It’s okay to feel jealous,” says {name} kindly. “Maybe you could tell your mum how you feel.”',
  'So Millie gives back the rattle, says sorry, and tells Mum all about her big feelings. Mum hugs her tight. “Oh, Millie. There will always, always be room in my heart for you.”',
  'Later that day, Peanut cries and cries. Mum rocks him. Dad bounces him. Grandma sings to him. But nothing works. Peanut just keeps on crying.',
  'Then Millie leans over the cradle and sings her special squeaky song, the one she made up herself. Peanut stops crying, opens his eyes and smiles right at her!',
  '“He likes you!” says Mum. Millie plays peekaboo with her paws. Peekaboo! Peanut giggles and giggles, a tiny, squeaky giggle, just for her.',
  'While Peanut naps, Mum and Millie have special time, just the two of them. They curl up with a piece of cheese and a storybook. Millie loves special time.',
  'Millie feels proud and warm all over. She is a big sister now, and that’s an important job. And whenever she’s near, Peanut holds on to her tail.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Millie the mouse has a brand-new baby brother. His name is Peanut. He is pink and wrinkly and very, very small, and he sleeps in a little walnut-shell cradle by the fireplace.',
  'Everyone comes to visit, and everyone coos over Peanut. “Isn’t he sweet! Look at his tiny paws!” Visitors bring presents for Peanut: blankets, rattles, tiny knitted socks. But nothing at all for Millie.',
  'Peanut cries a lot, especially at night. Mum is always busy, feeding him and rocking him and changing him. “Not now, Millie,” she says, again and again. Millie feels as if nobody can see her anymore.',
  'Millie feels cross, and sad, and left out, all jumbled up together. So, when nobody is looking, she takes Peanut’s favorite jingly rattle and hides it under her bed.',
  'But then Millie gets a heavy, wobbly feeling inside, like a stone sitting in her tummy. She doesn’t feel better at all, like she thought she would. She feels worse.',
  'She goes out to sit in the garden, where {name}, Lumi the fox and Dream the bunny find her. Millie tells them everything. “It’s okay to feel jealous,” says {name} kindly. “Lots of big sisters do. Maybe you could tell your mum how you feel.”',
  'So Millie gives back the rattle, says sorry, and tells Mum all about her big, jumbled feelings. Mum hugs her tight. “Oh, Millie. There will always, always be room in my heart for you.”',
  'Later that day, Peanut cries and cries. Mum rocks him. Dad bounces him. Grandma sings him a lullaby. But nothing works. Peanut just keeps on crying, red in the face.',
  'Then Millie leans over the cradle and sings her special squeaky song, the one she made up all by herself. Peanut stops crying, opens his eyes wide and smiles right at her!',
  '“Look! He likes you!” says Mum. Millie plays peekaboo with her paws. Peekaboo! Peekaboo! Peanut giggles and giggles, a tiny, squeaky giggle, just for her.',
  'While Peanut naps, Mum and Millie have special time, just the two of them. They curl up in the big armchair with a piece of cheese and a storybook. Millie loves special time.',
  'Millie feels proud and warm all over. She is a big sister now, and that’s a very important job. And whenever she’s near, Peanut reaches out and holds on to her tail.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Millie the mouse has a brand-new baby brother. His name is Peanut. He is pink and wrinkly and very, very small, smaller than a thimble, and he sleeps in a little walnut-shell cradle by the warm fireplace in their burrow.',
  'Everyone comes to visit, and everyone coos over Peanut. “Isn’t he sweet! Look at his tiny paws! Look at his tiny nose!” The visitors bring presents for Peanut: blankets, rattles and tiny knitted socks. But they bring nothing at all for Millie.',
  'Peanut cries a lot, especially in the middle of the night. Mum is always busy, feeding him and rocking him and changing him. “Not now, Millie,” she says, again and again, without even looking up. Millie starts to feel as if nobody can see her anymore.',
  'Millie feels cross, and sad, and left out, all jumbled up together like a knot of string. So, one afternoon, when nobody is looking, she takes Peanut’s favorite jingly rattle and hides it under her bed.',
  'But then Millie gets a heavy, wobbly feeling inside, like a stone sitting in her tummy. She thought hiding the rattle would make her feel better. But it doesn’t, not one bit. She feels worse than before.',
  'She goes out to sit under the rose bush in the garden, where {name}, Lumi the fox and Dream the bunny find her. Millie tells them everything. “It’s okay to feel jealous,” says {name} kindly. “Lots of big sisters feel that way. Maybe you could tell your mum how you feel.”',
  'So Millie fetches the rattle, gives it back, says sorry, and tells Mum all about her big, jumbled feelings. Mum stops everything and hugs her tight. “Oh, Millie. I’m sorry too. There will always, always be room in my heart for you.”',
  'Later that day, Peanut cries and cries and cries. Mum rocks him. Dad bounces him. Grandma sings him a lullaby. Even the cat next door tries purring. But nothing works. Peanut just keeps on crying, his little face all red.',
  'Then Millie leans over the walnut cradle and sings her special squeaky song, the silly one she made up all by herself. And Peanut stops crying, opens his eyes wide, and smiles a gummy smile right at her!',
  '“Look! He likes you!” says Mum, amazed. Millie plays peekaboo with her paws over her eyes. Peekaboo! Peekaboo! And Peanut giggles and giggles, a tiny, squeaky giggle that he has never giggled for anyone else.',
  'While Peanut naps, Mum and Millie have special time, just the two of them, with no babies allowed. They curl up together in the big, squashy armchair with a piece of cheese and a storybook. Millie decides that special time is the best time.',
  'Millie feels proud and warm all over, from her ears to her toes. She is a big sister now, and that’s a very important job that only she can do. And whenever she’s near, Peanut reaches out his tiny paw and holds on to her tail.',
];

export default {
  id: 'mouse-and-the-new-baby',
  title: 'The Mouse and the New Baby',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'Millie the mouse has a new baby brother called Peanut. Everyone coos over him, the presents are all for him, and Mum keeps saying, “Not now, Millie.” Millie feels invisible.',
  lesson:
    'It’s okay to feel jealous. Telling someone how you feel helps, and there’s room in a big heart for everyone.',
  artStyle:
    'Tender, cozy feelings picture-book art in soft watercolor and colored pencil: a warm mouse burrow with a fireplace, a tiny pink baby mouse in a walnut-shell cradle, visitors with presents, a little mouse sister named Millie looking left out, a jingly rattle hidden under a bed, a rose bush in the garden, a big hug from Mum, Millie singing over the cradle as the baby smiles, peekaboo paws, a squashy armchair with cheese and a storybook, the baby holding Millie’s tail. Warm peach, soft rose, cream and burrow browns. Lumi is a small orange fox with a glowing tail, Dream a white bunny. Gentle, honest and loving.',
  scenes: [
    'A cozy mouse burrow: Millie peeking at her tiny new brother in a walnut-shell cradle.',
    'Visitors cooing over baby Peanut with presents; Millie standing apart with nothing.',
    'Mum busy rocking the crying baby, saying “Not now”; Millie looking invisible.',
    'Millie sneaking Peanut’s rattle under her bed.',
    'Millie sitting on her bed with a heavy, wobbly feeling, looking sorry.',
    'Under a rose bush, the child, Lumi the orange fox and Dream the white bunny listening to Millie.',
    'Millie giving back the rattle; Mum hugging her tight.',
    'Peanut crying; Mum rocking, Dad bouncing, Grandma singing; nothing working.',
    'Millie singing over the cradle; Peanut smiling a gummy smile at her.',
    'Millie playing peekaboo; Peanut giggling.',
    'Mum and Millie in a squashy armchair with cheese and a storybook.',
    'Millie proudly beside the cradle as Peanut holds her tail.',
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
      ask: 'How should {name} help Millie feel brave enough to talk to Mum: hold her paw, or practice the words together?',
      options: [
        {
          icon: '🤝',
          label: 'Hold her paw',
          line: '{name} holds Millie’s paw all the way back to the burrow. Millie feels braver.',
        },
        {
          icon: '🗣️',
          label: 'Practice the words',
          line: '{name} helps Millie practice: “Mum, I feel left out.” Millie feels braver.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'While {name} waves goodbye, what should Millie make for special time with Mum: a cheese sandwich, or a paper crown?',
      options: [
        {
          icon: '🧀',
          label: 'A cheese sandwich',
          line: 'Millie makes a cheese sandwich, cut into tiny triangles.',
        },
        {
          icon: '👑',
          label: 'A paper crown',
          line: 'Millie makes a paper crown that says “Big Sister.”',
        },
      ],
    },
  ],
} satisfies StarterStory;
