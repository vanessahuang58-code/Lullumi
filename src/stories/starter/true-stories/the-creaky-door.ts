import type { PageTexts, StarterStory } from '../types';

// A true story told in notes from the bag of Austen the red panda, who finds
// sharing hard: how Jane Austen wrote funny stories for her family, hid her
// pages when the door creaked, and at last shared her books with the world. The
// first and last pages are the namesake star notes.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A star! Austen is named after a writer!',
  'Dear {name}, I’m Austen. My bag!',
  'Long ago, a girl named Jane.',
  'Books! Plays! Brothers!',
  'Jane wrote funny stories.',
  'A writing desk from Papa!',
  'A real book? Not yet.',
  'Creeeak! Hide the pages!',
  'A book! By a Lady.',
  'Another book! Hooray!',
  'Everyone reads Jane now.',
  'A star for you! A ribbon bonnet!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Fun star! Austen the red panda is named after a real writer. Let’s find out who!',
  'Dear {name}, I’m Austen. I keep everything in my bag. Sharing is hard.',
  'Long ago in England, there was a girl named Jane.',
  'Jane had six brothers, one sister and lots of books.',
  'Jane wrote funny stories. Her family laughed and laughed.',
  'Her papa gave her a little writing desk. Jane wrote more.',
  'Jane wanted to make a real book. It took a long time.',
  'She wrote at a small table. Creeeak! The door! She hid her pages.',
  'At last, her first book came out. It said only “By a Lady.”',
  'Then came her most famous book, Pride and Prejudice.',
  'Today people everywhere read Jane’s books. Her name is on them all.',
  'Now you know! Austen the red panda earns a ribbon bonnet!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Fun star! Did you know? Austen the red panda was named after a real writer named Jane Austen. Let’s find out why!',
  'Dear {name}, I’m Austen. I keep everything in my bag, and sharing is hard for me. But I wrote you some notes. Here is the first one.',
  'About two hundred and fifty years ago, in a village in England, a girl named Jane Austen was born. She had six brothers and one sister.',
  'Jane’s house was full of books and noise. The family even put on plays at home, with costumes and everything!',
  'Jane loved to write funny stories. She read them out loud, and her whole family laughed until their tummies hurt.',
  'Jane’s papa gave her a little wooden writing desk. She copied her best stories into three notebooks and kept on writing.',
  'When Jane grew up, she wanted to make a real book. But the book-makers said no, or made her wait. Jane kept writing anyway.',
  'Jane wrote at a tiny table near a creaky door. Creeeak! Someone was coming! Quick as a wink, she hid her pages.',
  'Hiding things. I know about that. But then Jane shared! Her first book came out. The cover said only “By a Lady.”',
  'Her next book was Pride and Prejudice. It is about clever, funny Elizabeth Bennet. Jane loved that book like her own child.',
  'Today people all over the world read Jane’s six books. Now her name is on every cover, and her picture is even on money!',
  'Now you know why I’m called Austen! Sharing a story is a gift. You earned me a ribbon bonnet, {name}. Love, Austen.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Fun star! Did you know? Austen the red panda was named after a real writer named Jane Austen, who wrote some of the best-loved books ever. Turn the page to find out why!',
  'Dear {name}, I’m Austen. I keep everything in my bag: my snacks, my pencils, my best leaf. Sharing is hard for me. But I wrote you some notes about a writer I love. Here is the first one. Careful with it, please.',
  'About two hundred and fifty years ago, in a village in England called Steventon, a girl named Jane Austen was born. She had six brothers and one big sister, Cassandra, who was her best friend.',
  'Jane’s house was full of books and noise. Her papa had shelves and shelves of books, and Jane could read any of them. The family even put on plays at home, in the barn, with costumes and everything!',
  'Jane loved to write funny stories, silly on purpose, full of jokes. She read them out loud in the evening, and her whole family laughed until their tummies hurt. That was the best feeling in the world.',
  'Jane’s papa saw how much she loved to write. He gave her a little wooden writing desk that she could carry about. She copied her best stories into three notebooks and kept on writing as she grew up.',
  'When Jane was a young woman, she wanted to make a real book. Her papa wrote to a book-maker, who said no without even reading it. Another one kept her story for years and never printed it. Jane kept writing anyway.',
  'Jane wrote at a tiny table near a door that creaked. She liked that creak! Creeeak! Someone was coming! Quick as a wink, she hid her little pages. Her nephew remembered that, years later.',
  'Hiding things. I know all about that. But then Jane did something brave: she shared! When she was thirty-five, her first book came out. The cover did not say her name. It said only “By a Lady.”',
  'Two years later came Pride and Prejudice. It is about Elizabeth Bennet, who is clever and funny and says what she thinks. Jane was so proud of that book that she called it her “own darling child.”',
  'Jane wrote six books in all. Today people all over the world read them and make them into films. Now her name is on every cover, and in England her picture is even on money!',
  'Now you know why I’m called Austen! If Jane had kept her stories hidden, nobody could have loved them. Sharing a story is a gift, {name}. You may keep my notes. You earned me a ribbon bonnet! Love, Austen.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Fun star! Did you know? Austen the red panda was named after a real writer named Jane Austen. Jane wrote some of the best-loved books ever, and for a long time hardly anyone knew it was her. Turn the page to find out why!',
  'Dear {name}, I’m Austen. I keep everything in my bag: my snacks, my pencils, my best leaf and a very nice button. Sharing is hard for me. But I wrote you some notes about a writer I love, and I am going to share them, one at a time. Here is the first one. Careful with it, please.',
  'About two hundred and fifty years ago, in 1775, in a village in England called Steventon, a girl named Jane Austen was born. She had six brothers and one big sister, Cassandra, who was her best friend her whole life long.',
  'Jane’s house was full of books and noise. Her papa was a teacher, and he had shelves and shelves of books that Jane could read whenever she liked. The family even put on plays at home, in the barn, with costumes, speeches and plenty of giggling.',
  'Jane loved to write funny stories, silly on purpose, full of jokes and people behaving ridiculously. She read them out loud in the evening, and her whole family laughed until their tummies hurt. Jane found out early that making people laugh is the best feeling in the world.',
  'Jane’s papa saw how much she loved to write. He gave her a little wooden writing desk that she could carry about, like a box with a sloping lid. She copied her best stories neatly into three notebooks, with grand titles, and kept on writing as she grew up.',
  'When Jane was a young woman, she wanted to make a real book. Her papa wrote to a book-maker in London, who said no without even reading it. Later, another one paid for her story, kept it for years and never printed it. Jane was disappointed. She kept writing anyway.',
  'Jane wrote at a tiny table near a door that creaked. She did not want it fixed, because she liked that creak! Creeeak! Someone was coming! Quick as a wink, she slipped her little pages out of sight. Her family knew her secret, but visitors did not. Her nephew remembered it all, years later.',
  'Hiding things. I know all about that. But then Jane did something brave: she shared! In 1811, when she was thirty-five, her first book came out. It was called Sense and Sensibility. The cover did not say her name. It said only “By a Lady.”',
  'Two years later came Pride and Prejudice. It is about Elizabeth Bennet, who is clever and funny, says what she thinks and walks through mud to visit her sister. Jane was so proud of that book that she called it her “own darling child.”',
  'Jane wrote six books in all, and her name was not printed on any of them while she was writing. Today people all over the world read them and make them into films. Now her name is on every cover, and in England her picture is even on money!',
  'Now you know why I’m called Austen! If Jane had kept her stories hidden forever, nobody could have laughed at her jokes or loved her books. Sharing a story is a gift, {name}. So you may keep my notes. All of them. And look: you earned me a ribbon bonnet! Love, Austen.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Fun star! Did you know? Austen the red panda was named after a real writer named Jane Austen. Jane wrote some of the best-loved books ever, and for a long time hardly anyone knew it was her. She kept her writing a secret, with the help of a squeaky door! Turn the page to find out why she hid her pages, and what happened when she stopped.',
  'Dear {name}, I’m Austen. I keep everything in my bag: my snacks, my pencils, my best leaf and a very nice button. Sharing is hard for me. When someone asks to see what is in my bag, my paws hold on tight all by themselves. But I wrote you some notes about a writer I love, and I am going to share them, one at a time. Here is the first one. Careful with it, please.',
  'About two hundred and fifty years ago, in 1775, in a village in England called Steventon, a girl named Jane Austen was born. She had six brothers and one big sister, Cassandra, who was her best friend her whole life long. The two sisters shared a bedroom, shared their secrets and wrote each other long, chatty letters whenever they were apart. That is a lot of sharing. I noticed.',
  'Jane’s house was full of books and noise. Her papa was a teacher, and some of his pupils lived in the house too, so there were boys clattering about everywhere. He had shelves and shelves of books that Jane could read whenever she liked. The family even put on plays at home, in the barn, with costumes, speeches and plenty of giggling.',
  'Jane loved to write funny stories, silly on purpose, full of jokes and people behaving ridiculously. When she was fifteen, she wrote a jokey history of England, and Cassandra painted the pictures of the kings and queens. Jane promised that it would have hardly any dates in it! She read her stories out loud in the evening, and her whole family laughed until their tummies hurt.',
  'Jane’s papa saw how much she loved to write. He gave her a little wooden writing desk that she could carry about, like a box with a sloping lid and a place for her ink. She copied her best stories neatly into three notebooks, with grand titles like real books, and kept on writing as she grew up. The stories grew up too. They got longer, and wiser, and stayed just as funny.',
  'When Jane was a young woman, she wanted to make a real book that anyone could buy. Her papa wrote to a book-maker in London, who said no without even reading it. Later, another one paid ten pounds for a story of hers, kept it for years and never printed it. Jane was disappointed, and for a while things were hard. She kept writing anyway, and fixing, and writing again.',
  'Jane wrote at a tiny table near a door that creaked. She did not want it fixed, because she liked that creak! Creeeak! Someone was coming! Quick as a wink, she slipped her little pages out of sight. She wrote on small sheets so they were easy to hide. Her family knew her secret, but visitors did not. Her nephew remembered it all and wrote it down, many years later.',
  'Hiding things. I know all about that. A page in a bag is safe. Nobody can laugh at it, but nobody can love it, either. Then Jane did something brave: she shared! In 1811, when she was thirty-five, her first book came out. It was called Sense and Sensibility. The cover did not say her name. It said only “By a Lady.” People read it, liked it and wondered who the lady was.',
  'Two years later came Pride and Prejudice. It is about Elizabeth Bennet, who is clever and funny, says what she thinks and walks three miles through the mud to visit her sister. It is about first guesses, too, and how they can be wrong. Jane was so proud of that book that she called it her “own darling child.” When the first copy arrived, she read it out loud to a neighbor without saying who wrote it!',
  'Jane wrote six books in all, and her name was not printed on any of them while she was writing. Today people all over the world read them, in many languages, and make them into films and plays. Readers still laugh at the jokes she wrote at that tiny table. Now her name is on every cover, and in England her picture is even on money!',
  'Now you know why I’m called Austen! If Jane had kept her stories hidden forever, nobody could have laughed at her jokes or loved her books. Sharing a story is a gift, {name}, to the person who gets it and to the one who gives it. So you may keep my notes. All of them. My bag feels lighter, and so do I. And look: you earned me a ribbon bonnet! Love, Austen.',
];

export default {
  id: 'the-creaky-door',
  title: 'The Creaky Door: The True Story of Jane Austen',
  mood: 'daytime',
  genre: 'trueWriters',
  namesake: {
    friend: 'Austen the red panda',
    person: 'Jane Austen (1775-1817), the English writer of Pride and Prejudice',
    unlocks: 'ribbon-bonnet',
  },
  blurb:
    'Austen the red panda pulls notes out of his bag to tell the true story of the writer he was named after: Jane Austen, who made her family laugh with her stories, hid her pages when a creaky door warned her, and then shared her books with everyone. {name} helps hide the pages.',
  lesson:
    'True facts: Jane Austen wrote funny stories as a girl for her family, wrote at a small table where a creaking door warned her to hide her pages (as her nephew remembered), and her first books said only “By a Lady”; sharing your stories is a gift.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). Austen is a small, round red panda with a stripy tail and a big soft satchel that he hugs tightly at first and opens a little wider on every page; he narrates from the corner of each page, pulling out one folded, hand-written note at a time, and the page text sits on that note like a little letter. The history pages show the English countryside about two hundred years ago in soft greens, creams and rose: a cozy brick house in a village with a garden, a barn set up as a home theater with a curtain made from a sheet, shelves crowded with books, a small sloping wooden writing box, quill pens and ink, and a tiny round table by a sunny window next to a door with a squeaky hinge (drawn with little “creeeak” lines). Jane is drawn with bright, amused eyes, brown curls peeping from a white cap, and a simple high-waisted dress; her sister Cassandra is always nearby. Bonnets, ribbons, teacups, a pony cart. The first and last pages are glowing star cards: a big golden star frame with Austen the red panda’s picture inside and sparkles.',
  scenes: [
    'Star note: a big glowing golden star card with Austen the red panda hugging his satchel inside it, sparkles all around, and a small sketch of a lady in a white cap writing with a quill beside him.',
    'Austen the red panda in the corner hugging his big satchel tight with both arms, one folded note peeking out, giving the child a shy look.',
    'A cozy brick house in a green English village long ago, and a little girl, Jane, at an upstairs window with a book.',
    'A barn turned into a home theater: a sheet for a curtain, brothers in paper crowns and borrowed hats, Jane and her sister Cassandra giggling in the front row, books stacked everywhere.',
    'Young Jane standing on a footstool reading a notebook aloud by the fire, her whole family laughing, her papa wiping his eyes.',
    'Jane’s papa handing her a small sloping wooden writing box; three neat notebooks on the table beside it.',
    'Grown-up Jane at a window watching a post-boy ride away with a parcel, then a small second picture of her back at her desk, still writing, a pile of pages growing.',
    'A tiny round table by a sunny window; Jane slipping small pages under a sheet of blotting paper as a door with a squeaky hinge swings open with “creeeak” lines; Austen the red panda hiding his own bag behind his tail.',
    'A bookshop window in old London with a new book on display, its title page reading “By a Lady”; Jane walking past in a bonnet with a small secret smile.',
    'Jane holding a freshly printed book to her heart; behind her a little picture of a lively young woman with muddy hems striding across a field.',
    'A modern child’s bookshelf with six books in a row, a film poster of people in bonnets, and a banknote with a lady’s portrait on it.',
    'Star note: the golden star card again with Austen the red panda wearing a new ribbon bonnet, his satchel wide open and notes fluttering out to share, the child cheering beside him.',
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
      ask: 'Jane read her funny stories out loud. Who would {name} read a funny story to first: family, or a friend?',
      options: [
        { icon: '🏡', label: 'My family', line: '“My family!” says {name}. Just like Jane!' },
        { icon: '🧸', label: 'A friend', line: '“A friend!” says {name}. What a lucky friend!' },
      ],
    },
    {
      afterPage: 8,
      ask: 'Creeeak! Someone is coming! Where would {name} hide the pages: under a sheet of paper, or in a bag?',
      options: [
        {
          icon: '📄',
          label: 'Under a paper',
          line: '“Under a sheet of paper!” says {name}. People say that is just what Jane did!',
        },
        {
          icon: '🎒',
          label: 'In a bag',
          line: '“In a bag!” says {name}. That is just what I would do!',
        },
      ],
    },
  ],
  voice: 'letters',
  touches: ['talks-to-reader', 'oops-to-wow', 'you-can-be'],
} satisfies StarterStory;
