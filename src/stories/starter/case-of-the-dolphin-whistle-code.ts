import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Wheee-oo-ip! Again!',
  'Captain Juno! {name}!',
  'A secret code?',
  'Up, swoop, down, up.',
  'Pfoosh! A dolphin!',
  'Breathes air! Not a fish!',
  'A baby. All alone.',
  'Its name! Mum?',
  'Whistle your name!',
  'Putt-putt! Too loud!',
  'Ding-ding! Engines off!',
  'Shh. Listen under water!',
  'Wheee-oo-ip! Mum!',
  'Click, click! Rocks ahead!',
  'Together! Case closed!',
  'Aunties! Cousins! Whistle, whistle!',
  'Slow boats! Quiet, please!',
  'SPLASH! A crab? Thank you!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'There’s a funny whistle by the sea. Wheee-oo-ip! Then again. Wheee-oo-ip! Who is whistling?',
  '{name} is a detective. Captain Juno is a pelican. That’s a bird with a very big beak. She keeps lots of things in it! They will find out.',
  '“I think it’s a secret code,” says Juno. “Somebody is sending a message!” They look for clues.',
  'Here’s the first clue. The sound is the same every time. It goes up, then down, then up.',
  'Here’s another clue. Pfoosh! Something comes up out of the water. It has a fin. It’s a dolphin! Dolphins can whistle!',
  'Is a dolphin a fish? No! A fish can stay under the water. A dolphin comes up to breathe. It has warm blood, and its babies drink milk. It’s more like you than a fish!',
  'Here’s one more clue. It’s only a baby. And it’s all alone.',
  '“Each dolphin has its own whistle,” says {name}. “It’s just like a name. This baby is calling its mum! It’s saying, ‘Here I am!’”',
  '“What would my whistle be?” asks {name}. Try it! Make up a whistle that’s just for you. Do it the same way every time. Now it’s your name!',
  'The mum is out in the sea. She’s looking for her baby. But the boats are so loud that she can’t hear the whistle!',
  'Juno has a bell in her beak! Ding-ding! “Please turn off your boats!” All the boats stop. Now it’s quiet.',
  'Juno has one more thing in her beak. It’s a microphone that can go under the water! {name} listens. Crackle, crackle! That’s tiny shrimp. And then… Wheee-oo-ip!',
  'Wheee-oo-ip! Now the mum can hear it! She whistles back and swims to her baby as fast as she can.',
  'There are big rocks in the way! Mum makes clicks. Click, click, click! The sound hits the rocks and comes back to her. So she knows where they are, and she swims around them.',
  'The mum and the baby touch noses. They’re together again! The detectives did it!',
  'More dolphins come! Dolphins live in a group called a pod. They play together, and they help each other. All of them whistle hello to the baby!',
  '{name} makes a big sign for the boats. It says GO SLOW. DOLPHINS ARE LISTENING. Now the boats go slow and quiet, so no baby gets lost again.',
  'The dolphins jump up high to say thank you. SPLASH! Juno’s beak fills with water. And out comes a very surprised crab!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Strange whistles are coming from Kittiwake Bay. Wheee-oo-ip! Wheee-oo-ip! The same sound, over and over.',
  'Captain Juno the pelican keeps everything in her beak pouch, just in case. She winks at Detective {name}. “Let’s crack this code.”',
  '“I know,” says Juno. “It’s a secret message from a secret submarine!” Detectives write down every guess.',
  'Clue number one: the whistle is always the same shape. Up, swoop, down, up. Like a wave with a hiccup.',
  'Clue number two: Pfoosh! Something pops up in the rocky cove. A fin, and a puff of air from a blowhole. A dolphin!',
  '“So it’s a fish?” says Juno, licking her beak. No! Fish breathe under water. Dolphins breathe air through a hole on top of their heads. They’re warm, and they feed their babies milk. They’re mammals, like us.',
  'Clue number three: it’s a small dolphin, a baby, all alone. And every time it comes up, it whistles that same whistle.',
  '{name} remembers a fact. “Each dolphin has its very own whistle, like a name. The baby is calling: Mum, I’m here!”',
  '“I want a whistle name too!” says {name}. High, low, high! Juno tries one, but it sounds like a kettle. Make up your own. Do it the same way every time, and that’s your name!',
  'Out in the bay, a big dolphin swims back and forth, looking. But the boats go putt-putt-RUMBLE. Too loud to hear!',
  'Juno digs in her pouch and pulls out a big brass bell. Ding-ding! “Engines off, please!” The bay goes still and quiet.',
  'Out of the pouch comes one more thing: a microphone on a long wire. It works under water! {name} puts on the headphones. Crackle, pop! Those are tiny shrimp, snapping their claws. And then, very clear: Wheee-oo-ip!',
  'Wheee-oo-ip! Mum hears! She whistles the baby’s whistle right back and zooms toward the cove.',
  'But there are rocks in the way, and the water is cloudy. Click-click-click! Mum sends out clicks, and listens as they bounce back. That’s how dolphins find their way when they can’t see.',
  'Mum and baby swim nose to nose, around and around. “Case closed,” says {name}. Juno sniffles into a hanky from her pouch.',
  'Then more fins pop up. One, two, five, eight! It’s the rest of the pod. That’s a group of dolphins who live, hunt and play together. Everyone whistles at once. Hello! Hello! Hello!',
  'But what about next time? {name} paints a big sign for the harbor: SLOW AND QUIET, PLEASE. DOLPHINS ARE LISTENING. The fishing crews nod. From now on, they’ll go slowly past the cove.',
  'Then both dolphins leap. SPLASH! A dolphin thank-you! Juno’s pouch fills with water, and out swims one very surprised crab.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Strange whistles are coming from Kittiwake Bay. Wheee-oo-ip! Wheee-oo-ip! The same sound, over and over, all morning long. The seagulls are puzzled. So is everyone else.',
  'Captain Juno the pelican runs the little blue ferry boat, and she keeps everything in her beak pouch, just in case. She winks at Detective {name}. “Hop aboard. Let’s crack this code.”',
  '“I know what it is,” says Juno, very seriously. “It’s a secret message from a secret submarine!” Detectives always write down every guess, even a splashy one.',
  'Clue number one: the whistle is always exactly the same shape. Up, swoop, down, up. It looks like a wave with a hiccup. That isn’t a random noise. That’s a pattern.',
  'Clue number two: Pfoosh! Something pops up in the rocky cove. A curved fin, and a puff of air from a blowhole. Dolphins breathe air, so they come up for a breath. A dolphin!',
  '“A fish!” says Juno, licking her beak. No, Captain! Fish breathe under the water with gills. Dolphins have to come up for air. They have warm blood, and they feed their babies milk. That makes them mammals, like dogs and people. Juno stops licking her beak.',
  'Clue number three: it’s a small dolphin, a baby, all alone among the rocks. And every time it comes up for air, it whistles that same whistle. Up, swoop, down, up.',
  '{name} remembers a fact. “Every dolphin has its very own whistle, like a name. Dolphin mums and babies whistle to find each other. The baby is calling: Mum, I’m over here!”',
  '“I want a whistle name, too,” says {name}, and makes one up: high, low, high! Juno’s sounds more like a kettle. Now you try. Remember it, because it has to be the same every time. And friends can copy it, to call you over.',
  'Out in the bay, a big dolphin swims back and forth, back and forth, looking. But the fishing boats go putt-putt-RUMBLE. It’s far too loud for anyone to hear a baby whistle!',
  'Juno digs deep in her pouch: a spoon, a map, a big brass bell! Ding-ding! “Engines off, please!” One by one, the boats go quiet. Sound travels far through quiet water.',
  '“One more thing,” says Juno, and pulls out a microphone on a very long wire. It’s a hydrophone, and it listens under water. Down it goes. {name} puts on the headphones. Crackle, crackle, pop! Those are tiny shrimp, snapping their claws. And behind the crackling, as clear as a bell: Wheee-oo-ip!',
  'Wheee-oo-ip! Mum hears! She lifts her head, then whistles the baby’s own whistle right back: I hear you! And she zooms toward the cove like an arrow.',
  'But the cove is full of rocks, and the water has gone cloudy. Click-click-click-click! Mum sends out quick little clicks. They hit the rocks and bounce back as echoes, and the echoes tell her where to turn. Left! Right! Between the last two rocks…',
  'Mum and baby swim nose to nose, around and around in happy circles. “Case closed,” says {name}, writing CODE CRACKED in big letters. Juno sniffles into a hanky from her pouch.',
  'Then more fins pop up outside the cove. Two, five, eight of them! It’s the pod, the group of dolphins who live, hunt and play together. Everyone whistles at once, and it sounds like a party. The little one swims right in the middle, where it’s safest.',
  'But one question is left. What about next time? So {name} paints a big sign for the harbor: SLOW AND QUIET, PLEASE. DOLPHINS ARE LISTENING. The fishing crews read it and nod. Slow boats make less noise. “We didn’t know,” says one of them. “Now we do.”',
  'Then both dolphins leap high out of the water. SPLASH! A big dolphin thank-you, all over {name} and Juno. Juno’s pouch fills right up, and out swims one very surprised crab.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Strange whistles are coming from Kittiwake Bay. Wheee-oo-ip! Wheee-oo-ip! The same sound, over and over, all morning long. The seagulls are puzzled. The lighthouse keeper is puzzled. So is everyone else.',
  'Captain Juno the pelican runs the little blue ferry boat, and she keeps absolutely everything in her beak pouch, just in case. She winks at Detective {name}. “Hop aboard,” says Juno. “Let’s crack this code.”',
  '“I know exactly what it is,” says Juno, very seriously. “It’s a secret message from a secret submarine!” Detectives always write down every guess, even a splashy one like that.',
  'Clue number one: the whistle is always exactly the same shape. Up, swoop, down, up. It looks like a wave with a hiccup in it. That isn’t a random noise. That’s a pattern, and patterns mean something.',
  'Clue number two: Pfoosh! Something pops up in the rocky cove. A curved gray fin, and a puff of air from a blowhole on top of a head. Dolphins breathe air, so they come up for breaths. A dolphin!',
  '“A fish!” says Juno, licking her beak. No, Captain! Fish breathe under the water with gills. Dolphins have to come up for air. They have warm blood, and they feed their babies milk. That makes them mammals, like dogs and people. And look at the tail: a fish’s tail swings side to side, but a dolphin’s goes up and down. Juno stops licking her beak.',
  'Clue number three: it’s a small dolphin, a baby, all alone among the rocks where the water is shallow. And every single time it comes up for air, it whistles that same whistle. Up, swoop, down, up.',
  '{name} remembers a fact. “Every dolphin has its very own whistle, like a name. Dolphin mums and babies whistle their names to find each other. The baby is calling: Mum, I’m over here!”',
  '“I want a whistle name, too,” says {name}, and makes one up: high, low, high! Juno’s sounds more like a kettle. Now you try. Remember it, because it has to be the same every time. A dolphin makes up its own whistle when it’s still a baby, and keeps it for years and years. And friends can copy it, to call you over.',
  'Out in the bay, a big dolphin swims back and forth, back and forth, looking. But the fishing boats go putt-putt-RUMBLE, and the motorboats go VROOM. It’s far too loud to hear one small whistle!',
  'Juno digs deep in her pouch: a spoon, a map, one flip-flop, and a big brass bell! Ding-ding! “Engines off, please!” One by one, the boats go quiet. Sound travels faster and farther in water than in air.',
  '“One more thing,” says Juno, and pulls out a microphone on a very long wire. It’s a hydrophone, and it listens under water. Down it goes. {name} puts on the headphones. Crackle, crackle, pop! Those are tiny shrimp, snapping their claws. The sea isn’t silent at all. And behind the crackling, as clear as a bell: Wheee-oo-ip!',
  'Wheee-oo-ip! Mum hears! She lifts her head, then whistles the baby’s own whistle right back, as if to say: I hear you, I’m coming! And she zooms toward the cove like a silver arrow.',
  'But the cove is full of rocks, and the water has gone cloudy. Click-click-click-click! Mum sends out quick little clicks. They hit the rocks and bounce back as echoes, and the echoes tell her where to turn. Bats do the same thing in the dark. Left! Right! Between the last two rocks…',
  'Mum and baby swim nose to nose, around and around in happy circles. “Case closed,” says {name}, and writes CODE CRACKED in big letters across the page. Juno sniffles into a spotted hanky from her pouch.',
  'Then more fins pop up outside the cove. Two, five, eight of them! It’s the pod, the group of dolphins who live, hunt and play together. Everyone whistles at once, and it sounds like a party. A baby stays close to its mum for years while it learns to find food. The little one swims right in the middle, where it’s safest.',
  'But one question is left. What about next time? So {name} paints a big sign for the harbor: SLOW AND QUIET, PLEASE. DOLPHINS ARE LISTENING. The fishing crews read it and nod. Slow boats make less noise, and they’re much safer for anybody with fins. “We didn’t know,” says one of them. “Now we do.”',
  'Then both dolphins leap high out of the water, together. SPLASH! It’s a big dolphin thank-you, all over {name} and Captain Juno. Juno’s pouch fills right up with seawater, and out swims one very surprised crab.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Strange whistles are coming from Kittiwake Bay. Wheee-oo-ip! Wheee-oo-ip! The same sound, over and over, all morning long. The seagulls are puzzled. The lighthouse keeper is puzzled. Even the crabs have stopped to listen.',
  'Captain Juno the pelican runs the little blue ferry boat across the bay, and she keeps absolutely everything in her beak pouch, just in case. She winks at Detective {name}. “Hop aboard,” says Juno. “Let’s crack this code before lunch.”',
  '“I know exactly what it is,” says Juno, very seriously, narrowing her eyes. “It’s a secret message from a secret submarine!” Detectives always write down every guess, even a splashy one like that.',
  'Clue number one: the whistle is always exactly the same shape. Up, swoop, down, up. It looks like a wave with a hiccup in it. That isn’t a random noise. That’s a pattern, and patterns always mean something.',
  'Clue number two: Pfoosh! Something pops up in the rocky cove. A curved gray fin, and a puff of misty air from a blowhole on the top of a head. Dolphins breathe air, just like us, so they come up for breaths. A dolphin!',
  '“A fish!” says Juno, licking her beak. No, Captain! Fish breathe under the water with gills. Dolphins have to come up for air. They have warm blood, and they feed their babies milk. That makes them mammals, like dogs and people. And look at the tail: a fish’s tail swings side to side, but a dolphin’s goes up and down. Juno stops licking her beak. “I knew that,” she says. She did not.',
  'Clue number three: it’s a small dolphin, only a baby, all alone among the rocks where the water is shallow and green. And every single time it comes up for air, it whistles that same whistle. Up, swoop, down, up.',
  '{name} remembers a fact from the library. “Every dolphin has its very own whistle, like a name. Dolphin mums and babies whistle their names to find each other. The baby isn’t sending a code. It’s calling: Mum, I’m over here!”',
  '“I want a whistle name, too,” says {name}, and makes one up: high, low, high! Juno’s sounds more like a kettle. Now you try. Remember it, because it has to be the same every time. A dolphin makes up its own whistle when it’s still a baby, and keeps it for years and years. And friends can copy it, to call you over, the way your friends shout your name across the playground.',
  'Out in the bay, a big dolphin swims back and forth, back and forth, looking and looking. But the fishing boats go putt-putt-RUMBLE, and the motorboats go VROOM, VROOM. It’s far too loud to hear one small whistle!',
  'Juno digs deep into her pouch: a spoon, a map, one flip-flop, a birthday candle and, at last, a big brass bell! Ding-ding-DING! “Engines off, please!” One by one, the boats go quiet. Sound travels faster and farther in water than in air.',
  '“One more thing,” says Juno, and pulls out a microphone on a very long wire. It’s a hydrophone, and it listens under water. Down it goes. {name} puts on the headphones. Crackle, crackle, pop! Those are tiny shrimp, snapping their claws. The sea isn’t silent at all. And behind the crackling, as clear as a bell: Wheee-oo-ip! Now the bay is quiet enough for everyone to hear it.',
  'Wheee-oo-ip! Mum hears! She lifts her head out of the water, then whistles the baby’s own whistle right back, as if to say: I hear you, stay there, I’m coming! And she zooms toward the cove like a silver arrow.',
  'But the cove is full of rocks, and the water has gone cloudy. Click-click-click-click! Mum sends out quick little clicks. They hit the rocks and bounce back as echoes, and the echoes tell her where to turn. Bats do the same thing in the dark. Left! Right! Between the last two rocks, with just enough room for one dolphin and no room at all for a submarine…',
  'Mum and baby swim nose to nose, around and around in happy, splashy circles. “Case closed,” says {name}, and writes CODE CRACKED in big letters across the page. Juno sniffles and dabs her eyes with a spotted hanky from her pouch.',
  'Then more fins pop up outside the cove. Two, five, eight of them! It’s the pod, the group of dolphins who live, hunt and play together. Everyone whistles at once, and it sounds like a party. A baby stays close to its mum for years while it learns to find food. The little one swims right in the middle, where it’s safest, and tells them all about its day.',
  'But one question is left. What about next time? So {name} paints a big sign for the harbor: SLOW AND QUIET, PLEASE. DOLPHINS ARE LISTENING. The fishing crews read it and nod. Slow boats make less noise, and they’re much safer for anybody with fins. “We didn’t know,” says one of them. “Now we do.” That’s the best thing a detective can hear.',
  'Then both dolphins leap high out of the water, together, curving like rainbows. SPLASH! It’s a big dolphin thank-you, all over {name} and Captain Juno. Juno’s pouch fills right up with seawater, and out swims one very surprised crab.',
];

export default {
  id: 'case-of-the-dolphin-whistle-code',
  title: 'The Case of the Dolphin Whistle Code',
  mood: 'daytime',
  genre: 'mysteries',
  voice: 'case-file',
  touches: ['animal-detectives', 'ask-why'],
  blurb:
    'The same strange whistle keeps coming from the bay. Is it a secret code? Detective {name} and Captain Juno the pelican crack it, and help a baby dolphin find its mum.',
  lesson: 'Sometimes the kindest thing you can do is make it quiet enough to listen.',
  artStyle:
    'Breezy seaside picture-book art in cut paper and collage with watercolor washes: a curved harbor town with stacked pastel houses and a red-and-white lighthouse, a little blue ferry boat, bobbing fishing boats, a rocky cove of green shallow water, gulls and a crab or two on the rocks. Whistle patterns appear as bold swooping lines drawn on the page (up, swoop, down, up) like a code being solved. Captain Juno is a big, kind, slightly dramatic white pelican in a navy captain’s cap and a striped scarf, with a bulging beak pouch that holds odd things (a spoon, a map, one flip-flop, a brass bell, a spotted hanky). The dolphins are sleek, friendly gray, the baby small and round-headed. Sunny, splashy, warm and funny, nothing scary in the water.',
  scenes: [
    'A sunny harbor with swooping whistle lines drawn over the water.',
    'Captain Juno the pelican winking from the ferry boat, her pouch bulging.',
    'Juno imagining a silly little yellow submarine sending a message.',
    'The whistle shape drawn big: up, swoop, down, up.',
    'A fin and a puff of air rising from a rocky cove.',
    'The dolphin’s smooth body labeled like a detective’s drawing: blowhole, flippers, tail; a fish beside it for comparison.',
    'A baby dolphin alone in the shallow green cove, whistle lines rising.',
    'The child explaining, eyes bright, Juno listening with her beak open.',
    '{name} and Juno each whistling, with two different whistle shapes drawn in the air.',
    'A big dolphin searching out in the bay among noisy fishing boats.',
    'Juno pulling a spoon, a flip-flop and a brass bell out of her pouch.',
    'Juno lowering a microphone on a long wire into the water, {name} listening with headphones, tiny shrimp below.',
    'Mother dolphin lifting her head and racing toward the cove.',
    'Mother dolphin sending out clicks that bounce back from tall rocks as she weaves between them.',
    'Mother and baby nose to nose; Juno sniffling into a spotted hanky.',
    'A group of dolphins arriving at the mouth of the cove, tails and fins everywhere, the baby in the middle.',
    '{name} painting a sign for the harbor: SLOW AND QUIET, DOLPHINS LISTENING; fishermen nodding.',
    'Both dolphins leaping; a huge splash, a surprised crab sliding out of Juno’s pouch.',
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
      ask: 'How should Detective {name} remember the whistle: draw it in the sand, or hum it?',
      options: [
        {
          icon: '🏖️',
          label: 'Draw it in sand',
          line: '{name} draws the whistle in the wet sand with a stick.',
        },
        {
          icon: '🎶',
          label: 'Hum it',
          line: '{name} hums the whistle, up and down, to remember it.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should {name} help the bay go quiet: wave a big flag, or hold up a sign?',
      options: [
        {
          icon: '🚩',
          label: 'Wave a big flag',
          line: '{name} waves a big red flag. A few boats stop, but the rest don’t see it!',
        },
        {
          icon: '🪧',
          label: 'Hold up a sign',
          line: '{name} holds up a sign: QUIET, PLEASE! But the far boats can’t read it.',
        },
      ],
    },
  ],
} satisfies StarterStory;
