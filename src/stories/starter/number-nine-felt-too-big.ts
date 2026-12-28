import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'BONK! “Oops. Sorry, arch.”',
  '“One {name}! One me!”',
  'No Ten today!',
  'Too tall! Too small!',
  'Six flips! Is that Nine?',
  'Nine sighs. Big sigh.',
  'Breathe… one, two, three…',
  'Three, two, one… zero.',
  'Nine and One. TEN!',
  'Up goes the banner!',
  'Eight and Two! Ten!',
  'Ten fingers! Fold one!',
  'Zero is in Ten!',
  'Ten! Twenty! Thirty!',
  'March, march, march!',
  'Two! Four! Six! Eight!',
  'Bye, balloon! Nine left!',
  'BONK! “That’s one!”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'The numbers are having a parade! Nine is very big and tall. BONK! Nine bumps into the arch. “Oops! Sorry, arch.”',
  'One is very small and loves to count. “One {name}! One Nine! One ME!”',
  'Ten always holds the big parade sign. It’s called a banner. But Ten went to the beach! Who will hold it now?',
  'Nine tries to hold it. But Nine is too tall, and the sign tips over! One tries to hold it. But One is too small!',
  '“I can help!” says Six. Six stands upside down. Now Six looks just like Nine! But Six gets dizzy and falls over. Bump! That won’t work.',
  '“I’m too big for everything,” says Nine. “I’m even too big to hide.” Nine is very sad.',
  '“When I feel like that, I take a big breath,” says {name}. “Then I count. Count with me!” One, two, three, four, five, six, seven, eight, nine, ten!',
  'Now let’s count back down. Say it softly, slower and slower. Ten, nine, eight, seven, six, five, four, three, two, one, zero. Nine feels better.',
  'One gives Nine a hug. Then {name} sees something! “Nine and One go together! Nine plus One makes TEN!”',
  'So Nine holds the top of the banner. One holds the bottom. Now the banner stands up straight! Hooray!',
  'The other numbers want to make ten too! Eight and Two! Seven and Three! Six and Four! Five and Five!',
  'You can make ten too! Hold up all ten fingers. Now put one down. How many are still up? Nine! Nine and one make ten. Now put down two!',
  'But Zero is sad. “I’m nothing,” says Zero. “Nobody needs me.” “We do need you!” says {name}. “You can’t write ten without a zero!”',
  'Zero is good at something! When Zero stands right after One, you can read 10. When Zero stands after Two, you can read 20! And after Three, you can read 30! Wow, Zero!',
  'Now all the numbers march in a line. Zero, one, two, three, and on up to nine! Each one has its own place.',
  '“March two by two!” says {name}. Let’s count by twos! Two, four, six, eight, ten! Can you march and count too? Left, right, left, right!',
  '{name} has ten balloons. Oops! One flies away! How many are left? Let’s count. One, two, three, four, five, six, seven, eight, nine! “Nine! That’s me!” says Nine.',
  'BONK! Nine bumps into the arch again. “Sorry, arch!” “That’s ONE bonk!” says One. And everyone laughs.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s parade day in Tallytown. {name} waves a flag. BONK! Nine, the biggest number, hits the arch. “Oops,” says Nine. “Sorry, arch.”',
  'Little One bounces up on tiptoes, counting everything. “One {name}! One Nine! One flag! One ME!” “Hello, One,” sighs Nine.',
  '“Big problem!” says the parade master. “Ten carries the banner. But Ten sent a postcard: Gone to the beach. Love, Ten.”',
  'Nine tries. Too tall! The banner tips and knocks over three flowerpots. One tries. Too small! The banner flops right on top.',
  '“Let me try!” says Six, and flips upside down. Look! An upside-down 6 looks just like a 9! “Two Nines?” says One. But Six gets dizzy, and down goes the banner again.',
  '“I’m too big for everything,” says Nine, very quietly. Nine tries to hide behind a lamp post. It does not work.',
  '{name} kneels by Nine. “When I feel too big or too small, I take a big breath and count.” Count with them: one, two, three… ten!',
  '“Now go backward,” says {name}, “and get quieter.” Ten, nine, eight, seven, six, five, four, three, two, one… zero. Each number is one less. Nine’s shoulders come down, too.',
  'One climbs up to hug Nine, counting Nine’s spots. “One, two… nine!” {name} gasps. “Nine and One… make TEN!”',
  'Nine holds the top of the banner, high and steady. One holds the bottom. It stands up straight! The crowd cheers.',
  'Now everybody wants a partner. Eight and Two! Seven and Three! Six and Four! Five and Five! Every pair makes ten!',
  'You can do it with your fingers! Hold up all ten. Fold one down. Nine up and one down: that’s ten! Now fold down two. Eight up and two down. It’s still ten!',
  'Zero sniffs. “Nobody needs nothing.” {name} smiles. “Ten has a zero in it! Look!” Zero turns pink and proud.',
  'Now everyone wants to stand next to Zero! When One stands in front, you can read 10. With Two in front, it’s 20. With Three in front, it’s 30! “I’m nothing by myself,” says Zero, “but look what I can do with a friend!”',
  'Everyone lines up on the number line, zero to nine, each in a place. And off they march, with the banner at the front!',
  '“Two by two!” calls the parade master. So count by twos with {name}: two, four, six, eight, ten! Stamp your feet on each one. It’s a faster way to count!',
  '{name} is carrying ten balloons. Whoosh! The wind takes one. How many are left? Ten, take away one, is… “Nine!” shouts Nine. “That’s ME!” Nine stands up very tall.',
  'At the end, BONK! Nine hits the arch again. “Oops. Sorry, arch.” One grins. “That’s ONE bonk.” And everyone laughs.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s parade day in Tallytown, where all the numbers live. {name} is waving a flag. BONK! Nine, the biggest number in town, walks into the arch. “Oops,” says Nine. “Sorry, arch.”',
  'Little One bounces up on tiptoes, counting everything in sight. “One {name}! One Nine! One flag! One ME!” “Hello, One,” sighs Nine, rubbing a sore head.',
  '“Big problem!” calls the parade master. “Ten always carries the banner. But Ten just sent a postcard!” It says: Gone to the beach. Love, Ten.',
  'Nine tries. Too tall! The banner tips and knocks over three flowerpots. CRASH! One tries. Too small! The banner flops right on top. “Help,” says a muffled One.',
  '“Let me try!” says Six, and does a headstand. Look! A 6 turned upside down looks just like a 9! “One Nine… two Nines?” says One, very confused. But then Six gets dizzy, wobbles and falls over. Now the banner is on the ground again.',
  '“I’m too big for everything,” says Nine, very quietly. “I bump. I knock. I squash.” Nine tries to hide behind a skinny lamp post. It does not work at all.',
  '{name} kneels down by Nine. “When I feel too big or too small, I take a big breath and count slowly.” Count with them: one, two, three, four… all the way to ten!',
  '“Now count backward,” says {name}, “and get quieter as you go.” Ten, nine, eight, seven, six, five, four, three, two, one… zero. By the time they get to zero, it’s only a whisper, and Nine’s big shoulders have come all the way down.',
  'One climbs up to give Nine a hug, and of course starts counting Nine’s spots. “One, two, three… nine!” {name} gasps. “Nine… and One… makes TEN!”',
  'So Nine holds the top of the banner, high and steady. One holds the bottom, close to the ground. The banner stands up perfectly straight! The whole crowd cheers.',
  'Now everybody wants a partner. Eight and Two! Seven and Three! Six and Four! And Five and Five, holding hands! Count them: every pair makes ten!',
  'You can make every pair on your own hands! Hold up ten fingers. Fold one down: nine up and one down. Fold another: eight up and two down. Keep going! The fingers never change, so it’s always ten.',
  'Zero sniffs in the corner. “Nobody needs nothing.” {name} points at the banner. “Look! Ten has a zero in it, right there!” Zero turns pink and very proud.',
  'Now everyone wants to stand next to Zero! When One stands in front, they make 10. With Two in front, it’s 20. With Three in front, it’s 30! “All by myself, I mean none,” says Zero. “But look what I can do with a friend!”',
  'Everyone lines up along the number line, zero to nine, each one in a place that’s just right. Then off they march, with the banner bobbing at the front!',
  '“Two by two, please!” calls the parade master. So count by twos with {name}: two, four, six, eight, ten! It’s a quicker way to count than one at a time. When everybody has a partner, the number is even. When somebody’s left over, it’s odd.',
  '{name} is carrying ten balloons. Whoosh! The wind takes one, and it sails off over the rooftops. How many are left? Ten, take away one, is… “NINE!” shouts Nine. “That’s ME!” Nine stands up straight, as tall as tall can be.',
  'At the end of the parade, BONK! Nine walks into the arch again. “Oops. Sorry, arch.” One grins from the top of Nine’s head. “That’s ONE bonk!” And everyone laughs.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s parade day in Tallytown, where all the numbers live. {name} is waving a flag by the big stone arch. BONK! Nine, the biggest number in town, walks right into it. “Oops,” says Nine. “Sorry, arch.”',
  'Little One bounces up on tiptoes, counting everything in sight, as usual. “One {name}! One Nine! One flag! One ME!” “Hello, One,” sighs Nine, rubbing a sore head. “Please don’t count the bump.”',
  '“Big problem!” calls the parade master, waving a postcard. “Ten always carries the banner at the front. But look what Ten just sent!” It says: Gone to the beach. Love, Ten.',
  'Nine tries to carry it. Too tall! The banner tips and knocks over three flowerpots. CRASH! One tries. Too small! The banner flops right on top. “Help,” says a very muffled One.',
  '“Let me try!” says Six, and does a headstand. Look! A 6 turned upside down looks just like a 9! “One Nine… two Nines?” says One, very confused. Nine looks at Six’s feet, way up in the air. But then Six gets dizzy, wobbles and falls over. Now the banner is on the ground again.',
  '“I’m too big for everything,” says Nine, very quietly. “I bump things. I knock things. I squash things.” Nine tries to hide behind a skinny lamp post. It does not work at all.',
  '{name} kneels down by Nine. “When I feel too big or too small, I take a big breath and count slowly.” Breathe in, breathe out, and count with them: one, two, three, four… all the way to ten!',
  '“Now count backward,” says {name}, “and get quieter as you go.” Ten, nine, eight, seven, six, five, four, three, two, one… zero. Going up, each number is one more. Going down, each one is one less. By the time they get to zero, it’s only a whisper, and Nine’s big shoulders have come all the way down.',
  'One climbs up to give Nine a hug, and of course starts counting Nine’s spots. “One, two, three, four, five, six, seven, eight, nine!” {name} gasps. “Nine… and One… makes TEN!”',
  'So Nine holds the top of the banner, high and steady, where Nine’s long arms can reach. One holds the bottom, close to the ground. The banner stands up perfectly straight! The whole crowd cheers.',
  'Now everybody wants a partner. Eight and Two! Seven and Three! Six and Four! And Five and Five, holding hands like twins! Count them with {name}: every single pair makes ten!',
  'You can make every pair on your own hands! Hold up ten fingers. Fold one down: nine up and one down. Fold another: eight up and two down. Keep going! Seven and three. Six and four. Five and five. The fingers never change, so it’s always ten.',
  'Zero sniffs in the corner. “Nobody needs nothing.” {name} points up at the banner. “Look, Zero! Ten has a zero in it, right there at the end!” Zero turns pink and very, very proud.',
  'Now everyone wants to stand next to Zero! When One stands in front, they make 10. With Two in front, it’s 20. With Three in front, it’s 30! Count by tens with {name}: ten, twenty, thirty, forty, fifty! “All by myself, I mean none,” says Zero. “But look what I can do with a friend!”',
  'Everyone lines up along the number line, zero to nine, each one in a place that’s just right for them. Then off they march down Tallytown’s main street, with the banner bobbing at the front!',
  '“Two by two, please!” calls the parade master. So count by twos with {name}: two, four, six, eight, ten! It’s a quicker way to count than one at a time. Stamp on every number, and you’re a drum. When everybody has a partner, the number is even. When somebody’s left over, it’s odd.',
  '{name} is carrying ten balloons. Whoosh! The wind takes one, and it sails off over the rooftops. How many are left? Ten, take away one, is… “NINE!” shouts Nine. “That’s ME!” It’s the first time all day that Nine hasn’t tried to look smaller. Nine stands up straight, as tall as tall can be.',
  'At the very end of the parade, BONK! Nine walks into the arch again. “Oops. Sorry, arch.” One grins from the top of Nine’s head. “That’s ONE bonk!” And everybody, even the arch, laughs.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s parade day in Tallytown, where all the numbers live. {name} is waving a flag by the big stone arch at the end of the street. BONK! Nine, the biggest number in town, walks right into it. “Oops,” says Nine. “Sorry, arch.”',
  'Little One bounces up on tiptoes, counting everything in sight, as usual. “One {name}! One Nine! One flag! One ME!” “Hello, One,” sighs Nine, rubbing a sore head. “Please don’t count the bump on my head.”',
  '“Big problem!” calls the parade master, waving a sandy postcard. “Ten always carries the banner at the front of the parade. But look what Ten just sent!” It says: Gone to the beach. Back Tuesday. Love, Ten.',
  'Nine tries to carry the banner. Much too tall! It tips sideways and knocks over three flowerpots. CRASH! One tries. Much too small! The banner flops right on top like a blanket. “Help,” says a very muffled One.',
  '“Let me try!” says Six, and does a headstand. Look! A 6 turned upside down looks just like a 9! “One Nine… two Nines?” says One, very confused. Nine looks at Six’s feet, way up in the air. But then Six gets dizzy, wobbles and falls over. “I don’t know how you do it up there,” Six says to Nine. Now the banner is on the ground again.',
  '“I’m too big for everything,” says Nine, very quietly. “I bump things. I knock things over. I squash things I don’t mean to.” Nine tries to hide behind a skinny lamp post. It does not work at all.',
  '{name} kneels down beside Nine. “When I feel too big or too small inside, I take a big, slow breath and count.” Breathe in, breathe out, and count with them: one, two, three, four, five… all the way up to ten!',
  '“Now count backward,” says {name}, “and get quieter as you go.” Ten, nine, eight, seven, six, five, four, three, two, one… zero. Going up, each number is one more. Going down, each one is one less. By the time they get to zero, it’s only a whisper, and Nine’s big shoulders have come all the way down. “Thank you,” whispers Nine. “You’re welcome,” whispers {name}.',
  'One climbs up to give Nine a hug, and of course starts counting Nine’s spots. “One, two, three, four, five, six, seven, eight, nine!” {name} gasps and claps. “Wait! Nine… and One… makes TEN!”',
  'So Nine holds the top of the banner, high and steady, where only Nine’s long arms can reach. One holds the bottom, close to the cobblestones. The banner stands up perfectly straight! The whole crowd cheers.',
  'Now everybody in Tallytown wants a partner. Eight and Two! Seven and Three! Six and Four! And Five and Five, holding hands like twins! Count them with {name}: every single pair makes exactly ten!',
  'You can make every pair on your own hands! Hold up ten fingers. Fold one down: nine up and one down. Fold another: eight up and two down. Keep going! Seven and three. Six and four. Five and five. The fingers never change, so it’s always ten. “I’m on your hands?” says Nine. “I’m on EVERYBODY’S hands?”',
  'Zero sniffs in the corner. “Nobody needs nothing,” Zero mumbles. {name} points up at the banner. “Look, Zero! Ten has a zero in it, right there at the end. Without you, Ten would just be One!” Zero turns pink and very proud.',
  'Now everyone wants to stand next to Zero! When One stands in front, they make 10. With Two in front, it’s 20. With Three in front, it’s 30! Count by tens with {name}: ten, twenty, thirty, forty, fifty! “All by myself, I mean none,” says Zero. “But look what I can do with a friend!” Then a second Zero rolls up beside the first, and One faints. They’ve made a hundred.',
  'Everyone lines up along the number line, zero to nine, each one in a place that’s just right for them. Then off they march down Tallytown’s main street, drums thumping, with the banner bobbing at the front!',
  '“Two by two, please!” calls the parade master. So count by twos with {name}: two, four, six, eight, ten! It’s a quicker way to count than one at a time. Stamp on every number, and you’re a drum. When everybody has a partner, the number is even. When somebody’s left over, it’s odd. “I like being odd,” says Seven, and marches alongside {name}.',
  '{name} is carrying ten balloons. Whoosh! The wind takes one, and it sails off over the rooftops. How many are left? Ten, take away one, is… “NINE!” shouts Nine. “That’s ME!” It’s the first time all day that Nine hasn’t tried to look smaller. Nine stands up straight, as tall as tall can be, and walks on proudly, not looking where that arch is.',
  'At the very end of the parade, BONK! Nine walks into the arch again. “Oops. Sorry, arch.” One grins from the top of Nine’s head. “That’s ONE bonk!” And everybody, even the old stone arch, laughs and laughs.',
];

export default {
  id: 'number-nine-felt-too-big',
  title: 'Number Nine Felt Too Big',
  mood: 'daytime',
  genre: 'learn',
  voice: 'pals-dialogue',
  touches: ['counting-along', 'feelings-strategy'],
  blurb:
    'Nine is the biggest number in Tallytown and bumps into everything. Little One wishes to be big. When Ten goes to the beach on parade day, {name} helps them discover that together they make ten, and so do lots of other pairs.',
  lesson: 'Big or small, everyone has a place, and together we can do more.',
  artStyle:
    'Soft, chunky crayon-and-pastel art on warm cream paper, like a cozy counting picture book: Tallytown is a hilly little street of round-roofed houses, bunting, flowerpots and a big old stone arch. The numbers are friendly hand-drawn numeral shapes with stubby legs, rosy cheeks and big eyes: Nine is tall and gentle, plum-colored with nine yellow spots and a sticking plaster on top; One is a tiny, springy tangerine numeral who is always on tiptoes; Zero is a shy pink ring. Other numbers in their own bright colors pair up, holding hands. A long number line is painted along the parade route. Pairs that make ten are shown with little dots to count. Palette: plum, tangerine, buttercup yellow, mint and rosy pink.',
  scenes: [
    'Nine bonking a big stone arch; {name} waving a flag nearby.',
    'Little One on tiptoes, counting; Nine rubbing a sore head.',
    'The parade master holding a sandy postcard from Ten at the beach.',
    'Nine tipping the banner into flowerpots; One flattened under it.',
    'Six standing upside down to look just like Nine, wobbling dizzily; One staring.',
    'Nine trying to hide behind a skinny lamp post.',
    '{name} kneeling by Nine, both breathing and counting on fingers.',
    'Nine, One and {name} sitting together counting backward, big numbers shrinking down to a tiny zero.',
    'One hugging Nine and counting spots; {name} gasping “TEN!”',
    'Nine holding the banner top and One the bottom, perfectly straight.',
    'Number pairs holding hands: 8 and 2, 7 and 3, 6 and 4, 5 and 5.',
    '{name} holding up ten fingers, one thumb folded down, the numbers copying.',
    '{name} pointing at the zero in the 10 on the banner; Zero blushing.',
    'Proud Zero standing beside One, then Two, then Three, making 10, 20 and 30.',
    'Numbers marching along a painted number line, banner in front.',
    'The numbers marching two by two behind the banner, one left over holding {name}’s hand.',
    'Ten balloons, one floating off into the sky, Nine pointing at the nine left.',
    'Nine bonking the arch again, One on top shouting “ONE bonk!”',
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
      ask: 'What should One count next with {name}: clouds or ducks?',
      options: [
        {
          icon: '☁️',
          label: 'Clouds',
          line: '“One cloud, two clouds, three clouds!” counts One with {name}.',
        },
        {
          icon: '🦆',
          label: 'Ducks',
          line: '“One duck, two ducks, three ducks!” counts One with {name}.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} shout to cheer the banner team?',
      options: [
        {
          icon: '🔟',
          label: 'Ten! Ten! Ten!',
          line: '“Ten! Ten! Ten!” shouts {name}, and the crowd joins in.',
        },
        {
          icon: '🎉',
          label: 'Hip, hip, hooray!',
          line: '“Hip, hip, hooray!” shouts {name}, and the crowd joins in.',
        },
      ],
    },
  ],
} satisfies StarterStory;
