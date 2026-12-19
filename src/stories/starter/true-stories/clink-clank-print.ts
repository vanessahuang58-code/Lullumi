import type { PageTexts, StarterStory } from '../types';

// A true story told as a "how to make a book" guide: Rascal the raccoon and the
// child follow Johannes Gutenberg as he builds a printing press with movable
// metal letters.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'How to make a book, {name}!',
  'Long ago: write, write, write.',
  'A boy named Johannes.',
  'Little metal letters!',
  'Hot metal. Careful! Pour! Cool!',
  'A big press. Squash!',
  'Oops! Smudge! Try again.',
  'A big, beautiful book!',
  'Books, books, books!',
  'Clink, clank, print!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Rascal wants to make a book. Come and help, {name}!',
  'Long ago, people wrote every book by hand.',
  'A boy named Johannes grew up near metal workers.',
  'Johannes had an idea: little letters made of metal!',
  'Pour the hot metal. Let it cool. A letter!',
  'A grape squasher gave him a plan. Squash the paper!',
  'Smudge! Blot! Johannes tried again and again.',
  'At last he printed a big, beautiful book.',
  'Soon there were books for many, many people.',
  'Clink, clank, print! Rascal prints {name}’s name.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Rascal the raccoon is building a gadget from junk. “I want to make a book, {name}! How do you make a book?”',
  'Step one, long ago: get a feather pen and write every word by hand. One book took months and months!',
  'In a town called Mainz, in Germany, lived a boy named Johannes Gutenberg. He grew up around people who worked with metal.',
  'When Johannes grew up, he had a big idea. What if every letter was a tiny metal stamp you could use again and again?',
  'Step two: pour hot metal into a little letter shape. Let it cool. Pop! One letter. Now make thousands more.',
  'Step three: borrow an idea! A wine press squashes grapes with a big screw. Johannes built a press to squash paper onto inky letters.',
  'Step four: oops. The ink ran. The page smudged. Rascal knows that feeling! Johannes fixed it and tried again.',
  'At last, the big moment. Johannes printed a huge, beautiful Bible, with page after page of neat black letters.',
  'Now books could be made quickly, so they cost less. More and more people got a book and learned to read.',
  'Rascal pulls the handle. Clink, clank, print! There on the paper is one word: {name}. “We made a page!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Rascal the raccoon is building a gadget from a jam-jar lid, two spoons and a squeaky wheel. “I want to make a book, {name}! Do you know how to make a book?”',
  'Step one, the old way: get a feather pen, a pot of ink and a lot of patience. Then write every single word by hand. One book could take months, so books cost a great deal.',
  'Nearly six hundred years ago, in a town called Mainz, in Germany, a boy named Johannes Gutenberg was growing up. Nobody wrote much about him as a boy, but his family knew the town’s coin makers.',
  'Grown-up Johannes had a big idea. What if every letter was a tiny metal stamp? You could line the letters up to make a page, print it, then mix them up and use them again!',
  'Step two: make the letters. Pour hot metal into a little letter-shaped mould. Let it cool. Pop! One letter. One page needed thousands of them. And every letter had to be backwards!',
  'Step three: borrow a good idea. Wine makers used a press with a big wooden screw to squash grapes. Johannes built a press like that to push paper down onto his inky letters.',
  'Step four: oops. Thin, watery ink slid right off the metal. Smudge! Rascal’s gadget goes “sproing” too, and Rascal huffs. But Johannes mixed a thicker, stickier ink and tried again.',
  'Then came the big moment. In about 1455, Johannes finished printing a huge, beautiful Bible. Every page had two tidy columns of black letters. He printed about 180 copies!',
  'Now a workshop could make many books in the time it once took to copy one. Books cost less. Printing shops opened in town after town, and many more people learned to read.',
  'Rascal fixes the squeaky wheel and pulls the handle. Clink, clank, print! There on the paper is one word: {name}. “Step five,” says Rascal. “Read it to a friend!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Rascal the raccoon is building a gadget from a jam-jar lid, two spoons and a squeaky wheel. “I want to make a book, {name}! A real one! Do you know how to make a book?” Let’s find out from the man who changed how books are made.',
  'Step one, the old way: get a feather pen, a pot of ink and a mountain of patience. Then write every single word by hand. One big book could take a writer months, so books cost a great deal and most people never owned one.',
  'Nearly six hundred years ago, in a town called Mainz, in Germany, a boy named Johannes Gutenberg was growing up. Nobody wrote much about him as a boy, but his family knew the people who made the town’s coins. People think that is where he learned about metal.',
  'Grown-up Johannes had a big idea. What if every letter was a tiny metal stamp? You could line the letters up to spell a whole page, ink them and print. Then you could take the page apart and use the very same letters for the next one!',
  'Step two: make the letters. Johannes made a little mould he could hold in his hand. Pour in hot metal, let it cool, and pop! One letter. One page needed thousands of them. And every letter had to be made backwards, so it would print the right way round.',
  'Step three: borrow a good idea. Wine makers used a press with a big wooden screw to squash grapes. Johannes built a press like that. Instead of squashing grapes, it pushed a sheet of paper firmly onto his inky letters.',
  'Step four: oops. The thin, watery ink that writers used slid right off the metal. Smudge! Rascal’s gadget goes “sproing” too, and Rascal huffs. But Johannes mixed a thick, sticky ink, a bit like oil paint, and tried again. He had to borrow money to keep going.',
  'Then came the big moment. In about 1455, Johannes and his helpers finished printing a huge, beautiful Bible. Every page had two tidy columns with 42 lines each. They printed about 180 copies. Artists added red and blue letters by hand afterwards.',
  'Now a workshop could make many books in the time it once took to copy one. Books cost less. Printing shops opened in town after town across Europe, and many more people learned to read. Stories and ideas could travel farther than ever.',
  'Rascal fixes the squeaky wheel, inks the letters and pulls the handle. Clink, clank, print! There on the paper is one word: {name}. “Step five,” says Rascal proudly. “Read it to a friend. That’s the best step of all!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Rascal the raccoon is building a gadget from a jam-jar lid, two spoons and a squeaky wheel. “I want to make a book, {name}! A real one, with pages that turn! Do you know how to make a book?” Good question. Let’s find out from the man who changed how books are made, one little metal letter at a time.',
  'Step one, the old way: get a feather pen, a pot of ink and a mountain of patience. Then write every single word by hand, without a spelling mistake if you can. One big book could take a writer months, so books cost a great deal. Most people never owned even one, and many never learned to read.',
  'Nearly six hundred years ago, in a town called Mainz, in Germany, a boy named Johannes Gutenberg was growing up beside a wide river. Nobody wrote much about him as a boy, but his family knew the people who made the town’s coins. People think that is where he learned how metal melts, cools and takes a shape.',
  'Grown-up Johannes had a big idea. What if every letter was a tiny metal stamp? You could line the letters up to spell a whole page, ink them and print it as many times as you liked. Then you could take the page apart and use the very same letters for the next one! Printers in China and Korea had made movable letters before, but in Europe it was brand new.',
  'Step two: make the letters. Johannes made a little mould he could hold in his hand. Pour in hot metal, let it cool, and pop! One letter, the same every time. One page needed thousands of them, with lots and lots of the letter e. And every letter had to be made backwards, like in a mirror, so it would print the right way round.',
  'Step three: borrow a good idea. Wine makers used a press with a big wooden screw to squash the juice out of grapes. Johannes built a press like that. Instead of squashing grapes, it pushed a sheet of paper firmly and evenly onto his inky letters. Pull the handle, lift the paper, and there was a whole page at once!',
  'Step four: oops. The thin, watery ink that writers used slid right off the metal. Smudge! Rascal’s gadget goes “sproing” too, and Rascal huffs and stamps a paw. But Johannes mixed a thick, sticky ink, a bit like oil paint, and tried again. It all took years, and he had to borrow a lot of money to keep going. Life was hard for a while.',
  'Then came the big moment. In about 1455, Johannes and his helpers finished printing a huge, beautiful Bible of nearly 1,300 pages. Every page had two tidy columns with 42 lines each. They printed about 180 copies, and artists added red and blue letters by hand afterwards. Nearly fifty of those Bibles still exist today, kept safe in libraries and museums.',
  'Now a workshop could make many books in the time it once took to copy one. Books cost less. Printing shops opened in town after town across Europe, and within about fifty years they had printed millions of books. Many more people learned to read. Stories, maps, songs and new ideas could travel farther and faster than ever.',
  'Rascal fixes the squeaky wheel, inks the letters and pulls the handle. Clink, clank, print! There on the paper is one word: {name}. “Every book on your shelf is a great-great-grandchild of that press,” says Rascal proudly. “So here is step five: read it to a friend. That’s the best step of all!”',
];

export default {
  id: 'clink-clank-print',
  title: 'Clink, Clank, Print! The True Story of Johannes Gutenberg',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'Rascal the raccoon wants to make a book, so {name} and Rascal follow Johannes Gutenberg step by step: metal letters, a press borrowed from wine makers, smudgy mistakes, and at last a printed book.',
  lesson:
    'True facts: in the 1450s in Mainz, Johannes Gutenberg printed with movable metal letters and a press like a wine press, and finished his Bible about 1455; books became cheaper, so many more people could read. Trying again fixes smudges.',
  artStyle:
    'Warm, cheerful history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). Rascal is a small grey raccoon with a striped tail, a tool belt and a wobbly home-made gadget of spoons, lids and wheels; Rascal and the child appear in a cozy workshop corner on each page. The history pages show 1400s Mainz in Germany: timbered houses by a wide river, a candle-bright workshop with wooden beams, trays of tiny metal letters, a tall wooden screw press, inky leather pads, and large pages with two neat black columns and hand-painted red and blue capitals. Soft browns, golds and ink blacks with small starry sparkles.',
  scenes: [
    'Rascal the raccoon in a junk-filled workshop holding up a gadget made of a jam-jar lid, two spoons and a squeaky wheel, waving the child over.',
    'A writer long ago at a slanted desk with a feather pen and ink pot, copying a book by hand, a tall stack of blank pages waiting.',
    'The old town of Mainz beside a wide river; a curious boy, Johannes, watching a metal worker shape a shiny coin.',
    'Grown-up Johannes with a short beard holding one tiny metal letter up to the light, more letters lined in a row on the table.',
    'A hand-held mould, a ladle of glowing metal, and a tray filling with tiny backwards letters; the child choosing a letter with Rascal.',
    'A big wooden press with a tall screw; a small picture beside it of a wine press squashing purple grapes.',
    'A smudged, blotchy page held up by a sighing Johannes; Rascal’s gadget going “sproing” with a spring flying off.',
    'Johannes and his helpers lifting a large, beautiful printed page with two neat columns and a painted red and blue capital letter.',
    'A busy town street with a printing shop, people of all ages carrying and reading books, pages fluttering like birds.',
    'Rascal and the child pulling the press handle together; a fresh sheet of paper with the child’s name printed on it, sparkles around.',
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
      ask: 'Johannes needs lots of little metal letters. Which one would {name} make first: a big round O or a curly S?',
      options: [
        {
          icon: '⭕',
          label: 'A round O',
          line: '“A big round O!” says {name}. Rascal fetches the metal.',
        },
        {
          icon: '🐍',
          label: 'A curly S',
          line: '“A curly S!” says {name}. Rascal fetches the metal.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'The press works! What would {name} print next: a storybook or a songbook?',
      options: [
        {
          icon: '📖',
          label: 'A storybook',
          line: '“A storybook!” says {name}. Good idea. Soon there were all kinds of books.',
        },
        {
          icon: '🎵',
          label: 'A songbook',
          line: '“A songbook!” says {name}. Good idea. Soon there were all kinds of books.',
        },
      ],
    },
  ],
  voice: 'how-to',
  touches: ['oops-to-wow', 'ask-why', 'talks-to-reader'],
} satisfies StarterStory;
