import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Paint, {name}!',
  'A-CHOO!',
  'Purple grass!',
  'Blue bananas!',
  'Pink fire truck!',
  'Silly lights!',
  'A blue sun!',
  'Mixed-up paints!',
  'Red, orange, yellow…',
  'Blue tail tip!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s the Color Festival! {name} has magic paint and a magic rainbow brush. This paint can change the color of anything.',
  'The paint tickles Lumi’s nose. A-CHOO! What a big sneeze! The paint pots spin, and magic paint flies all over town!',
  'Now everything is the wrong color! The grass is purple, and the sky is orange!',
  'At the market, the bananas are blue! Dream looks in a puddle and sees herself. She is green!',
  'The fire truck should be red, but it is pink. The ketchup should be red too, but it is blue!',
  'The colors on the traffic lights are mixed up too. The cars don’t know when to stop or go. Honk! Honk!',
  'Then the sun turns blue. It isn’t warm now. Brr! Everyone is cold!',
  '{name} looks at the magic paint box. The sneeze made the pots spin around. Now they are in the wrong order!',
  'The friends put the pots back in order, like a rainbow. Red, orange, yellow, green, blue and purple!',
  'It works! Every color goes back to the right place. But the tip of Lumi’s tail stays blue.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s the Town Color Festival. {name} has a magic rainbow brush and a box of paint pots to paint the big fence.',
  'Lumi the fox sniffs the paint and… A-CHOO! The paint pots spin, and color splashes all over town! It’s magic paint, so whatever it touches changes color.',
  'Suddenly, the grass is purple, the sky is orange and the clouds are bright green!',
  'At the market, bananas are blue and strawberries are gray. Dream the bunny looks in a puddle. She’s green!',
  'The fire truck is pink. The ketchup is blue. The mayor’s mustache is rainbow-striped!',
  'The traffic lights are all mixed up. Cars stop and go at the wrong times. Honk! Honk!',
  'Then the sun turns blue. Everyone feels chilly. Bees can’t find the yellow flowers. Uh-oh!',
  '{name} looks at the paint box. The pots spun around in the sneeze. They’re in the wrong order! That’s why everything is the wrong color.',
  'So the friends put them back in rainbow order: red, orange, yellow, green, blue, indigo, violet. Swish goes the brush!',
  'Every color jumps back to its place. Hooray! But the tip of Lumi’s tail stays blue.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s the Town Color Festival, and {name} has been chosen to paint the big fence in the square. {name} has a magic rainbow brush and a box of seven paint pots, lined up in a neat row.',
  'Lumi the fox leans in to sniff the paint. The nose twitches, and twitches, and… A-CHOO! The paint pots spin like a merry-go-round, and color splashes out all over town!',
  'Suddenly, everything is the wrong color. The grass is purple. The sky is orange. The clouds are bright green, like floating broccoli. “Oh dear,” says {name}.',
  'At the market, the bananas are blue and the strawberries are gray. Dream the bunny catches her reflection in a puddle and squeaks. She’s bright green, like a frog!',
  'The fire truck goes zooming past, and it’s pink with yellow spots. The ketchup is blue. The milk is orange. And the mayor’s mustache is rainbow-striped!',
  'The traffic lights are all mixed up too. Nobody knows when to stop or go. Cars go when they should stop and stop when they should go. HONK! HONK! A bus drives in a circle.',
  'Then the sun turns cold, icy blue. Everyone starts to shiver. The bees buzz around in a panic because they can’t find any yellow flowers. This is getting serious!',
  '{name} looks carefully at the paint box. All seven pots spun around in the sneeze, and now they’re in a jumbled-up order. “That’s it!” says {name}. “The colors are in the wrong places!”',
  'So the friends line the pots up again, in rainbow order: red, orange, yellow, green, blue, indigo, violet. Then {name} gives the magic brush one big swish through the air!',
  'WHOOSH! Every color flies back to where it belongs. The sun is golden, the grass is green and Dream is white again. Hooray! But the very tip of Lumi’s tail stays bright blue.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s the Town Color Festival, and {name} has been chosen to paint the big fence in the square. {name} has a magic rainbow brush that tingles in your hand and a wooden box of seven paint pots, lined up in a neat row.',
  'Lumi the fox leans in close to sniff the paint. The nose twitches, and twitches, and twitches… A-CHOO! The paint pots spin around like a merry-go-round, and color splashes out all over the whole town!',
  'Suddenly, everything is the wrong color. The grass is purple. The sky is orange. The clouds are bright green, like floating heads of broccoli. “Oh dear,” says {name}, looking around. “Oh dear, oh dear.”',
  'At the market, the bananas are blue and the strawberries are a gloomy gray. Dream the bunny catches her reflection in a puddle and squeaks in surprise. She’s bright green, just like a frog!',
  'The fire truck goes zooming past, and it’s pink with yellow polka dots. The ketchup is blue. The milk is orange. And the mayor’s long, curly mustache is rainbow-striped, which she secretly quite likes.',
  'The traffic lights are all mixed up too. Nobody knows when to stop or go. Cars go when they should stop and stop when they should go. HONK! HONK! A confused bus drives round and round in a circle.',
  'Then the sun turns a cold, icy blue. Everyone starts to shiver and reach for their scarves. The bees buzz around in a panic because they can’t find a single yellow flower. This is getting serious!',
  '{name} looks carefully at the paint box. All seven pots spun around during the sneeze, and now they’re in a jumbled-up order. “That’s it!” says {name}. “The paints got mixed up, so the colors went to all the wrong places!”',
  'So the friends line the pots up again, carefully, in rainbow order: red, orange, yellow, green, blue, indigo and violet. Then {name} lifts the magic brush and gives it one big swish through the air!',
  'WHOOSH! Every color flies back to where it belongs, like birds going home. The sun is warm and golden, the grass is green and Dream is fluffy white again. Hooray! But the very tip of Lumi’s tail stays bright blue.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s the Town Color Festival, and {name} has been chosen to paint the big fence in the town square. {name} has a magic rainbow brush that tingles in your hand and a wooden box of seven paint pots, lined up in a neat, gleaming row.',
  'Lumi the fox leans in close to sniff the paint, which smells of strawberries and rain. The nose twitches, and twitches, and twitches… A-CHOO! The paint pots spin around like a merry-go-round, and color splashes out all over the whole town!',
  'Suddenly, everything is the wrong color. The grass is purple. The sky is orange. The clouds are bright green, like floating heads of broccoli. A cow in a field is striped like a candy cane. “Oh dear,” says {name}, looking around. “Oh dear, oh dear, oh dear.”',
  'At the market, the bananas are blue and the strawberries are a gloomy gray. The carrots are white, which upsets Dream. Then Dream catches her reflection in a puddle and squeaks in surprise. She’s bright green, just like a frog!',
  'The fire truck goes zooming past, and it’s pink with yellow polka dots. The ketchup is blue. The milk is orange. And the mayor’s long, curly mustache is rainbow-striped, which she secretly decides she quite likes.',
  'The traffic lights are all mixed up too. Nobody knows when to stop or go. Cars go when they should stop and stop when they should go. HONK! HONK! A very confused bus drives round and round the roundabout in a circle.',
  'Then the sun turns a cold, icy blue. Everyone starts to shiver and reach for their woolly scarves. The bees buzz around in a panic because they can’t find a single yellow flower anywhere. This is getting very serious indeed!',
  '{name} looks carefully at the paint box. All seven pots spun around during the sneeze, and now they’re in a jumbled-up order. “That’s it!” says {name}. “The paints got mixed up in the box, so all the colors went to the wrong places!”',
  'So the friends line the pots up again, carefully, in rainbow order: red, orange, yellow, green, blue, indigo and violet, just like a real rainbow. Then {name} lifts the magic brush high and gives it one big swish through the air!',
  'WHOOSH! Every color flies back to where it belongs, like birds flying home to their nests. The sun is warm and golden, the grass is green and Dream is fluffy white again. Hooray! But the very tip of Lumi’s tail stays bright blue, and Lumi decides it looks rather fashionable.',
];

export default {
  id: 'day-the-colors-got-mixed-up',
  title: 'The Day the Colors Got Mixed Up',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    'At the Town Color Festival, Lumi sneezes into {name}’s magic paints. A-CHOO! Suddenly the grass is purple, bananas are blue, the fire truck is pink and the sun turns icy blue!',
  lesson: 'When everything is mixed up, putting things back in order, one by one, can fix it.',
  artStyle:
    'Topsy-turvy, fever-dream picture-book art bursting with wrong colors and bold contrasts: a storybook town square with a big fence, a magic rainbow brush and a box of seven paint pots spinning like a merry-go-round after a sneeze, purple grass, an orange sky, broccoli-green clouds, a candy-striped cow, blue bananas and gray strawberries at a market, a bright green bunny, a pink polka-dot fire truck, a mayor with a rainbow mustache, confused traffic lights and a bus going in circles, an icy blue sun with shivering townsfolk, then a rainbow whoosh putting every color back. Lumi is a small orange fox with a softly glowing tail (with a blue tip at the end), Dream a white bunny. Funny, vivid and clear.',
  scenes: [
    'The Town Color Festival; the child with a magic rainbow brush and seven paint pots in a row; Lumi the orange fox and Dream the white bunny beside.',
    'Lumi sneezing; paint pots spinning like a merry-go-round; color splashing everywhere.',
    'Purple grass, an orange sky and broccoli-green clouds; a candy-striped cow.',
    'A market with blue bananas and gray strawberries; Dream seeing herself green in a puddle.',
    'A pink polka-dot fire truck, blue ketchup, orange milk and the mayor’s rainbow mustache.',
    'Mixed-up traffic lights; honking cars; a bus going in circles.',
    'An icy blue sun; shivering townsfolk in scarves; bees searching for yellow flowers.',
    'The child examining the jumbled paint pots.',
    'The friends lining up the pots in rainbow order; the child swishing the brush.',
    'Colors flying home; a golden sun, green grass, white Dream; Lumi’s tail tip still blue.',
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
      ask: 'What should {name} do first in the mixed-up town: taste a blue banana, or roll in the purple grass?',
      options: [
        {
          icon: '🍌',
          label: 'Taste a blue banana',
          line: '{name} takes a bite of a blue banana. It still tastes like banana. Phew!',
        },
        {
          icon: '🌾',
          label: 'Roll in purple grass',
          line: '{name} rolls in the purple grass. It still smells like grass. Phew!',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'How should {name} help with the traffic jam: wave a big stop sign, or blow a whistle?',
      options: [
        {
          icon: '🛑',
          label: 'Wave a stop sign',
          line: '{name} waves a stop sign. The cars stop. But then something else happens…',
        },
        {
          icon: '📯',
          label: 'Blow a whistle',
          line: '{name} blows a whistle. The cars stop. But then something else happens…',
        },
      ],
    },
  ],
} satisfies StarterStory;
