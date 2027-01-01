import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“What’s inside?”',
  '“Secret.” POP!',
  '“Beef?” “Nope.”',
  '{name}: “Can I guess?”',
  '“Nope. Nope.”',
  '“A SURPRISE?!”',
  'A twisty edge!',
  'Sugar on top!',
  '“Chimichurri?” “No!”',
  '“Dulce de leche!”',
  'Fold, twist, fold.',
  '“My secret? Garlic.”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is at Abuela’s house in Argentina. Abuela means Grandma. She made empanadas. They’re little pies with food inside. Chimi is a jar of sauce. “What’s inside YOU?” he asks one.',
  '“It’s a secret,” says Pepa the empanada. A secret! Chimi is so excited that his lid pops off! POP!',
  '“Is it meat?” asks Chimi. “Most empanadas have meat inside!” “Nope,” says Pepa. It isn’t meat.',
  '{name} comes in. “Can I guess too?” asks {name}. “Yes, please help me!” says Chimi. “I need to know!”',
  '“Nope,” says Pepa. “Is it ham?” asks Chimi. “Nope.” “Is it chicken?” “Nope.” It isn’t any of those!',
  '“Is it a SURPRISE?” asks Chimi. Pepa nods. That’s too exciting for Chimi! He falls over. POP! His lid rolls under the table.',
  '{name} crawls under the table to get the lid. From down there, {name} sees something. The edge of Pepa is all twisty, like a braid! The other empanadas are not like that.',
  '{name} sees one more thing. Pepa has sugar on top! The other empanadas don’t have any sugar. Hmm! That’s a good clue.',
  '“I know!” shouts Chimi. “You have ME inside! You have my sauce!” Pepa laughs. “You’re made of garlic, Chimi. Nope!”',
  '“Yes!” says Pepa. “You got it! I have caramel inside. It’s sweet and sticky and made from milk. Abuela made me just for {name}!”',
  '“Every kind of empanada has its own edge,” says Abuela. “So you can look at the edge and know what’s inside! I’ll show you how to make them.”',
  '“Now I have a secret too,” says Chimi. “What is it?” asks {name}. “I’m made of garlic!” “We all know that, Chimi.” “Oh.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Sunday lunch at Abuela’s house in Tucumán, Argentina. On the table sits a tray of empanadas, little folded pies with a filling inside. “Empanada!” says Chimi the sauce jar. “What’s inside you?”',
  '“…It’s a secret,” says Pepa the empanada. “A SECRET?!” Chimi jiggles so hard that the lid pops right off. POP!',
  '“Beef!” says Chimi, screwing the lid back on. “Most empanadas are beef!” Pepa smiles. “Nope.” “Are you sure?” “Mm-hm.”',
  '{name} comes in from the garden. “What are we doing?” “Guessing what’s inside Pepa!” says Chimi. “Help me! I can’t stand it!”',
  '“Nope,” says Pepa. “Is it ham and cheese?” asks Chimi, jiggling. “Nope.” “Chicken?” “Nope.” “Spinach?” “Nope, nope, nope.”',
  '“Wait,” whispers Chimi. “Is it… a SURPRISE?” Pepa nods. Chimi faints flat on the table. POP! The lid rolls under the table.',
  '{name} crawls under the table to get the lid. From down there, Pepa’s edge looks different. Not pressed with a fork. Twisty, like a braid!',
  '{name} climbs back up with the lid. “Clue number two,” says {name}. “Pepa has sugar on top. The other empanadas don’t.”',
  '“I KNOW!” shouts Chimi. “You’re full of… ME! Chimichurri sauce!” Pepa laughs so hard she wobbles. “You’re green and garlicky, Chimi. Nope.”',
  'Pepa blushes golden from edge to edge. “Fine! You guessed it! It’s dulce de leche! That’s sweet, sticky caramel made from milk. Abuela made me for {name}.”',
  'Abuela laughs. “That twisty edge is called the repulgue. Every filling has its own pattern, so you can tell what’s inside. Come on, I’ll teach you.”',
  'Chimi sniffs. “Well, now I have a secret too.” “What is it?” asks {name}. “…I’m full of garlic.” “Chimi. Everyone knows that.” “…Oh.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Sunday lunch at Abuela’s house in Tucumán, Argentina. The grown-ups sip mate, and on the table sits a tray of golden empanadas. “Empanada!” says Chimi the jar. “What’s inside you?”',
  '“…It’s a secret,” says Pepa the empanada. “A SECRET?!” Chimi jiggles so hard that the lid pops right off. POP! It always does that when Chimi gets excited.',
  '“Beef!” says Chimi, screwing the lid back on. “Most empanadas are beef!” Pepa smiles a small smile. “Nope.” “Are you sure?” “Mm-hm.” “Really sure?” “Mm-hm.”',
  '{name} comes in from the garden with muddy knees. “What are we doing?” “Guessing!” says Chimi. “Pepa won’t tell! Help me, {name}! I can’t stand it!”',
  '“Nope,” says Pepa. “Ham and cheese?” asks Chimi. “Nope.” “Chicken?” “Nope.” “Spinach?” “Nope.” “Socks?” “Chimi. Nope, nope, nope.”',
  '“Wait,” whispers Chimi, very slowly. “Is it… a SURPRISE?” Pepa nods. Chimi faints flat on the tablecloth. POP! Off goes the lid again, rolling under the table.',
  '{name} crawls under the table to get the lid. And from down there, Pepa’s edge looks different. It’s not pressed with a fork like the others. It’s twisty, like a braid!',
  '{name} climbs back up with the lid. “Clue number two,” says {name}, pointing. “Pepa has tiny sugar sparkles on top. None of the other empanadas do.” “Hmm,” says Chimi.',
  '“I KNOW!” shouts Chimi. “You’re full of… ME! Chimichurri!” Pepa laughs so hard she wobbles. “Chimi, you’re green and garlicky and full of parsley. Nope.”',
  'Pepa blushes golden from edge to edge. She is terrible at secrets. “Fine! It’s dulce de leche! Sweet milk caramel! Abuela made me just for {name}.”',
  'Abuela laughs and wipes her hands on her apron. “That twisty edge is called the repulgue. Every filling gets its own pattern, so you know what’s inside. Come, I’ll teach you.”',
  'Chimi sniffs. “Well. Now I have a secret too.” “What is it?” asks {name}. Chimi leans in. “…Garlic.” “Chimi,” says Pepa. “Everyone knows that.” “…Oh.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Sunday lunch at Abuela’s house in Tucumán, Argentina. The grown-ups sip mate from a little gourd, and on the table sits a tray of golden empanadas. “Empanada!” says Chimi the jar. “What’s inside you?”',
  '“…It’s a secret,” says Pepa the empanada. “A SECRET?!” Chimi jiggles so hard that the lid pops right off. POP! It always does that when Chimi gets excited, which is almost always.',
  '“Beef!” says Chimi, screwing the lid back on. “Most empanadas are beef!” Pepa smiles a small, crumbly smile. “Nope.” “Are you sure?” “Mm-hm.” “Really, truly sure?” “Mm-hm.”',
  '{name} comes in from the garden with muddy knees and a lemon. “What are we doing?” “Guessing!” says Chimi. “Pepa won’t tell! Help me, {name}! I can’t stand it one more second!”',
  '“Nope,” says Pepa. “Ham and cheese?” asks Chimi. “Nope.” “Chicken?” “Nope.” “Spinach?” “Nope.” “Socks?” “Chimi. Why would I be full of socks? Nope, nope, nope.”',
  '“Wait,” whispers Chimi, very slowly. “Is it… a SURPRISE?” Pepa nods. Chimi faints flat on the tablecloth, very dramatically. POP! Off goes the lid again, rolling under the table.',
  '{name} crawls under the table to get the lid. And from down there, at empanada height, Pepa’s edge looks different. It’s not pressed with a fork like the others. It’s twisty, like a little braid!',
  '{name} climbs back up with the lid. “Clue number two,” says {name}, pointing. “Pepa has tiny sugar sparkles on top. None of the other empanadas do.” “Hmmmm,” says Chimi, squinting.',
  '“I KNOW!” shouts Chimi. “You’re full of… ME! Chimichurri!” Pepa laughs so hard she wobbles on the plate. “Chimi, you’re green and garlicky and full of parsley. Nope, nope, nope.”',
  'Pepa blushes golden from edge to edge. She is truly terrible at secrets. “Fine! It’s dulce de leche! Sweet, sticky milk caramel! Abuela made me just for {name}.”',
  'Abuela laughs and wipes her hands on her apron. “That twisty edge is called the repulgue. Every filling gets its own pattern, so you know what’s inside without peeking. Come here, I’ll teach you.”',
  'Chimi sniffs. “Well. Now I have a secret too.” “What is it?” asks {name}. Chimi leans in close. “…Garlic.” “Chimi,” says Pepa gently. “Everyone in the whole house knows that.” “…Oh.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Sunday lunch at Abuela’s house in Tucumán, Argentina, a place famous for its empanadas. The grown-ups sip mate from a little gourd, and on the table sits a tray of golden empanadas. “Empanada!” says Chimi the jar. “What’s inside you?”',
  '“…It’s a secret,” says Pepa the empanada. “A SECRET?!” Chimi jiggles so hard that the lid pops right off. POP! It always does that when Chimi gets excited, which is almost always, and usually during lunch.',
  '“Beef!” says Chimi, screwing the lid back on. “Most empanadas are beef! Everybody knows that!” Pepa smiles a small, crumbly smile. “Nope.” “Are you sure?” “Mm-hm.” “Really, truly, cross-your-crust sure?” “Mm-hm.”',
  '{name} comes in from the garden with muddy knees and a lemon nobody asked for. “What are we doing?” “Guessing!” says Chimi. “Pepa won’t tell! Help me, {name}! I can’t stand it for one more second!”',
  '“Nope,” says Pepa. “Ham and cheese?” asks Chimi. “Nope.” “Chicken?” “Nope.” “Spinach?” “Nope.” “Peas?” “Nope.” “Socks?” “Chimi. Why would I be full of socks? Nope, nope and also nope.”',
  '“Wait,” whispers Chimi, very, very slowly. “Is it… a SURPRISE?” Pepa nods. Chimi faints flat on the tablecloth, the most dramatic faint in the history of jars. POP! Off goes the lid again, rolling under the table.',
  '{name} crawls under the table to get the lid. And from down there, at empanada height, Pepa’s edge looks different. It’s not pressed flat with a fork like the others. It’s folded and twisty, like a little braid!',
  '{name} climbs back up with the lid and a bit of fluff. “Clue number two,” says {name}, pointing. “Pepa has tiny sugar sparkles on top. None of the other empanadas do.” “Hmmmm,” says Chimi, squinting so hard the parsley shifts.',
  '“I KNOW!” shouts Chimi. “You’re full of… ME! Chimichurri!” Pepa laughs so hard she wobbles on the plate. “Chimi, you’re green and garlicky and full of parsley and oil. You go ON empanadas, not IN them. Nope.”',
  'Pepa blushes golden from edge to edge. She is truly, deeply terrible at secrets, and everyone can tell. “Fine! It’s dulce de leche! Sweet, sticky milk caramel! Abuela made me just for {name}, as a surprise.”',
  'Abuela laughs and wipes her floury hands on her apron. “That twisty edge is called the repulgue. Every filling gets its own pattern, so you know what’s inside without peeking. It’s a secret everyone can read. Come here, I’ll teach you.”',
  'Chimi sniffs. “Well. Now I have a secret too.” “Ooh, what is it?” asks {name}. Chimi leans in very close and whispers. “…Garlic.” “Chimi,” says Pepa gently. “Everyone in the whole house knows that. The neighbors know that.” “…Oh.”',
];

export default {
  id: 'empanada-who-kept-a-secret',
  title: 'The Empanada Who Kept a Secret',
  mood: 'daytime',
  genre: 'mysteries',
  voice: 'pals-dialogue',
  touches: ['silly-food', 'opposite-pals'],
  blurb:
    'At Sunday lunch in Argentina, Pepa the empanada won’t say what’s inside, and Chimi the jar can’t stand it! {name} follows the clues, a twisty edge and a sprinkle of sugar, to crack the sweetest secret.',
  lesson: 'Look closely and be patient: the best clues are often right in front of you.',
  artStyle:
    'Warm, cheerful cut-paper collage picture-book art with soft pencil details and textured papers, sunny and homey, with lots of comic white space around the two pals like a stage. Abuela’s kitchen in Tucumán: terracotta tiles, a blue-and-white checked tablecloth, a mate gourd with a metal straw, a lemon tree outside the window. Pepa is a plump half-moon empanada, golden brown, with a braided twisty edge, a sprinkle of white sugar sparkles, a calm little smile and half-closed eyes. Chimi is a small glass jar full of green herby sauce with a red lid that keeps popping off, big googly eyes and wildly waving arms. Abuela has short white hair, an apron dusted with flour and a big laugh. Palette: toasty gold, parsley green, tile orange and sky blue. Funny and warm.',
  scenes: [
    'Abuela’s sunny kitchen; a tray of empanadas, Chimi the jar leaning toward Pepa.',
    'Pepa smiling calmly; Chimi’s red lid popping off into the air.',
    'Chimi screwing the lid back on, guessing “Beef!”; Pepa shaking her head.',
    'The child coming in from the garden with muddy knees and a lemon.',
    'A list of guesses floating around Chimi, a sock among them; Pepa saying “Nope.”',
    'Chimi fainted flat on the tablecloth; the lid rolling off the edge.',
    'The child under the table, eye to eye with Pepa’s twisty braided edge.',
    'The child pointing at sugar sparkles on Pepa; Chimi squinting.',
    'Chimi shouting “Chimichurri!”; Pepa wobbling with laughter.',
    'Pepa blushing golden, golden caramel drawn as a glowing heart inside her.',
    'Abuela teaching the child to fold the twisty edge on fresh dough.',
    'Chimi whispering “Garlic” while Pepa and the child exchange a look.',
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
      ask: 'What should {name} guess first: cheese or corn?',
      options: [
        {
          icon: '🧀',
          label: 'Cheese',
          line: '“Cheese?” guesses {name}.',
        },
        {
          icon: '🌽',
          label: 'Corn',
          line: '“Corn?” guesses {name}.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Time for the big guess! What does {name} say is inside Pepa?',
      options: [
        {
          icon: '🍯',
          label: 'Something sweet',
          line: '“Something sweet!” says {name}.',
        },
        {
          icon: '✨',
          label: 'Something golden',
          line: '“Something golden and gooey!” says {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
