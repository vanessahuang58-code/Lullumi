import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Lunch, {name}!',
  'Squirt! Grow!',
  'Taller!',
  'Up the roof!',
  'Into the clouds!',
  'Birds! A plane!',
  'Wobble, wobble!',
  'No top!',
  'Bread on top! Stop!',
  'Hat sandwich!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}, Grandpa, Lumi and Dream are making sandwiches for a picnic.',
  'Grandpa has some new mustard. He squirts it on his sandwich. Squirt! A slice of cheese pops up all by itself! It’s magic mustard!',
  'Every squirt adds one more layer. Squirt! Pickles! Squirt! Lettuce! The sandwich keeps growing taller and taller!',
  'Now the sandwich won’t stop growing! It gets so tall that it pokes a hole in the roof!',
  'Up and up it goes, past the trees. Now the top is in the clouds!',
  'Some birds make a nest in the lettuce. A plane has to fly around it!',
  'Uh-oh! The sandwich is so tall that it starts to lean over. Wobble, wobble! What if it falls on the town?',
  '{name} looks up and sees something. “There’s no bread on top! It keeps growing because it isn’t finished. A sandwich needs a top!”',
  'So Lumi climbs all the way up and puts a slice of bread on top. Plop! Now the sandwich is finished. It stops growing!',
  'The whole town comes to help eat it. Then, squirt! Some mustard lands on Grandpa’s hat. Oh no! Now his hat is turning into a sandwich!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s picnic day. {name}, Grandpa, Lumi the fox and Dream the bunny are making sandwiches in the kitchen.',
  'Grandpa squirts his new mustard from the market. Squirt! A slice of cheese appears all by itself! It’s magic mustard! Squirt! A pickle!',
  'Every squirt adds a new layer: tomato, lettuce, ham, jam, more cheese! The sandwich grows taller than Grandpa!',
  'It pushes up through the ceiling, then through the roof. Neighbors come out to stare. “Is that a sandwich?”',
  'Higher and higher it grows, past the treetops and into the clouds. It’s as tall as a tower!',
  'Birds build nests in the lettuce. A little airplane flies around it, and the pilot waves.',
  'Then the sandwich starts to lean toward the town square. Wobble, wobble! Everyone runs! It’s going to fall!',
  '{name} looks up and notices something. “It has no top slice of bread! It keeps growing because it isn’t finished. A sandwich needs a lid!”',
  'Lumi climbs all the way up and drops a slice of bread on top. PLOP. Now the sandwich is finished, so it stops growing at last.',
  'The whole town has a giant picnic. Then the mustard squirts one more time, right onto Grandpa’s hat!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s picnic day, and the sun is shining. {name}, Grandpa, Lumi the fox and Dream the bunny are in the kitchen, making sandwiches. Grandpa has a new bottle of mustard from the market. The label says “Never-Ending.”',
  'Grandpa squirts the mustard on a slice of bread. Squirt! A slice of cheese appears all by itself! Squirt! A pickle! “Oh my,” says Grandpa. “Very fancy mustard.”',
  'Every squirt adds a new layer, faster and faster: tomato, lettuce, ham, jam, more cheese, a fried egg, a pancake. Soon the sandwich is taller than Grandpa, and still growing!',
  'It pushes right up through the kitchen ceiling, through the bedroom and out through the roof. The neighbors come out in their slippers to stare. “Is that a… sandwich?”',
  'Higher and higher it grows, past the treetops, past the church spire and up into the fluffy clouds. It’s as tall as a tower now, and it smells of pickles for miles.',
  'Birds build nests in the lettuce. A squirrel moves into the cheese. A little yellow airplane flies right around it, and the pilot takes a bite on the way past.',
  'Then the giant sandwich starts to lean. It sways toward the town square, where the market is. Wobble, wobble, creak! “It’s going to fall!” shouts the mayor. Everyone runs!',
  '{name} squints up at the very top and notices something. “It has no top slice of bread!” {name} says. “A sandwich isn’t finished without a lid. That’s why it won’t stop!”',
  'So Lumi takes the last slice of bread, climbs all the way up the wobbly sandwich, past the nests and the squirrel, and drops it on top. PLOP. The sandwich gives a happy sigh and stops growing.',
  'That afternoon, the whole town shares the biggest picnic ever, slice by slice. Then the bottle of mustard goes squirt, one last time, right onto Grandpa’s hat. And the hat starts to grow a sandwich!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s picnic day, and the sun is shining over the little town. {name}, Grandpa, Lumi the fox and Dream the bunny are in the kitchen, making sandwiches. Grandpa has a new bottle of mustard from the market. The label says, in curly writing, “Never-Ending.”',
  'Grandpa squirts the mustard on a slice of bread. Squirt! A slice of cheese appears all by itself, right on top! Squirt! A pickle! “Oh my,” says Grandpa, peering over his glasses. “Very fancy mustard indeed.”',
  'Every squirt adds a new layer, faster and faster: tomato, lettuce, ham, jam, more cheese, a fried egg, a pancake and a single strawberry. Soon the sandwich is taller than Grandpa, and it is still growing!',
  'It pushes right up through the kitchen ceiling, through the bedroom above and out through the roof, scattering tiles. The neighbors come out in their dressing gowns and slippers to stare. “Is that a… sandwich?”',
  'Higher and higher it grows, past the treetops, past the church spire and up into the fluffy white clouds. It’s as tall as a tower now, and the whole town smells of pickles for miles around.',
  'Birds build nests in the crunchy lettuce. A squirrel moves into a hole in the cheese. A little yellow airplane flies right around it in a loop, and the pilot leans out and takes a bite on the way past.',
  'Then the giant sandwich starts to lean. It sways slowly toward the town square, where the market stalls are. Wobble, wobble, creeeak! “It’s going to fall!” shouts the mayor, dropping her ice cream. Everyone runs!',
  '{name} squints up at the very, very top and notices something important. “It has no top slice of bread!” {name} says. “A sandwich isn’t finished without a lid. It doesn’t know it’s done. That’s why it won’t stop growing!”',
  'So Lumi takes the very last slice of bread, climbs all the way up the wobbly sandwich, past the nests and the squirrel and the plane, and drops it carefully on top. PLOP. The sandwich gives a happy little sigh and stops growing.',
  'That afternoon, the whole town shares the biggest picnic in history, slice by slice, layer by layer. Then the bottle of mustard goes squirt, one last time, right onto Grandpa’s hat. And the hat starts to grow a sandwich!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s picnic day, and the sun is shining over the sleepy little town. {name}, Grandpa, Lumi the fox and Dream the bunny are in the kitchen, making sandwiches for the park. Grandpa has a new bottle of mustard from a mysterious stall at the market. The label says, in curly golden writing, “Never-Ending.”',
  'Grandpa squirts the mustard on a slice of bread. Squirt! A slice of cheese appears all by itself, right on top! Squirt! A pickle! “Oh my,” says Grandpa, peering over his glasses at the bottle. “Very fancy mustard indeed. I wonder what else it does.”',
  'Every squirt adds a new layer, faster and faster: tomato, lettuce, ham, jam, more cheese, a fried egg, a fluffy pancake and a single, perfect strawberry. Soon the sandwich is taller than Grandpa, and it is still growing, layer after layer!',
  'It pushes right up through the kitchen ceiling, through the bedroom above and out through the roof, scattering tiles into the garden. The neighbors come out in their dressing gowns and slippers to stare, toothbrushes still in their mouths. “Is that a… sandwich?”',
  'Higher and higher it grows, past the treetops, past the church spire and up into the fluffy white clouds. It’s as tall as a tower now, and the whole town smells of pickles and mustard for miles and miles around.',
  'Birds build nests in the crunchy lettuce. A squirrel moves into a cozy hole in the cheese. A little yellow airplane flies right around it in a loop-the-loop, and the pilot leans out and takes a big bite on the way past.',
  'Then the giant sandwich starts to lean. It sways slowly toward the town square, where all the market stalls are. Wobble, wobble, creeeeak! “It’s going to fall!” shouts the mayor, dropping her ice cream. Everyone runs in every direction!',
  '{name} squints up at the very, very top and notices something important that nobody else has. “It has no top slice of bread!” {name} says. “A sandwich isn’t finished without a lid. It doesn’t know it’s done. That’s why it won’t stop growing!”',
  'So Lumi takes the very last slice of bread, climbs all the way up the wobbly sandwich, past the nests and the squirrel and the circling plane, and drops it carefully on top. PLOP. The sandwich gives a happy little sigh, settles straight and stops growing.',
  'That afternoon, the whole town shares the biggest picnic in history, slice by slice, layer by layer, with lemonade. Then the bottle of mustard goes squirt, one last time, right onto Grandpa’s hat. And the hat slowly starts to grow a sandwich!',
];

export default {
  id: 'sandwich-as-tall-as-a-tower',
  title: 'The Sandwich as Tall as a Tower',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    'Grandpa’s new Never-Ending Mustard adds a layer with every squirt. Cheese! Pickles! Jam! Soon the sandwich bursts through the roof, past the clouds, and starts to lean over the whole town.',
  lesson: 'When something won’t stop, look closely: the answer might be one small missing piece.',
  artStyle:
    'Wildly expressive fever-dream picture-book art with exaggerated scale and dramatic upward perspectives: a cozy kitchen with a golden bottle labeled Never-Ending, a sandwich growing layer by layer (cheese, pickles, tomato, lettuce, ham, jam, a fried egg, a pancake, a strawberry), bursting through the ceiling and roof, towering above a storybook town past a church spire into the clouds, birds nesting in the lettuce, a squirrel in the cheese, a little yellow airplane looping around it, neighbors in dressing gowns staring, the sandwich leaning over the market square, a fox dropping a slice of bread on the very top, a town picnic, a hat sprouting a tiny sandwich. Rich food colors, sky blue and sunny yellow. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Funny and clear.',
  scenes: [
    'A sunny kitchen; the child, Grandpa, Lumi the orange fox and Dream the white bunny making sandwiches; a golden mustard bottle labeled Never-Ending.',
    'Grandpa squirting mustard; cheese and a pickle appearing by magic.',
    'Layers piling up faster and faster; the sandwich taller than Grandpa.',
    'The sandwich bursting out through the roof; neighbors in slippers staring.',
    'The sandwich towering past the church spire into the clouds.',
    'Birds nesting in lettuce, a squirrel in the cheese, a yellow plane looping around.',
    'The giant sandwich leaning over the market square; the mayor shouting; everyone running.',
    'The child squinting up, pointing at the missing top slice.',
    'Lumi high on the sandwich dropping a slice of bread on top.',
    'A town picnic sharing the giant sandwich; Grandpa’s hat sprouting a little sandwich.',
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
      ask: 'What should {name} hope the next squirt adds: a chocolate layer, or a crunchy crisps layer?',
      options: [
        {
          icon: '🍫',
          label: 'Chocolate',
          line: '{name} wishes for chocolate. Squirt! A chocolate bar appears, and the sandwich keeps growing!',
        },
        {
          icon: '🥔',
          label: 'Crunchy crisps',
          line: '{name} wishes for crisps. Squirt! A crunchy layer appears, and the sandwich keeps growing!',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What should {name} wave to the airplane pilot: a sandwich napkin, or a big friendly hello?',
      options: [
        {
          icon: '🧻',
          label: 'A napkin',
          line: '{name} waves a napkin. The pilot waves back, and the plane wobbles. Uh-oh, so does the sandwich!',
        },
        {
          icon: '👋',
          label: 'A big hello',
          line: '{name} waves a big hello. The pilot waves back, and the plane wobbles. Uh-oh, so does the sandwich!',
        },
      ],
    },
  ],
} satisfies StarterStory;
