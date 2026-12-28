import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Tick-tock! Hurry, Thorvald!',
  'Monday. One egg!',
  'Tuesday. Two eggs!',
  '“More! Faster!”',
  'Wednesday. Tiny egg.',
  'Thursday. No egg.',
  'Friday. Dig, dig!',
  'Bye-bye, Peony.',
  'Saturday. Zero. Tick…',
  '“Monday?” asks {name}.',
  'Sorry. Straw, straw.',
  'Every page. Slowly.',
  'Yawn… cluck… shh.',
  'Sunday. Crack! Cheep!',
  'One is plenty.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Thorvald the moose is always in a hurry. He looks at his watch all day. Tick-tock! {name} comes to stay with him for a week.',
  'On Monday night, Thorvald gives Peony the hen some warm milk. They stretch, and he reads her a whole story. She sleeps so well that she lays a golden egg! That’s one!',
  'On Tuesday night, he does it all again. In the morning, there is one more golden egg! That’s two. But Thorvald isn’t happy. “One egg a day is too slow!” he says.',
  '“I want ALL the eggs, right NOW! I need lots of gold to make a giant golden clock!”',
  'So on Wednesday night, he hurries. He skips the middle of the story. Peony doesn’t sleep well. In the morning, there is just a tiny white egg. It isn’t gold.',
  'On Thursday night, he hurries even more. There is no milk, no stretching and no story. He just says, “The end!” In the morning, there is no egg at all.',
  'On Friday night, Thorvald says, “I know! The gold must be hidden in her nest!” He pulls the nest apart. Dig, dig, dig! There is no gold. It’s just straw.',
  'Now poor Peony has no nest, no story and no sleep. She walks away to stay in {name}’s tent.',
  'On Saturday, there is no hen, and there are no eggs. The house is very quiet. Tick, tock goes the watch.',
  '“You got a golden egg on Monday,” says {name}. “What did you do on Monday that you didn’t do on Thursday?” Thorvald thinks and thinks.',
  '“I read her the whole story,” he says. “I didn’t hurry.” Thorvald tells Peony he is sorry. Then he makes her a new nest, one bit of straw at a time.',
  'That night, he puts his watch away. He gives Peony warm milk. They stretch. Then he reads every page of the story, nice and slow.',
  'He even does all the funny voices! Peony yawns. {name} yawns. Thorvald yawns too.',
  'On Sunday morning, there is a golden egg! Then it goes crack! A little golden chick pops out. Cheep! What a surprise!',
  '“One egg a day is plenty,” says Thorvald. “And a chick is much better than a clock!”',
  'On Sunday night, he reads to Peony, the chick and {name}. He reads every page, and he doesn’t hurry. Goodnight, Peony. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Thorvald Hurrybottom the moose hurries through everything. He even reads the last page first. Tick-tock goes his big watch. {name} has come to stay for a week.',
  'On Monday night, Peony the hen has warm milk, three stretches and a whole bedtime story. She sleeps so well that in the morning there’s a golden egg! Count: one.',
  'On Tuesday night, the same. In the morning: one more golden egg. Count: two. “One a day? Too slow!” says Thorvald. Tick-tock.',
  '“I want ALL the eggs, right NOW,” says Thorvald, “to build a golden clock tower so big the whole sky hears it tick.”',
  'On Wednesday night, he skips the middle of the story. “Once upon a time… the end!” Peony sleeps badly. In the morning: one tiny white egg. Not gold.',
  'On Thursday night, he skips the milk, the stretches and the story. “The end! Goodnight!” In the morning: no egg. Just a grumpy, yawning hen.',
  'On Friday night, Thorvald has a new idea. “The gold must be hidden in her nest!” He digs through it, straw by straw. Just straw, a button and a sock.',
  'Now Peony has no nest, no story and no sleep. She tucks her head under her wing. Then off Peony waddles, across the garden, to {name}’s little tent.',
  'On Saturday, there is no hen and no egg. Count: zero. The farmhouse is so quiet that Thorvald can hear his watch. Tick… tock… tick.',
  '{name} asks one small question: “What did you do on Monday that you didn’t do on Thursday?” Thorvald thinks. Then he thinks some more.',
  '“The whole story,” he says. “Every page.” He says sorry to Peony. Then he builds a brand-new nest, straw by straw. It takes ages.',
  'On Saturday night, Thorvald puts his watch in a drawer. Warm milk. One stretch, two stretches, three. Then the story, every page, slowly.',
  'He does all the voices, even the squeaky mouse. Peony yawns. {name} yawns. Thorvald yawns the biggest moose yawn ever.',
  'On Sunday morning, there is one golden egg. Then… crack! Out pops a tiny golden chick. Cheep! Nobody expected that. Not even Peony.',
  '“One a day is plenty,” says Thorvald softly. “When I grabbed for everything, I lost what I had. And a chick is better than a clock.”',
  'On Sunday night, Thorvald reads every page to Peony, the chick and {name}. Slowly. Softly. The watch sleeps in its drawer. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Thorvald Hurrybottom the moose hurries through everything. He eats pudding first. He reads the last page first. His big brass watch hangs from one antler, going tick-tock. {name} has come to stay for a week.',
  'On Monday night, Peony the hen has her bedtime: warm milk, three stretches and a whole story. “Every page, please,” she says. In the morning: one golden egg! Count: one.',
  'On Tuesday night, the same: milk, stretches, every page. In the morning: one more golden egg. Count: two. Thorvald taps his watch. “One a day? Far too slow!”',
  '“I want ALL the eggs, right NOW,” says Thorvald, “to build a golden clock tower so big the whole sky can hear it tick. If a story makes one egg, a fast story makes more!”',
  'On Wednesday night, he skips the middle of the story. “Once upon a time… and they all lived happily. The end!” Peony frowns. In the morning: one tiny white egg. Not gold at all.',
  'On Thursday night, he skips the milk. He skips the stretches. He skips the whole story. “The end! Goodnight!” In the morning: no egg. Just a grumpy hen with droopy eyes.',
  'On Friday night, Thorvald has a new idea. “The gold must be hidden in her nest!” He digs through it, straw by straw, with his big hooves. He finds straw, a button and an old sock.',
  'Now Peony has no nest, no story and no sleep. She tucks her head under her wing. Then off Peony waddles, across the moonlit garden, to {name}’s little tent. Cluck. Goodbye.',
  'On Saturday, there is no hen and no egg. Count: zero. The farmhouse is so quiet that Thorvald can hear his watch. Tick… tock… tick. It sounds very lonely.',
  '{name} asks one small question: “What did you do on Monday that you didn’t do on Thursday?” Thorvald thinks. He looks at his watch. Then he thinks some more.',
  '“The whole story,” he says. “Every page.” He walks to the tent and says sorry to Peony. Then he builds a brand-new nest, straw by straw. You cannot hurry a nest.',
  'On Saturday night, Thorvald puts his watch in a drawer, so it can’t tick at him. Warm milk. One stretch, two stretches, three. Then the story, every page, slowly.',
  'He does all the voices, even the squeaky mouse and the rumbly bear. Peony yawns. {name} yawns. And Thorvald yawns the biggest, slowest moose yawn ever.',
  'On Sunday morning, there is one golden egg in the new nest. Then… crack! Out pops a tiny, fluffy golden chick. Cheep! Nobody expected that. Not even Peony.',
  '“One a day is plenty,” says Thorvald softly. “When I grabbed for everything at once, I lost what I had. And this little chick is better than any clock.”',
  'On Sunday night, Thorvald reads every page to Peony, the chick and {name}. Slowly. Softly. The watch sleeps in its drawer. Goodnight, Peony. Goodnight, little chick. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Thorvald Hurrybottom the moose hurries through everything. He eats pudding first. He reads the last page first. His big brass watch hangs from one antler, going tick-tock, tick-tock. {name} has come to stay on Tick-Tock Hill for a week.',
  'On Monday night, Peony the hen has her bedtime: warm milk, three stretches and a whole story. “Every page, please,” she says, and fluffs up. In the morning: one golden egg! Count: one.',
  'On Tuesday night, the same: milk, stretches, every page. In the morning: one more golden egg, warm as toast. Count: two. Thorvald taps his watch. “One a day? Far too slow!”',
  '“I want ALL the eggs, right NOW,” says Thorvald, “to build a golden clock tower so big the whole sky can hear it tick. If a slow story makes one egg, a fast story must make lots!”',
  'On Wednesday night, he skips the middle of the story. “Once upon a time… and they all lived happily ever after. The end!” Peony frowns. In the morning: one tiny white egg. Not gold at all.',
  'On Thursday night, he skips the milk. He skips the stretches. He skips the whole story. “The end! Goodnight! Lay!” In the morning: no egg. Just a grumpy hen with droopy eyes.',
  'On Friday night, Thorvald has a brand-new idea. “The gold must be hidden inside her nest!” He digs through it, straw by straw, with his big hooves. He finds straw, a button and an old sock.',
  'Now Peony has no nest, no story and no sleep. She tucks her head under her wing. Then off Peony waddles, across the moonlit garden, to {name}’s little tent. Cluck. Goodbye, Thorvald.',
  'On Saturday, there is no hen and no egg. Count: zero. The farmhouse is so quiet that Thorvald can hear his watch. Tick… tock… tick. It is the loneliest sound he has ever heard.',
  '{name} asks one small question: “What did you do on Monday that you didn’t do on Thursday?” Thorvald thinks. He looks at his watch. He looks at the empty nest. Then he thinks some more.',
  '“The whole story,” he says. “Every page.” He walks to the tent and says sorry to Peony, properly. Then he builds a brand-new nest, straw by straw. It turns out you cannot hurry a nest.',
  'On Saturday night, Thorvald puts his watch in a drawer, so it can’t tick at him. Warm milk. One stretch, two stretches, three. Then the story, every single page, slowly.',
  'He does all the voices, even the squeaky mouse and the rumbly bear. Peony yawns. {name} yawns. And Thorvald yawns the biggest, slowest moose yawn that Tick-Tock Hill has ever seen.',
  'On Sunday morning, there is one golden egg in the new nest. Then… crack! Out pops a tiny, fluffy golden chick. Cheep! Nobody expected that. Not even Peony, who has to sit down.',
  '“One a day is plenty,” says Thorvald softly. “When I grabbed for everything at once, I nearly lost everything I had. And this little chick is better than any clock tower.”',
  'On Sunday night, Thorvald reads every page to Peony, the chick and {name}. Slowly. Softly. The watch sleeps in its drawer. Goodnight, Peony. Goodnight, little chick. Goodnight, Tick-Tock Hill.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Thorvald Hurrybottom the moose hurries through absolutely everything. He eats pudding first. He reads the last page of every book first. His big brass watch hangs from one antler, going tick-tock, tick-tock, all day long. {name} has come to stay on Tick-Tock Hill for a week.',
  'On Monday night, Peony the hen has her bedtime: warm milk, three stretches and a whole story. “Every page, please,” she says, fluffing up her speckles. In the morning, in her nest: one golden egg! Count: one.',
  'On Tuesday night, the same: milk, stretches, every page. In the morning: one more golden egg, warm as toast and shiny as a spoon. Count: two. Thorvald taps his watch. “One a day? Far, far too slow!”',
  '“I want ALL the eggs, right NOW,” says Thorvald, “to build a golden clock tower so enormous the whole sky can hear it tick. If a slow story makes one egg, then surely a fast story makes lots!”',
  'On Wednesday night, he skips the whole middle of the story. “Once upon a time… and they all lived happily ever after. The end!” Peony frowns. In the morning: one tiny white egg, the size of a grape. Not gold at all.',
  'On Thursday night, he skips the milk. He skips the stretches. He skips the whole story. “The end! Goodnight! Lay!” In the morning: no egg whatsoever. Just a grumpy, crumpled hen with droopy eyes.',
  'On Friday night, Thorvald has a brand-new idea. “The gold must be hidden inside her nest, like a little gold mine!” He digs through it, straw by straw, with his big clumsy hooves. He finds straw, a button and an old sock.',
  'Now Peony has no nest, no story and no sleep. She tucks her head under her wing. Then off Peony waddles, across the moonlit garden, all the way to {name}’s little tent. Cluck. Goodbye, Thorvald.',
  'On Saturday, there is no hen and no egg. Count: zero. The farmhouse is so quiet that Thorvald can hear his own watch. Tick… tock… tick. It is the loneliest sound he has ever heard, and he sits down on the step.',
  '{name} asks one small question: “What did you do on Monday that you didn’t do on Thursday?” Thorvald thinks. He looks at his watch. He looks at the empty, messy nest. Then he thinks some more, for once without hurrying.',
  '“The whole story,” he says at last. “Every page.” He walks to the tent and says sorry to Peony, properly. Then he builds a brand-new nest, straw by straw, and it turns out you simply cannot hurry a nest.',
  'On Saturday night, Thorvald puts his watch in a drawer, so it can’t tick at him. Warm milk. One stretch, two stretches, three. Then the story, every single page, slowly, with his finger under the words.',
  'He does all the voices, even the squeaky mouse and the rumbly old bear. Peony yawns. {name} yawns. And Thorvald yawns the biggest, slowest, droopiest moose yawn that Tick-Tock Hill has ever seen.',
  'On Sunday morning, there is one golden egg in the new nest. Then… crack! Out pops a tiny, fluffy golden chick, blinking at the world. Cheep! Nobody expected that. Not even Peony, who has to sit down.',
  '“One a day is plenty,” says Thorvald softly, stroking the chick with one careful hoof. “When I grabbed for everything at once, I nearly lost everything I had. And this little chick is better than any clock tower.”',
  'On Sunday night, Thorvald reads every page to Peony, the chick and {name}. Slowly. Softly. The watch sleeps in its drawer, quiet at last. Goodnight, Peony. Goodnight, little chick. Goodnight, Tick-Tock Hill.',
];

export default {
  id: 'thorvald-hurrybottom-skips-to-the-end',
  title: 'Thorvald Hurrybottom Skips to the End',
  mood: 'bedtime',
  genre: 'fablesEnough',
  voice: 'counting-days',
  touches: ['grumpy-heart', 'counting-along', 'slow-down'],
  source: { tale: 'The Hen and the Golden Eggs', origin: 'Aesop’s Fables (Townsend no. 169)' },
  blurb:
    'Peony the hen lays one golden egg a night, but only after her WHOLE bedtime story. Thorvald the moose skips to the end of everything. Count the days with {name} and see what happens when a moose in a hurry starts skipping pages.',
  lesson: 'Grabbing for everything at once can lose you the good thing you already have.',
  artStyle:
    'Soft gouache with chalky pastel texture on warm grey-blue paper, rounded shapes and lots of cosy lamplight, like a quiet old storybook. Palette: lavender night, butter yellow lamplight, moss green, brick red and egg gold. Tick-Tock Hill is a small round hill on a little planet with two small moons, topped by a crooked red farmhouse with a round porthole window, a vegetable patch and a garden where the child’s small striped tent glows like a lantern. Each day’s name appears in a little chalkboard banner at the top of the page, with an egg tally underneath. Thorvald Hurrybottom is a tall, gangly brown moose in a green tartan dressing gown with the belt trailing, with a big brass pocket watch dangling from his left antler on a chain; when he hurries, motion lines and tiny “tick” marks fly off him, and the book in his hooves is always open at the last page. Peony Puddleplume is a plump brown hen covered in cream speckles, with a floppy red comb that droops over one eye when she is tired, and fluffy feathered feet; her nest is a round straw nest in an apple crate. Her golden eggs glow softly. The chick is tiny, round and golden-fluffy. Calm, cosy and gently funny.',
  scenes: [
    'Tick-Tock Hill at dusk: Thorvald eating pudding before soup and reading a book from the back, watch swinging from his antler; the child arriving with a backpack.',
    'Monday banner: Peony in her nest with warm milk, stretching, while the child reads a whole story; next morning one golden egg.',
    'Tuesday banner: two golden eggs in a bowl; Thorvald frowning at his watch.',
    'Thorvald sketching a gigantic golden clock tower on a chalkboard, with eggs drawn all over it.',
    'Wednesday banner: Thorvald flipping from the first page to the last; Peony frowning; a tiny white egg.',
    'Thursday banner: Thorvald shouting “The end!” at the door; next morning an empty nest and a droopy-eyed hen.',
    'Friday banner: Thorvald digging through the nest; straw flying, a button and a sock on top of the pile.',
    'Peony waddling across the moonlit garden with her head under her wing toward the glowing tent.',
    'Saturday banner, tally zero: Thorvald alone on the step; the watch’s tick drawn as big lonely letters.',
    'The child asking a question; Thorvald with a thought bubble showing Monday’s milk, stretches and whole book.',
    'Thorvald saying sorry at the tent, then building a new nest straw by straw with the child.',
    'Thorvald putting his watch in a drawer, then reading slowly to Peony with his finger under the words.',
    'Everyone yawning: Thorvald doing a squeaky mouse voice; Peony’s comb drooping; the child curled up.',
    'Sunday banner: a golden egg cracking, a tiny golden chick blinking; Peony sitting down in surprise.',
    'Thorvald gently stroking the chick with one hoof; the clock-tower drawing rubbed off the chalkboard.',
    'Sunday night: Thorvald reading the whole book by lamplight to Peony, the chick and the sleepy child; the drawer shut.',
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
      ask: 'Thorvald wants to read faster! What should {name} tell him?',
      options: [
        {
          icon: '🐢',
          label: 'Slow is nice',
          line: '“Slow is nice,” says {name}. Thorvald is not listening.',
        },
        {
          icon: '📖',
          label: 'She likes every page',
          line: '“She likes every page,” says {name}. Thorvald is not listening.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'What soft thing should {name} tuck into Peony’s new nest?',
      options: [
        {
          icon: '🪶',
          label: 'A soft feather',
          line: '{name} tucks a soft feather into the nest.',
        },
        {
          icon: '🧦',
          label: 'A woolly sock',
          line: '{name} tucks a woolly sock into the nest.',
        },
      ],
    },
  ],
} satisfies StarterStory;
