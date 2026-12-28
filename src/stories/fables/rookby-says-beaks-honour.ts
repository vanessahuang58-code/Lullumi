import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Lighthouse game!” says {name}.',
  '“A crow! Stuck!”',
  '“Beak’s honour!”',
  '“Rookby! My ladder!”',
  '“Oops. Chips.”',
  'Beep! Night bus.',
  '“Hmm. No, Rookby.”',
  '“Let’s help,” says {name}.',
  'Untangle, untangle. Free!',
  '“Keep the old one!”',
  'Sniff… chips?',
  'No! Ladder. Lamp, lamp, lamp!',
  'Glow, glow.',
  '“Well, well.”',
  '“Goodnight, {name}?”',
  'Knit, knit… a band!',
  '“Goodnight, {name}!”',
  'Shh. Sleep.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is playing with Imogen, the babysitter. They look out of the window for ships with a paper telescope. Imogen is knitting something. What is it?',
  '{name} looks through the paper telescope. “Look! It’s a crow!” He’s all tangled up in the lights outside, and he can’t get out.',
  '“Please get me out! I’m Rookby. I’ll sing to you every single night! Beak’s honour!” That’s what he says when he makes a promise.',
  'Down on the street is Mrs Glimmerwick. She’s a glow-worm who lights the lamps. “Rookby! You promised to carry my ladder tonight!”',
  '“Oops,” says Rookby. “She helped me today, so I promised to help her. But then I smelled some chips, and I forgot.”',
  'Beep! A bus stops. “Help me, Mr Thornaby!” Rookby calls to the driver. He’s a hedgehog. “I’ll clean your bus all year! Beak’s honour!”',
  '“You didn’t keep your promise to Mrs Glimmerwick,” says Mr Thornaby. “So how do I know you’ll keep this one?” And the bus drives away.',
  'Now Rookby is sad. Nobody believes him! “Can we help him?” asks {name}. “Yes,” says Imogen. “But we have to be gentle.”',
  'Imogen knits, so she’s very good with knots. She undoes them, one by one. Rookby is free! “Thank you! I promise I’ll…”',
  '“Wait!” says {name}. “Don’t make a new promise. Go and keep the old one first.” Rookby thinks. Then he nods.',
  'So he flies down to help. Sniff, sniff… What’s that? Chips! They smell so good. Will he forget again?',
  'No! This time he remembers. He picks up the ladder, and he carries it. All the lamps on the street light up, one by one.',
  'Mrs Glimmerwick is so happy that she glows! And here comes the bus again. Mr Thornaby wants to see.',
  '“Look at that!” says Mr Thornaby. “You kept your promise. So next time, I’ll believe you.”',
  'Rookby flies back to the window. “I’ll just make one small promise,” he says. “I’ll say goodnight to you, {name}.”',
  'Imogen is done knitting. Look! It’s a tiny red band for Rookby’s leg. “It will help you remember your promises,” she says.',
  '{name} gets into bed. Rookby sits on the lamp outside. “Goodnight, {name}!” he calls. He kept his promise!',
  'All the lamps are glowing on the street. The bus drives far away. Imogen turns off the light. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At bedtime, {name} and Imogen the babysitter play Lighthouse Keepers at the window. Imogen is knitting something. “What is it?” “Wait and see.”',
  '{name} looks through the cardboard telescope. “Imogen! A ship in trouble! No, wait, a crow! Tangled in the fairy lights!”',
  '“Free me!” croaks the crow. “I’m Rookby, and I’ll sing you a lullaby every night forever! Beak’s honour!” Imogen raises an eyebrow.',
  'Down on the lane, a glow-worm puffs up a lamppost with a heavy ladder. “Rookby! You promised to carry my ladder tonight! Beak’s honour!”',
  '“Ah,” says Rookby. “Mrs Glimmerwick freed me this morning. Then I smelled chips, and I forgot.” {name} frowns. “You promised, and then you didn’t?”',
  'Beep beep! The night bus stops below. “Mr Thornaby!” calls Rookby. “Help me, and I’ll polish your bus for a year! Beak’s honour!”',
  'Mr Thornaby the hedgehog shakes his head. “Mrs Glimmerwick heard beak’s honour too. Why would I believe a new promise, when you broke the old one?”',
  'The bus rumbles off. Rookby droops. “Nobody believes me.” {name} whispers, “Imogen, can we help?” “Of course,” says Imogen. “Gently.”',
  'Imogen’s knitting fingers know all about knots. Wiggle, loop, slip. Rookby is free! “Thank you! I promise I’ll…”',
  '“Wait!” says {name}. “No more new promises. Go and keep the old one first.” Rookby gulps. Then he nods.',
  'Rookby flies down to the lamppost. Sniff, sniff. The smell of hot chips floats from the corner shop. Rookby wobbles. “Will he?” whispers {name}.',
  'No! Rookby picks up the ladder. He carries it to the next lamp, and the next. One by one, the lamps of the lane light up.',
  'Mrs Glimmerwick glows warm and bright. And the night bus comes back round the corner, slowly, so Mr Thornaby can see.',
  '“Well, well,” says Mr Thornaby. “A kept promise is worth a hundred made ones. Next time you say beak’s honour, I might believe you.”',
  'Rookby flies back to the window. “I’ll only promise small things I can really do,” he says. “Like saying goodnight from the lamppost.”',
  'Imogen holds up her knitting. It is a tiny red band, just right for a crow’s ankle. “A remember-your-promise band,” she says.',
  '{name} snuggles into bed. Imogen opens the curtain a crack. From the lamppost comes a soft croak: “Goodnight, {name}. Beak’s honour.”',
  'The lamps glow softly all along the lane. The night bus hums far away. Imogen turns off the light. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At bedtime on Lamplight Lane, {name} and Imogen the babysitter play Lighthouse Keepers at the bedroom window. Imogen is knitting something small and red. “What is it?” asks {name}. “Wait and see,” says Imogen.',
  '{name} peers through the cardboard-tube telescope. “Imogen! A ship in trouble! No, wait… a crow! Tangled up in the fairy lights on the window box!” Imogen puts down her knitting. “Well, that’s new.”',
  '“Free me!” croaks the crow, wriggling. “I’m Rookby, and if you free me, I’ll sing you a lullaby every night, forever and ever! Beak’s honour!” Imogen raises one eyebrow. “Forever is a long time.”',
  'Down on the lane, a little glow-worm puffs up a lamppost, dragging a heavy ladder. Half the lamps are still dark. “Rookby!” she calls up. “You promised to carry my ladder tonight! Beak’s honour, you said!”',
  '“Ah,” says Rookby. “Mrs Glimmerwick untangled me from some bunting this morning. Then I smelled chips, and I sort of… forgot.” {name} frowns. “So you promised, and then you just didn’t?”',
  'Beep beep! The tiny night bus pulls up below, full of sleepy rabbits. “Mr Thornaby!” calls Rookby. “Help me, and I’ll polish your bus every day for a year! Beak’s honour!”',
  'Mr Thornaby the hedgehog leans out and shakes his prickly head. “Mrs Glimmerwick heard beak’s honour too. Why would I believe your new promise, Rookby, when you broke the old one?”',
  'The bus rumbles away. Rookby droops in the fairy lights. “Nobody believes me any more.” {name} whispers, “Imogen, can we still help Rookby?” “Of course we can,” says Imogen. “Gently does it.”',
  'Imogen’s knitting fingers know all about knots. Wiggle, loop, slip, wiggle. Rookby is free! He shakes out his feathers. “Oh, thank you! I promise I’ll bring you…”',
  '“Wait!” says {name}. “No more new promises. Not yet. Go and keep the old one first.” Rookby opens his beak, then closes it. He gulps. Then he nods, very seriously.',
  'Rookby flies down to the lamppost. Sniff, sniff. The smell of hot, salty chips floats from the corner shop. Rookby wobbles in the air. {name} holds the telescope tight. “Will he?”',
  'No! Rookby picks up the ladder in his feet and carries it to the next lamp, and the next, and the next. One by one, all the lamps of Lamplight Lane glow golden.',
  'Mrs Glimmerwick glows warm and bright, like a tiny proud star. And the night bus comes back round the corner, very slowly, so that Mr Thornaby can see everything.',
  '“Well, well,” says Mr Thornaby, tooting softly. “One kept promise is worth a hundred made ones. Next time you say beak’s honour, Rookby, I might just believe you.” Rookby fluffs up with pride.',
  'Rookby flies back to the window. “From now on, I’ll only promise small things I can really do,” he says. “Like saying goodnight from the lamppost. Just tonight. That’s all.”',
  'Imogen holds up her finished knitting. It is a tiny red band, just the right size for a crow’s ankle. “A remember-your-promise band,” she says, and ties it on with a bow.',
  '{name} snuggles into bed, and Imogen opens the curtain a crack. From the top of the lamppost comes a soft, sleepy croak: “Goodnight, {name}. Beak’s honour.” He kept it.',
  'The lamps glow softly all along the lane. The night bus hums far, far away. Imogen turns off the light and whispers, “Promise you’ll sleep tight?” Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At bedtime on Lamplight Lane, {name} and Imogen the babysitter play Lighthouse Keepers at the bedroom window. Imogen is knitting something small and red, as usual. “What is it this time?” asks {name}. “Wait and see,” says Imogen, clicking away.',
  '{name} peers through the cardboard-tube telescope. “Imogen! A ship in trouble! No, wait… it’s a crow! Tangled up in the fairy lights on the window box!” Imogen puts down her knitting. “Well. That is new.”',
  '“Free me!” croaks the crow, wriggling and blinking. “I’m Rookby, and if you free me, I’ll sing you a lullaby every single night, forever and ever! Beak’s honour!” Imogen raises one eyebrow. “Forever is a very long time.”',
  'Down on the lane, a little glow-worm puffs up a lamppost, dragging a heavy wooden ladder behind her. Half the lamps are still dark. “Rookby!” she calls up. “You promised to carry my ladder tonight! Beak’s honour, you said!”',
  '“Ah,” says Rookby, looking at his feet. “Mrs Glimmerwick untangled me from some bunting this morning. Then I smelled chips, and I sort of… forgot.” {name} frowns. “So you promised, and then you just didn’t?”',
  'Beep beep! The tiny night bus pulls up below, full of sleepy rabbits in dressing gowns. “Mr Thornaby!” calls Rookby. “Help me, and I’ll polish your bus every day for a whole year! Beak’s honour!”',
  'Mr Thornaby the hedgehog leans out of his window and shakes his prickly head. “Mrs Glimmerwick heard beak’s honour too, Rookby. Why would I believe your shiny new promise, when you broke the old one?”',
  'The bus rumbles away into the dark. Rookby droops in the fairy lights. “Nobody believes me any more.” {name} whispers, “Imogen, can we still help Rookby?” “Of course we can,” says Imogen. “Gently does it.”',
  'Imogen’s knitting fingers know all about knots. Wiggle, loop, slip, wiggle. Rookby is free! He shakes out his rumpled feathers. “Oh, thank you, thank you! I promise I’ll bring you…”',
  '“Wait!” says {name}. “No more new promises. Not yet. Go and keep the old one first.” Rookby opens his beak, then closes it again. He gulps. Then he nods, very slowly and very seriously.',
  'Rookby flies down to the lamppost. Sniff, sniff. The smell of hot, salty chips floats from the corner shop. Rookby wobbles in the air, this way and that. {name} holds the telescope tight. “Will he?”',
  'No! Rookby picks up the ladder in his feet and carries it to the next lamp, and the next, and the next. One by one, all the lamps of Lamplight Lane begin to glow, warm and golden.',
  'Mrs Glimmerwick glows warm and bright, like a tiny proud star. And the night bus comes back round the corner, very, very slowly, so that Mr Thornaby can see every single lamp.',
  '“Well, well,” says Mr Thornaby, tooting his horn softly. “One kept promise is worth a hundred made ones. Next time you say beak’s honour, Rookby, I might just believe you.” Rookby fluffs up with pride.',
  'Rookby flies back to the window. “From now on, I’ll only promise small things I can really do,” he says. “Like saying goodnight from the lamppost. Just tonight. That’s all. And I will.”',
  'Imogen holds up her finished knitting. It is a tiny red band, exactly the right size for a crow’s ankle. “A remember-your-promise band,” she says, and ties it on with a neat little bow.',
  '{name} snuggles down into bed, and Imogen opens the curtain a crack. From the top of the lamppost comes a soft, sleepy croak: “Goodnight, {name}. Beak’s honour.” And this time, he kept it.',
  'The lamps glow softly all along the lane. The night bus hums far, far away. Imogen turns off the light and whispers, “Promise you’ll sleep tight?” And {name} does. Goodnight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'At bedtime on Lamplight Lane, {name} and Imogen the babysitter play Lighthouse Keepers at the bedroom window, with a torch for a lamp. Imogen is knitting something small and red, as usual. “What is it this time?” asks {name}. “Wait and see,” says Imogen, clicking away.',
  '{name} peers through the cardboard-tube telescope. “Imogen! A ship in trouble, off the starboard window box! No, wait… it’s a crow! Tangled up in the fairy lights!” Imogen puts down her knitting. “Well. That is definitely new.”',
  '“Free me!” croaks the crow, wriggling and blinking, one feather sticking up like an aerial. “I’m Rookby, and if you free me, I’ll sing you a lullaby every single night, forever and ever! Beak’s honour!” Imogen raises one eyebrow. “Forever is a very long time.”',
  'Down on the lane, a little glow-worm puffs up a lamppost, dragging a heavy wooden ladder behind her. Half the lamps are still dark, and she looks worn out. “Rookby!” she calls up. “You promised to carry my ladder tonight! Beak’s honour, you said!”',
  '“Ah,” says Rookby, looking hard at his own feet. “Mrs Glimmerwick untangled me from some bunting this morning. Then I smelled chips, and I sort of… forgot.” {name} frowns. “So you made a promise, and then you just didn’t keep it?”',
  'Beep beep! The tiny night bus pulls up below, full of sleepy rabbits in dressing gowns. “Mr Thornaby!” calls Rookby. “Help me, and I’ll polish your bus every single day for a whole year! Beak’s honour! Cross my feathers!”',
  'Mr Thornaby the hedgehog leans out of his driver’s window and shakes his prickly head. “Mrs Glimmerwick heard beak’s honour too, Rookby. Why would I believe your shiny new promise, when you broke the old one only this morning?”',
  'The bus rumbles away into the dark. Rookby droops in the fairy lights like a sad decoration. “Nobody believes me any more.” {name} whispers, “Imogen, can we still help Rookby?” “Of course we can,” says Imogen. “Gently does it.”',
  'Imogen’s knitting fingers know all about knots. Wiggle, loop, slip, wiggle, and one last tug. Rookby is free! He shakes out his rumpled feathers. “Oh, thank you, thank you! I promise I’ll bring you a…”',
  '“Wait!” says {name}. “No more new promises. Not yet. Go and keep the old one first.” Rookby opens his beak, then closes it again. He gulps a big gulp. Then he nods, very slowly and very seriously, and flaps off.',
  'Rookby flies down to the lamppost. Sniff, sniff. The smell of hot, salty chips floats round the corner from the chip shop. Rookby wobbles in the air, this way and that, this way and that. {name} holds the telescope tight. “Will he?”',
  'No! Rookby picks up the ladder in his feet and carries it to the next lamp, and the next, and the next, puffing all the way. One by one, all the lamps of Lamplight Lane begin to glow, warm and golden in the dark.',
  'Mrs Glimmerwick glows warm and bright, like a tiny proud star on the end of a ladder. And the night bus comes back round the corner, very, very slowly, so that Mr Thornaby can see every single lamp.',
  '“Well, well,” says Mr Thornaby, tooting his horn softly so as not to wake the rabbits. “One kept promise is worth a hundred made ones. Next time you say beak’s honour, Rookby, I might just believe you.” Rookby fluffs up with pride.',
  'Rookby flies back up to the window. “From now on, I’ll only promise small things I can really, truly do,” he says. “Like saying goodnight from the lamppost. Just tonight. That’s all. And I will.”',
  'Imogen holds up her finished knitting at last. It is a tiny red band, exactly the right size for a crow’s ankle. “A remember-your-promise band,” she says, and ties it on with a neat little bow. Rookby admires it from every angle.',
  '{name} snuggles down into bed, and Imogen opens the curtain a crack. From the top of the lamppost comes a soft, sleepy croak: “Goodnight, {name}. Beak’s honour.” And this time, every word of it was true.',
  'The lamps glow softly all along the lane. The night bus hums far, far away, carrying its sleepy rabbits home. Imogen turns off the light and whispers, “Promise you’ll sleep tight?” And {name} does. Goodnight.',
];

export default {
  id: 'rookby-says-beaks-honour',
  title: 'Rookby Says Beak’s Honour',
  mood: 'bedtime',
  genre: 'fablesTruth',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'kind-heroes'],
  source: { tale: 'The Crow and Mercury', origin: 'Aesop’s Fables (Townsend no. 244)' },
  blurb:
    'Imogen the babysitter and {name} are playing Lighthouse Keepers at bedtime when they spot a real crow tangled in the fairy lights. He promises them a lullaby every night forever. Beak’s honour! But the glow-worm down on the lane has heard “beak’s honour” before.',
  lesson:
    'If you break a promise, people find it hard to believe the next one, so only promise what you will really do.',
  artStyle:
    'Soft ink-and-wash night pictures with gentle crayon highlights, in navy blue, plum, lamplight gold and a cosy fairy-light pink, on Lamplight Lane: a terraced street of narrow houses, old-fashioned lampposts, a corner chip shop with a steamy window, and a sky with a small crescent moon and one ringed planet. The bedroom window has a window box of pansies wound with a string of fairy lights. Imogen the babysitter is a young woman with a short black bob, freckles, a mustard cardigan and a knitting bag; her knitting is always the same small red mystery shape that grows a little on every page. The child plays with a cardboard-tube telescope and a torch. Rookby is a scruffy black crow with one feather sticking straight up like an aerial and a blue bread-bag clip worn as a bow tie, later with a tiny red knitted band on one ankle. Mrs Glimmerwick is a small, round glow-worm with a softly glowing tail, a tiny flat cap and a wooden ladder twice her size. Mr Thornaby is a hedgehog bus driver in a peaked cap, driving a tiny green night bus with round headlights, full of sleepy rabbits in dressing gowns. Quiet, warm and gently funny, getting darker and softer toward the end.',
  scenes: [
    'A bedroom at night: the child at the window with a cardboard-tube telescope; Imogen knitting a small red mystery shape.',
    'Telescope view: a scruffy crow tangled in fairy lights on the window box, looking sheepish.',
    'Rookby with one wing raised in a grand promise; Imogen raising one eyebrow.',
    'Down on the lane: Mrs Glimmerwick dragging a huge ladder up a lamppost, half the lamps still dark.',
    'Rookby looking at his feet; a little thought bubble of a paper cone of chips; the child frowning.',
    'The tiny green night bus pulling up, full of sleepy rabbits; Rookby calling down.',
    'Mr Thornaby leaning out of the bus window, shaking his prickly head.',
    'The bus’s tail lights fading; Rookby drooping; the child whispering to Imogen.',
    'Imogen untangling the fairy lights with nimble knitting fingers; the child helping; Rookby free and fluffing.',
    'The child holding up a hand like a stop sign; Rookby with his beak open mid-promise.',
    'Rookby wobbling in the air between the steaming chip shop and the dark lamppost; the child gripping the telescope.',
    'Rookby carrying the ladder from lamp to lamp; a row of lamps lighting up one by one.',
    'Mrs Glimmerwick glowing proudly; the night bus creeping back round the corner.',
    'Mr Thornaby tooting softly; Rookby puffed up with pride on the ladder.',
    'Rookby back at the window making one small promise; the child and Imogen listening.',
    'Imogen tying a tiny red knitted band on Rookby’s ankle with a bow.',
    'The child tucked in bed; the curtain open a crack; Rookby on top of the lamppost croaking goodnight.',
    'The whole lane softly lit, the night bus far away, the bedroom light off and the child asleep.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'What should {name} look for through the telescope: ships at sea, or whales?',
      options: [
        { icon: '⛵', label: 'Ships at sea', line: '“Ships ahoy?” says {name}, peering out.' },
        { icon: '🐋', label: 'Whales', line: '“Any whales?” says {name}, peering out.' },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} help Imogen free Rookby: hold the torch, or hold Rookby steady?',
      options: [
        { icon: '🔦', label: 'Hold the torch', line: '{name} holds the torch nice and still.' },
        {
          icon: '🤲',
          label: 'Hold Rookby steady',
          line: '{name} holds Rookby steady, very gently.',
        },
      ],
    },
  ],
} satisfies StarterStory;
