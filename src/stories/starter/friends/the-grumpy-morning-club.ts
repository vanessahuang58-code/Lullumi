import type { PageTexts, StarterStory } from '../types';

// A morning-routine list, read out step by step by a grumbling bear, until
// the list itself gets a cozy rewrite.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'The Grumpy Morning Club. Hmph!',
  'No singing. No bouncing.',
  '{name} knocks. “Hmph?” “Come in.”',
  '“Very grumpy. Good.”',
  'Step two: stretch. Grumble!',
  'Step three: honey. Empty!',
  'GRUMBLE! The bees wake up.',
  '“Hmph,” buzz the bees.',
  'Honey for everyone!',
  'Barnaby takes a bite.',
  'Giggle! It’s {name}!',
  'Barnaby gets his pencil.',
  'A new list!',
  'The Slow Morning Club!',
  'Hmph. With a smile.',
  'Good morning, {name}. Hmph!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Some friends feel grumpy in the morning. So they made a club! It’s the Grumpy Morning Club. To get in, you have to say the password. It’s “Hmph.”',
  'The club has rules. No singing. No bouncing. And you can grumble as much as you like!',
  'Knock, knock! It’s {name}. “What’s the password?” asks Barnaby the bear. {name} thinks. “Hmph?” “That’s right,” says Barnaby. “Come in.”',
  'Barnaby looks at {name}’s grumpy face. “Very grumpy. Good.” Then he reads his list of what to do. “First, open one eye.”',
  '“Next, stretch and grumble.” So they all stretch and grumble. Gumdrop the koala is so sleepy that he falls back to sleep!',
  '“Now we have honey for breakfast,” says Barnaby. He looks in the honey jar. Oh no! It’s empty!',
  'No honey! Now everyone grumbles at once. It’s so loud that it wakes up the bees next door. Buzz!',
  'The bees didn’t want to wake up. Now they are grumpy too! They fly over. “Hmph,” they buzz. “Can we be in your club?” And bees make honey, so they bring some!',
  'Now there is warm, golden honey for everyone.',
  'Barnaby takes a bite. It’s so good that his mouth starts to wobble. Is that a smile? “No,” says Barnaby. “It’s not.”',
  'Then someone giggles. It’s {name}! That makes everybody giggle. Even the bees giggle!',
  'Barnaby looks at his list. It says to grumble until lunch. But they are all having fun! So he gets his pencil.',
  'He writes a new list. “Wake up slowly. Eat together. Smile when you are ready.”',
  '“Now the club needs a new name,” says {name}. “Let’s call it the Slow Morning Club!”',
  'The password is still “Hmph.” But now everyone smiles when they say it. Even Barnaby!',
  'Tomorrow, the club will meet again. They will wake up slowly and eat together. Good morning, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is the Grumpy Morning Club. Members: Barnaby the bear (in charge), Nova the cat, and Gumdrop the koala. The password is “Hmph.”',
  'The club rules are on the wall. Rule One: no singing before breakfast. Rule Two: no bouncing. Rule Three: grumble whenever you like.',
  'This morning, there’s a knock. It’s {name}. “Can I join?” “What’s the password?” {name} thinks. “…Hmph?” “Correct,” says Barnaby. “Come in. Quietly.”',
  'Barnaby nods slowly. “Very grumpy. Good.” He unrolls the morning list. “Step One: open one eye. Grumble.” Everyone opens one eye and grumbles.',
  '“Step Two: stretch. Grumble louder.” Barnaby’s grumble sounds like a big tuba. Gumdrop falls asleep mid-stretch. “Koalas sleep twenty hours a day,” he mumbles. “I’m only halfway.”',
  '“Step Three: breakfast. Honey.” Barnaby opens the honey jar. He looks inside. He turns it upside down. Empty! Everybody grumbles at once, the grumpiest grumble ever.',
  'The big tuba grumble rolls out of the window, across the garden, and right into the beehive next door. Buzz! The bees wake up two hours early.',
  'The bees fly over, very cross. “Hmph,” they buzz. “Is this the Grumpy Morning Club? We want to join.” And they bring a honeycomb, dripping and golden.',
  'Now the club is big: one bear, one cat, one koala, {name}, and forty grumpy bees. And there is warm honey for everyone.',
  'Barnaby takes a sticky bite. Something happens to his face. The corners of his mouth wobble. “Is that a smile?” whispers Nova. “No,” says Barnaby. “It’s a grumble going the other way.”',
  'Then somebody giggles. Rule One! It’s {name}. Nova’s tail flicks. Gumdrop wakes up and giggles too. Even a bee giggles: bzz-bzz-bzz.',
  'Barnaby looks at his list. Step Four says: grumble until lunch. He looks at his friends, sticky and giggly and cozy. He takes his pencil.',
  'He crosses things out. He writes a new list. Step Four: wake up slowly, grumbling allowed. Step Five: eat breakfast together. Step Six: smile when you’re ready. Not before.',
  '“The club needs a new name,” says {name}. “The Slow Morning Club. Grumpy friends welcome.” Lumi peeks in the window. “Bouncy friends too?” “If you bounce quietly.”',
  'The password stays the same: “Hmph.” But now everyone says it with a little smile, even Barnaby. Especially Barnaby.',
  'Tomorrow morning, the club will meet again. Slowly. Grumpily. Together. “Hmph,” says Barnaby. Good morning, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is the Grumpy Morning Club. Members: Barnaby the bear (in charge), Nova the cat (second in charge), and Gumdrop the koala (asleep). The password is “Hmph.” The club meets every morning in Barnaby’s den.',
  'The club rules are painted on the wall. Rule One: no singing before breakfast. Rule Two: no bouncing, ever. Rule Three: you may grumble whenever you like, as loudly as you like.',
  'This morning, there’s a knock at the door. It’s {name}. “Can I join?” “What’s the password?” asks Barnaby. {name} thinks hard. “…Hmph?” “Correct,” says Barnaby. “Come in. Quietly.”',
  'Barnaby nods slowly. “Very grumpy. Good.” He unrolls the morning list, which is long. “Step One: open one eye. Grumble.” Everyone opens one eye and grumbles.',
  '“Step Two: stretch. Grumble louder.” Barnaby’s grumble is so deep it sounds like a big tuba. Gumdrop falls asleep in the middle of his stretch. “Koalas sleep twenty hours a day,” he mumbles. “I’m only halfway.”',
  '“Step Three: breakfast. Honey, of course.” Barnaby opens the honey jar. He looks inside. He turns it upside down and shakes it. Empty! Everybody grumbles at once. It is the grumpiest grumble ever grumbled.',
  'The big tuba grumble rolls out of the window, across the garden, over the fence and right into the beehive next door. Buzz! The bees wake up two whole hours early.',
  'The bees fly over, very cross. “Hmph,” they buzz. “Is this the Grumpy Morning Club? We would like to join, please.” And they bring a honeycomb, dripping and golden, to say hello.',
  'Now the club is very big: one bear, one cat, one koala, {name}, and forty grumpy bees. And there is warm, fresh honey for everyone.',
  'Barnaby takes a big sticky bite. Something happens to his face. The corners of his mouth wobble upward. “Is that a smile?” whispers Nova. “No,” says Barnaby firmly. “It’s a grumble going the other way.”',
  'Then somebody giggles. Rule One! It’s {name}. Nova’s tail flicks back and forth. Gumdrop wakes up and giggles too. Even one of the bees giggles: bzz-bzz-bzz.',
  'Barnaby looks at his list. Step Four says: grumble until lunch. Then he looks at his friends, sticky and giggly and cozy, all squashed together in his den. He takes his pencil.',
  'He crosses things out. He writes a brand-new list. Step Four: wake up slowly, and grumbling is allowed. Step Five: eat breakfast together. Step Six: smile when you’re ready. Not before.',
  '“The club needs a new name,” says {name}. “The Slow Morning Club. Grumpy friends welcome.” Lumi the fox peeks in at the window. “Bouncy friends too?” “Only if you bounce quietly,” says Barnaby.',
  'The password stays exactly the same: “Hmph.” But now everyone says it with a little smile, even Nova. Even Barnaby. Especially Barnaby.',
  'Tomorrow morning, the club will meet again. Slowly. Grumpily. Together. “Hmph,” says Barnaby, and pulls his nightcap down over his eyes. Good morning, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is the Grumpy Morning Club. Members: Barnaby the bear (in charge), Nova the cat (second in charge), and Gumdrop the koala (asleep). The password is “Hmph.” The club meets every single morning in Barnaby’s cozy den, and nobody is ever cheerful there.',
  'The club rules are painted on the wall in big, grumpy letters. Rule One: no singing before breakfast. Rule Two: no bouncing, ever. Rule Three: you may grumble whenever you like, as loudly as you like, for as long as you like.',
  'This morning, there’s a small knock at the door. It’s {name}. “Can I join?” “What’s the password?” asks Barnaby, without opening his eyes. {name} thinks very hard. “…Hmph?” “Correct,” says Barnaby. “Come in. Quietly.”',
  'Barnaby nods slowly. “Very grumpy. Good.” He unrolls the morning list, which is so long it rolls all the way across the floor. “Step One: open one eye. Grumble.” Everyone opens one eye and grumbles.',
  '“Step Two: stretch. Grumble louder.” Barnaby’s grumble is so deep it sounds like a big brass tuba, and the cups rattle on the shelf. Gumdrop falls asleep in the middle of his stretch. “Koalas sleep twenty hours a day,” he mumbles. “I’m only halfway.”',
  '“Step Three: breakfast. Honey, of course.” Barnaby opens the honey jar. He looks inside. He turns it upside down and shakes it. Not one drop. Empty! Everybody grumbles at once. It is the grumpiest grumble that has ever been grumbled.',
  'The big tuba grumble rolls out of the window, across the garden, over the fence and right into the beehive next door. BUZZ! The bees wake up two whole hours early, and they are not happy about it.',
  'The bees fly over in a cloud, very cross indeed. “Hmph,” they buzz. “Is this the Grumpy Morning Club? We would like to join, please.” And they bring a honeycomb, dripping and golden, as a polite way to say hello.',
  'Now the club is very big: one bear, one cat, one koala, {name}, and forty grumpy bees, all squeezed into one den. And there is warm, fresh honey for everyone, more than enough.',
  'Barnaby takes a big, sticky bite. Something happens to his face. The corners of his mouth wobble, then curl upward. “Is that a smile?” whispers Nova. “No,” says Barnaby firmly. “It’s a grumble going the other way.”',
  'Then somebody giggles. Rule One! It’s {name}, who really can’t help it. Nova’s tail flicks back and forth. Gumdrop wakes up and giggles too. Even one of the bees giggles, a tiny little bzz-bzz-bzz.',
  'Barnaby looks at his long list. Step Four says: grumble until lunch. Then he looks at his friends, sticky and giggly and cozy, all squashed together in his den. He thinks for a long, slow moment. He takes his pencil.',
  'He crosses things out. He writes a brand-new list, in his best handwriting. Step Four: wake up slowly, and grumbling is allowed. Step Five: eat breakfast together. Step Six: smile when you’re ready. Not before.',
  '“The club needs a new name,” says {name}. “How about the Slow Morning Club? Grumpy friends welcome.” Lumi the fox peeks in at the window, bouncing. “Bouncy friends too?” “Only if you bounce quietly,” says Barnaby. Lumi tries a very quiet bounce.',
  'The password stays exactly the same: “Hmph.” But now everyone says it with a little smile, even Nova, even the bees. Even Barnaby. Especially Barnaby.',
  'Tomorrow morning, the club will meet again. Slowly. Grumpily. Together. “Hmph,” says Barnaby happily, and he pulls his striped nightcap down over his eyes. Good morning, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'This is the Grumpy Morning Club. Members: Barnaby the bear (in charge), Nova the cat (second in charge), and Gumdrop the koala (asleep). The password is “Hmph.” The club meets every single morning in Barnaby’s cozy den under the old oak tree, and nobody, ever, is cheerful there.',
  'The club rules are painted on the wall in big, grumpy letters. Rule One: no singing before breakfast. Rule Two: no bouncing, ever, for any reason. Rule Three: you may grumble whenever you like, as loudly as you like, for as long as you like, about anything at all.',
  'This morning, there’s a small knock at the door. It’s {name}. “Can I join?” “What’s the password?” asks Barnaby, without even opening his eyes. {name} thinks very, very hard. “…Hmph?” “Correct,” says Barnaby. “Come in. Quietly. Wipe your feet.”',
  'Barnaby nods slowly. “Very grumpy. Good.” He unrolls the morning list, which is so long that it rolls all the way across the floor and out the door. “Step One: open one eye. Grumble.” Everyone opens exactly one eye and grumbles.',
  '“Step Two: stretch. Grumble louder.” Barnaby’s grumble is so deep it sounds like a big brass tuba, and the cups rattle on the shelf. Gumdrop falls asleep in the middle of his stretch, one arm still up. “Koalas sleep twenty hours a day,” he mumbles. “I’m only halfway.”',
  '“Step Three: breakfast. Honey, of course.” Barnaby opens the honey jar. He looks inside. He turns it upside down and shakes it. He peers into it with one eye. Not one drop. Empty! Everybody grumbles at once. It is the grumpiest grumble that has ever been grumbled.',
  'The big tuba grumble rolls out of the window, across the garden, over the fence and right into the beehive next door. BUZZ! The bees wake up two whole hours early, and they are not one tiny bit happy about it.',
  'The bees fly over in a humming cloud, very cross indeed. “Hmph,” they buzz. “Is this the Grumpy Morning Club? We would like to join, please.” And they bring a honeycomb, dripping and golden, as a polite way to say hello.',
  'Now the club is very big: one bear, one cat, one koala, {name}, and forty grumpy bees, all squeezed together into one small den. And there is warm, fresh honey for everyone, more than enough to go around.',
  'Barnaby takes a big, slow, sticky bite. Something happens to his face. The corners of his mouth wobble, then curl upward, all by themselves. “Is that a smile?” whispers Nova. “No,” says Barnaby firmly. “It’s a grumble going the other way.”',
  'Then somebody giggles. Rule One! It’s {name}, who really, truly can’t help it. Nova’s tail flicks back and forth. Gumdrop wakes up and giggles too. And then even one of the bees giggles, a tiny little bzz-bzz-bzz.',
  'Barnaby looks at his long list. Step Four says: grumble until lunch. Then he looks at his friends, sticky and giggly and cozy, all squashed together in his den. He thinks for a long, slow, bear-sized moment. Then he takes his pencil.',
  'He crosses things out. He writes a brand-new list, in his very best handwriting. Step Four: wake up slowly, and grumbling is allowed. Step Five: eat breakfast together. Step Six: smile when you’re ready. Not one second before.',
  '“The club needs a new name,” says {name}. “How about the Slow Morning Club? Grumpy friends welcome.” Lumi the fox peeks in at the window, bouncing up and down. “Bouncy friends too?” “Only if you bounce quietly,” says Barnaby. Lumi tries a very, very quiet bounce.',
  'The password stays exactly the same: “Hmph.” But now everyone says it with a little smile tucked inside it, even Nova, even the forty bees. Even Barnaby. Especially Barnaby.',
  'Tomorrow morning, the club will meet again. Slowly. Grumpily. Together. “Hmph,” says Barnaby, very happily, and he pulls his striped nightcap down over his eyes for just five more minutes. Good morning, {name}.',
];

export default {
  id: 'the-grumpy-morning-club',
  title: 'The Grumpy Morning Club',
  mood: 'daytime',
  genre: 'friends',
  blurb:
    'Barnaby the bear runs the Grumpy Morning Club: no singing, no bouncing, grumble all you like. Then {name} joins, the honey jar is empty, and forty grumpy bees turn up.',
  lesson: 'It’s okay to wake up slowly, and mornings are better together.',
  artStyle:
    'Warm, funny morning picture-book art in soft watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, pale golden morning light). Barnaby is a big, round, fuzzy brown bear in a long red-and-cream striped nightcap; Nova is a sleek blue-grey cat with half-closed eyes; Gumdrop is a small grey koala always half asleep. A cozy den under an oak tree with grumpy hand-painted rules on the wall, a very long paper list unrolling across the floor, an empty honey jar, a beehive next door, forty small cross bees with tiny frowns. Lumi (a small fox with a glowing tail) peeks in at the end.',
  scenes: [
    'Barnaby, Nova and Gumdrop in the den with grumpy faces; a sign: “Grumpy Morning Club. Password: Hmph.”',
    'The club rules painted on the wall.',
    'The child at the den door, saying the password.',
    'Barnaby unrolling a very long list; everyone with one eye open.',
    'Stretching; Barnaby’s tuba grumble rattling the cups; Gumdrop asleep mid-stretch.',
    'Barnaby holding the empty honey jar upside down.',
    'The grumble rolling across the garden into the beehive.',
    'A cloud of cross bees bringing a dripping honeycomb.',
    'Everyone squeezed in the den with honey: bear, cat, koala, child, bees.',
    'Barnaby’s mouth wobbling into a smile; Nova whispering.',
    'Everyone giggling, even a tiny bee.',
    'Barnaby thinking over the list with a pencil.',
    'The new list in Barnaby’s big handwriting.',
    'Lumi peeking in the window doing a very quiet bounce.',
    'Everyone saying “Hmph” with a little smile.',
    'Barnaby pulling his nightcap over his eyes, smiling.',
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
      ask: 'Every club member needs a grumpy face. Which one will {name} make: a frowny face, or a squinty face?',
      options: [
        {
          icon: '😠',
          label: 'A frowny face',
          line: '{name} makes the frowniest frown ever frowned.',
        },
        {
          icon: '😑',
          label: 'A squinty face',
          line: '{name} squints like an owl in bright sunshine.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} put the warm honey on: toast, or pancakes?',
      options: [
        {
          icon: '🍞',
          label: 'Toast',
          line: '{name} drizzles honey on warm toast and passes it around.',
        },
        {
          icon: '🥞',
          label: 'Pancakes',
          line: '{name} drizzles honey on a tall stack of pancakes and passes them around.',
        },
      ],
    },
  ],
} satisfies StarterStory;
