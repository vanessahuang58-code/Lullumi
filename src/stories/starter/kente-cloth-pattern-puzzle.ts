import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Welcome to Ghana!',
  'Clack, clack! Weave!',
  'Long, bright strips.',
  'Whoosh! Oh no!',
  'All mixed up!',
  'Tangle, tangle!',
  'Poor Kwame.',
  '{name} sees zigzags.',
  'Match, match!',
  'March, march!',
  'Yum! Drums!',
  'Lumi’s little scarf!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '“Akwaaba!” says Kwame. That means “Welcome!” Kwame lives in Ghana, a country in Africa. His family makes beautiful cloth.',
  'Grandpa makes the cloth on a big wooden loom. A loom turns thread into cloth. Clack, clack!',
  'Grandpa has made lots of long, bright strips. He will sew them together to make an outfit for Kwame.',
  'The strips are lined up on the ground in the right order. Then Lumi chases a butterfly right over them! Whoosh! The strips fly everywhere!',
  'Now the strips are all mixed up! They make a picture when they are in order. But nobody knows what goes where.',
  'Lumi wants to help. But Lumi gets all tangled up in the thread. Oops!',
  '“Grandpa has to sew it tonight,” says Kwame sadly. “I want to wear it in the parade tomorrow!”',
  '{name} looks closely at one strip. There is a little zigzag line on the edge. The next strip has a zigzag too!',
  'The zigzags fit together, like a puzzle! They match one strip to the next. Now they are all in order, and Grandpa can sew them.',
  'The next day is the parade. Kwame marches in his beautiful new cloth!',
  'Then everyone eats spicy rice, and the drums play. Boom, boom! Yum!',
  'There is one little bit of cloth left. Grandpa gives it to Lumi to wear as a scarf!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '“Akwaaba!” says Kwame. That means “Welcome!” Kwame lives in a village in Ghana where people weave beautiful kente cloth.',
  'Kwame’s grandpa weaves on a wooden loom. Clack, clack! “Long ago,” he says, “two brothers learned to weave by watching Ananse the spider spin her web.”',
  'Grandpa has woven long, narrow strips in gold, green, red and blue. Tomorrow they’ll be sewn together for Kwame’s Independence Day outfit.',
  'The strips are laid out in a neat row. Then Lumi chases a butterfly right across them. Whoosh! The strips fly everywhere!',
  'Now they’re all mixed up! Kwame tries to put them back, but the pattern looks wrong.',
  'Lumi tries to help and gets tangled in a big ball of golden thread. Round and round!',
  '“Grandpa has to sew them tonight,” says Kwame sadly, “and I don’t know which way they go!”',
  'Then {name} notices something. At the edge of each strip, there’s a little zigzag. And the zigzags match, like puzzle pieces!',
  'They match each zigzag to the next one, strip by strip. Click! A beautiful checkerboard pattern appears. Grandpa sews it together.',
  'The next day is Independence Day, Ghana’s birthday! Kwame marches in the parade in his kente cloth, waving a flag.',
  'Then everyone eats spicy jollof rice and sweet fried plantains, while the drums play.',
  'Grandpa gives Lumi a tiny strip of leftover kente. Lumi wears it as a scarf, very proudly. Happy Independence Day, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '“Akwaaba!” says Kwame, which means “Welcome!” in the Twi language. Kwame lives in Ghana, in a village famous for weaving kente cloth, the bright cloth worn for special days.',
  'Kwame’s grandpa weaves on a wooden loom, pushing pedals with his feet. Clack, clack, clack! “Long ago,” he says, “two brothers learned to weave by watching Ananse the spider spin her web.”',
  'Grandpa has woven long, narrow strips in gold, green, red and blue. “Gold is for riches, green for growing, red for strength and blue for peace,” he says. Tomorrow they’ll be sewn together for Kwame’s Independence Day outfit.',
  'The strips are laid out on the floor in a neat row. Then Lumi spots a butterfly and chases it right across them. Whoosh! The strips fly up and tumble everywhere!',
  'Now they’re all mixed up! Kwame tries to put them back in a row, but the pattern looks jumbled, like a puzzle put together wrong.',
  'Lumi tries to help and gets tangled in a big ball of golden thread, round and round and round, until Lumi looks like a golden mummy!',
  '“Grandpa has to sew them together tonight,” says Kwame sadly, “and I don’t remember which strip goes where!”',
  'Then {name} notices something small. At the edge of each strip, there’s a little woven zigzag. And the zigzag on one strip matches the zigzag on another, like puzzle pieces!',
  'So they match each zigzag to the next one, strip by strip. Click, click, click! A beautiful checkerboard pattern appears. “Perfect!” says Grandpa, and he sews it together.',
  'The next day is March 6, Independence Day, Ghana’s birthday! Kwame marches in the school parade in his bright kente cloth, waving a red, gold and green flag with a black star.',
  'Then everyone eats spicy jollof rice and sweet fried plantains called kelewele, while the drummers play and everybody dances.',
  'Grandpa gives Lumi a tiny strip of leftover kente. Lumi wears it as a scarf, very, very proudly. Happy Independence Day, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '“Akwaaba!” says Kwame, which means “Welcome!” in the Twi language. Kwame lives in Ghana, in West Africa, in a village famous for weaving kente cloth, the bright, patterned cloth people wear for very special days.',
  'Kwame’s grandpa weaves on a wooden loom, pushing pedals with his feet and throwing the shuttle back and forth with his hands. Clack, clack, clack! “Long ago,” he says, “two brothers learned to weave by watching Ananse the spider spin her web.”',
  'Grandpa has woven long, narrow strips, each about as wide as your hand, in gold, green, red and blue. “Gold is for riches, green for growing, red for strength and blue for peace,” he says. Tomorrow they’ll be sewn side by side into Kwame’s Independence Day cloth.',
  'The strips are laid out on the floor in a neat row, in exactly the right order. Then Lumi spots a yellow butterfly and chases it right across them. Whoosh! The strips fly up and tumble everywhere!',
  'Now they’re all mixed up, some upside down and some back to front! Kwame tries to put them back in a row, but the pattern looks jumbled, like a puzzle put together all wrong.',
  'Lumi tries to help and gets tangled in a big ball of golden thread, round and round and round, until Lumi looks like a golden mummy with a fox tail!',
  '“Grandpa has to sew them together tonight,” says Kwame sadly, “and I can’t remember which strip goes where!”',
  'Then {name} notices something small. At the edge of each strip, there’s a little woven zigzag. And the zigzag on one strip matches the zigzag on another, exactly, like two puzzle pieces!',
  'So they match each zigzag to the next one, strip by strip. Click, click, click! A beautiful checkerboard pattern appears, with blocks of color in a perfect pattern. “Perfect!” says Grandpa, and he sews it together.',
  'The next day is March 6, Independence Day, Ghana’s birthday as a free country! Kwame marches in the school parade in his bright kente cloth, waving a red, gold and green flag with a black star in the middle.',
  'Then everyone eats spicy jollof rice and sweet, spicy fried plantains called kelewele, while the drummers play and everybody dances in the street.',
  'Grandpa gives Lumi a tiny strip of leftover kente. Lumi wears it as a scarf, very, very proudly, and marches up and down just like Kwame. Happy Independence Day, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  '“Akwaaba!” says Kwame, which means “Welcome!” in the Twi language. Kwame lives in Ghana, in West Africa, in a village famous for weaving kente cloth, the bright, patterned cloth that people wear for very special days like graduations, weddings and festivals.',
  'Kwame’s grandpa weaves on a wooden loom, pushing pedals with his feet and throwing the shuttle back and forth with his hands. Clack, clack, clack! “Long ago,” he says, “two brothers went hunting and found Ananse the spider spinning her web. They watched her, and that is how they learned to weave.”',
  'Grandpa has woven long, narrow strips, each about as wide as your hand, in gold, green, red and blue. “Every color has a meaning,” he says. “Gold is for riches, green for growing, red for strength and blue for peace.” Tomorrow they’ll be sewn side by side into Kwame’s Independence Day cloth.',
  'The strips are laid out on the floor in a neat row, in exactly the right order. Then Lumi spots a yellow butterfly fluttering through the window and chases it right across them. Whoosh! The strips fly up into the air and tumble everywhere!',
  'Now they’re all mixed up, some upside down and some back to front! Kwame tries to put them back in a row, but the pattern looks jumbled, with blocks of color in all the wrong places, like a puzzle put together all wrong.',
  'Lumi tries to help and gets tangled in a big ball of golden thread, round and round and round, until Lumi looks like a golden mummy with a fox tail sticking out. Even the chickens come in to stare.',
  '“Grandpa has to sew them together tonight,” says Kwame sadly, sitting down among the strips, “and I can’t remember which strip goes where. My cloth is ruined.”',
  'Then {name} notices something small. At the edge of each strip, there’s a little woven zigzag of color. And the zigzag on one strip matches the zigzag on another, exactly, like two pieces of a puzzle!',
  'So they match each zigzag to the next one, strip by strip, turning some round the right way. Click, click, click! A beautiful checkerboard pattern appears, with blocks of color in perfect order. “Perfect!” says Grandpa, and he sews it together by lamplight.',
  'The next day is March 6, Independence Day, Ghana’s birthday as a free country! Kwame marches in the school parade in his bright kente cloth, waving a red, gold and green flag with a black star in the middle, and his grandpa waves from the crowd.',
  'Then everyone eats spicy jollof rice and sweet, spicy fried plantains called kelewele, while the drummers play their talking drums and everybody dances in the street.',
  'Grandpa gives Lumi a tiny strip of leftover kente. Lumi wears it as a scarf, very, very proudly, and marches up and down the yard just like Kwame, with the chickens marching behind. Happy Independence Day, {name}!',
];

export default {
  id: 'kente-cloth-pattern-puzzle',
  title: 'The Kente Cloth Pattern Puzzle',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'In Ghana, Kwame’s grandpa weaves bright strips of kente cloth for the Independence Day parade. Then Lumi chases a butterfly across them, and now the strips are all mixed up!',
  lesson: 'Patterns hold clues if you look closely, and every color can tell a story.',
  artStyle:
    'Bold, joyful Ghanaian-inspired picture-book art with rich woven textures: a village courtyard in Ghana with a wooden narrow-strip loom, a grandpa weaving, long narrow strips of kente cloth in gold, green, red and blue with checkerboard blocks and little zigzags at the edges, strips flying in the air, a fox tangled like a mummy in golden thread, curious chickens, a school parade with children in kente cloth waving red, gold and green flags with a black star, plates of jollof rice and fried plantains, drummers. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'Kwame welcoming the child to his village in Ghana.',
    'Grandpa weaving at his wooden loom.',
    'Long narrow strips of gold, green, red and blue.',
    'Lumi chasing a butterfly; strips flying everywhere.',
    'The strips jumbled on the floor.',
    'Lumi tangled in golden thread; chickens staring.',
    'Kwame sitting sadly among the strips.',
    'The child pointing at matching zigzags at the edges.',
    'The strips matched into a checkerboard pattern.',
    'Kwame marching in the Independence Day parade.',
    'Jollof rice, fried plantains and drummers.',
    'Lumi marching proudly in a kente scarf.',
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
      ask: 'Which thread color should {name} hand Grandpa: shining gold, or peaceful blue?',
      options: [
        {
          icon: '💛',
          label: 'Shining gold',
          line: '{name} hands Grandpa the shining gold thread. Clack, clack!',
        },
        {
          icon: '💙',
          label: 'Peaceful blue',
          line: '{name} hands Grandpa the peaceful blue thread. Clack, clack!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} try to sort the strips: by color, or by size?',
      options: [
        {
          icon: '🎨',
          label: 'By color',
          line: '{name} sorts them by color. But every strip has every color! Still mixed up.',
        },
        {
          icon: '📏',
          label: 'By size',
          line: '{name} sorts them by size. But they’re all the same size! Still mixed up.',
        },
      ],
    },
  ],
} satisfies StarterStory;
