import type { PageTexts, StarterStory } from '../types';

// The true story of Dr. Seuss (Theodor Geisel), told in bouncing rhyme by Tiny
// the clumsy dinosaur: silly drawings, a book written from a short word list,
// and a bet to write a book with only fifty different words.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Stomp! Tiny and {name}!',
  'A boy named Ted.',
  'Rhymes in bed!',
  'Dr. Seuss! Hats on his head!',
  '“No!” “No!” Then “Go!”',
  'A list of words. Oh!',
  'Cat! Hat! Imagine that!',
  'A bet! Ready, set...',
  'Fifty words? You bet!',
  'Play with words, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Tiny stomps in. “{name}, sit by me! A true story, one, two, three!”',
  'A boy named Ted drew beasts all day, with wings and horns, in a silly way.',
  'At bedtime Mama chanted rhymes. Ted heard them a hundred times.',
  'Grown-up Ted was “Dr. Seuss.” He loved silly hats, tall and loose.',
  'His first book got “No!” and “No!” Then a friend said, “Yes! Let’s go!”',
  'Then came a list of easy words. Write a fun book? Ted’s head whirred.',
  'He tried for a year. Then: cat and hat! A book was born, just like that.',
  'Then came a bet: fifty words, no more! Ted grinned and shut his door.',
  'He counted and wrote. He did it! Yes, ma’am! Fifty words: “Green Eggs and Ham.”',
  'So play with words, {name}, all day long. A little list can make a big song!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Stomp, stomp, CRASH! Oops! It’s me! I’m Tiny, {name}. Come sit by me. I’ve got a story, and all of it’s true, about a man who drew a zizzle-zoo.',
  'In Springfield town lived a boy named Ted. Funny animals danced in his head. He went to the zoo, and then he drew a bird-ish, cow-ish kangaroo-gnu!',
  'At bedtime Mama, soft and slow, chanted pie names she used to know. Apple, mince and blueberry too! Ted loved rhymes. Now wouldn’t you?',
  'Ted grew up and drew and drew. He signed his name a new way too: “Dr. Seuss!” (No doctor at all!) He kept silly hats, floppy and tall.',
  'He wrote a book. He knocked on doors. “No!” said twenty book makers, and more. Then he met an old friend on the street, who made books now. Yes! What a treat!',
  'Then somebody said that reading books were dull as dust and gobbledy-gooks. Here was a list of easy words. Could Ted write a fun one? His brain whirred.',
  'It was hard! It took a year and more. He wrote and scratched out, wrote some more. Then two words rhymed: a cat! A hat! “The Cat in the Hat” began like that.',
  'Then a book maker friend made a bet: fifty words is all you get! Fifty different words, no more. Ted just grinned and shut his door.',
  'He wrote and counted, counted and wrote. He checked each word in every note. Did he win the bet? He did! Yes, ma’am! Fifty words made “Green Eggs and Ham.”',
  'So {name}, when words feel few and small, remember Ted, who used them all. Play with your words! Bounce them and rhyme! Small words can do big things every time.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Stomp, stomp, CRASH! Oops! Sorry! It’s me! I’m Tiny, {name}. Come sit by my knee. I’ve got a story, and every bit’s true, about a man with a pencil who drew a whole zizzle-zoo.',
  'In Springfield town lived a boy named Ted, with funny animals stuck in his head. He went to the zoo with his pencil, and drew a bird-ish, cow-ish, long-eared, wing-footed kangaroo-gnu!',
  'At bedtime his mama, soft and slow, chanted the pie names she used to know: apple and mince and blueberry too! Ted fell asleep to the beat. Wouldn’t you?',
  'Ted grew up and he drew and he drew, for magazines, and for funny ads too. He signed his pictures “Dr. Seuss.” (Not a doctor at all!) And he kept silly hats, both floppy and tall.',
  'He wrote a book and he knocked on doors. “No!” said twenty book makers, and more. Then he bumped into an old school friend on the street, whose new job was making books. Yes! What a treat!',
  'Then somebody said that school reading books were dull as dust and gobbledy-gooks. Could Ted write a fun one, a book that zinged? But only with words from a short list of things!',
  'It was hard! So hard! It took a year and more. He wrote and scratched out, and he paced the floor. Then two words rhymed, Ted said: cat! hat! “The Cat in the Hat” began just like that.',
  'The book was a hit! Kids read it with glee. Then a book maker friend, as sly as could be, made Ted a bet: could a whole book be done with just fifty words? Not fifty-one!',
  'He wrote and he counted, he counted and wrote. He checked every word, every line, every note. Forty-nine... fifty! He did it! Yes, ma’am! He won with a book called “Green Eggs and Ham.”',
  'So {name}, when your words feel few and small, remember Ted, who made do with them all. Play with your words! Go bounce them and rhyme! Small words can do big things every time.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Stomp, stomp, CRASH! Oops! Sorry! It’s me! I’m Tiny, {name}. Come sit by my knee. My tail knocked the lamp and my foot squashed a shoe, but I’ve got a story, and every bit’s true. It’s all about Ted, with his pencil, who drew a whole zizzle-zazzle, flibbertigoo zoo!',
  'In Springfield town, long ago, lived Ted, with funny animals stuck in his head. The zoo was close, so off he would go with a pencil and paper, to draw them. But oh! Ted’s beasts came out silly, and nobody knew: was it bird-ish, or cow-ish, or kangaroo-gnu?',
  'At bedtime his mama, soft and slow, chanted the pie names she used to know from her papa’s bakery, long before: apple and mince and a whole lot more! Blueberry, custard, they bounced like a ball. Ted said that’s how he learned rhythm at all.',
  'Ted grew up and he drew and he drew, for magazines, and for funny ads too. He signed his pictures “Dr. Seuss.” (Not a doctor at all! It was just an excuse.) Seuss was his middle name, that’s all. And he kept heaps of hats, both floppy and tall.',
  'He wrote a book about a street, with a bouncing, galloping, rhyming beat. He knocked on doors, and then some more. “No!” said twenty book makers, or more! Then he bumped into an old school friend on the street, whose new job was making books. Yes! What a treat!',
  'Then came a puzzle. Somebody said that school reading books put children to bed. Too dull! Too dreary! Too snoozy by far! Could Ted write a fun one, a reading-book star? But here was the catch, and it made his brain whirr: a short list of easy words. Those, and no more, sir!',
  'It was hard! So hard! It took a year and more. He wrote and scratched out, and he paced the floor. He stared at the list. He stared at his ink. He put on a hat to help himself think. Then two words rhymed, Ted said: cat! hat! “The Cat in the Hat” began just like that.',
  'The book was a hit! Kids read it with glee. Then a book maker friend, as sly as could be, made Ted a bet: could a whole book be done with just fifty words? Not fifty-one! Fifty different words, from beginning to end. Ted grinned a big grin at his book maker friend.',
  'He wrote and he counted, he counted and wrote. He checked every word, every line, every note. Forty-eight... forty-nine... fifty! Yes, ma’am! He won with a book called “Green Eggs and Ham.” Just fifty small words, used again and again, and children have loved it ever since then.',
  'So {name}, when your words feel few and small, remember Ted, who made do with them all. He wrote more than forty books, bouncy and bright, and kids everywhere read them, morning and night. So play with your words! Go bounce them and rhyme! Small words can do big things every time.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Stomp, stomp, CRASH! Oops! Sorry! It’s me! I’m Tiny, {name}. Come sit by my knee. My tail knocked the lamp and my foot squashed a shoe, but I’ve got a story, and every bit’s true. Don’t worry, I’ll sit very still, like a rock. (That crunch was just me, sitting down on a clock.) It’s all about Ted, with his pencil, who drew a whole zizzle-zazzle, flibbertigoo zoo!',
  'In Springfield town, long ago, lived Ted, with funny animals stuck in his head. The zoo was close, so off he would go with a pencil and paper, to draw them. But oh! Ted’s beasts came out silly, and nobody knew: was it bird-ish, or cow-ish, or kangaroo-gnu? People say he once drew on his bedroom wall, and his mama, they say, did not mind it at all.',
  'At bedtime his mama, soft and slow, chanted the pie names she used to know from her papa’s bakery, long before: apple and mince and a whole lot more! Blueberry, custard, they bounced like a ball. Ted said that’s how he learned rhythm at all. Tap out the beat on your knee as we go: ap-ple, and mince, and blue-ber-ry. Slow!',
  'Ted grew up and he drew and he drew, for magazines, and for funny ads too. He signed his pictures “Dr. Seuss.” (Not a doctor at all! It was just an excuse.) Seuss was his middle name, that’s all. And he kept heaps of hats, both floppy and tall: hundreds of hats, people say, in a row, for dressing up friends when the party got slow.',
  'He wrote a book about a street, with a bouncing, galloping, rhyming beat. The beat, he said, came from a ship at sea, whose engine went chugga-chug, rumpity-dee! He knocked on doors, and then some more. “No!” said twenty book makers, or more! Then he bumped into an old school friend on the street, whose new job was making books. Yes! What a treat!',
  'Then came a puzzle. Somebody said that school reading books put children to bed. Too dull! Too dreary! Too snoozy by far! Could Ted write a fun one, a reading-book star? But here was the catch, and it made his brain whirr: a short list of easy words. Those, and no more, sir! A few hundred words, all plain and small. No zizzles, no zazzles, no flibbers at all!',
  'It was hard! So hard! It took a year and more. He wrote and scratched out, and he paced the floor. He stared at the list. He stared at his ink. He put on a hat to help himself think. Then two words rhymed, Ted said: cat! hat! “The Cat in the Hat” began just like that. He used a bit more than two hundred in all, and children could read it, the big and the small.',
  'The book was a hit! Kids read it with glee. Then a book maker friend, as sly as could be, made Ted a bet: could a whole book be done with just fifty words? Not fifty-one! Fifty different words, from beginning to end. Ted grinned a big grin at his book maker friend. Fifty dollars for fifty words, they say. Ted sharpened his pencil and got under way.',
  'He wrote and he counted, he counted and wrote. He checked every word, every line, every note. Words like “box” and “fox” and “train” and “tree,” as easy as easy as easy can be. Forty-eight... forty-nine... fifty! Yes, ma’am! He won with a book called “Green Eggs and Ham.” Just fifty small words, used again and again, and children have loved it ever since then.',
  'So {name}, when your words feel few and small, remember Ted, who made do with them all. He wrote more than forty books, bouncy and bright, and kids everywhere read them, morning and night. He doodled and rhymed his whole life long, and each of his books has a beat like a song. So play with your words! Go bounce them and rhyme! Small words can do big things every time.',
];

export default {
  id: 'fifty-funny-words',
  title: 'Fifty Funny Words: The True Story of Dr. Seuss',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'Tiny the clumsy dinosaur bounces {name} through the true story of Dr. Seuss in rhyme: a boy who drew silly animals, a book made from a short list of easy words, and a bet to write a whole book with only fifty.',
  lesson:
    'True facts: Theodor “Dr. Seuss” Geisel wrote “The Cat in the Hat” using only words from a short list for new readers, and “Green Eggs and Ham” on a bet to use just 50 different words. A small set of words, and lots of tries, can make something wonderful.',
  artStyle:
    'Bright, bouncy history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), drawn in Lullumi’s own soft style and never imitating Dr. Seuss’s drawing style. Tiny is a big, round, green, clumsy dinosaur with a gentle smile who narrates from the edge of each page, usually having just knocked something over. The history scenes show Springfield, Massachusetts in the early 1900s and a writer’s studio in the 1930s to 1950s: a boy with a sketch pad at a small city zoo, a kitchen with pies, a man with a bow tie at a tilted drawing desk, word lists pinned to a wall, piles of crumpled paper. Words and numbers float through the pictures as big friendly letters. Do not draw any character from Dr. Seuss’s books, and no red-and-white striped hat; hats shown are ordinary real hats of many kinds.',
  scenes: [
    'Tiny the big green dinosaur stomping in beside the child, a lamp wobbling behind his tail, a pencil tucked behind his ear.',
    'A boy with a sketch pad at a small old-fashioned city zoo, drawing; on his pad, an ordinary zoo animal has come out wonderfully wrong, with extra-long ears.',
    'A cozy bedroom at night: a mother sitting on the bed chanting, little pies (apple, blueberry) floating above like musical notes, the boy drifting to sleep.',
    'A grown man in a bow tie at a tilted drawing desk, signing a drawing; behind him an open closet full of ordinary hats of every kind: feathered, floppy, tall, tiny.',
    'A row of office doors each with a polite “No” sign, the man walking past with his book under his arm; at the end of the street, an old friend waving.',
    'A short list of easy words pinned to the wall, each word on its own little card; the man looking at it with his hand on his chin, Tiny peeking through the window.',
    'The man at his desk wearing a thinking hat, crossed-out pages around him; two word cards, “cat” and “hat,” glowing side by side on the wall.',
    'Two men shaking hands over a desk, a big number 50 floating between them like a balloon.',
    'A wall chart of exactly fifty small word cards, the man ticking off the last one with a happy jump; a plain plate and fork on the desk beside his pages.',
    'Tiny and the child bouncing together among big floating friendly letters and small words, a stack of colorful plain-covered books beside them.',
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
      ask: 'Hats, hats, hats! Which silly hat would {name} put on: a tall one or a floppy one?',
      options: [
        {
          icon: '🎩',
          label: 'A tall hat',
          line: '“A tall one!” says {name}. Tiny tries one too. It falls off. Oops! Now, back to Ted.',
        },
        {
          icon: '👒',
          label: 'A floppy hat',
          line: '“A floppy one!” says {name}. Tiny tries one too. It covers his eyes. Oops! Now, back to Ted.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Only fifty different words for a whole book! Would {name} say yes to the bet, or think it over first?',
      options: [
        {
          icon: '🙋',
          label: 'Say yes',
          line: '“Yes!” says {name}. Ted said yes too! So what did Ted do?',
        },
        {
          icon: '🤔',
          label: 'Think first',
          line: '“Let me think,” says {name}. Ted had to think hard too! So what did Ted do?',
        },
      ],
    },
  ],
  voice: 'nonsense-bounce',
  touches: ['shout-along', 'counting-along', 'you-can-be'],
} satisfies StarterStory;
