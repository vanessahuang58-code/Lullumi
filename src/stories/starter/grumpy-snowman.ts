import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Snowman. “Hmph.”',
  'Crooked carrot. “Hmph.”',
  'Buttons? “Hmph.”',
  'A hat? “Hmph.”',
  'A dance? “Hmph.”',
  'A joke? “Hmph.”',
  'All alone.',
  '{name} asks.',
  '“A friend.”',
  'Pat, pat. Snow-dog!',
  'Side by side.',
  '“Hmph.” (Smile!)',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is a snowman. He stands in a front yard. He is very grumpy. “Hmph,” he says.',
  'His carrot nose isn’t straight. His scarf is itchy. And a bird sits on his nose! “Hmph.”',
  'The kids want to make him happy. So they give him three red buttons. But the buttons aren’t straight. “Hmph.”',
  'So the kids give him a tall hat. But it falls down over his eyes. Now he can’t see! “Hmph.”',
  'The kids do a big, stomping dance for him. But the snow flies all over him. “Hmph.”',
  'The kids tell him a joke. “What does a snowman call his kids? Chill-dren!” It’s a good joke. But he just says, “Hmph.”',
  'The kids give up and go in for lunch. Now the snowman is all alone.',
  'But {name} doesn’t go in. Nobody asked the snowman what HE wants! So {name} asks him. “What do you want?”',
  'The snowman doesn’t talk for a long time. Then he says, very quietly, “I want someone to stand next to.” He’s lonely!',
  'So {name} gets to work. {name} rolls the snow and pats it. It has four legs and a tail. It’s a snow-dog!',
  '{name} puts the snow-dog right next to the snowman. Now he isn’t alone.',
  'The snowman looks down at his new friend. “Hmph,” he says. But look at him! He’s smiling.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is a snowman. He lives in the front garden at number 12 Rookwood Lane. He is grumpy. “Hmph,” he says.',
  'His carrot is crooked. It points left. His scarf is itchy. A robin keeps sitting on his carrot. “Hmph.”',
  'The kids bring him buttons. Three shiny red ones. They put them on. They are not quite straight. “Hmph.”',
  'The kids bring him a hat. A tall, fancy hat. It slides down over his eyes. He cannot see. “Hmph.”',
  'The kids do a dance for him. A big stomping, spinning dance. Snow flies everywhere. Mostly on him. “Hmph.”',
  'The kids tell him a joke. “What do snowmen call their kids? Chill-dren!” It is a very good joke. “Hmph.”',
  'The kids go in for lunch. The snowman stands by himself. The robin flies off too. He watches it go.',
  '{name} stays. {name} does not bring buttons, or hats, or jokes. {name} just asks, “What do you want?”',
  'The snowman says nothing for a long time. Then, very quietly: “Someone to stand next to.” That is all.',
  'So {name} pats and rolls and scoops. Four legs. A tail. Two ears, not even. A pebble nose. A snow-dog.',
  '{name} sets the snow-dog right next to the snowman. Side by side. The snow-dog’s ears are crooked too.',
  'The snowman looks down at the snow-dog for a long time. “Hmph,” he says. (Look closely. He is smiling.)',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is a snowman. He lives in the front garden at number 12 Rookwood Lane, next to the mailbox. He is grumpy. He likes things to be just right. They are not. “Hmph,” he says.',
  'His carrot is crooked. It points to the left, toward the mailbox. His scarf is itchy. And a robin keeps landing on his carrot, which makes it more crooked. “Hmph.”',
  'The kids bring him buttons to cheer him up. Three shiny red buttons. They press them on, one, two, three. The buttons are not quite in a straight line. “Hmph,” says the snowman.',
  'The kids bring him a hat. A tall, fancy, black hat from the dress-up box. They put it on his head. It slides down slowly over both his eyes. Now he cannot see. “Hmph.”',
  'The kids do a dance for him. A big, stomping, spinning, arm-waving dance, right in front of him. Snow flies everywhere. Most of it lands on the snowman. “Hmph,” says the snowman, from under the snow.',
  'The kids tell him their very best joke. “What do snowmen call their kids? Chill-dren!” It is a very good joke. One of the kids laughs so hard she falls over. “Hmph,” says the snowman.',
  'The kids go inside for lunch. The snowman stands by himself in the garden. The robin flies away too, to the tree next door, where there are other robins. The snowman watches it go.',
  '{name} stays outside. {name} does not bring buttons, or a hat, or a joke. {name} just stands beside the snowman for a while. Then {name} asks, “What do you want?”',
  'The snowman says nothing for a long, long time. A car goes by. A dog barks somewhere. Then, very quietly, he says, “Someone to stand next to.” That is the most he has ever said.',
  'So {name} gets to work. Pat, roll, scoop. Four short legs. A fat curly tail. Two floppy ears, not quite even. A pebble nose. Two acorn-cap eyes. It is a snow-dog.',
  '{name} sets the snow-dog right next to the snowman, so close their sides nearly touch. Side by side. The snow-dog’s ears are crooked. Its tail is crooked. It does not seem to mind at all.',
  'The snowman looks down at the snow-dog for a long time. He looks at its crooked ears. He looks at its crooked tail. “Hmph,” he says. (Look closely at his face. He is smiling.)',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is a snowman. He lives in the front garden at number 12 Rookwood Lane, next to the mailbox. He is grumpy. He likes things to be just right, exactly so. They are not exactly so. “Hmph,” he says.',
  'His carrot is crooked. It points to the left, toward the mailbox. His scarf is itchy, and the itch is right where he cannot scratch. And a robin keeps landing on his carrot, which makes it even more crooked. “Hmph.”',
  'The kids bring him buttons to cheer him up. Three shiny red buttons from the sewing tin. They press them on, one, two, three. The buttons are not quite in a straight line. The middle one wanders. “Hmph,” says the snowman.',
  'The kids bring him a hat. A tall, fancy, black hat from the dress-up box, very grand. They reach up and put it on his head. It slides down, slowly, over both his eyes. Now he cannot see a thing. “Hmph.”',
  'The kids do a dance for him. A big, stomping, spinning, arm-waving dance, right in front of him. Snow flies everywhere. Most of it lands on the snowman. One kid’s boot flies off. “Hmph,” says the snowman, from under the snow.',
  'The kids tell him their very best joke. “What do snowmen call their kids? Chill-dren!” It is a very, very good joke. One of the kids laughs so hard she falls over backward into a snowdrift. “Hmph,” says the snowman.',
  'The kids go inside for lunch. The snowman stands by himself in the quiet garden. The robin flies away too, to the tree next door, where there are other robins chirping together. The snowman watches it go, all the way.',
  '{name} stays outside. {name} does not bring buttons, or a hat, or a joke. {name} just stands beside the snowman for a while, looking at the street the way he does. Then {name} asks, “What do you want?”',
  'The snowman says nothing for a long, long time. A car goes by. A dog barks somewhere far away. Then, very quietly, he says, “Someone to stand next to.” That is the most words he has ever said in a row.',
  'So {name} gets to work. Pat, roll, scoop, pat. Four short legs. A fat curly tail. Two floppy ears, not quite even. A pebble nose. Two acorn-cap eyes. It is a snow-dog, a little lopsided, and very friendly.',
  '{name} sets the snow-dog right next to the snowman, so close that their snowy sides nearly touch. Side by side. The snow-dog’s ears are crooked. Its tail is crooked. It does not seem to mind at all. Not one bit.',
  'The snowman looks down at the snow-dog for a long time. He looks at its crooked ears. He looks at its crooked tail. He looks at his own crooked carrot. “Hmph,” he says. (Look very closely at his face. He is smiling.)',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is a snowman. He lives in the front garden at number 12 Rookwood Lane, right next to the mailbox. He is grumpy. He likes things to be just right, neat and even, exactly so. Things are not exactly so. “Hmph,” he says.',
  'His carrot is crooked. It points to the left, toward the mailbox, as if it wants to post a letter. His scarf is itchy, and the itch is right where he cannot scratch. And a robin keeps landing on his carrot, which makes it even more crooked. “Hmph.”',
  'The kids bring him buttons to cheer him up. Three shiny red buttons from the sewing tin. They press them on carefully, one, two, three. The buttons are not quite in a straight line. The middle one wanders off to the side. “Hmph,” says the snowman.',
  'The kids bring him a hat. A tall, fancy, black hat from the dress-up box, very grand indeed. They stand on tiptoe and put it on his head. It slides down, slowly, slowly, over both his eyes. Now he cannot see a single thing. “Hmph.”',
  'The kids do a dance for him. A big, stomping, spinning, arm-waving dance, right in front of him, with singing. Snow flies everywhere. Most of it lands on the snowman. One kid’s boot flies off and lands on his hat. “Hmph,” says the snowman, from underneath it all.',
  'The kids tell him their very best joke. “What do snowmen call their kids? Chill-dren!” It is a very, very good joke, possibly the best joke on Rookwood Lane. One of the kids laughs so hard she falls over backward into a snowdrift. “Hmph,” says the snowman.',
  'The kids go inside for lunch. The snowman stands by himself in the quiet garden. The robin flies away too, to the tree next door, where a whole row of other robins are chirping together on one branch. The snowman watches it go, all the way.',
  '{name} stays outside. {name} does not bring buttons, or a hat, or a joke. {name} just stands beside the snowman for a while, quietly, looking out at the street the same way he does. Then {name} asks, simply, “What do you want?”',
  'The snowman says nothing for a long, long time. A car goes by, slowly, in the slush. A dog barks somewhere far away. Then, very quietly, he says, “Someone to stand next to.” It is the most words he has ever said in a row, and he looks a bit embarrassed.',
  'So {name} gets to work. Pat, roll, scoop, pat. Four short legs. A fat curly tail. Two floppy ears, not quite even, no matter how {name} pats them. A pebble nose. Two acorn-cap eyes. It is a snow-dog, a little lopsided, and very friendly-looking.',
  '{name} sets the snow-dog right next to the snowman, so close that their snowy sides nearly touch. Side by side, by the mailbox. The snow-dog’s ears are crooked. Its tail is crooked. It does not seem to mind at all. Not even one tiny bit.',
  'The snowman looks down at the snow-dog for a long time. He looks at its crooked ears. He looks at its crooked tail. Then he looks at his own crooked carrot. The robin comes back and lands on it. “Hmph,” he says. (Look very closely at his face. He is smiling.)',
];

export default {
  id: 'grumpy-snowman',
  title: 'The Grumpy Snowman',
  mood: 'daytime',
  genre: 'seasons',
  voice: 'deadpan',
  touches: ['grumpy-heart'],
  blurb:
    'The snowman at number 12 Rookwood Lane is grumpy. Buttons, a hat, a dance and a very good joke all get the same answer: “Hmph.” Then {name} asks the one question nobody else thought to ask.',
  lesson: 'Sometimes the kindest thing is to ask what someone really needs.',
  artStyle:
    'Dry, wintry, deadpan picture-book art in soft charcoal pencil and muted gouache on off-white paper, with lots of white space and very small facial changes doing all the work: a front garden on Rookwood Lane with a red mailbox, a picket fence and a bare tree, a stout snowman with two coal eyes, a carrot nose pointing firmly to the left, a scratchy green scarf, three slightly crooked red buttons and a too-big black hat. A plump robin perches on the carrot. Bundled kids in bright hats and mittens bring buttons, hats, dances and jokes. The snow-dog is lopsided, with uneven floppy ears, a curly tail, a pebble nose and acorn-cap eyes. Snow white, slate gray, mailbox red and scarf green. The last picture shows the tiniest upturn at the corner of the snowman’s mouth.',
  scenes: [
    'A snowman with a crooked carrot in a front garden on Rookwood Lane, by a red mailbox, frowning.',
    'Close-up: the crooked carrot pointing left, a robin perched on it, the itchy green scarf.',
    'Kids pressing three red buttons on in a wobbly line; the snowman unimpressed.',
    'A tall black hat sliding down over the snowman’s eyes.',
    'Kids doing a wild stomping dance; snow flying all over the snowman; a boot in the air.',
    'A kid laughing so hard she falls into a snowdrift; the snowman unchanged.',
    'The empty garden; the snowman alone, watching the robin fly to a branch full of robins.',
    'The child standing quietly beside the snowman, looking at the street, asking.',
    'The snowman saying, very quietly, “Someone to stand next to.”',
    'The child building a lopsided snow-dog with floppy uneven ears and a curly tail.',
    'The snow-dog sitting right beside the snowman, side by side by the mailbox.',
    'The snowman looking down at the snow-dog; the robin back on the carrot; the tiniest smile.',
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
      ask: 'The hat did not work. What should {name} and the kids try next?',
      options: [
        {
          icon: '💃',
          label: 'A dance',
          line: '“A dance!” says {name}. Everybody agrees. The snowman does not.',
        },
        {
          icon: '🎵',
          label: 'A song',
          line: '“A song!” says {name}. It turns into a dance. The snowman does not join in.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} name the snow-dog?',
      options: [
        {
          icon: '🧤',
          label: 'Mitten',
          line: '{name} names the snow-dog Mitten. Mitten says nothing. Mitten is snow.',
        },
        {
          icon: '🌰',
          label: 'Acorn',
          line: '{name} names the snow-dog Acorn. Acorn says nothing. Acorn is snow.',
        },
      ],
    },
  ],
} satisfies StarterStory;
