import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Shoes on, {name}!',
  'Where are they?',
  'Tiptoe, tiptoe!',
  'Shoes everywhere!',
  'Swing, shoes!',
  'Bare feet! Ouch!',
  'Squish! Mud!',
  'March, march!',
  'Stop, shoes!',
  'The beach?',
  'Splash! Waves!',
  'Sandy shoes!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} wants to go to the park. But first, {name} has to put on some shoes.',
  'The shoes are gone! There are tiny muddy footprints going out the door.',
  'Dream is reading a poem from an old book. “Shoes, shoes, go for a walk!” Uh-oh! It’s a magic poem!',
  'Now all the shoes in town are walking away, with no feet in them!',
  'The shoes go to the park. They play on the swings!',
  'Everyone runs after them. But nobody has shoes on. Ouch!',
  'Squish! They run in the mud. Now their toes are muddy!',
  'The shoes get in a long line and march up the big hill.',
  'At the top is a map. The shoes all stand on one spot. Why?',
  '{name} looks. It’s a picture of the beach! “The shoes want to see the sea!”',
  'So everyone takes the shoes to the beach. The shoes are so happy!',
  'Then the shoes go home with their people. But now they are full of sand!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Saturday! {name} goes to put on shoes for the park.',
  'But the shoes aren’t there. There are just tiny muddy footprints going out the door! Did the shoes walk off by themselves?',
  'Uh-oh! Dream was reading a silly poem from Grandpa’s old book: “Shoes, shoes, go for a walk!” It must be a magic poem!',
  'Now every shoe in town is walking away: boots, slippers, sneakers and flip-flops! And nobody is in them!',
  'In the park, the shoes swing on the swings and play hopscotch.',
  'Everyone chases them on bare feet. Ouch, pebbles! Tickle, grass!',
  'Squish! Lumi steps in the mud. Squelch! So does the mayor!',
  'The shoes march up the big hill in a long, long line.',
  'At the top there’s a big map of the town. All the shoes stop and stand on one picture.',
  '{name} looks closely. It’s a picture of the beach! “I know why they left! They want to see the sea!”',
  'So the whole town goes to the beach. The shoes watch the waves, so happy.',
  'Then they hop back onto feet. But now {name}’s shoes are always full of sand! They had a lovely day out.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Saturday morning, and the sun is shining. {name} runs to the closet to put on shoes for the park, with Lumi the fox and Dream the bunny close behind.',
  'But the shoes aren’t there. The closet is empty. All that’s left is a trail of tiny muddy footprints, leading out of the front door.',
  'Dream gasps. “Oh no. I read a poem from Grandpa’s old book, just now, out loud. It went, ‘Shoes, shoes, go for a walk!’ I didn’t think they’d listen!”',
  'They look outside. Every shoe in town is walking down the street: rain boots, fluffy slippers, sneakers, sandals and flip-flops, flip-flopping as fast as they can.',
  'The shoes go to the park. They swing on the swings. They play hopscotch. A pair of ballet slippers does a twirl on the slide.',
  'Everyone in town chases them on bare feet. “Ouch!” say the pebbles. “Hee hee!” says the tickly grass. Nobody has ever run so funny.',
  'Squish! Lumi steps in a muddy puddle. Squelch! So does the mayor, in his best socks. The shoes don’t stop. They march on up the big hill.',
  'They march in a long, long line, left, right, left, right, all the way to the very top, where the big town map stands.',
  'At the top, every shoe stops. They all crowd onto the map, standing on one little picture, wiggling their laces.',
  '{name} looks closely at the picture. It’s the beach! “Shoes go to school and shops,” says {name}, “but we always take them off at the beach. They’ve never seen the sea!”',
  'So the whole town walks to the beach, carrying their shoes. They line them up on the sand facing the waves. The shoes wiggle and tap with joy.',
  'At sunset, every shoe hops happily back onto its own feet. Everything goes back to normal. Except that {name}’s shoes are always full of sand now. Every single day.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Saturday morning, and the sun is shining. {name} runs to the closet to put on shoes for the park, with Lumi the fox and Dream the bunny skipping close behind. It’s a perfect park day.',
  'But the shoes aren’t there. The closet is completely empty. All that’s left is a trail of tiny muddy footprints, leading across the hall and out of the front door.',
  'Dream gasps and covers her mouth. “Oh no. I read a poem from Grandpa’s old book, just now, out loud. It went, ‘Shoes, shoes, go for a walk!’ I didn’t think they would actually listen!”',
  'They look outside. Every shoe in town is walking down the street: rain boots, fluffy slippers, sneakers, sandals and flip-flops, flip-flopping as fast as they can, with their laces trailing behind.',
  'The shoes go straight to the park. They swing on the swings. They play hopscotch. A pair of ballet slippers twirls on top of the slide, and a big pair of boots goes down it with a thump.',
  'Everyone in town chases them on bare feet. “Ouch!” say the pebbles. “Hee hee!” says the tickly grass. Nobody in the whole history of the town has ever run in such a funny way.',
  'Squish! Lumi steps right in a muddy puddle. Squelch! So does the mayor, in his very best socks. But the shoes don’t stop. They march on, up the big hill at the edge of town.',
  'They march in a long, long line, left, right, left, right, all the way to the very top of the hill, where the big painted map of the whole town stands.',
  'At the top, every single shoe stops. They all crowd onto the map, standing on one little picture in the corner, wiggling their laces and tapping their toes.',
  '{name} looks very closely at the picture. It’s the beach! “Shoes go to school and to shops and to work,” says {name}, “but we always take them off at the beach. They’ve never once seen the sea!”',
  'So the whole town walks to the beach, carrying their shoes like treasure. They line them up on the warm sand, all facing the waves. The shoes wiggle and tap and squeak with joy.',
  'At sunset, every shoe hops happily back onto its own pair of feet, and everything goes back to normal. Except that {name}’s shoes are always full of sand now. Every single day.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s Saturday morning, and the sun is shining through the curtains. {name} runs to the closet to put on shoes for the park, with Lumi the fox and Dream the bunny skipping close behind. It’s a perfect park day, with not a single cloud in the sky.',
  'But the shoes aren’t there. The closet is completely, mysteriously empty. All that’s left is a trail of tiny muddy footprints, leading across the hall, around the cat, and straight out of the front door.',
  'Dream gasps and covers her mouth with both paws. “Oh no. I read a poem from Grandpa’s old book, just now, out loud. It went, ‘Shoes, shoes, go for a walk!’ I honestly didn’t think they would actually listen!”',
  'They rush to look outside. Every shoe in town is walking down the street: rain boots, fluffy slippers, sneakers, sandals and flip-flops, flip-flopping as fast as they possibly can, with their laces trailing behind them like tails.',
  'The shoes go straight to the park. They swing on the swings. They play hopscotch, hopping on one heel. A pair of ballet slippers twirls on top of the slide, and a huge pair of hiking boots goes down it with an enormous thump.',
  'Everyone in town chases them on bare feet. “Ouch!” say the pebbles. “Hee hee!” says the tickly grass. “Eek!” says a squishy worm. Nobody in the entire history of the town has ever run in such a funny, hoppity way.',
  'Squish! Lumi steps right in a muddy puddle. Squelch! So does the mayor, in his very best stripy socks, and he says a word that sounds a lot like “bother.” But the shoes don’t stop. They march on, up the big hill at the edge of town.',
  'They march in a long, long, wiggly line, left, right, left, right, like a parade without a band, all the way to the very top of the hill, where the big painted map of the whole town stands.',
  'At the top, every single shoe stops at once. They all crowd onto the map, squashing together on one little picture in the corner, wiggling their laces and tapping their toes, as if they’re waiting for something.',
  '{name} looks very closely at the picture under all those shoes. It’s the beach! “Shoes go to school and to shops and to work every day,” says {name}, “but we always take them off at the beach. They’ve never once seen the sea!”',
  'So the whole town walks to the beach, carrying their shoes like precious treasure. They line them up on the warm sand, all facing the sparkling waves. The shoes wiggle and tap and squeak with joy, and one pair of flip-flops even goes for a paddle.',
  'At sunset, every shoe hops happily back onto its own pair of feet, and everything goes back to normal. Except for one small thing: {name}’s shoes are always full of sand now. Every single day. Even in the middle of winter.',
];

export default {
  id: 'day-the-shoes-walked-away',
  title: 'The Day the Shoes Walked Away',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    'Dream reads a silly poem from Grandpa’s old book, and suddenly every shoe in town walks out of the door! Boots, slippers and flip-flops march off together, and everyone has to chase them barefoot.',
  lesson:
    'When things seem to go wrong, ask what they might be wishing for. Everyone deserves to see something new.',
  artStyle:
    'Zany, fever-dream comic picture-book art with exaggerated scale and dramatic low, shoe’s-eye-view perspectives: an empty closet and tiny muddy footprints, a street parade of walking shoes of every kind (rain boots, fluffy slippers, sneakers, sandals, flapping flip-flops, ballet slippers, giant hiking boots), shoes swinging and playing hopscotch in a park, barefoot townsfolk hopping over pebbles, a mayor in stripy socks in mud, a long line of shoes marching up a hill to a painted town map, a sunny beach with shoes lined up facing the waves. Rich leather, rubber and fluffy textures in bright, sunny colors. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Silly, lively and clear.',
  scenes: [
    'A sunny morning: the child, Lumi the orange fox and Dream the white bunny running to the closet.',
    'An empty closet and a trail of tiny muddy shoe footprints leading out of the front door.',
    'Dream gasping, holding Grandpa’s old poem book.',
    'A street full of walking shoes: rain boots, slippers, sneakers, sandals and flip-flops.',
    'Shoes playing in the park: swinging, playing hopscotch, ballet slippers twirling on the slide.',
    'Barefoot townsfolk chasing the shoes, hopping over pebbles and giggling on the grass.',
    'Lumi and the mayor in stripy socks stepping in a muddy puddle; the shoes marching on.',
    'A long line of shoes marching up a big hill toward a painted town map.',
    'All the shoes crowded onto one little picture on the map, wiggling their laces.',
    'The child pointing at the beach picture under the shoes, having figured it out.',
    'A sunny beach: shoes lined up on the sand facing the waves; a pair of flip-flops paddling.',
    'Sunset at home: shoes back on feet; the child’s shoes pouring out sand.',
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
      ask: 'Which shoes should {name} try to catch first: the stompy rain boots, or the sparkly sneakers?',
      options: [
        {
          icon: '🥾',
          label: 'The rain boots',
          line: '{name} grabs for the rain boots, but they stomp away. Stomp, stomp, splash!',
        },
        {
          icon: '👟',
          label: 'The sparkly sneakers',
          line: '{name} reaches for the sparkly sneakers, but they wink their lights and dash off.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} run without shoes: tiptoe on the grass, or stomp straight through the mud?',
      options: [
        {
          icon: '🌱',
          label: 'Tiptoe on the grass',
          line: '{name} tiptoes over the soft grass. It tickles so much that {name} giggles all the way.',
        },
        {
          icon: '🟤',
          label: 'Stomp through mud',
          line: '{name} stomps straight through the mud. Squelch, squelch! Muddy toes are actually fun.',
        },
      ],
    },
  ],
} satisfies StarterStory;
