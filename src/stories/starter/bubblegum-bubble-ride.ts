import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Chew, chew, {name}!',
  'Blow! Big bubble!',
  'Up, up, up!',
  'Hold on, Lumi!',
  'Hi, giraffe!',
  'Peck, pigeons!',
  'Prickly roof!',
  'Pinch… pfffft!',
  'Boing! Safe!',
  'Bye, Grandma!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Grandma gives {name} some super stretchy bubblegum. “Don’t blow too hard!” she says.',
  '{name} chews the gum and blows a bubble. It gets bigger and bigger. Now it is bigger than {name}!',
  'Whoosh! The wind blows. The big bubble floats up like a balloon, and it lifts {name} into the sky!',
  'Lumi grabs {name}’s feet. Dream grabs Lumi’s tail. But the bubble lifts them up too! Now they are all flying.',
  'They float over the zoo. A tall giraffe thinks the bubble is candy. She gives it a big lick. Slurp!',
  'Some birds want to peck the bubble. Oh no, it could pop! {name} blows harder, and they float up, away from the birds.',
  'Oh no! The wind pushes them to a shop with a roof full of prickly cactuses! The prickles could pop the bubble!',
  '{name} has an idea. {name} lets a little air out of the bubble. Pffft! Now it gets smaller and starts to sink.',
  'Down, down they float, slowly. They land on a trampoline in the park. Boing! Everyone is safe.',
  'Then Grandma blows her own bubble. It is even bigger! Up she goes. Bye, Grandma!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At the fair, Grandma gives {name} a piece of her old-fashioned Super Stretch Bubblegum. “Don’t blow too hard,” she says.',
  '{name} chews and blows. The bubble gets bigger than a ball, bigger than a beach ball, bigger than {name}!',
  'Then a breeze comes, and WHOOSH! The giant pink bubble lifts {name} right up into the sky!',
  'Lumi the fox grabs {name}’s feet, and Dream the bunny grabs Lumi’s tail. Now they’re all flying! But the bubble is strong enough to carry them all.',
  'They float over the zoo. A tall giraffe stretches up and licks the bubble. Slurp! “Strawberry!” she says.',
  'A flock of pigeons tries to peck the bubble. Peck, peck! {name} blows harder, and the bubble zooms higher.',
  'Then the wind pushes them toward the cactus shop, which has a roof covered in prickly cactuses! One prickle could pop it!',
  '{name} remembers how balloons work. {name} pinches the end of the bubble and lets the air out slowly. Pfffft!',
  'Down, down they float, gently, and land on a trampoline in the park. BOING! Everyone is safe!',
  'Then Grandma blows her own bubble, even bigger, and floats away over the fair, still knitting!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At the summer fair, Grandma gives {name} a piece of her old-fashioned Super Stretch Bubblegum from a little tin. “Chew it well,” she says, “and don’t blow too hard!”',
  '{name} chews and chews, then blows. The pink bubble gets bigger than a ball, bigger than a beach ball, bigger than the coconut stall, bigger than {name}! Lumi the fox’s eyes go wide.',
  'Then a breeze comes along, and WHOOSH! The giant pink bubble lifts {name} right off the ground, up past the candyfloss stand and into the blue sky!',
  'Lumi leaps and grabs {name}’s feet. Dream the bunny leaps and grabs Lumi’s tail. Now they’re all dangling from the bubble in a long, wiggly line, floating over the fair!',
  'They drift over the zoo. A tall giraffe stretches up her long neck and gives the bubble a big lick. Slurp! “Mmm, strawberry,” she says. The monkeys cheer and throw bananas.',
  'Then a flock of pigeons spots the bubble and starts to peck it. Peck, peck, peck! “Shoo!” shouts {name}, and blows a bit more air in. The bubble zooms higher, away from the pigeons.',
  'But now the wind is pushing them straight toward Prickly Pete’s Cactus Shop, which has a roof covered in hundreds of spiky cactuses. “Uh-oh,” says Dream. “Bubbles and prickles do not mix!”',
  '{name} remembers how balloons work. The air came in through the end, so it can go out the same way. {name} carefully pinches the end of the bubble and lets a little air out. Pfffft!',
  'The bubble shrinks a little and sinks a little, then a little more. Down, down they float, gently, missing the cactus roof by a whisker, and land on a trampoline in the park. BOING! Everyone is safe!',
  'Grandma comes running, laughing. “I told you not to blow too hard!” Then she pops a piece of gum in her mouth, blows a bubble even bigger, and floats away over the fair, still knitting!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At the summer fair, Grandma gives {name} a piece of her old-fashioned Super Stretch Bubblegum from a little rusty tin. “Chew it well,” she says with a twinkle, “and whatever you do, don’t blow too hard!”',
  '{name} chews and chews, then blows. The pink bubble gets bigger than a ball, bigger than a beach ball, bigger than the coconut stall and bigger than {name}! Lumi the fox’s eyes go as wide as saucers.',
  'Then a breeze comes along, and WHOOSH! The giant pink bubble lifts {name} right off the ground, up past the candyfloss stand and the Ferris wheel and into the wide blue sky!',
  'Lumi leaps and grabs {name}’s feet. Dream the bunny leaps and grabs Lumi’s tail. Now they’re all dangling from the bubble in a long, wiggly line, floating high above the fair like a kite with a very strange tail!',
  'They drift over the zoo. A tall giraffe stretches her long neck as high as it will go and gives the bubble a big lick. Slurp! “Mmm, strawberry,” she says dreamily. The monkeys cheer and throw bananas.',
  'Then a flock of pigeons spots the bubble and starts to peck it. Peck, peck, peck! “Shoo! Shoo!” shouts {name}, and blows a bit more air in. The bubble zooms higher, leaving the grumbling pigeons behind.',
  'But now the wind is pushing them straight toward Prickly Pete’s Cactus Shop, which has a roof covered in hundreds of spiky cactuses. “Uh-oh,” says Dream, very quietly. “Bubbles and prickles do not mix!”',
  '{name} thinks fast and remembers how balloons work. The air came in through the end, so it can go out the same way. {name} carefully pinches the end of the bubble and lets out just a little air. Pfffft!',
  'The bubble shrinks a little and sinks a little, then a little more. Down, down they float, slowly and gently, missing the cactus roof by a whisker, and land on a big trampoline in the park. BOING! Everyone is safe!',
  'Grandma comes running across the park, laughing. “I told you not to blow too hard!” Then she pops a piece of gum in her own mouth, blows a bubble even bigger than {name}’s, and floats away over the fair, still knitting!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'At the summer fair, Grandma gives {name} a piece of her old-fashioned Super Stretch Bubblegum from a little rusty tin that rattles. “Chew it well,” she says with a twinkle, “and whatever you do, don’t blow too hard. This is the strong stuff!”',
  '{name} chews and chews, then blows. The pink bubble gets bigger than a ball, bigger than a beach ball, bigger than the coconut stall and finally bigger than {name}! Lumi the fox’s eyes go as wide as saucers, and Dream’s ears stand straight up.',
  'Then a breeze comes along, and WHOOSH! The giant pink bubble lifts {name} right off the ground, up past the candyfloss stand and the top of the Ferris wheel and into the wide blue summer sky!',
  'Lumi leaps and grabs {name}’s feet. Dream the bunny leaps and grabs Lumi’s tail. Now they’re all dangling from the bubble in a long, wiggly line, floating high above the fair like a kite with a very strange tail!',
  'They drift slowly over the zoo. A tall giraffe stretches her long neck as high as it will go and gives the bubble a big, slow lick. Slurp! “Mmm, strawberry,” she says dreamily. The monkeys cheer, swing from their ropes and throw bananas.',
  'Then a flock of hungry pigeons spots the shiny bubble and starts to peck at it. Peck, peck, peck! “Shoo! Shoo!” shouts {name}, and blows a bit more air in. The bubble zooms higher, leaving the grumbling pigeons far behind.',
  'But now the wind is pushing them straight toward Prickly Pete’s Cactus Shop, which has a roof covered in hundreds and hundreds of spiky cactuses. “Uh-oh,” says Dream, very quietly. “Bubbles and prickles really do not mix!”',
  '{name} thinks fast and remembers how balloons work. The air came in through the end of the bubble, so it can go out the very same way. {name} carefully pinches the end of the bubble between finger and thumb and lets out just a little air. Pfffft!',
  'The bubble shrinks a little and sinks a little, then a little more. Down, down they float, slowly and gently, missing the cactus roof by a single whisker, and land on a big trampoline in the park. BOING! BOING! Everyone is safe and giggling!',
  'Grandma comes running across the park, laughing so hard she has to hold her hat. “I told you not to blow too hard!” Then she pops a piece of gum in her own mouth, blows a bubble even bigger than {name}’s, and floats away over the fair, still calmly knitting!',
];

export default {
  id: 'bubblegum-bubble-ride',
  title: 'The Bubblegum Bubble Ride',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    '{name} blows a bubble with Grandma’s Super Stretch Bubblegum. It gets bigger and bigger until WHOOSH! It lifts {name}, Lumi and Dream right up into the sky, toward a roof full of cactuses!',
  lesson:
    'When things get out of hand, think about how they started; that’s often how to undo them.',
  artStyle:
    'Bright, bouncy fever-dream picture-book art with exaggerated scale and dizzy aerial views: a summer fair with candyfloss, a coconut stall and a Ferris wheel, a gigantic glossy pink bubblegum bubble lifting a child, with a fox and a bunny dangling below in a wiggly chain like a kite tail, a giraffe licking the bubble, monkeys throwing bananas, pigeons pecking, a cactus shop roof bristling with hundreds of spiky cactuses, a gentle descent onto a park trampoline, a grandma floating away under her own enormous bubble while knitting. Bubblegum pink, sky blue, fair-stripe reds and cactus green. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Silly, sunny and clear.',
  scenes: [
    'A summer fair; Grandma handing the child bubblegum from a little tin; Lumi the orange fox and Dream the white bunny watching.',
    'The child blowing an enormous pink bubble bigger than the coconut stall.',
    'The bubble lifting the child up past the Ferris wheel into the sky.',
    'Lumi holding the child’s feet and Dream holding Lumi’s tail, dangling like a kite tail.',
    'Floating over the zoo; a giraffe licking the bubble; monkeys cheering.',
    'Pigeons pecking the bubble; the child blowing more air in to zoom higher.',
    'The wind pushing them toward a cactus shop roof covered in spiky cactuses.',
    'The child carefully pinching the end of the bubble, letting air out with a pfffft.',
    'A gentle landing on a park trampoline; everyone bouncing safely.',
    'Grandma laughing, then floating away under an even bigger bubble while knitting.',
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
      ask: 'What should {name} call down to the people at the fair: “Hello down there!” or “Look, no hands!”?',
      options: [
        {
          icon: '👋',
          label: 'Hello down there!',
          line: '“Hello down there!” calls {name}. Everyone at the fair waves up, amazed.',
        },
        {
          icon: '🙌',
          label: 'Look, no hands!',
          line: '“Look, no hands!” jokes {name}, holding on tight with both hands. Everyone laughs.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What should {name} do as they float higher: count the clouds, or look for Grandma below?',
      options: [
        {
          icon: '☁️',
          label: 'Count clouds',
          line: '{name} counts clouds: one, two, three… then notices where the wind is taking them.',
        },
        {
          icon: '👵',
          label: 'Look for Grandma',
          line: '{name} spots Grandma waving far below… then notices where the wind is taking them.',
        },
      ],
    },
  ],
} satisfies StarterStory;
