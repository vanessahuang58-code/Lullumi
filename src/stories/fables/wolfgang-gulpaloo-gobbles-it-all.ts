import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Zub! Hi, {name}!',
  'Gulp-a-loo!',
  'Gulp! HORK!',
  'Hork! Hork! Hork!',
  'A prize! A prize!',
  'Too short! Too round!',
  'Tall Minnie, {name}!',
  'Open wide!',
  'Long, long neck!',
  'POP! Aaah.',
  'Prize? Hmph!',
  'Empty jar.',
  'Gulp! HORK! Again!',
  'Hmm.',
  'Th-thank you!',
  'Chew, chew, chew!',
  'Yum! Plink!',
  'Thank you, moon!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} goes to a fair on the moon. There’s so much food here! They have pies and pretzels and jelly trees.',
  'Here’s Wolfgang the wolf. He eats a pie in one big gulp. “Gulp-a-loo! No time to chew!”',
  'Next he gets a zoodlepop. It’s candy on a stick. He gulps it all down, even the stick! HORK!',
  'The stick is stuck in his throat! Wolfgang hops and hops. “Hork! Hork!” But it won’t come out.',
  '“Please get it out!” he says. “I’ll give you a prize!”',
  'A mole tries. A frog tries. A hippo tries too. But the stick is too far down!',
  '{name} sees Minnie. She’s a crane, a bird with a very long neck. She has a jar for thank-you buttons.',
  '“Yes, I’ll help,” says Minnie. “Open wide, Wolfgang. One, two, snoodle-three!”',
  'She puts her head in his mouth. Down goes her long neck, down and down and down.',
  'POP! Out comes the stick! “Aaah,” says Wolfgang. Now he feels much better.',
  '“Where’s my prize?” asks Minnie. “You put your head in a wolf, and I didn’t eat you,” he says. “That’s your prize!”',
  'That’s not nice! He didn’t even say thank you. So Minnie doesn’t get a button for her jar.',
  'Soon Wolfgang gulps down a pretzel. HORK! Now that’s stuck too! He hops back to Minnie.',
  'Minnie looks at her jar. There’s no button from Wolfgang in it. “Hmm,” she says.',
  'Wolfgang’s ears turn red. “Thank you for last time,” he says. “And please help me?” Plink! He gives her a button. POP! Out it comes.',
  '“Don’t gulp!” says {name}. “Chew, chew, chew! Then it won’t get stuck.”',
  'So Wolfgang chews. “It tastes like strawberry! I didn’t know that!” Plink! He gives her another button.',
  'Now he says thank you to everyone. “Thank you, {name}! Thank you, spoon! Thank you, moon!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On the Moon of Zub, where the jelly trees wobble, {name} comes to the fair for a nibble and gobble.',
  'Here’s Wolfgang Gulpaloo, his bib all askew. He gulps a wumble-pie whole. “Gulp-a-loo! No time to chew!”',
  'He snatches a zoodlepop, stripy and long, and gulps it, stick and all. HORK! Oh, that went wrong.',
  'The stick is stuck sideways, deep down in his throat. “Hork! Hork!” Wolfgang honks, like a squeaky old boat.',
  '“A prize!” Wolfgang wheezes. “For whoever is clever! A gold gloop-cup! Free wumble-buns forever!”',
  'A mole tries, a frog tries, a hippo tries too. Too short and too round and too wibbly. Boo-hoo!',
  'Then {name} spots Minnie, a crane, tall and thin, with a jar for thank-you buttons, and hardly one in.',
  'Minnie gulps too. Then she nods. “Open wide! One, two, snoodle-three, I am peeking inside.”',
  'Down goes her neck, down and down, like a straw, till only her stripy knee-socks stick out of his jaw.',
  'POP! Out comes the stick with a sticky green blob. Wolfgang breathes. “Aaah.” Minnie has done the job.',
  '“My prize?” Minnie asks. Wolfgang snorts, “Don’t be silly! Your head came back out of a wolf. That’s the prize, Minnie!”',
  'Off Wolfgang trots, and the jar stays bare. “His promise was a bubble,” sighs Minnie. “All air.”',
  'But soon, in a hurry, he gulps a bumble-pretzel. HORK! Stuck again! Back he comes, hopping and hopsel.',
  'Minnie folds up her wings and she taps on her jar. Not one Wolfgang button. “Hmm.” And there they are.',
  'Wolfgang’s ears go red. “Th-thank you for last time. And please?” Plink! One grey button. POP! Out comes the pretzel with ease.',
  '{name} has an idea. “Chew, chew, chew, and count up to zoo! Then nothing gets stuck in a wolf. Try it, do!”',
  'Wolfgang chews slowly. His eyes open wide. “It tastes of strawberry! Who knew?” Plink! A button drops inside.',
  'Now Wolfgang says thank you to Minnie, to {name}, to a spoon and the moon. And the jar on Zub is full by noon.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On the Moon of Zub, where the jelly trees wobble and the purple grass hums, {name} comes to the Jibberjelly Fair for a nibble and gobble, with crumbs upon crumbs.',
  'Here’s Wolfgang Gulpaloo, lanky and grey, his bib all askew. He gulps a whole wumble-pie, plate and all, in one bite. “Gulp-a-loo! No time to chew!”',
  'He snatches a zoodlepop, stripy and long, as long as a broom. He gulps it, stick and all, in one go. HORK! Oh dear. There isn’t room.',
  'The stick is stuck sideways, deep down in his throat, like a bridge in a tunnel. “Hork! Hork!” Wolfgang honks, like a squeaky old boat in a funnel.',
  '“A prize!” Wolfgang wheezes. “A prize for whoever is clever! A gold gloop-cup! A ride on my rocket-scooter! Free wumble-buns forever and ever!”',
  'A mole tries, a frog tries, a hippo tries too. The mole is too short, the frog is too bouncy, the hippo is too round to reach through. Boo-hoo!',
  'Then {name} spots someone by the jelly pool, tall as a ladder and thin as a pin: Minnie Stiltington the crane, with a jar for thank-you buttons, and hardly one in.',
  'Minnie gulps. A wolf’s mouth is a very big place. But she nods and she counts, “One, two, snoodle-three! Open wide, please. I’m coming inside, with my brave face.”',
  'Down goes her neck, down and down, like a straw in a shake, till only her stripy knee-socks stick out of his jaw. Wolfgang does not dare to blink, for goodness’ sake.',
  'POP! Out comes the stick, with a sticky green blob on the end. Wolfgang breathes. “Aaah.” Minnie shakes out her feathers. She did it. What a friend!',
  '“My prize, please?” Minnie asks. Wolfgang snorts, “Don’t be silly! You put your head in a wolf and you got it back out. That IS the prize, Minnie!”',
  'Off Wolfgang trots without one thank-you, and Minnie’s jar stays bare. {name} sits close by. “His promise was a bubble,” sighs Minnie. “Big and shiny, and all air.”',
  'But soon, in a hurry, Wolfgang gulps a bumble-pretzel, twisty and tall. HORK! Stuck again! Back he comes, hopping and hopsel, past the jelly stall.',
  'Minnie folds up her wings. She taps on her jar. Tap, tap. Not one Wolfgang button. “Hmm,” says Minnie. That’s all. Wolfgang looks at the jar. And there they are.',
  'Wolfgang’s ears go as red as a jam. “Th-thank you,” he croaks, “for last time. And please?” Plink! One big grey button. POP! Out comes the pretzel with ease.',
  '{name} has an idea. “Wolfgang, things get stuck because you gulp. Try this: chew, chew, chew, and count up to zoo! Then nothing gets stuck in a wolf. Try it, do!”',
  'Wolfgang chews slowly. Chew, chew, chew. His eyes open wide. “It tastes of strawberry! I never tasted ANYTHING before! Who knew?” Plink! A button drops inside.',
  'Now Wolfgang says thank you to Minnie, to {name}, to the jelly trees, to a spoon and the moon. And the jar on the Moon of Zub is full by noon.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On the Moon of Zub, where the jelly trees wobble and the purple grass hums a tune, {name} comes to the Jibberjelly Fair for a nibble and gobble, with crumbs on every spoon.',
  'Here’s Wolfgang Gulpaloo, lanky and grey, his bib all askew, his tail in a knot. He gulps a whole wumble-pie in one bite. “Gulp-a-loo! No time to chew! I eat the lot!”',
  'He snatches a zoodlepop, stripy and long, as long as a broom, with a stick down the middle. He gulps it, stick and all, in one go. HORK! Oh dear. That was not a good riddle.',
  'The stick is stuck sideways, deep down in his throat, like a bridge across a tunnel. “Hork! Hork!” Wolfgang honks and he hops, like a squeaky old boat stuck in a funnel.',
  '“A prize!” Wolfgang wheezes. “A prize for whoever is clever! A gold gloop-cup! A ride on my rocket-scooter! A mountain of wumble-buns, free forever and ever!”',
  'A mole tries, a frog tries, a hippo tries too. The mole is too short, the frog is too boingy, and the hippo is much too round to reach through. Boo-hoo!',
  'Then {name} spots someone by the jelly pool, tall as a ladder and thin as a pin: Minnie Stiltington the crane, in stripy knee-socks, with a jar for thank-you buttons, and hardly one in.',
  'Minnie gulps. A wolf’s mouth is a very big, very toothy place. But she nods and she counts, “One, two, snoodle-three! Open wide, please, Wolfgang. I am coming inside, with my bravest face.”',
  'Down goes her neck, down and down, like a straw in a milkshake, until only her stripy knee-socks stick out of his jaw. Wolfgang does not dare to blink, not once, for goodness’ sake.',
  'POP! Out comes the stick, with a sticky green blob on the end. Wolfgang breathes a huge breath. “Aaah.” Minnie shakes out her feathers. She did it! What a brave friend!',
  '“My prize, please?” Minnie asks, holding out her jar. Wolfgang snorts, “Don’t be silly! You put your head in a wolf’s mouth and you got it back out. That IS the prize, Minnie!”',
  'Off Wolfgang trots without one single thank-you, and Minnie’s jar stays bare. {name} sits down too, on a jelly-bean bench. “His promise was a bubble,” sighs Minnie. “Big and shiny, and all air.”',
  'But soon, in a hurry, Wolfgang gulps a bumble-pretzel, twisty and tall, in one go. HORK! Stuck again! Back he comes, hopping and hopsel, past the jelly stall, honking like a stuck trombone.',
  'Minnie folds up her wings. She taps on her jar. Tap, tap. Not one Wolfgang button in there. “Hmm,” says Minnie. That’s all. Wolfgang looks at the jar, and Minnie, and {name}. And there they are.',
  'Wolfgang’s ears go as red as raspberry jam. “Th-thank you,” he croaks, “for last time. And please?” Plink! One big grey button drops into the jar. POP! Out comes the pretzel with ease.',
  '{name} has an idea. “Wolfgang, things get stuck because you gulp them whole. Try this: chew, chew, chew, and count up to zoo! Then nothing gets stuck in a wolf ever again. Try it, do!”',
  'Wolfgang chews slowly. Chew, chew, chew. His eyes open wide. “It tastes of strawberry! And fizz! I never tasted ANYTHING before! Who knew? Thank you!” Plink! Another button drops inside.',
  'Now Wolfgang says thank you to Minnie, to {name}, to the jelly trees, to a spoon and the moon, and even to a lamppost. And the Thank-You Jar on the Moon of Zub is full by noon.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On the Moon of Zub, where the jelly trees wobble and the purple grass hums a tune, {name} comes to the Jibberjelly Fair for a nibble and gobble, with candyfloss clouds and a crumb on every spoon.',
  'Here’s Wolfgang Gulpaloo, lanky and grey, his bib all askew and his tail in a knot. He gulps a whole wumble-pie in one bite, plate and all. “Gulp-a-loo! No time to chew! I eat the lot! I eat the LOT!”',
  'He snatches a zoodlepop, stripy and long, as long as a broom, with a stick down the middle. He gulps it, stick and all, in one enormous go. HORK! Oh dear. That was not a good idea, not even a little.',
  'The stick is stuck sideways, deep down in his throat, like a bridge across a tunnel. “Hork! Hork!” Wolfgang honks and he hops and he flaps, like a squeaky old boat stuck sideways in a funnel.',
  '“A prize!” Wolfgang wheezes, waving his paws. “A prize for whoever is clever! A gold gloop-cup! A ride on my rocket-scooter! A mountain of wumble-buns, free forever and ever and ever!”',
  'A mole tries, a frog tries, a hippo tries too. The mole is too short, the frog is too boingy, and the hippo, though kind, is much too round to reach through. Boo-hoo! What on Zub can they do?',
  'Then {name} spots someone by the jelly pool, tall as a ladder and thin as a pin: Minnie Stiltington the crane, in stripy knee-socks, with a jar for collecting thank-you buttons, and hardly one button in.',
  'Minnie gulps. A wolf’s mouth is a very big, very toothy, very echoey place. But she nods and she counts, as she always does, “One, two, snoodle-three! Open wide, please, Wolfgang. I am coming inside, with my bravest face.”',
  'Down goes her neck, down and down and down, like a straw in a milkshake, until only her stripy knee-socks stick out of his jaw. Wolfgang does not dare to blink, not once, not even a flicker, for goodness’ sake.',
  'POP! Out comes the stick, with a sticky green blob still stuck on the end. Wolfgang breathes a huge, wobbly breath. “Aaaah.” Minnie shakes out her feathers, every one. She did it! What a brave and wonderful friend!',
  '“My prize, please?” Minnie asks politely, holding out her jar. Wolfgang snorts, “Don’t be silly! You put your head inside a wolf’s mouth and you got it back out again. That IS the prize, Minnie! Goodbye!”',
  'Off Wolfgang trots without one single thank-you, and Minnie’s jar stays bare. {name} sits down too, on a jelly-bean bench. “His promise was a bubble,” sighs Minnie. “Big and shiny and wobbly, and nothing inside but air.”',
  'But soon, in a terrible hurry, Wolfgang gulps a bumble-pretzel, twisty and tall, all in one go. HORK! Stuck again! Back he comes, hopping and hopsel, past the jelly stall, honking like a stuck trombone in a show.',
  'Minnie folds up her wings. She taps on her jar. Tap, tap. Not one single Wolfgang button in there. “Hmm,” says Minnie. That’s all she says. Wolfgang looks at the jar, at Minnie, and at {name}. And there they are.',
  'Wolfgang’s ears go as red as raspberry jam. “Th-thank you,” he croaks, very small, “for last time. And please?” Plink! One big grey button drops into the jar. Down goes the neck, and POP! Out comes the pretzel with ease.',
  '{name} has an idea. “Wolfgang, things only get stuck because you gulp everything whole. So try this: chew, chew, chew, and count all the way up to zoo! Then nothing gets stuck in a wolf ever again. Go on, try it, do!”',
  'Wolfgang chews slowly. Chew, chew, chew, snoodle-two. His eyes open wide. “It tastes of strawberry! And fizz! And a bit of lemon! I never tasted ANYTHING before! Who knew? Thank you!” Plink! Another button drops inside.',
  'Now Wolfgang says thank you to Minnie, to {name}, to the jelly trees, to the hippo, to a spoon and the moon, and even, by mistake, to a lamppost. And the Thank-You Jar on the Moon of Zub is completely full by noon.',
];

export default {
  id: 'wolfgang-gulpaloo-gobbles-it-all',
  title: 'Wolfgang Gulpaloo Gobbles It All (HORK!)',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'nonsense-bounce',
  touches: ['grumpy-heart', 'silly-food', 'shout-along'],
  source: { tale: 'The Wolf and the Crane', origin: 'Aesop’s Fables (Townsend no. 4)' },
  blurb:
    'Wolfgang Gulpaloo never chews and never says thank you, until a zoodlepop stick gets stuck sideways and only a tall crane in stripy knee-socks can reach it. Shout HORK with {name}!',
  lesson:
    'A big promise from someone who only thinks of himself can be all air, so help because it’s kind, and always say thank you when someone helps you.',
  artStyle:
    'Loopy, bouncy picture-book art in bright gouache with scratchy coloured-pencil outlines and wobbly, rubbery shapes: the Moon of Zub, a fairground on purple humming grass under a black starry sky with a big ringed planet, jelly trees that wobble (drawn with little wobble lines), candyfloss clouds, striped stalls and a jelly pool. Palette of grape purple, raspberry pink, lime green and buttery yellow. Wolfgang Gulpaloo is a lanky grey wolf with an extra-long snout, a red-and-white checked bib always tied crooked, a knot in the end of his bushy tail, crumbs on his chin, and ears that turn bright red when he is embarrassed. Minnie Stiltington is a very tall, thin white crane with knobbly knees in red-and-yellow stripy knee-socks, a long elegant neck, a small black cap of feathers, and a big glass Thank-You Jar for buttons, almost empty until the end. The zoodlepop is a broom-long stripy lolly on a stick; the bumble-pretzel is a twisty yellow-and-black pretzel. Funny, warm, never scary: the wolf’s mouth is cartoony with soft, rounded teeth.',
  scenes: [
    'The child arriving at the Jibberjelly Fair on the Moon of Zub: jelly trees, striped stalls, purple grass, a ringed planet in the sky.',
    'Wolfgang the lanky grey wolf, bib crooked, gulping a whole wumble-pie, plate and all, crumbs flying.',
    'Wolfgang gulping a broom-long stripy zoodlepop, stick and all; a big HORK! in the air.',
    'Wolfgang hopping and honking, the stick showing as a sideways bump in his throat; stallholders staring.',
    'Wolfgang waving his paws and shouting about prizes: a thought bubble of a gold cup, a rocket-scooter and a mountain of buns.',
    'A tiny mole, a bouncing frog and a round hippo all trying to reach into the wolf’s mouth and failing.',
    'The child pointing at Minnie the tall crane in stripy knee-socks by the jelly pool, holding an almost-empty button jar.',
    'Minnie gulping nervously, counting on her wing feathers, as Wolfgang opens his mouth wide.',
    'Only Minnie’s stripy knee-socks sticking out of Wolfgang’s mouth; Wolfgang frozen, eyes crossed, not blinking.',
    'POP! The stick flying out with a green blob on the end; Wolfgang sighing with relief.',
    'Minnie holding out her jar; Wolfgang snorting and waving her away.',
    'Wolfgang trotting off; Minnie and the child sitting on a jelly-bean bench beside the empty jar, a bubble floating past.',
    'Wolfgang gulping a twisty bumble-pretzel and honking again, hopping back past the jelly stall.',
    'Minnie with her wings folded, tapping her empty jar; Wolfgang looking sheepish; the child watching.',
    'Wolfgang with bright red ears saying thank you; a grey button dropping into the jar; the pretzel popping out.',
    'The child showing Wolfgang how to chew slowly, counting on fingers.',
    'Wolfgang chewing with his eyes wide in delight, stars of flavour around his head; a button dropping into the jar.',
    'Wolfgang saying thank you to everything, even a lamppost; Minnie’s jar full to the top; the stick now Minnie’s back-scratcher.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 7,
      ask: 'How should {name} ask Minnie the crane for help: with a big “please”, or with a wobbly jelly dance?',
      options: [
        {
          icon: '🙏',
          label: 'A big please',
          line: '“Please, Minnie?” asks {name}.',
        },
        {
          icon: '💃',
          label: 'A jelly dance',
          line: '{name} does a wobbly jelly dance. Minnie laughs.',
        },
      ],
    },
    {
      afterPage: 14,
      ask: 'What should {name} whisper to Wolfgang: “Say thank you,” or “Look at her jar”?',
      options: [
        {
          icon: '💬',
          label: 'Say thank you',
          line: '“Say thank you,” whispers {name}.',
        },
        {
          icon: '🫙',
          label: 'Look at her jar',
          line: '“Look at her jar,” whispers {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
