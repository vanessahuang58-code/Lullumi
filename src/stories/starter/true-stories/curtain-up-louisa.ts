import type { PageTexts, StarterStory } from '../types';

// A true story told as chatter between two opposite pals, Tiny the dinosaur
// and Dream the bunny, who put on a barn play with the child about Louisa May
// Alcott: her family plays with her sisters, and how she wrote Little Women.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A barn! A play, {name}!',
  'Four sisters. Louisa runs fast!',
  'Jack climbs! The giant falls! Bump!',
  'Lots of love. Not much money.',
  'Louisa sews. Louisa writes.',
  'A book for girls? Hmm.',
  'Meg, Jo, Beth and Amy!',
  'Pillow up: come in! Down: busy!',
  'Little Women! Hooray!',
  'Take a bow, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '“Let’s do a play in the barn, {name}!” booms Tiny. “About Louisa!” says Dream.',
  'Louisa had three sisters. She loved to run and climb trees.',
  'The sisters did plays in their barn. In one, a giant fell down. Bump!',
  '“Were they rich?” asks Tiny. “No,” says Dream. “But they had lots of love.”',
  'So Louisa worked hard. She sewed, she taught and she wrote stories.',
  'One day a man asked Louisa to write a book for girls.',
  'Louisa wrote about four sisters, just like hers: Meg, Jo, Beth and Amy.',
  'Her sofa pillow told her mood. Pillow up meant “Come in!” Pillow down meant “Busy thinking!”',
  'Her book, Little Women, was a big hit. Now she could help her family!',
  '“The end!” says Dream. Tiny bows. Bump! “Take a bow too, {name}!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '“Let’s put on a play in the barn, {name}!” booms Tiny the dinosaur. “A true one,” says Dream the bunny softly. “About Louisa May Alcott.”',
  '“Long ago in America,” says Dream, “Louisa lived with her sisters Anna, Lizzie and May.” “Did she like running?” asks Tiny. “She LOVED running!”',
  'The sisters put on plays in their barn. Louisa wrote them. In Jack and the Beanstalk, the giant tumbled down from the loft. Bump!',
  '“Were they rich?” asks Tiny. “No,” says Dream. “They had lots of love and lots of books, but very little money. Louisa wanted to help.”',
  '“So she worked,” says Dream. “She sewed, she taught children and she wrote stories.” “Did everyone like them?” “Not at first. She kept trying.”',
  'One day a book maker asked Louisa to write a book for girls. Louisa was not sure she could. The only girls she really knew were her sisters.',
  '“So she wrote about her sisters!” says Dream. “Meg, Jo, Beth and Amy.” “Which one was Louisa?” asks Tiny. “Jo, the one who loves to write.”',
  'Louisa had a sofa pillow that told her mood. Standing up meant “Come and chat!” Lying down meant “Shh, I’m busy thinking.”',
  'Her book was called Little Women. Readers loved it and asked for more! At last, Louisa could take care of her whole family.',
  '“The end!” says Dream. Tiny takes a big bow and knocks over the curtain. Bump! “Oops,” says Tiny. “Take a bow too, {name}!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '“Let’s put on a play in the barn, {name}!” booms Tiny the dinosaur, swishing his tail. “Careful,” says Dream the bunny softly. “And let’s make it a true one, about a girl who loved barn plays: Louisa May Alcott.”',
  '“Long ago in America,” says Dream, “Louisa lived with her three sisters, Anna, Lizzie and May.” “Did she sit quietly?” asks Tiny. “Never! She loved running races and climbing trees.” “I like her already,” says Tiny.',
  'The sisters put on plays in their barn. Louisa wrote them and made the costumes. In Jack and the Beanstalk, the beanstalk was a squash vine, and the giant came tumbling down from the loft. Bump!',
  '“Were they rich?” asks Tiny. “No,” says Dream. “They had lots of love and lots of books, but very little money. So Louisa made herself a promise. One day, she would take care of them all.”',
  '“So she worked,” says Dream. “She sewed, she taught children and she wrote stories for magazines.” “Did everyone like them?” “Not at first. Some came back with a no. She kept on trying.”',
  'One day a book maker asked Louisa to write a book for girls. Louisa was not sure she could. She had always liked races and tree climbing best! And the only girls she really knew were her sisters.',
  '“So she wrote about her sisters!” says Dream. “Meg, Jo, Beth and Amy are really Anna, Louisa, Lizzie and May.” “Which one was Louisa?” asks Tiny. “Jo, who loves to write and hates to sit still.”',
  'Louisa wrote at a little desk her papa built for her, by the window. On the sofa sat her mood pillow. Standing up meant “Come and chat!” Lying down meant “Shh, I’m busy thinking.”',
  'The book was called Little Women. Readers loved it so much that they wrote letters asking what happened next! Louisa wrote more books, and at last she could take care of her whole family.',
  '“People still read Little Women today,” says Dream. “The end!” Tiny takes a big bow and knocks over the curtain. Bump! “Oops,” says Tiny. “Take a bow too, {name}! Who would YOU write about?”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '“Let’s put on a play in the barn, {name}!” booms Tiny the dinosaur, swishing his tail and knocking over a bucket. “Careful,” says Dream the bunny softly. “And let’s make it a true one, about a girl who loved barn plays more than anything: Louisa May Alcott.”',
  '“Nearly two hundred years ago, in a town called Concord in America,” says Dream, “Louisa lived with her three sisters, Anna, Lizzie and May.” “Did she sit quietly?” asks Tiny. “Never! She loved running races and climbing trees.” “I like her already,” says Tiny.',
  'The sisters put on plays in their barn, and the neighbors came to watch. Louisa wrote the plays and made the costumes. In Jack and the Beanstalk, the beanstalk was a squash vine, and the giant came tumbling down from the loft. Bump! “That’s MY part,” says Tiny.',
  '“Were they rich?” asks Tiny. “No,” says Dream. “They had lots of love and lots of books, but very little money. A kind neighbor let Louisa read in his library. And Louisa made herself a promise. One day, she would take care of them all.”',
  '“So she worked,” says Dream. “She sewed, she taught children and she wrote stories for magazines.” “Did everyone like them?” “Not at first. Some came back with a no. She kept on trying, and her first little book was a book of fairy stories.”',
  'One day a book maker named Mr. Niles asked Louisa to write a book for girls. Louisa was not sure she could. She had always liked races and tree climbing best! And the only girls she really knew were her sisters. “Hmm,” says Tiny. But Louisa said she would try.',
  '“So she wrote about her sisters!” says Dream. “Meg, Jo, Beth and Amy are really Anna, Louisa, Lizzie and May.” “Which one was Louisa?” asks Tiny. “Jo, who loves to write and hates to sit still. The sisters even put on plays in the book.”',
  'Louisa wrote at a little half-round desk her papa built for her, between two windows. She wrote very fast. On the sofa sat her mood pillow. Standing up meant “Come and chat!” Lying down meant “Shh, I’m busy thinking.” “I need one of those,” says Dream.',
  'The book was called Little Women, and it came out in 1868. Readers loved it so much that they wrote letters asking what happened next! Louisa wrote more books about the family, and at last she could take care of them all, just as she had promised.',
  '“People still read Little Women today, and you can visit the house where she wrote it,” says Dream. “The end!” Tiny takes a big bow and knocks over the curtain. Bump! “Oops,” says Tiny. “Take a bow too, {name}! Who would YOU write about?”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '“Let’s put on a play in the barn, {name}!” booms Tiny the dinosaur, swishing his tail and knocking over a bucket. “Careful,” says Dream the bunny softly, hopping out of the way. “And let’s make it a true one, about a girl who loved barn plays more than anything: Louisa May Alcott.” “Do I get a big part?” asks Tiny. “The biggest,” says Dream.',
  '“Nearly two hundred years ago, in a town called Concord in America,” says Dream, “Louisa lived with her three sisters. Anna was the eldest, then Louisa, then gentle Lizzie, then little May, who loved to draw.” “Did Louisa sit quietly?” asks Tiny. “Never! She loved running races and climbing trees.” “I like her already,” says Tiny.',
  'The sisters put on plays in their barn, and the neighbors came to watch. Louisa wrote the plays, made the costumes and took the boldest parts herself. In Jack and the Beanstalk, the beanstalk was a squash vine, and the giant came tumbling down from the loft. Bump! “That’s MY part,” says Tiny. “I am very good at tumbling.”',
  '“Were they rich?” asks Tiny. “No,” says Dream. “They had lots of love and lots of books, but very little money. A kind neighbor let Louisa read in his library, and another took her on nature walks in the woods. And Louisa made herself a promise. One day, she would take care of her whole family.”',
  '“So she worked,” says Dream. “She sewed, she taught children and she wrote stories for magazines.” “Did everyone like them?” asks Tiny. “Not at first. Some came back with a no. She kept on trying, and her first little book was a book of fairy stories she had made up for a neighbor’s daughter.”',
  'One day a book maker named Mr. Niles asked Louisa to write a book for girls. Louisa was not sure she could. She had always liked races and tree climbing best, and she worried the book might be dull! Besides, the only girls she really knew were her sisters. “Hmm,” says Tiny. “That IS a puzzle.” But Louisa said she would try her best.',
  '“So she wrote about her sisters!” says Dream. “Meg, Jo, Beth and Amy are really Anna, Louisa, Lizzie and May.” “Which one was Louisa?” asks Tiny. “Jo, who loves to write and hates to sit still. The sisters in the book put on plays, share what they have and stick together, just as the real ones did.”',
  'Louisa wrote at a little half-round desk her papa built for her, between two windows. She wrote very fast, and finished the first part in about ten weeks. On the sofa sat her mood pillow. Standing up meant “Come and chat!” Lying down meant “Shh, I’m busy thinking.” “I need one of those,” says Dream, looking at Tiny.',
  'The book was called Little Women, and it came out in 1868, with pictures drawn by her sister May. Readers loved it so much that they wrote letters asking what happened next! Louisa wrote more books about the family, and at last she could take care of them all, just as she had promised herself long ago.',
  '“People still read Little Women today, and you can visit the house where she wrote it. May’s drawings are still on the walls,” says Dream. “The end!” Tiny takes a big bow and knocks over the curtain. Bump! “Oops,” says Tiny. “Take a bow too, {name}! Louisa wrote about the people she loved. Who would YOU write about?”',
];

export default {
  id: 'curtain-up-louisa',
  title: 'Curtain Up, Louisa! The True Story of Louisa May Alcott',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'Tiny the dinosaur and Dream the bunny put on a barn play with {name} about Louisa May Alcott, who acted in family plays with her sisters and then turned those sisters into Little Women.',
  lesson:
    'True facts: Louisa May Alcott put on barn plays with her three sisters, worked and wrote to help her family, and based Meg, Jo, Beth and Amy in Little Women on Anna, herself, Lizzie and May; the people you love make the best stories.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). The frame story is a sunny wooden barn turned into a theater with a patchwork curtain on a rope: Tiny is a big, round, clumsy green dinosaur who keeps bumping into things, and Dream is a small, neat white bunny who directs calmly; they appear on every page, with the child as a fellow actor. The history pages appear as the “play” on the barn stage, showing New England in the 1840s to 1860s in apple reds, hay golds and soft browns: four sisters in simple long dresses, a hayloft and a squash vine, a plain brown house under tall trees, a little half-moon desk between two windows, a sausage-shaped sofa pillow, a brown book titled Little Women. Lively, funny and cozy.',
  scenes: [
    'A sunny barn with a patchwork curtain on a rope; Tiny the dinosaur knocking over a bucket with his tail, Dream the bunny holding a script, the child between them.',
    'Four sisters in long dresses outside a plain brown house; one, Louisa, racing ahead across the grass with her hair flying, another drawing on a pad.',
    'The sisters’ barn play long ago: a child “Jack” beside a squash vine, a child dressed as a giant tumbling from the hayloft into a pile of hay; Tiny copying the tumble.',
    'A cozy, plain parlour: a family close together by a small fire, books everywhere, a nearly empty purse on the table; Louisa looking thoughtful.',
    'Louisa sewing by lamplight with a pile of mending, then at a table writing; an envelope coming back through the door; she picks up her pen again.',
    'A gentleman in a tall hat holding out an empty book to Louisa, who scratches her head with her pen; Tiny scratching his head too.',
    'Four sisters on one side and four storybook girls on the other, matched by colored ribbons: Anna and Meg, Louisa and Jo, Lizzie and Beth, May and Amy.',
    'Louisa writing fast at a small half-moon desk between two windows; on a sofa nearby, a long round pillow standing on its end.',
    'A bookshop long ago with stacks of a book titled Little Women; a postman carrying a sack of letters to Louisa’s door.',
    'The barn stage: Dream and the child bowing, Tiny bowing so low that the patchwork curtain falls on his head.',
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
      ask: 'The sisters acted out Jack and the giant. Who will {name} play: Jack or the giant?',
      options: [
        {
          icon: '🌱',
          label: 'Jack',
          line: '“Jack!” says {name}, climbing high. Tiny claps so hard the barn shakes. “Now,” says Dream, “back to the sisters.”',
        },
        {
          icon: '👣',
          label: 'The giant',
          line: '“The giant!” says {name}. Fee, fi, fo, bump! Tiny claps. “Now,” says Dream, “back to the sisters.”',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Louisa’s pillow showed her mood. How is {name}’s pillow today: standing up for “Come in!” or lying down for “Busy thinking”?',
      options: [
        {
          icon: '👋',
          label: 'Standing up',
          line: '“Standing up!” says {name}. Come in, come in! “And here comes good news,” says Dream.',
        },
        {
          icon: '🤫',
          label: 'Lying down',
          line: '“Lying down,” says {name}. Shh, busy thinking! “But here comes good news,” whispers Dream.',
        },
      ],
    },
  ],
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'star-on-stage', 'you-can-be'],
} satisfies StarterStory;
