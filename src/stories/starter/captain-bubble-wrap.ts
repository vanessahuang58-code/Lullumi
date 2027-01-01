import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Captain Bubble Wrap! Boing!',
  'Pop, pop! The kids pop him.',
  '“Do you like that?” asks {name}.',
  'Whoosh! A big wind!',
  'Boing! Catch! Boing! Catch!',
  'Uh-oh! A giant egg rolls!',
  '“No bounce left!”',
  'Bring soft things!',
  'Pillows! Teddies! A big pile!',
  'Flump! Crack! Peep!',
  '“Sorry,” say the kids.',
  'A new suit! Hooray!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Captain Bubble Wrap is a superhero. His suit is made of soft bubbles. When things fall, he bounces up and catches them. Boing!',
  'The kids love to pop the bubbles on his suit. Pop, pop! But every time a bubble pops, he can’t bounce as high.',
  'Captain Bubble Wrap looks sad. “Do you like it when they pop your bubbles?” asks {name}. “Not really,” he says.',
  'Then a big wind blows through the town. Whoosh! Flowerpots, cakes and hats all start to fall!',
  'Boing! Boing! Captain Bubble Wrap catches them all. But more bubbles pop. Now his suit is almost flat.',
  'Oh no! Look at Egg Hill! A giant egg is rolling down the hill. It’s going to crash!',
  '“I can’t catch it!” says Captain Bubble Wrap. “My bubbles are all popped. I can’t bounce!”',
  '{name} has an idea. “The egg needs something soft to land on. Let’s all bring soft things!”',
  'So everyone brings pillows, blankets and teddy bears. They put them in a big, soft pile at the bottom of the hill.',
  'The egg rolls down and lands in the soft pile. FLUMP! It’s safe! Then, crack! Out comes a baby ostrich. Peep!',
  '“We’re sorry we popped your bubbles,” say the kids. “Next time, we’ll ask you first.” “Thank you,” he says.',
  'Then everyone helps to make him a new suit with lots of bubbles. And the baby ostrich is his new helper. Peep!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Captain Bubble Wrap is a superhero in a squishy bubble-wrap suit. When things fall, he bounces over and catches them. Boing!',
  'But the kids in Star City love to pop his bubbles. Pop, pop, pop! He smiles politely, but every pop makes him a little less bouncy.',
  '{name} sees him wince. “Do you like it when they pop your bubbles?” He sighs. “Not really. But I don’t want to be grumpy.”',
  'Then it’s Clumsy Day! A huge wind whooshes through town. Flowerpots wobble, cakes slide and hats fly. Everything is falling!',
  'Boing! Boing! Boing! Captain Bubble Wrap catches them all. But now his suit is flat. He has hardly any bubbles left.',
  'Then someone shouts, “Look!” A giant moon-ostrich egg is rolling down Egg Hill, faster and faster, toward the town square!',
  'Captain Bubble Wrap pats his flat suit. “I don’t have enough bounce left to catch it!” he says.',
  '{name} has an idea. “Everyone here popped one of his bubbles. So let’s each give back something soft!”',
  'Everyone runs home and brings pillows, cushions, teddies and blankets. Luna and Lumi help pile them up, high and squishy.',
  'The egg rolls off the end of the hill and flies through the air. FLUMP! It lands in the pile. Crack… crack… PEEP! A baby moon-ostrich!',
  'The kids hang their heads. “Sorry, Captain. From now on, we’ll ask before we pop.” He smiles. “Thank you. That means a lot.”',
  'Then everyone helps make him a brand-new bubbly suit. And the baby moon-ostrich becomes his very first sidekick. Peep, peep!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Captain Bubble Wrap is a superhero in a squishy suit made entirely of bubble wrap. Whenever something falls, he bounces over and catches it. Boing! Nothing ever breaks in Star City.',
  'But the kids in Star City love popping his bubbles. Pop, pop, POP! Captain Bubble Wrap always smiles politely, but every single pop makes him a little less bouncy.',
  '{name} notices him wince. “Captain, do you actually like it when they pop your bubbles?” He sighs a squishy sigh. “Not really. But I don’t want to be grumpy and spoil their fun.”',
  'Then it’s Clumsy Day! A huge wind whooshes through town. Flowerpots wobble off windowsills, a wedding cake slides off a table, and Grandpa Bert’s hat flies straight off his head. Everything is falling!',
  'Boing! Boing! Boing! Captain Bubble Wrap bounces all over town and catches every single thing. But by the end, his suit is as flat as a pancake. He has hardly any bubbles left.',
  'Then someone shouts, “Look up there!” A giant moon-ostrich egg has rolled out of its nest on top of Egg Hill, and it’s rolling faster and faster toward the town square!',
  'Captain Bubble Wrap pats his flat, crinkly suit. “Oh no,” he says. “I don’t have enough bounce left to catch something that big!”',
  '{name} has an idea. “Listen, everyone! Every one of us popped one of Captain Bubble Wrap’s bubbles. So now, let’s each give back something soft!”',
  'Everyone runs home and comes back with pillows, cushions, teddies, beanbags and fluffy blankets. Luna and Lumi help pile them up, higher and squishier, right where Nova says the egg will land.',
  'The egg rolls off the end of the hill and flies through the air. FLUMP! It lands right in the middle of the soft pile. Crack… crack… PEEP! Out pops a fluffy baby moon-ostrich!',
  'The kids hang their heads. “We’re sorry, Captain. We didn’t think about how it felt. From now on, we’ll ask before we pop.” He smiles. “Thank you. That means a lot to me.”',
  'Then everyone helps make him a brand-new suit with the bounciest bubbles ever. And the baby moon-ostrich becomes his very first sidekick. Peep, peep, boing!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Captain Bubble Wrap is a superhero in a squishy suit made entirely of bubble wrap. Whenever something falls, he bounces over and catches it. Boing! Nothing ever breaks in Star City while he’s around.',
  'But the kids in Star City love popping his bubbles. Pop, pop, POP! Captain Bubble Wrap always smiles politely, but every single pop makes him a little bit less bouncy.',
  '{name} notices him wince. “Captain, do you actually like it when they pop your bubbles?” He sighs a squishy sigh. “Not really. But I don’t want to be grumpy and spoil everyone’s fun.”',
  'Then it’s Clumsy Day! A huge wind whooshes through town. Flowerpots wobble off windowsills, a wedding cake slides off a table, and Grandpa Bert’s hat flies straight off his head. Everything is falling at once!',
  'Boing! Boing! Boing! Captain Bubble Wrap bounces all over town and catches every single thing. But by the end, his suit is as flat as a pancake. He has hardly any bubbles left at all.',
  'Then someone shouts, “Look up there!” A giant moon-ostrich egg has rolled out of its nest on top of Egg Hill, and it’s rolling faster and faster toward the town square!',
  'Captain Bubble Wrap pats his flat, crinkly suit. “Oh no,” he says. “I don’t have nearly enough bounce left to catch something that big!”',
  '{name} has an idea. “Listen, everyone! Every one of us popped one of Captain Bubble Wrap’s bubbles. So now, let’s each give back something soft, to help him!”',
  'Everyone runs home and comes back with pillows, cushions, teddies, beanbags and fluffy blankets. Luna and Lumi help pile them up, higher and squishier, right where Nova calculates the egg will land.',
  'The egg rolls off the end of the hill and flies through the air, spinning. FLUMP! It lands right in the middle of the soft pile. Crack… crack… PEEP! Out pops a fluffy baby moon-ostrich!',
  'The kids hang their heads. “We’re sorry, Captain. We didn’t think about how it felt for you. From now on, we’ll ask before we pop.” He smiles. “Thank you. That means a lot to me.”',
  'Then everyone helps make him a brand-new suit with the bounciest bubbles ever. And the baby moon-ostrich becomes his very first sidekick, with a tiny bubble-wrap cape. Peep, peep, boing!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Captain Bubble Wrap is a superhero in a squishy suit made entirely of bubble wrap. Whenever something falls, he bounces over and catches it. Boing! Nothing ever breaks in Star City while he’s around, not even a teacup.',
  'But the kids in Star City love popping his bubbles. Pop, pop, POP! Captain Bubble Wrap always smiles politely, but every single pop makes him a little bit less bouncy than before.',
  '{name} notices him wince. “Captain, do you actually like it when they pop your bubbles?” He sighs a long, squishy sigh. “Not really. But I don’t want to be grumpy and spoil everyone’s fun.”',
  'Then it’s Clumsy Day! A huge wind whooshes through town. Flowerpots wobble off windowsills, a three-layer wedding cake slides off a table, and Grandpa Bert’s hat flies straight off his head. Everything is falling at once!',
  'Boing! Boing! Boing! Captain Bubble Wrap bounces all over town and catches every single thing, even the cake, without losing a crumb. But by the end, his suit is as flat as a pancake. He has hardly any bubbles left at all.',
  'Then someone shouts, “Look up there!” A giant moon-ostrich egg has rolled out of its nest on top of Egg Hill, and it’s rolling faster and faster toward the town square!',
  'Captain Bubble Wrap pats his flat, crinkly suit. “Oh no,” he says quietly. “I don’t have nearly enough bounce left to catch something that big.”',
  '{name} has an idea. “Listen, everyone! Every one of us popped one of Captain Bubble Wrap’s bubbles. So now, let’s each give back something soft, to help him the way he always helps us!”',
  'Everyone runs home and comes back with pillows, cushions, teddies, beanbags and fluffy blankets. Luna and Lumi help pile them up, higher and squishier, right where Nova calculates the egg will land.',
  'The egg rolls off the end of the hill and flies through the air, spinning slowly. FLUMP! It lands right in the middle of the soft pile. Crack… crack… PEEP! Out pops a fluffy baby moon-ostrich, blinking!',
  'The kids hang their heads. “We’re sorry, Captain. We didn’t think about how it felt for you. From now on, we’ll always ask before we pop.” He smiles. “Thank you. That means a lot to me.”',
  'Then everyone helps make him a brand-new suit with the bounciest bubbles ever. And the baby moon-ostrich becomes his very first sidekick, with a tiny bubble-wrap cape of its own. Peep, peep, boing!',
];

export default {
  id: 'captain-bubble-wrap',
  title: 'Captain Bubble Wrap',
  mood: 'daytime',
  genre: 'heroes',
  blurb:
    'Captain Bubble Wrap catches everything that falls in Star City, but everyone keeps popping his bubbles, so when a giant egg starts rolling, {name} finds a way for the town to give back.',
  lesson: 'Ask before you touch someone else’s things, and give back to the people who help you.',
  artStyle:
    'Bright, bold galaxy comic-book picture art in glowing gouache: Star City on a windy day under a purple sky, a round squishy superhero in a shiny bubble-wrap suit, falling flowerpots and a wedding cake, a giant speckled moon-ostrich egg rolling down a hill, a huge pile of pillows, teddies and blankets, a fluffy baby moon-ostrich, motion lines and sparkles, silly and warm, never scary. Lumi is a small orange fox with a softly glowing tail; Nova a fluffy grey cat; Luna a small grey wolf pup with a glowing gold star on her head. The child wears a little cape.',
  scenes: [
    'Captain Bubble Wrap in his shiny bubble-wrap suit bouncing to catch a falling vase.',
    'Kids popping his bubbles while he smiles politely.',
    'The child asking Captain Bubble Wrap how he feels; him sighing.',
    'A huge wind: flowerpots, a wedding cake and Grandpa Bert’s hat falling.',
    'Captain Bubble Wrap bouncing everywhere catching things; his suit going flat.',
    'A giant speckled moon-ostrich egg rolling down Egg Hill toward the square.',
    'Captain Bubble Wrap patting his flat suit, worried.',
    'The child calling to the crowd with an idea.',
    'Everyone bringing pillows, teddies and blankets; Luna and Lumi piling them; Nova pointing.',
    'The egg landing FLUMP in the pile and hatching a fluffy baby moon-ostrich.',
    'The kids saying sorry; Captain Bubble Wrap smiling.',
    'A brand-new bubbly suit; the baby moon-ostrich in a tiny bubble-wrap cape.',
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
      ask: 'What should {name} say to Captain Bubble Wrap: “It’s okay to tell them how you feel,” or “I’ll be your helper today”?',
      options: [
        {
          icon: '💬',
          label: '“Tell them how you feel”',
          line: '“It’s okay to tell them how you feel,” says {name}. He nods. “Maybe I will.”',
        },
        {
          icon: '🤝',
          label: '“I’ll be your helper”',
          line: '“I’ll be your helper today,” says {name}. He beams. “Deal, partner!”',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What soft thing should {name} bring for the pile: the biggest pillow, or a giant bag of marshmallows?',
      options: [
        {
          icon: '🛏️',
          label: 'Biggest pillow',
          line: '{name} drags over the biggest, fluffiest pillow in town. Flump!',
        },
        {
          icon: '🍡',
          label: 'Marshmallows',
          line: '{name} pours out a giant bag of marshmallows. Squishy and sweet!',
        },
      ],
    },
  ],
} satisfies StarterStory;
