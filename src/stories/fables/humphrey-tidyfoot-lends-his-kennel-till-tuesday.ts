import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! Dust, dust!',
  '“Just till Tuesday!”',
  'Six puppies! Knock, knock!',
  'Pool! Puppies! Mum!',
  'Drums! Pool! Puppies!',
  'Boing! Drums! Pool!',
  'Bubbles! HA-CHOO!',
  '“Back, please?” “NO!”',
  'Granny! Creak, creak…',
  'POP! Splosh!',
  '“Which Tuesday?” asks {name}.',
  '“Sorry, Humphrey.” Build!',
  'Two kennels! Tea time!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is visiting Humphrey. He’s a dog who likes things neat. He dusts his little blue doghouse. Dust, dust!',
  '“I’m going to have puppies!” says Flossamy the dog. “Can I use your doghouse, just till Tuesday?” “Hmph. Fine,” says Humphrey. “I’ll sleep in the shed.”',
  'Six puppies come! On Tuesday, Humphrey goes back. Knock, knock! “Not yet!” says Flossamy. “Just till NEXT Tuesday!”',
  'The next week, there’s a pool in there too! Knock, knock! “Just till Tuesday!”',
  'The next week, there’s a drum, a pool, six puppies and one mum! Bang, bang! “Just till Tuesday!” says Flossamy.',
  'The next week, there’s a trampoline too! Boing! “Just till Tuesday!”',
  'The next week, there’s a bubble bath! Fluff floats out the window, and up Humphrey’s nose. HA-CHOO! “Just till Tuesday!”',
  '“May I have my house back now, please?” asks Humphrey. “NO!” say six big puppies. He sits in the rain. Poor Humphrey!',
  'Then the puppies’ granny comes. She brings her rocking chair! Creak, creak. The house is so full that the walls go groan…',
  'POP! The house breaks! Everything falls out. The pool, the drum, the bath, the puppies and Granny! Splosh!',
  'Flossamy’s hair was in her eyes. {name} moves it. Now Flossamy sees the calendar. “Oh no! Nine Tuesdays went by!”',
  '“I said just till Tuesday,” says Flossamy. “I should have kept my promise. I’m sorry!” So they all build a new house.',
  'Now there are two doghouses. And every Tuesday, they all have tea with {name}. They always keep that promise!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Comet Row, {name} visits Humphrey Tidyfoot, a bulldog in a bow tie. He dusts his sky-blue kennel. Dust, dust!',
  '“Till my puppies come,” says Flossamy, a shaggy dog, “may I use your kennel? Just till Tuesday?” “Hmph. Fine,” says Humphrey. “I’ll sleep in the shed.”',
  'Six puppies arrive! In the kennel: six puppies and one shaggy mum. Tuesday comes. Knock, knock! “Just till Tuesday!”',
  'In the kennel: a paddling pool, six puppies and one shaggy mum. Knock, knock! “Just till Tuesday!”',
  'In the kennel: a drum kit, a paddling pool, six puppies and one shaggy mum. BANG! Knock, knock! “Just till Tuesday!”',
  'In the kennel: a trampoline, a drum kit, a pool, six puppies and one shaggy mum. BOING! “Just till Tuesday!”',
  'And a bubble bath! Puppy fluff floats out of the window and up Humphrey’s nose. HA-CHOO! “Just till Tuesday!”',
  '“May I have my kennel back, please?” asks Humphrey. Six big puppies pop out. “NO!” Humphrey sits in the drizzle.',
  'Then Granny Muddlecoat squeezes in with her rocking chair. Creak, creak. The walls bulge. The roof wobbles. Groan…',
  'POP! The kennel bursts open! Out tumble the pool, the drums, the bath, the puppies, Granny and Flossamy. Splosh!',
  'Fringe up! {name} points to the calendar. “Which Tuesday?” Nine Tuesdays are crossed out!',
  '“Oh, Humphrey. I said just till Tuesday, and a promise is a promise. I’m sorry.” So everyone builds a new kennel.',
  'Now there are two kennels on Comet Row, and tea every Tuesday with {name}. That promise, everybody keeps.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Comet Row, {name} visits Humphrey Tidyfoot, a fussy bulldog in a bow tie. He has painted his kennel sky blue, and now he dusts it. Dust, dust!',
  'Along comes Flossamy Muddlecoat, a shaggy sheepdog with a fringe over her eyes. “My puppies are coming! Can I borrow your kennel, just till Tuesday?” “Hmph,” says Humphrey. “Fine.”',
  'Six fluffy puppies arrive! In the kennel on Comet Row: six puppies and one shaggy mum. On Tuesday, Humphrey knocks. “Just till next Tuesday!” calls Flossamy.',
  'In the kennel on Comet Row: a paddling pool, six puppies and one shaggy mum. Knock, knock! “The puppies can’t walk yet,” calls Flossamy. “Just till Tuesday!”',
  'In the kennel on Comet Row: a drum kit, a paddling pool, six puppies and one shaggy mum. BANG, CRASH! Knock, knock! “Just till Tuesday!”',
  'In the kennel on Comet Row: a trampoline, a drum kit, a paddling pool, six puppies and one shaggy mum. BOING, BOING! Knock, knock! “Just till Tuesday!”',
  'And now a bubble bath! A cloud of puppy fluff floats out of the window, across the garden and straight up Humphrey’s nose. HA-CHOO! Knock, knock! “Just till Tuesday!”',
  '“May I have my kennel back, please?” asks Humphrey. Six big puppies pop their heads out of the window. “NO!” So Humphrey sits in the drizzle, under his umbrella.',
  'Then Granny Muddlecoat squeezes in too, with her rocking chair. Creak, creak. The walls bulge. The roof wobbles. The little star on top spins round and round. Groan…',
  'POP! The kennel bursts open like a parcel! Out tumble the pool, the drums, the trampoline, the bubble bath, six puppies, Granny, the rocking chair and Flossamy. SPLOSH!',
  'Fringe up! {name} points at the calendar on the shed. “Which Tuesday did you mean?” Flossamy blinks. Nine Tuesdays are crossed out!',
  '“Oh, Humphrey,” says Flossamy. “I kept saying just till Tuesday. But a promise is a promise, and I’m sorry.” Humphrey sniffs. “Hmph. Well. We could build another one.”',
  'So now there are two kennels on Comet Row, side by side. Every Tuesday, the puppies come over for tea with Humphrey and {name}, and Humphrey dusts each one.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Comet Row, {name} visits Humphrey Tidyfoot, a fussy bulldog in a spotty bow tie. He has painted his kennel sky blue, with a little star on top, and now he dusts it. Dust, dust, dust!',
  'Along comes Flossamy Muddlecoat, a big shaggy sheepdog with a fringe right over her eyes. “My puppies are coming! Can I borrow your kennel, just till Tuesday?” “Hmph,” says Humphrey. “Fine.”',
  'Six fluffy puppies arrive! In the kennel on Comet Row: six puppies and one shaggy mum. On Tuesday, Humphrey knocks, holding his feather duster. “Just till next Tuesday!” calls Flossamy.',
  'In the kennel on Comet Row: a paddling pool, six puppies and one shaggy mum. Knock, knock! “The puppies can’t walk yet,” calls Flossamy. “Just till Tuesday!” Humphrey dusts the doorstep, crossly.',
  'In the kennel on Comet Row: a drum kit, a paddling pool, six puppies and one shaggy mum. BANG, CRASH, TISH! Humphrey’s teacup rattles in the shed. Knock, knock! “Just till Tuesday!”',
  'In the kennel on Comet Row: a trampoline, a drum kit, a paddling pool, six puppies and one shaggy mum. BOING, BOING! A puppy bounces past the window. Knock, knock! “Just till Tuesday!”',
  'And now a bubble bath! A cloud of puppy fluff floats out of the window, across the garden, into the shed and straight up Humphrey’s nose. HA-CHOO! Knock, knock! “Just till Tuesday!”',
  '“May I have my kennel back, please?” asks Humphrey. Six big puppies pop their heads out of the window. “NO!” So Humphrey sits in the drizzle, under his umbrella, with his bow tie drooping.',
  'Then Granny Muddlecoat squeezes in too, with her rocking chair and her knitting. Creak, creak. The walls bulge. The roof wobbles. The little star on top spins round and round and round. Groan…',
  'POP! The kennel bursts open like a parcel! Out tumble the pool, the drums, the trampoline, the bubble bath, six puppies, Granny, the rocking chair and Flossamy, all in a soggy heap. SPLOSH!',
  'With her fringe out of the way, Flossamy can see at last. {name} points at the calendar on the shed. “Which Tuesday did you mean?” Nine Tuesdays are crossed out!',
  '“Oh, Humphrey,” says Flossamy. “I kept saying just till Tuesday. But a promise is a promise, and I’m sorry.” Humphrey sniffs. “Hmph. Well. Perhaps we could all build another one. Together.”',
  'So now there are two kennels on Comet Row, side by side. Every Tuesday, the puppies come over for tea with Humphrey and {name}. And Humphrey, very gently, dusts each one.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Comet Row, under the morning comets, {name} visits Humphrey Tidyfoot, a fussy bulldog in a spotty bow tie. He has painted his kennel sky blue, with a little star on top, and now he dusts it. Dust, dust, dust!',
  'Along comes Flossamy Muddlecoat, a big shaggy sheepdog with a fringe right over her eyes. “My puppies are coming! Can I borrow your kennel, just till Tuesday?” “Hmph,” says Humphrey. “Fine.” And off he stomps to the garden shed.',
  'Six fluffy puppies arrive! In the kennel on Comet Row: six puppies and one shaggy mum. On Tuesday, Humphrey knocks politely, holding his feather duster. “Just till next Tuesday!” calls Flossamy. “They’re far too tiny to move.”',
  'In the kennel on Comet Row: a paddling pool, six puppies and one shaggy mum. Knock, knock! “The puppies can’t walk yet,” calls Flossamy. “Just till Tuesday!” Humphrey dusts the doorstep, very crossly, and goes back to his shed.',
  'In the kennel on Comet Row: a drum kit, a paddling pool, six puppies and one shaggy mum. BANG, CRASH, TISH! Humphrey’s teacup rattles right off its saucer in the shed. Knock, knock! “Just till Tuesday!”',
  'In the kennel on Comet Row: a trampoline, a drum kit, a paddling pool, six puppies and one shaggy mum. BOING, BOING! A puppy bounces past the window, waving. Knock, knock! “Just till Tuesday!” calls Flossamy.',
  'And now a bubble bath! A cloud of puppy fluff and bubbles floats out of the window, across the garden, into the shed and straight up Humphrey’s nose. HA-CHOO! Knock, knock! “Just till Tuesday!”',
  '“May I have my kennel back, please?” asks Humphrey, very politely. Six big puppies pop their heads out of the window. “NO!” So Humphrey sits in the drizzle, under his umbrella, with his bow tie drooping and his duster dripping.',
  'Then Granny Muddlecoat squeezes in too, with her rocking chair and her knitting. Creak, creak. The walls bulge. The roof wobbles. The door won’t shut. The little star on top spins round and round and round. Groan…',
  'POP! The kennel bursts open like a birthday parcel! Out tumble the pool, the drums, the trampoline, the bubble bath, six puppies, Granny, the rocking chair and Flossamy, all in a soggy, bubbly heap on the lawn. SPLOSH!',
  'With her fringe out of the way, Flossamy can see at last. {name} points at the calendar on the shed door. “Which Tuesday did you mean?” Flossamy blinks. One, two, three… nine Tuesdays, all crossed out!',
  '“Oh, Humphrey,” says Flossamy. “I kept saying just till Tuesday, because I couldn’t see the days go by. But a promise is a promise, and I’m sorry.” Humphrey sniffs. “Hmph. Well. Perhaps we could all build another one. Together.”',
  'So now there are two kennels on Comet Row, side by side, one sky blue and one sunshine yellow. Every Tuesday, the puppies come over for tea with Humphrey and {name}. And Humphrey, very gently, dusts each one.',
];

export default {
  id: 'humphrey-tidyfoot-lends-his-kennel-till-tuesday',
  title: 'Humphrey Tidyfoot Lends His Kennel (Just Till Tuesday)',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'cumulative',
  touches: ['pile-up', 'grumpy-heart'],
  source: {
    tale: 'The Dog and Her Puppies (the borrowed kennel)',
    origin: "Aesop's Fables (Townsend no. 262)",
  },
  blurb:
    'Humphrey the very tidy bulldog lends his freshly painted kennel to a shaggy sheepdog, just till Tuesday. Then come six puppies, a paddling pool, a drum kit, a trampoline, a bubble bath and Granny. {name} asks the question nobody asked: which Tuesday?',
  lesson:
    'When you borrow something, give it back when you said you would. A promise is a promise.',
  artStyle:
    'Bright, chunky gouache with crayon texture and lots of busy little things to count, like a lively nursery-wall print. Comet Row is a sunny street of neat gardens under a pale blue daytime sky with two small comets drawing chalky trails overhead. Humphrey Tidyfoot is a short, square, fawn-and-white bulldog with a wrinkly frown, a red spotty bow tie and a pink feather duster always in one paw; his kennel is small and sky blue with a white door and a little gold star weathervane on the roof, and his garden shed is green with a calendar pinned on the door. Flossamy Muddlecoat is a big, cheerful, grey-and-white shaggy sheepdog whose fringe completely hides her eyes. The six puppies are small grey-and-white fluffballs, each with one different colored collar (red, orange, yellow, green, blue, purple). Granny Muddlecoat is a very fluffy, very old sheepdog with a lace cap, a rocking chair and knitting. The kennel bulges a little more on every page, with puppy heads, the paddling pool, drum kit, trampoline and bubbles poking out of the window and door, until it bursts open like a parcel. Palette: sky blue, grass green, buttercup yellow, bow-tie red and fluffy grey-white.',
  scenes: [
    'Comet Row: Humphrey dusting his neat sky-blue kennel with the gold star on top; the child waving from the gate; two comets in the sky.',
    'Big shaggy Flossamy, fringe over her eyes, asking politely; Humphrey frowning and pointing to his garden shed.',
    'Six fluffballs in coloured collars tumbling in the kennel; Humphrey knocking on the door with his duster.',
    'A paddling pool squeezed in beside the puppies; Humphrey dusting the doorstep crossly.',
    'A drum kit added; puppies banging; Humphrey in the shed, teacup jumping off its saucer.',
    'A trampoline added; a puppy bouncing past the window, waving; the kennel starting to bulge.',
    'A bubble bath added; a cloud of fluff and bubbles drifting to the shed and up Humphrey’s nose mid-sneeze.',
    'Six bigger puppies shouting NO from the window; Humphrey in the drizzle under a black umbrella, bow tie drooping.',
    'Granny Muddlecoat squeezing in with her rocking chair; the walls bulging, the roof wobbling, the star weathervane spinning.',
    'The kennel bursting open like a parcel: pool, drums, trampoline, bubbles, puppies, Granny and Flossamy in a soggy heap on the lawn.',
    'Flossamy with her fringe clipped up; the child pointing at the shed calendar with nine Tuesdays crossed out; Flossamy’s eyes wide.',
    'Everyone building a big sunshine-yellow kennel next to the sky-blue one, puppies carrying planks, Humphrey handing out nails.',
    'Two kennels side by side; tea on the lawn; Humphrey gently dusting a puppy; the child holding the teapot.',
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
      ask: 'Humphrey has to sleep in the shed. What should {name} help him take: his comfy cushion, or his slippers?',
      options: [
        {
          icon: '🛋️',
          label: 'His comfy cushion',
          line: 'Humphrey takes his comfy cushion to the shed. Hmph.',
        },
        {
          icon: '🥿',
          label: 'His slippers',
          line: 'Humphrey takes his slippers to the shed. Hmph.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Flossamy’s fringe is right over her eyes. What should {name} lend her: a hair clip, or a ribbon?',
      options: [
        {
          icon: '📎',
          label: 'A hair clip',
          line: 'Click! A hair clip for Flossamy’s fringe.',
        },
        {
          icon: '🎀',
          label: 'A ribbon',
          line: 'Swish! A ribbon for Flossamy’s fringe.',
        },
      ],
    },
  ],
} satisfies StarterStory;
