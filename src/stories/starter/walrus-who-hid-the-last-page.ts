import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi! I’m Wally!',
  'Don’t turn the page!',
  'A fish crate wall!',
  'Munch, munch. CRASH!',
  'Sticky kelp jam!',
  'Shhhlup! Oh dear.',
  'You can’t see me.',
  'Stop, {name}! Please?',
  'A curly string?',
  'Okay… slowly.',
  'SURPRISE, Wally!',
  'Again! Again!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Oh, hello! I’m Wally the walrus. I love this book! It’s so much fun.',
  'But I found out something bad. Books have a last page! When we get there, the fun will be over. So please don’t turn the page!',
  'Oh no, you turned it! Quick! I’ll build a wall out of crates, so you can’t get past. Crates are big wooden boxes. Mine are full of fish. Munch, munch. I eat when I’m worried.',
  'CRASH! My wall fell down. I ate all the fish, so the crates were too light. Now please don’t shout “TURN THE PAGE!” Oh. You shouted it!',
  'I have a new idea! I have a jar of sticky jam. I’ll put it on all the pages and stick them shut. Glop, glop! Now you can’t turn the page. Ha!',
  'Shhhlup! The pages came apart! How are you so strong? Oh dear, oh dear.',
  'Now I’m hiding. I’m down here in the corner, behind the page number. You can’t see me. Slurp! That wasn’t me eating the jam.',
  'Look, I made a sign. It says NO TURNING. That means you, {name}!',
  'Wait. What’s that? There’s a string coming out of the very last page! What could it be?',
  'It’s a balloon! Why is there a balloon at the end of the book? Maybe the last page isn’t so bad. Okay, {name}, you can turn it. But go slowly!',
  'SURPRISE! It’s a party, just for me! All my friends are here. And look, a new crate of fish! I was so worried, but the last page is the best part!',
  'That was the best last page ever! And I know what to do now. When a book ends, you can read it again! Can we, {name}?',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Oh, hello! I’m Wally the walrus. I have whiskers, two tusks and one very good book. This one! I love it.',
  'But I just found out something terrible. Books have a LAST PAGE. Then the fun is over. So please don’t turn the page.',
  'You turned it! Oh my whiskers. Quick! I’ll build a great big wall of fish crates, so you can’t get past. Munch, munch. I snack when I’m nervous.',
  'CRASH! I may have eaten all the sardines out of my wall, and empty crates are very wobbly. Now listen. Do NOT shout “TURN THE PAGE!” …Oh. You shouted it.',
  'Fine. I have a jar of sticky kelp jam. Glop, glop, glop. I’ll glue all the pages shut. Now this book can never, ever open again.',
  'Shhhlup! The pages came unstuck. How are you so strong? Oh dear, oh dear, oh dear.',
  'New plan. I’m hiding behind the page number, down in the corner. You can’t see me at all. Not even my tusks. Slurp. That wasn’t me licking kelp jam off my flippers.',
  'And here is my sign. It says NO TURNING, ESPECIALLY {name}. I painted it with my flipper, so it’s wobbly.',
  'Wait. What are you looking at, {name}? A curly string, poking out from the very last page? That wasn’t there before.',
  'A balloon? At the END? Why would there be a balloon? Hmm. I suppose… just maybe… okay. Turn it. But slowly. Very, very slowly.',
  'SURPRISE! A party! For me! Puffins in hats, a sign that says THE END (OF WAITING), and a brand-new crate of sardines! I was worried about nothing!',
  'That was the best last page in the whole wide world. Can we go back to the beginning and read it again? Hurry!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Oh, hello there! I’m Wally the walrus. I have long whiskers, two shiny tusks and one very good book. This one! I love it so much I could flap.',
  'But I just found out something terrible. Books have a LAST PAGE. And when you get to the last page, the fun is over. So please, please don’t turn the page.',
  'You turned it! Oh my whiskers. Quick, quick, I’ll stack up all my fish crates, one, two, three, ten. Munch, munch. Sorry. I snack on sardines when I’m nervous.',
  'CRASH! It turns out empty crates are very wobbly. I may have eaten all the sardines. Now listen. Whatever you do, do NOT shout “TURN THE PAGE!” …Oh. Everybody shouted it.',
  'Fine. I have a jar of sticky kelp jam. I’ll spread it on every single page, glop, glop, glop, so this book can never, ever open again.',
  'Shhhlup! The pages came unstuck. How are you so strong? Did you eat a big breakfast? Oh dear, oh dear. Please do NOT shout “TURN THE PAGE!”',
  'New plan. I’m hiding behind the page number, down here in the corner. You can’t see me at all. Not my whiskers. Not my tusks. Not my flippers. Slurp. That wasn’t me licking kelp jam off my flippers.',
  'And here is my sign. It says NO TURNING, ESPECIALLY {name}. I painted it with my flipper, so the letters are a bit wobbly, but you get the idea.',
  'Wait. What are you looking at, {name}? A curly string, poking out from the edge of the very last page? That wasn’t there before. Was it?',
  'A balloon? At the END? Hmm. Last pages don’t usually have balloons. I suppose… just maybe… okay. Turn it. But slowly. I’m covering my eyes.',
  'SURPRISE! A party! For me! Puffins in paper hats, a sign that says THE END (OF WAITING), and a brand-new crate of sardines. Somebody noticed I ate all mine!',
  'That was the best last page in the whole wide world. Thank you for turning it, {name}. Now, can we go back to the very beginning and read it again? Hurry!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Oh, hello there! I’m Wally the walrus. I have long whiskers, two shiny tusks and one very good book. This one, right here! I love it so much I could flap my flippers.',
  'But I just found out something terrible. Books have a LAST PAGE. And when you get to the last page, the fun is all over. Finished. Gone. So please, please don’t turn the page.',
  'You turned it! Oh my. Oh my whiskers. Quick, quick, I’ll stack up all my fish crates, one, two, three, ten, right across this book. Munch, munch. Sorry. I snack on sardines when I’m nervous.',
  'CRASH! It turns out empty crates are very, very wobbly. I may have eaten every single sardine. Now listen carefully. Whatever you do, do NOT shout “TURN THE PAGE!” …Oh. Everybody shouted it.',
  'Fine. I have a jar of extra-sticky kelp jam from the bottom of the sea. I’ll spread it on every single page, glop, glop, glop, so this book can never, ever open again.',
  'Shhhlup! The pages came unstuck. How are you so strong? Did you eat a very big breakfast? Oh dear, oh dear, oh dear. Please do NOT shout “TURN THE PAGE!”',
  'New plan. I’m hiding behind the page number, down here in the corner. You can’t see me at all. Not my whiskers. Not my tusks. Not my flippers. Definitely not my tail. Slurp. That wasn’t me licking kelp jam off my flippers.',
  'And here is my sign. It says NO TURNING, ESPECIALLY {name}. I painted it myself with my flipper, so the letters are a bit wobbly and drippy, but I think you get the idea.',
  'Wait a minute. What are you looking at, {name}? A curly string, poking out from the edge of the very last page? That wasn’t there before. Was it? Was it there the whole time?',
  'A balloon? At the END? Hmm. Last pages don’t usually have balloons, do they? I suppose… just maybe… okay. Turn it. But slowly. Very, very slowly. I’m covering my eyes with my flippers.',
  'SURPRISE! A party! For me! Puffins in paper hats, streamers, a big sign that says THE END (OF WAITING), and a brand-new crate of sardines. Somebody noticed I ate all mine!',
  'That was the best last page in the whole wide world. Thank you for turning it, {name}. You were right. Now, can we go back to the very beginning and read it all again? Hurry!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Oh, hello there! I’m Wally the walrus. I have long, bristly whiskers, two shiny tusks and one very good book. This one, right here in your hands! I love it so much I could flap my flippers and honk.',
  'But I just found out something terrible. Books have a LAST PAGE. And when you get to the last page, the fun is all over. Finished. Closed. Gone. So please, please, pretty please, don’t turn the page.',
  'You turned it! Oh my. Oh my whiskers. Quick, quick, I’ll stack up all my fish crates, one, two, three, ten, right across the middle of this book. Munch, munch. Sorry. I always snack on sardines when I’m nervous. I’m very nervous.',
  'CRASH! It turns out empty crates are very, very wobbly. I may have eaten every single sardine. Except one. It’s on my head. Now listen carefully. Whatever you do, do NOT shout “TURN THE PAGE!” …Oh. Everybody shouted it.',
  'Fine. I have a jar of extra-sticky kelp jam from the very bottom of the sea. I’ll spread it on every single page, glop, glop, glop, right to the corners, so this book can never, ever open again.',
  'Shhhlup! The pages came unstuck. How are you so strong? Did you eat a very big breakfast? Two breakfasts? Oh dear, oh dear, oh dear. And please, whatever happens, do NOT shout “TURN THE PAGE!”',
  'New plan. I’m hiding behind the page number, down here in the bottom corner. You can’t see me at all. Not my whiskers. Not my tusks. Not my flippers. Definitely, absolutely not my tail. Slurp. That wasn’t me licking kelp jam off my flippers.',
  'And here is my sign. It says NO TURNING, ESPECIALLY {name}. I painted it myself with my flipper, so the letters are a bit wobbly and drippy, and the G is backwards, but I think you get the idea.',
  'Wait a minute. What are you looking at, {name}? A curly string, poking out from the edge of the very last page? That wasn’t there before. Was it? Has it been there the whole time? Should I be worried?',
  'A balloon? At the END? Hmm. Last pages don’t usually have balloons, do they? Last pages are supposed to be quiet and empty. I suppose… just maybe… okay. Turn it. But slowly. I’m covering my eyes with both flippers.',
  'SURPRISE! A party! For me! Puffins in paper hats, streamers, a big sign that says THE END (OF WAITING), and a brand-new crate of sardines with a bow on top. Somebody noticed I ate all mine!',
  'That was the best last page in the whole wide world, and I almost missed it. Thank you for turning it, {name}. You were right, and I was very, very wrong. Now, can we go back to the very beginning and read it all again? Hurry!',
];

export default {
  id: 'walrus-who-hid-the-last-page',
  title: 'The Walrus Who Hid the Last Page',
  mood: 'daytime',
  genre: 'funny',
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'shout-along'],
  blurb:
    'Wally the walrus begs {name} NOT to reach the last page, because last pages mean the fun is over. Fish-crate walls, sticky kelp jam and a very wobbly sign later, the last page holds a surprise.',
  lesson: 'Endings can be the start of something wonderful.',
  artStyle:
    'Chunky, bold picture-book art in thick crayon outlines and flat poster-paint color on creamy paper, with lots of white space so Wally can talk straight out of the page: a big, pear-shaped walrus in soft cocoa brown with bristly whiskers, two short ivory tusks and huge worried eyes, wobbling stacks of pale wooden fish crates stamped with little fish, a dripping jar of green kelp jam, a hand-painted sign with a backwards G, a tiny page number in the corner with a walrus behind it, then a burst of party color on the last page: puffins in paper hats, a fish-shaped cake, red balloons and streamers. Big, expressive, funny, never scary.',
  scenes: [
    'Wally the walrus waving from the middle of a white page, hugging a book.',
    'Wally pressing both flippers against the page edge, eyes wide.',
    'Wally stacking a wobbly tower of fish crates across the page.',
    'Crates tumbling everywhere, a sardine on Wally’s head.',
    'Wally spreading green kelp jam on the page corners.',
    'The pages peeling apart with a long sticky stretch; Wally gasping.',
    'A tiny page number in the corner, with tusks and whiskers poking out behind it.',
    'Wally proudly holding a drippy painted sign: NO TURNING.',
    'A curly red balloon string peeking from the edge of the page.',
    'Wally covering his eyes with both flippers.',
    'A surprise party: puffins in paper hats, a fish cake, balloons and a big sign.',
    'Wally hugging the book, pointing back to page one.',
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
      ask: 'How should {name} get past Wally’s crate wall: a tiny push or a knock knock?',
      options: [
        {
          icon: '👉',
          label: 'A tiny push',
          line: '{name} gives the crate wall one tiny push. Wobble… wobble…',
        },
        {
          icon: '✊',
          label: 'Knock, knock',
          line: '{name} knocks on the crates. Knock, knock! Wobble… wobble…',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} do with the curly string: give it a tug, or show Wally?',
      options: [
        {
          icon: '🎈',
          label: 'Give it a tug',
          line: '{name} gives the string a teeny tug. Out bobs a red balloon!',
        },
        {
          icon: '👀',
          label: 'Show Wally',
          line: '{name} shows Wally the string. Wally tugs it. Out bobs a red balloon!',
        },
      ],
    },
  ],
} satisfies StarterStory;
