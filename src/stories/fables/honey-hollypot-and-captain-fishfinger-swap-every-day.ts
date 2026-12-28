import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Pancakes every day?',
  'Bzzz! Honey Hollypot!',
  'Ahoy! Captain Fishfinger!',
  'Monday. Swap! Yum!',
  'Tuesday. Swap! Yum.',
  'Wednesday. Again?',
  'Thursday. LOTS!',
  'Friday. Bleh.',
  'KAAW! Rumble…',
  'A walrus, {name}!',
  'Harrumph.',
  'Saturdays only!',
  'Saturday. SWAP! YUM!',
  'Saturday pancakes.',
  'Cuddles every day!',
  'Snore, Bosun.',
  'Goodnight, Captain.',
  'Tomorrow… Saturday!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s bedtime. “Dad, can we have pancakes every day?” asks {name}. “Hmm,” says Dad. “Let’s play a game and find out.”',
  'They pretend! The bed is a hill with bees. {name} is a honey seller named Honey Hollypot. Bzzz!',
  'Dad is Captain Fishfinger. His boat is a laundry basket! He sells fish fingers. “Ahoy!”',
  'Click! Dad turns the lamp on. It’s Monday! They swap honey for fish fingers. “Yum!” they both say.',
  'Click! Now it’s Tuesday. They swap again. “Mmm. That’s still good.”',
  'Click! Now it’s Wednesday. They swap again. “Fish fingers again?” “Honey again?”',
  'Click! Now it’s Thursday. They swap a big bucket of honey for a whole boat full of fish fingers!',
  'Click! Now it’s Friday. “I don’t want any more fish fingers,” says Hollypot. “I don’t want any more honey,” says the Captain.',
  '“KAAAW!” Dad makes a noise like a seagull. Then something moves under the blanket. What is it?',
  'It’s Bosun the dog! {name} puts two socks on Bosun’s nose. Now he looks like a walrus! “It’s the Wise Old Walrus!”',
  '“I know why you’re bored,” says the Walrus. (It’s really Dad, in a funny voice.) “You swap every day!”',
  '“Only swap on Saturdays,” says the Walrus. “Then you have to wait for it. And it will taste good again!”',
  'Click, click, click! They wait and wait. Now it’s Saturday! SWAP! “YUM!” It’s so good again!',
  '“So that’s why we have pancakes on Saturdays,” says {name}. “Yes,” says Dad. “That’s why they’re special.”',
  '“Is anything good every day?” asks {name}. “A goodnight hug,” says Dad. So they hug. It’s true!',
  'Bosun wants a hug too. Then he lies down on the rug. Snore… snore… snore.',
  '“Goodnight, Honey Hollypot.” “Goodnight, Captain Fishfinger.” Click. Dad turns the lamp off.',
  'Shh. And tomorrow is Saturday! Pancakes! Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '“Dad,” says {name} at bedtime, “can we have Saturday pancakes every day?” “Every day?” says Dad. “Let’s play Swap Shop.”',
  'The bed is Buzzing Hill. {name} is Honey Hollypot, keeper of the bees, with pipe-cleaner feelers and a jar of pretend honey.',
  'The rug is Sprattling Cove. Dad is Captain Fishfinger, in a laundry-basket boat, with a tea-towel beard. “Ahoy!” Squeak.',
  'Dad clicks the lamp. “Pretend Monday!” Honey for fish fingers. Swap! “Yum!” says Hollypot. “Yum!” says the Captain.',
  'Click! “Pretend Tuesday!” Swap again. “Mmm. Still yum,” says Hollypot. The Captain’s beard is a bit sticky.',
  'Click! “Pretend Wednesday!” Swap again. “Fish fingers… again?” says Hollypot. “Honey… again?” says the Captain.',
  'Click! “Pretend Thursday!” Now a whole bucket of honey for a whole boatload of fish fingers. Buzzing Hill is covered in them.',
  'Click! “Pretend Friday!” Nobody wants to swap. “Bleh,” says Hollypot. “Meh,” grumbles the Captain. They both flop down.',
  '“KAAAW!” Dad does a very loud seagull. Something under the duvet rumbles. Something big and hairy.',
  'It’s Bosun the dog. {name} puts two socks on Bosun’s nose like tusks. “It’s the Wise Old Walrus of the Far Rug!”',
  '“Harrumph,” says the Walrus, in Dad’s deepest, wobbliest voice. “You swap every day. So nothing is a treat anymore.”',
  '“Swap only on Saturdays,” says the Walrus. “Then you’ll miss it, and it will taste brand new.” Bosun nods. Sort of.',
  'Click, click, click, click, click! The bees buzz. The Captain sails. Then: “Pretend Saturday!” SWAP! “YUM!” The best swap ever.',
  '“So,” says {name}, “pancakes are like fish fingers.” “Saturday pancakes stay special,” says Dad, “because they’re Saturday.” “Hmph. Fine.”',
  '“Is anything good EVERY day?” asks {name}. Dad thinks. “Goodnight cuddles. Those never get boring.” They test it. True.',
  'The Walrus wants a cuddle too, and a real biscuit. Then Bosun lies on the rug and snores. Snore… snore… snore.',
  'The Captain’s voice squeaks one last time. “Goodnight, Honey Hollypot.” “Goodnight, Captain Fishfinger.” Click. The lamp sets like the sun.',
  'Buzzing Hill is quiet. Sprattling Cove is quiet. The Walrus snores. And tomorrow is Saturday. {name} falls asleep smiling.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '“Dad,” says {name} at bedtime, “can we have Saturday pancakes every single day?” “Every day?” says Dad, stroking his chin. “Hmm. That sounds like a job for Swap Shop.”',
  'The bed becomes Buzzing Hill. {name} becomes Honey Hollypot, keeper of the bees, in yellow pyjamas with pipe-cleaner feelers and a big jar of pretend honey. Bzzz!',
  'The rug becomes Sprattling Cove. Dad becomes Captain Fishfinger, sailing a laundry-basket boat, with a tea-towel beard and oven-glove claws. “Ahoy!” His voice squeaks on the “hoy”.',
  'Dad clicks the lamp on. “Pretend Monday! The sun comes up!” Honey Hollypot swaps a jar of honey for a plate of fish fingers. “Yum!” “Yum!” The best swap ever.',
  'Click! “Pretend Tuesday!” They swap again. Honey for fish fingers. “Mmm. Still yum,” says Hollypot. The Captain’s tea-towel beard is getting a bit sticky.',
  'Click! “Pretend Wednesday!” They swap again. “Fish fingers… again?” says Hollypot. “Honey… again?” says the Captain. “Creak,” says the boat. Dad does all the sounds.',
  'Click! “Pretend Thursday!” Maybe MORE will help. A whole bucket of honey for a whole boatload of fish fingers. Buzzing Hill is covered in them. Sprattling Cove is very sticky.',
  'Click! “Pretend Friday!” Nobody wants to swap. “Bleh,” says Hollypot. “Meh,” grumbles the Captain, flopping in his basket. “Honey is boring. Everything is boring.”',
  'Dad does his biggest sound yet. “KAAAW!” goes the seagull. And something under the duvet rumbles. Something big, hairy and snorey has been asleep there all along.',
  'It’s Bosun the dog. {name} has an idea and puts two socks on Bosun’s nose, like tusks. “It’s the Wise Old Walrus of the Far Rug! He knows everything!”',
  '“Harrumph,” says the Walrus, in Dad’s deepest, wobbliest voice. “I see the trouble. You swap every single day. So nothing is a treat anymore. It’s just… Tuesday.”',
  '“Swap only on Saturdays,” says the Walrus. “Then you’ll miss it all week, and it will taste brand new again.” Bosun nods. Well, he scratches his ear. Same thing.',
  'Click, click, click, click, click! All week, the bees buzz and the Captain sails. Nobody swaps. Then: “Pretend Saturday!” SWAP! “YUM!” It’s the best swap ever, all over again.',
  '“So,” says {name}, slowly, “pancakes are like fish fingers.” “Saturday pancakes stay special,” says Dad, “because they’re only on Saturday.” “Hmph,” says {name}. Then: “Fine.”',
  '“But is anything good EVERY day?” asks {name}. Dad thinks hard. “Goodnight cuddles,” he says. “Those never get boring.” They test it, very carefully. It’s true.',
  'The Wise Old Walrus wants a cuddle too, and a real biscuit, for all his wisdom. Then Bosun flops on the rug and snores in a slow, steady rhythm. Snore… snore… snore.',
  'The Captain’s voice squeaks one last time. “Goodnight, Honey Hollypot.” “Goodnight, Captain Fishfinger.” Click. The lamp goes off, and the sun sets over Sprattling Cove.',
  'Buzzing Hill is quiet. Sprattling Cove is quiet. The Walrus snores. And then {name} remembers something wonderful. Tomorrow is Saturday. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '“Dad,” says {name} at bedtime, “can we have Saturday pancakes every single day? Breakfast, lunch and tea?” “Every day?” says Dad, stroking his chin. “Hmm. That sounds like a job for Swap Shop.”',
  'The bed becomes Buzzing Hill. {name} becomes Honey Hollypot, keeper of the bees, in yellow pyjamas, with pipe-cleaner feelers that boing about and a big jar of pretend honey. Bzzz!',
  'The rug becomes Sprattling Cove. Dad becomes Captain Fishfinger, sailing a laundry-basket boat, with a tea-towel beard and oven-glove claws. “Ahoy, me hearty!” His voice squeaks right on the “hoy”.',
  'Dad clicks the lamp on. “Pretend Monday! The sun comes up!” Honey Hollypot swaps a jar of honey for a plate of crunchy fish fingers. “Yum!” “Yum!” It’s the best swap in the whole world.',
  'Click! “Pretend Tuesday!” They swap again. Honey for fish fingers. “Mmm. Still yum,” says Hollypot. The Captain’s tea-towel beard is getting a little bit sticky. He doesn’t mention it.',
  'Click! “Pretend Wednesday!” They swap again. “Fish fingers… again?” says Hollypot. “Honey… again?” says the Captain. “Creeeak,” says the boat. “Splish,” says the sea. Dad does all the sounds.',
  'Click! “Pretend Thursday!” Maybe MORE will fix it. A whole bucket of honey for a whole boatload of fish fingers. Now Buzzing Hill is covered in fish fingers, and Sprattling Cove is extremely sticky.',
  'Click! “Pretend Friday!” Nobody wants to swap. “Bleh,” says Hollypot, lying flat. “Meh,” grumbles the Captain, flopping in his basket. “Honey is boring. Fish fingers are boring. Everything is boring.”',
  'So Dad does his biggest sound yet, to cheer things up. “KAAAW!” goes the seagull. And something under the duvet rumbles. Something big, hairy and snorey has been asleep there all along.',
  'It’s Bosun the dog, blinking. {name} has an idea and pops two socks on Bosun’s nose, like tusks. “It’s the Wise Old Walrus of the Far Rug! He knows absolutely everything!”',
  '“Harrumph,” says the Walrus, in Dad’s deepest, wobbliest voice. “I see the trouble. You swap every single day. So nothing feels like a treat anymore. It just feels like… Tuesday.”',
  '“Swap only on Saturdays,” says the Walrus. “Then you’ll miss it all week, and it will taste brand new again.” Bosun nods wisely. Well, he scratches his ear. It’s nearly the same thing.',
  'Click, click, click, click, click! All week, the bees buzz and the Captain sails, and nobody swaps a thing. Then: “Pretend Saturday!” SWAP! “YUM!” It’s the best swap ever, all over again.',
  '“So,” says {name}, slowly, “pancakes are like fish fingers.” “Saturday pancakes stay special,” says Dad, “because they’re only on Saturday.” “Hmph,” says {name}, crossing both arms. Then, a bit smiley: “Fine.”',
  '“But is there anything good EVERY day?” asks {name}. Dad thinks very hard. “Goodnight cuddles,” he says. “Those never, ever get boring.” They test it, very carefully, twice. It’s true.',
  'The Wise Old Walrus wants a cuddle too, and a real biscuit, for all his excellent wisdom. Then Bosun flops back on the rug and snores in a slow, steady rhythm. Snore… snore… snore.',
  'The Captain’s voice squeaks one last time. “Goodnight, Honey Hollypot.” “Goodnight, Captain Fishfinger.” Click. The lamp goes off, and the sun sets softly over Sprattling Cove.',
  'Buzzing Hill is quiet. Sprattling Cove is quiet. The Walrus snores. And then {name} remembers something wonderful, all warm and cosy under the duvet. Tomorrow is Saturday. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '“Dad,” says {name} at bedtime, “can we have Saturday pancakes every single day? Breakfast, lunch, tea and maybe a midnight snack?” “Every day?” says Dad, stroking his chin. “Hmm. That sounds like a job for Swap Shop.”',
  'The bed becomes Buzzing Hill. {name} becomes Honey Hollypot, keeper of the bees, in yellow stripy pyjamas, with pipe-cleaner feelers that boing about and a big jar of pretend honey. “Bzzz,” says {name}. “Bzzz,” say the pretend bees.',
  'The rug becomes Sprattling Cove. Dad becomes Captain Fishfinger, sailing a laundry-basket boat, with a tea-towel beard and oven-glove claws. “Ahoy, me hearty!” His captain voice squeaks right on the “hoy”, every single time.',
  'Dad clicks the lamp on. “Pretend Monday! The sun comes up!” Honey Hollypot swaps a jar of golden honey for a plate of crunchy fish fingers. “Yum!” “Yum!” It is the best swap in the whole wide world.',
  'Click! “Pretend Tuesday!” They swap again. Honey for fish fingers. “Mmm. Still yum,” says Hollypot. The Captain’s tea-towel beard is getting a little bit sticky. He very bravely doesn’t mention it.',
  'Click! “Pretend Wednesday!” They swap again. “Fish fingers… again?” says Hollypot. “Honey… again?” says the Captain. “Creeeak,” says the boat. “Splish,” says the sea. “Kaw,” says a seagull. Dad does all the sounds.',
  'Click! “Pretend Thursday!” Maybe MORE will fix it. A whole bucket of honey for a whole boatload of fish fingers. Now Buzzing Hill is covered in fish fingers, the bees are confused, and Sprattling Cove is extremely sticky.',
  'Click! “Pretend Friday!” Nobody wants to swap. “Bleh,” says Hollypot, lying flat as a pancake. “Meh,” grumbles the Captain, flopping in his basket. “Honey is boring. Fish fingers are boring. The whole sea is boring.”',
  'So Dad does his biggest sound yet, to cheer everyone up. “KAAAAW!” goes the seagull. And something under the duvet rumbles. Something big, hairy and snorey has been asleep down there all along.',
  'It’s Bosun the dog, blinking and grumpy. {name} has an idea and pops two white socks on Bosun’s nose, like tusks. “It’s the Wise Old Walrus of the Far Rug! He knows absolutely everything about everything!”',
  '“Harrumph,” says the Walrus, in Dad’s deepest, wobbliest voice. “I see the trouble. You swap every single day. So nothing feels like a treat anymore. It just feels like… Tuesday. Nobody gets excited about Tuesday.”',
  '“Swap only on Saturdays,” says the Walrus. “Then you’ll miss it all week long, and it will taste brand new again.” Bosun nods wisely. Well, he scratches his ear with his back foot. It’s nearly the same thing.',
  'Click, click, click, click, click! All pretend week, the bees buzz and the Captain sails, and nobody swaps a single thing. Then: “Pretend Saturday!” SWAP! “YUM!” It is the best swap ever, all over again, and they cheer.',
  '“So,” says {name}, slowly, “pancakes are like fish fingers.” “Saturday pancakes stay special,” says Dad, “because they only come on Saturday.” “Hmph,” says {name}, crossing both arms very tightly. Then, a bit smiley: “Fine.”',
  '“But is there anything good EVERY day?” asks {name}. Dad thinks very, very hard, with his eyes screwed up. “Goodnight cuddles,” he says. “Those never, ever get boring.” They test it, very carefully, twice. It’s true.',
  'The Wise Old Walrus wants a cuddle too, and a real biscuit, for all his excellent wisdom. Then Bosun flops back down on the rug, socks and all, and snores in a slow, steady rhythm. Snore… snore… snore.',
  'The Captain’s voice squeaks one last time. “Goodnight, Honey Hollypot.” “Goodnight, Captain Fishfinger.” Click. The lamp goes off, and the pretend sun sets softly over Sprattling Cove and Buzzing Hill.',
  'Buzzing Hill is quiet. Sprattling Cove is quiet. The Wise Old Walrus snores. And then {name} remembers something wonderful, all warm and cosy under the duvet. Tomorrow really is Saturday. Goodnight, {name}.',
];

export default {
  id: 'honey-hollypot-and-captain-fishfinger-swap-every-day',
  title: 'Honey Hollypot and Captain Fishfinger Swap Every Single Day',
  mood: 'bedtime',
  genre: 'fablesEnough',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'big-little-moments', 'grumpy-heart'],
  source: { tale: 'The Huntsman and the Fisherman', origin: "Aesop's Fables (Townsend no. 96)" },
  blurb:
    '{name} wants Saturday pancakes every day, so Dad starts a bedtime game of Swap Shop: honey from Buzzing Hill for fish fingers from Sprattling Cove, every single pretend day. By Friday everything is boring, until the dog wakes up and becomes the Wise Old Walrus of the Far Rug.',
  lesson:
    'Even the yummiest treat gets boring if you have it all the time. Save it, and it stays special.',
  artStyle:
    'Warm bedtime picture-book art in soft chalk pastel on toned paper, cosy and lamp-lit, where each pretend world is drawn as a dreamy overlay on the real bedroom: the bed becomes a rounded green hill dotted with pastel bees, the blue rug becomes a little harbour with chalky waves, and the bedside lamp clicking on and off becomes a sunrise and sunset. Palette of honey gold, harbour blue, pyjama yellow and deep plum night. Honey Hollypot is the child in yellow-and-black stripy pyjamas with a headband of bobbing pipe-cleaner feelers, holding a big jar of pretend honey. Captain Fishfinger is Dad: tall, cheerful, in a laundry basket held up like a boat, a striped tea-towel tied on as a beard (getting stickier and droopier each day), red oven gloves as claws, and a little speech bubble that cracks into a squeak on “hoy”. Bosun is a huge, shaggy, black dog with droopy jowls who hides under the duvet as a long lump, then wears two white socks on his nose as walrus tusks. Fish fingers are cushions and rolled-up socks; the honey is an empty jam jar.',
  scenes: [
    'Bedtime in a cosy bedroom: the child in stripy pyjamas asking, a dream bubble full of stacked pancakes; Dad stroking his chin; a long lump under the duvet.',
    'The bed drawn as Buzzing Hill with pastel bees; the child as Honey Hollypot with bobbing feelers and a jar of pretend honey.',
    'The rug as Sprattling Cove with chalky waves; Dad as Captain Fishfinger in a laundry-basket boat, tea-towel beard and oven-glove claws, his “Ahoy” cracking into a squeak.',
    'Pretend Monday: the lamp clicked on as a sunrise; the swap of honey jar for a plate of cushion fish fingers; big happy faces.',
    'Pretend Tuesday: the same swap, slightly smaller smiles; the tea-towel beard sticky.',
    'Pretend Wednesday: unimpressed faces, the beard droopy; little sound words drawn around Dad: creak, splish, kaw.',
    'Pretend Thursday: the hill buried under cushions and rolled-up socks, the cove drawn shiny and sticky.',
    'Pretend Friday: Hollypot lying flat on the hill, the Captain flopped in his basket, both bored.',
    'Dad mid-seagull “KAAAW!” with arms flapping; the duvet lump rumbling with sound lines.',
    'Bosun the big shaggy dog emerging from the duvet, two white socks on his nose as tusks; the child announcing the Wise Old Walrus.',
    'The Walrus on the rug looking wise and droopy, Dad crouched behind doing the deep voice.',
    'The Walrus scratching his ear with a back foot; a calendar bubble with SATURDAY circled.',
    'Five quick little lamp clicks shown as five tiny suns; then the joyful Pretend Saturday swap with cheering arms.',
    'Back in the real bedroom: the child with crossed arms and a half-smile; Dad pointing at a real calendar with Saturday pancakes drawn on it.',
    'A big goodnight cuddle, the child and Dad squeezed tight, little hearts drawn in chalk.',
    'Bosun getting a cuddle and a real biscuit, then flopped on the rug with socks still on his nose, snore lines.',
    'Dad at the door, tea-towel beard in hand; the lamp clicking off as a sunset over the pretend hill and cove.',
    'The dark, quiet bedroom: the child asleep smiling, Bosun snoring, and a faint dream bubble of Saturday pancakes.',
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
      ask: 'What should {name} shout as Honey Hollypot to start the game: “Bzzz, let’s swap!” or “Ahoy, Captain!”?',
      options: [
        {
          icon: '🐝',
          label: 'Bzzz, let’s swap!',
          line: '“Bzzz, let’s swap!” shouts {name}.',
        },
        {
          icon: '⚓',
          label: 'Ahoy, Captain!',
          line: '“Ahoy, Captain!” shouts {name}.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} ask the Wise Old Walrus: “Why are we so bored?” or “Should we swap MORE?”',
      options: [
        {
          icon: '🤔',
          label: 'Why are we bored?',
          line: '“Wise Walrus, why are we so bored?” asks {name}.',
        },
        {
          icon: '📦',
          label: 'Should we swap more?',
          line: '“Wise Walrus, should we swap even MORE?” asks {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
