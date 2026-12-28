import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'This is Ignatz. Lunch!',
  'Your lunch? Yum!',
  'Fib? Wag, wag!',
  'NEVER a sore paw!',
  'Bonk! Ouch!',
  'Oh no. Polite.',
  'Mabyn, {name}, scones!',
  '“Water, please?”',
  'Wag, wag, wag!',
  '“No, thank you!”',
  '“Mind your piglets?”',
  '“Stand over there!”',
  '“I’m thirsty. Sorry.”',
  'Pass, pass, pass!',
  'Sock! Scone!',
  'Ask true. Scone!',
  'Wag? Mostly.',
  'Watch the tail, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Ignatz. He’s a wolf. {name}, here are the rules about wolves. Rule one! Wolves love lunch.',
  'Rule two! Wolves love YOUR lunch even more than their own. They love it best if it has cheese.',
  'Rule three! When a wolf tells a fib, his tail wags. A fib is something that isn’t true. Wag, wag, wag!',
  'Rule four! A wolf should never, ever get a sore foot. Not even a little bit sore.',
  'Ignatz runs after a butterfly. Bonk! He trips on a little stone man in the garden. Ow! Now he has a sore foot.',
  'Rule five! A wolf with a sore foot can’t run and grab your lunch. So he acts very, very nice to get it!',
  'Here comes {name} with Mabyn the sheep. They have a basket full of warm cheese buns. Yum!',
  '“Dear Mabyn,” says Ignatz, “please get me some water. I’ll find my own lunch.” Is that true?',
  'Look at his tail! Wag, wag, wag! It’s a fib! He wants to eat the buns while she’s gone.',
  '“No, thank you,” says Mabyn. “If I go and get water, you’ll eat all my buns!” She’s so smart.',
  'Now Ignatz asks a pig. “Can I take care of your eight babies for you?” Wag, wag, WAG! Oh no, that’s a fib too!',
  '“You can help me best if you stand way over there,” says the mother pig.',
  'Ignatz sits down. He’s hot and sad. “What do you really want?” asks {name}. “Some water,” he says. “And a bun. I’m sorry.”',
  'His tail doesn’t wag. So it’s true! The eight little pigs get in a line. They pass a cup of water all the way to him.',
  'Mabyn makes a soft sock for his sore foot. Then she gives him one bun.',
  'Here’s a new rule! If a wolf asks nicely and tells the truth, he gets a bun.',
  '“I’ll never fib again!” says Ignatz. Wag. Uh-oh! “Well… almost never,” he says. His tail stops.',
  'Now you know all about wolves, {name}. They can say very sweet things. But always look at the tail!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Ignatz Grumblejaw the wolf. Here is everything you need to know about him. Rule one: wolves love lunch.',
  'Rule two: wolves love other people’s lunch even more than their own. Especially if it smells of cheese.',
  'Rule three: a wolf’s tail cannot keep a secret. Whenever Ignatz fibs, his tail wags. Wag, wag, wag.',
  'Rule four, the most important rule: a wolf must NEVER, EVER get a sore paw. Never. Not even a little one.',
  'So of course, Ignatz chases a butterfly across Hummock Hill and trips over a garden gnome. Bonk! Ow! A sore paw.',
  'Rule five: a wolf with a sore paw cannot chase lunch, so he gets polite. And a polite wolf is up to something.',
  'Here come {name} and Mabyn Purlwell the sheep. Mabyn knits as she walks. Her basket is full of warm cheese scones.',
  '“Dear lady,” says Ignatz sweetly. “Fetch me a sip from the brook, and I will find my own lunch, all by myself.”',
  'But look at his tail. Wag, wag, wag. It is wagging at the basket. Rule three! {name} nudges Mabyn.',
  'Mabyn keeps knitting. “If I bring you a drink,” she says, “my scones will be your lunch. No, thank you.”',
  'Ignatz limps off to Mrs Snufflebury the pig and her eight piglets. “Shall I mind your little ones?” Wag, wag, WAG.',
  'Mrs Snufflebury counts her piglets. “The best help you can give, Mr Grumblejaw, is to stand way over there.”',
  'Ignatz sits down, hot and grumpy. {name} asks, “What do you really want?” “A drink,” he sighs. “And a scone. Sorry.”',
  'His tail stays still. It’s true! So the eight piglets line up and pass a cup of brook water along. One, two… eight!',
  'Mabyn knits a cosy sock for his sore paw. Then she hands him one cheese scone. Just one. From a safe distance.',
  'New rule: a wolf who fibs gets nothing but a waggy tail. A wolf who asks honestly gets a scone.',
  '“I will never fib again!” says Ignatz. His tail wags, just a bit. “Well,” he says, “almost never.” The tail stops.',
  'So now, {name}, you know everything about wolves. Sweet words are nice. But always, always watch the tail.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Ignatz Grumblejaw the wolf, grey and shaggy, with a very long tail. Here is everything you need to know about wolves like Ignatz. Rule one: wolves love lunch.',
  'Rule two: wolves love other people’s lunch even more than their own. Especially if it smells of cheese. Especially if it is in a basket with a checked cloth on top.',
  'Rule three: a wolf’s tail cannot keep a secret. Whenever Ignatz tells a fib, even a teeny one, his tail starts to wag all by itself. Wag, wag, wag. He hates that.',
  'Rule four, the most important rule of all: a wolf must NEVER, EVER get a sore paw. Not a big one. Not a little one. Not even a slightly achy one.',
  'So of course, Ignatz chases a butterfly across Hummock Hill, does not look where he is going, and trips right over a garden gnome. BONK! “Ow, ow, ow!” A sore paw.',
  'Rule five: a wolf with a sore paw cannot chase lunch, so instead he gets polite. Very polite. Too polite. And a polite wolf, as everybody knows, is up to something.',
  'Here come {name} and Mabyn Purlwell the sheep. Mabyn knits as she walks, click-clack, click-clack. Her basket is full of warm cheese scones for the Shearing Day picnic.',
  '“Dear, kind lady,” says Ignatz sweetly. “I am ever so thirsty. Fetch me a sip from the Fizzing Brook, and I will find my own lunch, all by myself. Honestly.”',
  'But look at his tail. Wag, wag, wag. And it is wagging straight at the scone basket. Rule three! {name} nudges Mabyn and points. Mabyn does not even look up.',
  'Mabyn keeps knitting. “If I bring you a drink, Mr Grumblejaw,” she says, “my scones will be your lunch. Your words say water, but your tail says cheese. No, thank you.”',
  'Ignatz limps off to try again on Mrs Snufflebury the pig and her eight piglets. “Shall I mind your little ones while you fetch water?” he says. Wag, wag, WAG.',
  'Mrs Snufflebury counts her piglets: one, two, three, four, five, six, seven, eight. “The best help you can give, Mr Grumblejaw,” she says, “is to stand way over there.”',
  'Ignatz sits down in the sun, hot and grumpy and truly thirsty. {name} kneels nearby. “What do you really want?” “A drink,” he sighs. “And one scone. And I’m sorry.”',
  'His tail stays perfectly still. It’s true! So the eight piglets line up from the brook to Ignatz and pass a cup of fizzy water along, snout to snout. One, two… eight!',
  'Mabyn knits a cosy striped sock for his sore paw. Then she hands him one warm cheese scone. Just one. From a very sensible distance. Ignatz says thank you twice.',
  'New rule: a wolf who fibs gets nothing but a waggy tail. A wolf who asks honestly gets a cheese scone and a sock. Ignatz decides honesty tastes better.',
  '“I will never, ever fib again!” says Ignatz proudly. His tail wags, just a tiny bit. He frowns at it. “Well,” he says, “hardly ever.” The tail stops wagging.',
  'So now, {name}, you know everything about wolves. Sweet words are lovely. But if someone’s words and wishes don’t match, believe what you see. Always, always watch the tail.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Ignatz Grumblejaw the wolf, grey and shaggy, with a very long and very honest tail. Here is everything you need to know about wolves like Ignatz. Rule one: wolves love lunch. Big lunch, small lunch, any lunch.',
  'Rule two: wolves love other people’s lunch even more than their own. Especially if it smells of cheese. Especially if it is in a basket with a checked cloth on top and steam curling out.',
  'Rule three: a wolf’s tail cannot keep a secret. Whenever Ignatz tells a fib, even a teeny one, his tail starts to wag all by itself. Wag, wag, wag. He finds this extremely annoying.',
  'Rule four, the most important rule of all: a wolf must NEVER, EVER get a sore paw. Not a big one. Not a little one. Not even a slightly achy, wiggly-toe sort of one.',
  'So of course, Ignatz chases a butterfly across Hummock Hill, does not look where he is going, and trips right over a garden gnome with a fishing rod. BONK! “Ow, ow, ow!” A sore paw.',
  'Rule five: a wolf with a sore paw cannot chase lunch, so instead he gets polite. Very polite. Much too polite. And a polite wolf, as everybody on Hummock Hill knows, is definitely up to something.',
  'Here come {name} and Mabyn Purlwell the sheep. Mabyn knits as she walks, click-clack, click-clack. Her basket is full of warm cheese scones for the Shearing Day picnic at the top of the hill.',
  '“Dear, kind lady,” says Ignatz sweetly, fluttering his eyelashes. “I am ever so thirsty. Fetch me a sip from the Fizzing Brook, and I will find my own lunch, all by myself. Honestly.”',
  'But look at his tail. Wag, wag, wag. And it is wagging straight at the scone basket, like an arrow. Rule three! {name} nudges Mabyn and points. Mabyn does not even look up from her knitting.',
  'Mabyn keeps knitting. “If I bring you a drink, Mr Grumblejaw,” she says, “my scones will be your lunch. Your words say water, but your tail says cheese. No, thank you very much.”',
  'Ignatz limps off to try again on Mrs Snufflebury the pig and her eight round piglets. “Shall I mind your little ones while you fetch water?” he says, in his sweetest voice. Wag, wag, WAG.',
  'Mrs Snufflebury counts her piglets: one, two, three, four, five, six, seven, eight. Then she folds her trotters. “The best help you can give, Mr Grumblejaw,” she says, “is to stand way over there.”',
  'Ignatz sits down in the sun, hot and grumpy and truly thirsty now. {name} kneels down nearby. “What do you really want?” “A drink,” he sighs. “And one scone. And I’m sorry for the fibbing.”',
  'His tail stays perfectly still. It’s the truth! So the eight piglets line up from the brook to Ignatz and pass a cup of fizzy water along, snout to snout, without spilling a drop. One, two… eight!',
  'Mabyn knits a cosy striped sock for his sore paw, click-clack. Then she hands him one warm cheese scone. Just one. From a very sensible distance. Ignatz says thank you twice and means it both times.',
  'New rule: a wolf who fibs gets nothing but a waggy tail and a dry mouth. A wolf who asks honestly gets a cheese scone and a striped sock. Ignatz decides that honesty tastes better.',
  '“I will never, ever fib again!” says Ignatz proudly. His tail wags, just a tiny bit. He frowns at it. “Well,” he admits, “hardly ever.” The tail stops wagging at once. Everybody laughs, even Ignatz.',
  'So now, {name}, you know everything about wolves. Sweet words are lovely. But when someone’s words and wishes don’t match, believe what you can see. Always, always watch the tail.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is Ignatz Grumblejaw the wolf, grey and shaggy, with bristly eyebrows and a very long, very honest tail. Here is everything you need to know about wolves like Ignatz. Rule one: wolves love lunch. Big lunch, small lunch, any lunch at all.',
  'Rule two: wolves love other people’s lunch even more than their own. Especially if it smells of cheese. Especially if it is in a wicker basket with a checked cloth on top and warm steam curling out of the corners.',
  'Rule three: a wolf’s tail cannot keep a secret. Whenever Ignatz tells a fib, even a teeny, tiny one, his tail starts to wag all by itself. Wag, wag, wag. He has tried sitting on it. He has tried tucking it in his belt. Nothing works.',
  'Rule four, the most important rule of all: a wolf must NEVER, EVER get a sore paw. Not a big one. Not a little one. Not even a slightly achy, wiggly-toe sort of one. You will see why in a moment.',
  'So of course, Ignatz chases a butterfly across Hummock Hill, does not look where he is going, and trips right over a garden gnome with a tiny fishing rod. BONK! “Ow, ow, ow, OW!” He hops about on three legs. A sore paw.',
  'Rule five: a wolf with a sore paw cannot chase lunch, so instead he gets polite. Very polite. Much too polite. He says please and thank you and pardon me. And a polite wolf, as everybody on Hummock Hill knows, is definitely up to something.',
  'Here come {name} and Mabyn Purlwell the sheep. Mabyn knits as she walks, click-clack, click-clack, with her needles tucked in her wool. Her basket is full of warm cheese scones for the Shearing Day picnic at the very top of the hill.',
  '“Dear, kind, wonderful lady,” says Ignatz sweetly, fluttering his eyelashes. “I am ever so thirsty. Just fetch me a sip from the Fizzing Brook, and I will find my own lunch, all by myself, I promise. Honestly. Truly.”',
  'But look at his tail. Wag, wag, wag. And it is wagging straight at the scone basket, like an arrow on a sign. Rule three! {name} nudges Mabyn and points. Mabyn does not even look up from her knitting. She has met wolves before.',
  'Mabyn keeps knitting. “If I bring you a drink, Mr Grumblejaw,” she says calmly, “my scones will be your lunch before I can say baa. Your words say water, but your tail says cheese. No, thank you very much.”',
  'Ignatz limps off grumbling to try the same trick on Mrs Snufflebury the pig and her eight round piglets. “Shall I mind your little ones while you fetch water, dear madam?” he says, in his very sweetest voice. Wag, wag, WAG.',
  'Mrs Snufflebury counts her piglets: one, two, three, four, five, six, seven, eight. Then she folds her trotters firmly. “The very best help you can give, Mr Grumblejaw,” she says, “is to go and stand way, way over there.”',
  'Ignatz sits down in the sun, hot and grumpy and truly thirsty now, with nobody fooled at all. {name} kneels down nearby. “What do you really want?” “A drink,” he sighs. “And one scone. And I’m sorry about all the fibbing.”',
  'His tail stays perfectly still. It is the truth! So the eight piglets line up in a row from the brook to Ignatz and pass a cup of fizzy brook water along, snout to snout, without spilling a single drop. One, two, three… eight!',
  'Mabyn knits a cosy red-and-white striped sock for his sore paw, click-clack, click-clack. Then she hands him one warm cheese scone. Just one. From a very sensible distance. Ignatz says thank you twice and means it both times.',
  'New rule: a wolf who fibs gets nothing but a waggy tail and a very dry mouth. A wolf who asks honestly gets a cheese scone, a cup of fizzy water and a striped sock. Ignatz decides that honesty tastes much, much better.',
  '“I will never, ever fib again!” says Ignatz proudly, with his paw on his heart. His tail wags, just a tiny bit. He frowns at it. “Well,” he admits, “hardly ever.” The tail stops wagging at once. Everybody laughs, even Ignatz.',
  'So now, {name}, you know everything there is to know about wolves. Sweet words are lovely. But when someone’s words and wishes don’t match, believe what you can see, not just what you hear. Always, always watch the tail.',
];

export default {
  id: 'everything-about-ignatz-grumblejaw',
  title: 'Everything You Need to Know About Ignatz Grumblejaw (Watch the Tail)',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'silly-rules',
  touches: ['grumpy-heart', 'counting-along', 'talks-to-reader'],
  source: { tale: 'The Wolf and the Sheep', origin: 'Aesop’s Fables (Townsend no. 93)' },
  blurb:
    'Rule one: wolves love lunch. Rule four: a wolf must NEVER get a sore paw, because then he gets polite, and a polite wolf is up to something. Luckily {name} knows rule three: his tail wags every time he fibs.',
  lesson: 'When sweet words hide a sneaky plan, watch what someone does, not just what they say.',
  artStyle:
    'Playful cut-paper collage with crayon details on cream backgrounds, each rule shown as a hand-lettered sign or a little numbered ribbon in the corner. Palette of hilltop greens, buttercup yellow, sky blue and soft pink, with a fizzy turquoise brook that has tiny bubbles. Ignatz Grumblejaw is a lanky grey wolf with bristly eyebrows, a hopeful grin and an extra-long feathery tail that is drawn with motion lines whenever he fibs; after page 5 his left front paw is held up, and later wears a red-and-white striped knitted sock. Mabyn Purlwell is a round cream sheep with a black face, knitting needles poking out of her woolly back, always knitting as she walks, carrying a wicker basket with a red checked cloth and steaming cheese scones. Mrs Snufflebury is a big pink pig with a polka-dot neckerchief and eight small round piglets who are numbered in the pictures by tiny tags. A cheerful garden gnome with a little fishing rod sits on Hummock Hill. Bright, comic and clear.',
  scenes: [
    'Rule one: Ignatz the grey wolf on Hummock Hill daydreaming about lunch, a thought bubble full of sandwiches.',
    'Rule two: Ignatz sniffing longingly at someone else’s picnic basket with a checked cloth.',
    'Rule three: Ignatz saying “I didn’t!” while his long tail wags wildly with motion lines.',
    'Rule four: a big sign reading NEVER A SORE PAW, with a worried wolf paw beside it.',
    'Ignatz chasing a butterfly and tripping over a garden gnome with a fishing rod; BONK!',
    'Rule five: Ignatz on three legs bowing far too politely, with a sneaky sideways glance.',
    'The child walking with Mabyn the sheep, who is knitting as she walks, a basket of steaming cheese scones on her arm.',
    'Ignatz fluttering his eyelashes and pointing to the fizzy brook.',
    'Close-up of Ignatz’s tail wagging straight at the scone basket like an arrow; the child nudging Mabyn.',
    'Mabyn calmly knitting, shaking her head; a speech bubble with water drops and a cheese wedge.',
    'Ignatz limping to Mrs Snufflebury and her eight numbered piglets, tail wagging hard.',
    'Mrs Snufflebury, trotters folded, pointing far, far away across the hill.',
    'Ignatz sitting alone in the sun, tongue out, tail perfectly still; the child kneeling to ask.',
    'Eight piglets in a line from the brook passing a cup snout to snout, numbered one to eight.',
    'Mabyn knitting a striped sock onto Ignatz’s sore paw and handing over one scone at arm’s length.',
    'A new rule sign: ASK TRUE, GET A SCONE, with Ignatz happily munching.',
    'Ignatz with paw on heart, tail giving a tiny guilty wag; everyone laughing, Ignatz too.',
    'The whole hill at picnic time, the child winking at the reader and pointing at Ignatz’s tail.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 8,
      ask: 'Where should {name} look: at Ignatz’s big smile, or at his tail?',
      options: [
        {
          icon: '😁',
          label: 'At the big smile',
          line: '{name} looks at the big smile. Then down, at the tail.',
        },
        {
          icon: '🐺',
          label: 'At the tail',
          line: '{name} looks straight at the tail.',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'How should the water get to Ignatz, {name}: roll it down in a wheelbarrow, or pass it along a line?',
      options: [
        {
          icon: '🛞',
          label: 'A wheelbarrow',
          line: '“A wheelbarrow might wobble,” says {name}. “Let’s see if Ignatz means it first.”',
        },
        {
          icon: '🐷',
          label: 'Pass it along',
          line: '“We could pass it along,” says {name}. “Let’s see if Ignatz means it first.”',
        },
      ],
    },
  ],
} satisfies StarterStory;
