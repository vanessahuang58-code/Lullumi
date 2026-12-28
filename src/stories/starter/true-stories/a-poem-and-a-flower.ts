import type { PageTexts, StarterStory } from '../types';

// A true story told in little notes from Mochi the panda, each left with a
// flower for the child to find: Emily Dickinson of Amherst, who gardened,
// pressed flowers, baked prize bread and wrote nearly 1,800 poems.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A note for {name}! A daisy!',
  'Emily. A big brick house.',
  'Flowers! Press them flat.',
  'Warm bread! A prize!',
  'Tiny poems on scraps.',
  'Home is best. Quiet.',
  'Shh! Poems in a drawer.',
  'So many poems! Wow!',
  'Now everyone reads Emily.',
  'Write a poem, {name}. Love, Mochi.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'A note with a daisy! “Dear {name}, I know a quiet story. Love, Mochi.”',
  'Next note: “Long ago, Emily lived in a big brick house with a garden.”',
  '“Emily loved flowers. She pressed them flat in a big book.”',
  '“Emily baked bread for her family. Her bread won a prize!”',
  '“Best of all, Emily wrote poems. Little ones, on scraps of paper.”',
  '“Emily liked staying home. She sent friends notes with flowers.”',
  '“She sewed her poems into little books and hid them in a drawer.”',
  '“One day, her sister opened the drawer. So many poems!”',
  '“Now Emily’s poems are in books all over the world.”',
  '“Dear {name}, write a tiny poem. Send it with a flower. Love, Mochi.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On the garden gate hangs a note with a daisy. “Dear {name}, I like quiet. So did a poet named Emily. Follow my notes! Love, Mochi.”',
  'Under a flowerpot: “Long ago, Emily Dickinson lived in a big brick house in a town called Amherst, with her brother, her sister and a big dog.”',
  'In the flower bed: “Emily loved her garden. When she was a girl, she pressed more than four hundred plants flat in a book and wrote down their names.”',
  'By the kitchen door: “Emily baked the family’s bread. Once, her loaf won a prize at the town fair! She made gingerbread for children too.”',
  'On the windowsill: “Best of all, Emily loved words. She wrote short poems about bees, birds and snow, on any scrap of paper she could find.”',
  'On the stairs: “Emily liked staying home, where it was calm. But she had many friends. She sent them notes and poems, often with a flower.”',
  'On a little desk: “Emily sewed her poems into tiny books with a needle and thread. She tucked them in a drawer. Hardly anyone knew.”',
  'By a wooden chest: “One day, her sister Vinnie opened the drawer. Poems! Hundreds and hundreds of poems! Vinnie knew the world must read them.”',
  'On a bookshelf: “At last Emily’s poems were printed in books. Today people everywhere read them. One says that hope is a thing with feathers.”',
  'The last note is in Mochi’s paw. “Dear {name}, quiet people can have big things to say. Write a tiny poem and send it with a flower. Love, Mochi.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On the garden gate hangs a folded note with a daisy tucked inside. “Dear {name}, I am a panda who likes quiet. So did a poet named Emily. I have hidden her story in little notes. Follow them! Love, Mochi.”',
  'Under a flowerpot: “Dear {name}, almost two hundred years ago, Emily Dickinson was born in a big brick house in a town called Amherst, in America. Emily had a brother, Austin, a sister, Vinnie, and a huge shaggy dog named Carlo.”',
  'In the flower bed: “Emily loved her garden. When she was a girl, she collected more than four hundred plants, pressed them flat in a big book and wrote their names beside them. A book like that is called a herbarium.”',
  'By the kitchen door, smelling of cinnamon: “Emily baked the family’s bread. Once, her loaf won second prize at the town fair! People say she lowered gingerbread in a basket from her window to the children below.”',
  'On the windowsill: “Best of all, Emily loved words. She wrote short poems about bees, birds, snow and sunsets. She wrote them on any scrap of paper she could find, even the backs of envelopes.”',
  'On the stairs: “As Emily grew older, she liked staying home, where it was calm, and she often wore white. But she had many friends. She sent them notes and poems, often with a flower from her garden.”',
  'On a little desk: “Here is Emily’s secret. She copied her poems neatly and sewed them into tiny books with a needle and thread. She tucked them in a drawer. Only a few were printed, and hardly anyone knew.”',
  'By a wooden chest: “One day, her sister Vinnie opened the drawer. Poems! Hundreds and hundreds of poems, nearly one thousand eight hundred! Vinnie made up her mind that the world must read them.”',
  'On a bookshelf: “At last Emily’s poems were printed in books, and readers loved them. Today people everywhere read them and learn them by heart. One famous poem says that hope is a thing with feathers.”',
  'The last note is in Mochi’s own paw, with a violet. “Dear {name}, quiet people can have very big things to say. Write a tiny poem about something small. Send it to a friend with a flower. Love, Mochi.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On the garden gate hangs a folded note with a daisy tucked inside. “Dear {name}, I am a panda who likes quiet, and I do not say very much. A poet named Emily was a little like me. I have hidden her true story in notes around this garden. Follow them! Love, Mochi.”',
  'Under a flowerpot: “Dear {name}, almost two hundred years ago, in 1830, Emily Dickinson was born in a big brick house in a town called Amherst, in America. Emily had a brother, Austin, a sister, Vinnie, and a huge shaggy dog named Carlo, who went with her on long walks.”',
  'In the flower bed: “Emily loved her garden, and she knew every plant in it. When she was a girl, she collected more than four hundred plants, pressed them flat in a big book and wrote their names beside them. A book like that is called a herbarium. You can still see hers.”',
  'By the kitchen door, smelling of cinnamon: “Emily baked the family’s bread, because her papa liked hers best. Once, her loaf won second prize at the town fair! People say she lowered gingerbread in a basket from her window to the children playing below.”',
  'On the windowsill: “Best of all, Emily loved words. She wrote short poems about bees, birds, snow and sunsets, and about big feelings too. She wrote them on any scrap of paper she could find: the backs of envelopes, and once even a chocolate wrapper.”',
  'On the stairs: “As Emily grew older, she liked staying home, where it was calm, and she often wore a white dress. But she was not lonely. She had many friends. She sent them notes and poems, often with a flower from her garden. Many went next door, to her friend Sue.”',
  'On a little desk: “Here is Emily’s secret. She copied her poems neatly and sewed them into tiny books with a needle and thread. She tucked them in a drawer. Only about ten poems were printed in newspapers while she lived, without her name. Hardly anyone knew how many there were.”',
  'By a wooden chest: “One day, her sister Vinnie opened the drawer. Poems! Hundreds and hundreds of poems, nearly one thousand eight hundred! Vinnie was amazed. She made up her mind that the world must read them, and she asked friends to help.”',
  'On a bookshelf: “In 1890, Emily’s poems were printed in a book at last, and readers loved them. Today people everywhere read them and learn them by heart. One famous poem says that hope is a thing with feathers, a little bird that sings and never stops.”',
  'The last note is in Mochi’s own paw, with a violet. “Dear {name}, now you know. Quiet people can have very big things to say. Write a tiny poem about something small that you noticed today. Send it to a friend with a flower. Love, Mochi.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On the garden gate hangs a folded note with a daisy tucked inside. “Dear {name}, I am a panda who likes quiet, and I do not say very much out loud. So I am writing to you instead. A poet named Emily was a little like me. I have hidden her true story in notes around this garden, each with a flower. Follow them, slowly! Love, Mochi.”',
  'Under a flowerpot: “Dear {name}, almost two hundred years ago, in 1830, Emily Dickinson was born in a big brick house in a town called Amherst, in America. Emily had a brother, Austin, a sister, Vinnie, and a huge shaggy dog named Carlo, who went with her on long walks. She was clever and funny, and she loved school, especially learning about plants and stars.”',
  'In the flower bed: “Emily loved her garden, and she knew every plant in it. She grew flowers indoors in winter too. When she was a girl, she collected more than four hundred plants, pressed them flat in a big book and wrote their names beside them. A book like that is called a herbarium. You can still see hers today. With love and a clover, Mochi.”',
  'By the kitchen door, smelling of cinnamon: “Emily baked the family’s bread, because her papa liked hers best of all. Once, her loaf won second prize at the town fair! She sometimes jotted down lines of poems in the kitchen. And people who were children then remembered her lowering gingerbread in a basket from her window to them as they played below.”',
  'On the windowsill: “Best of all, Emily loved words. She wrote short poems about bees, birds, snow and sunsets, and about big feelings too. Her poems are small, but they make you stop and think. She wrote them on any scrap of paper she could find: the backs of envelopes, corners of letters, and once even a chocolate wrapper.”',
  'On the stairs: “As Emily grew older, she liked staying home, where it was calm, and she often wore a white dress. Some neighbors found that puzzling. But she was not lonely. She had many friends, and she wrote them hundreds of letters. She sent notes and poems, often with a flower from her garden. Many went next door, to her dear friend Sue.”',
  'On a little desk: “Here is Emily’s secret. She copied her poems neatly and sewed them into tiny books with a needle and thread, forty little books in all. She tucked them in a drawer. Only about ten poems were printed in newspapers while she lived, without her name. Hardly anyone knew how many there were. Shh. Mochi.”',
  'By a wooden chest: “One day, her sister Vinnie opened the drawer. Poems! Hundreds and hundreds of poems, nearly one thousand eight hundred! Vinnie was amazed. She had known Emily wrote, but not that she wrote so much. She made up her mind that the world must read them, and she asked friends to help her.”',
  'On a bookshelf: “In 1890, Emily’s poems were printed in a book at last, and readers loved them so much that more books soon followed. Today people everywhere read her poems and learn them by heart. One famous poem says that hope is a thing with feathers, a little bird that sings inside you and never stops at all.”',
  'The last note is in Mochi’s own paw, with a violet. “Dear {name}, now you know. Quiet people can have very big things to say, and small poems can travel a very long way. Write a tiny poem about something small that you noticed today. Send it to a friend with a flower. That is just what Emily would do. Love, Mochi.”',
];

export default {
  id: 'a-poem-and-a-flower',
  title: 'A Poem and a Flower: The True Story of Emily Dickinson',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'Quiet Mochi the panda leaves {name} a trail of little notes, each with a flower, telling the true story of Emily Dickinson: her garden, her prize bread and the drawer full of nearly 1,800 poems.',
  lesson:
    'True facts: Emily Dickinson of Amherst pressed over 400 plants in a herbarium, won second prize for her bread, sent poems with flowers to friends and wrote nearly 1,800 poems, only about ten printed while she lived; quiet people can have big things to say.',
  artStyle:
    'Soft, calm history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). Every page shows a small folded note with a different flower tucked into it (daisy, clover, violet, pansy), found by the child somewhere in a sunny garden or house; Mochi, a gentle round panda, is only glimpsed (a paw, an ear behind a bush) until the last page, where she hands over the final note herself. Behind each note, the history scene opens like a window onto Amherst, New England, in the 1830s to 1880s, in garden greens, brick red, white and butter yellow: a big brick house with green shutters, a flower garden buzzing with bees, a herbarium page of pressed flowers with tiny labels, a kitchen with a golden loaf and a prize ribbon, a small square writing table by a window, a white dress, hand-sewn paper booklets tied with thread, a wooden drawer. Quiet, sunny and peaceful.',
  scenes: [
    'A garden gate with a small folded note and a daisy tied to it; the child reaching for it; a black-and-white panda ear just visible behind a bush.',
    'A note under a flowerpot; behind it, a big brick house with green shutters, three children on the lawn and a huge shaggy dog.',
    'A note in a flower bed with a clover; behind it, young Emily pressing flowers into a big book, a page of pressed plants with neat little labels.',
    'A note by a kitchen door; behind it, Emily taking a golden loaf from the oven, a prize ribbon on the table, and a basket of gingerbread being lowered on a string from an upstairs window to children below.',
    'A note on a windowsill; behind it, Emily writing a short poem in pencil on the back of an envelope, a bee at the window.',
    'A note on the stairs; behind it, Emily in a white dress handing a boy a folded note and a small bunch of flowers to carry next door.',
    'A note on a small square writing table; beside it, hand-sewn paper booklets tied with thread being tucked into a drawer.',
    'A note by a wooden chest; behind it, sister Vinnie with her hands to her cheeks, the open drawer overflowing with little booklets and loose poems.',
    'A note on a bookshelf; behind it, a printed book of poems, and a tiny bird singing on a twig.',
    'Mochi the panda at last, sitting calmly among the flowers, holding out the final note with a violet to the child; paper and a pencil wait on the grass.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'Emily pressed flowers flat in a book. Which flower would {name} press: a daisy or a violet?',
      options: [
        {
          icon: '🌼',
          label: 'A daisy',
          line: '{name} tucks a daisy between two pages. Press! Now, sniff. What is that lovely smell?',
        },
        {
          icon: '🌸',
          label: 'A violet',
          line: '{name} tucks a violet between two pages. Press! Now, sniff. What is that lovely smell?',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Emily kept her poems in a drawer. Where would {name} keep a poem: in a secret drawer or in a note to a friend?',
      options: [
        {
          icon: '🗄️',
          label: 'A secret drawer',
          line: '“In a secret drawer,” whispers {name}. Just like Emily. But drawers do get opened one day.',
        },
        {
          icon: '💌',
          label: 'A note to a friend',
          line: '“In a note to a friend,” says {name}. Emily did that too. But most of her poems stayed in the drawer.',
        },
      ],
    },
  ],
  voice: 'letters',
  touches: ['slow-down', 'talks-to-reader'],
} satisfies StarterStory;
