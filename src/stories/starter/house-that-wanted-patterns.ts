import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Painted houses!',
  'Zigzags! Triangles!',
  'Rain! Drip, drip.',
  'The plan is gone!',
  'Oops! Splash!',
  'Wobbly lines.',
  'Oh, Thandi.',
  '{name} sees beads.',
  'Paint, paint!',
  'So pretty!',
  'Yum! Party!',
  'Paw prints! Art!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi visit Thandi in South Africa. In her village, people paint bright shapes all over their houses!',
  'Tomorrow there’s a party, and Thandi will paint a wall. She draws her shapes on it in chalk, so she’ll know where to paint.',
  'But in the night, it rains. Drip, drip, drip. The rain washes the chalk away!',
  '“My drawing is gone!” cries Thandi.',
  'Lumi jumps up to look. Splash! Lumi knocks over the red paint!',
  'Thandi tries to draw it again. But she can’t remember it, and the lines come out wobbly.',
  '“The party is tomorrow!” she says. She is sad. Her cousins come to help. They want to remember the drawing too.',
  '{name} looks at Thandi’s bracelet. It’s made of beads. It has the very same shapes on it!',
  'So they look at the bracelet and paint what they see. It works! They paint yellow, blue and red.',
  'Grandma paints black lines around all the shapes. It’s beautiful!',
  'Now it’s time for the party. Everyone comes to sing and eat.',
  'Look! Lumi stepped in the red paint and left paw prints on the wall. Grandma paints black lines around them too. Now they’re art!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Thandi’s village in South Africa, the Ndebele people paint their houses with bright, bold patterns. “Lotjhani!” says Thandi. That means hello!',
  'Gogo, Thandi’s grandma, paints zigzags and triangles with a brush, freehand. Thandi has drawn her very own pattern in chalk on the side wall.',
  'Tomorrow is Heritage Day, and Thandi will paint her wall. But in the night, rain falls. Drip, drip, drip.',
  'In the morning, the chalk has washed away! “My plan is gone!” cries Thandi.',
  'Lumi jumps to look and knocks over the pot of red paint. Splash! A big red puddle!',
  'Thandi tries to draw her pattern again from memory, but the lines come out wobbly and wrong.',
  '“Everyone is coming tomorrow,” says Thandi sadly, “and I can’t remember my pattern.”',
  'Then {name} notices something. On Thandi’s wrist is a bead bracelet Gogo made, with the very same zigzags and steps!',
  'They copy the pattern from the bracelet, stripe by stripe. It works! Thandi paints yellow, blue and red.',
  'Gogo adds thick black lines round every shape. Now the wall is bold and beautiful.',
  'On Heritage Day, the neighbors come in their beadwork and blankets. There’s singing, and a big feast.',
  'Then Gogo sees Lumi’s red paw prints along the bottom of the wall, and outlines each one in black. Now they’re art! Happy Heritage Day, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Thandi’s village in South Africa, the Ndebele people paint the outside walls of their houses with bright, bold patterns, like giant pictures. “Lotjhani!” says Thandi, waving. That means “Hello!”',
  'Thandi’s grandma, Gogo, paints zigzags, triangles and steps with a brush, all freehand, without a ruler. Thandi has drawn her very own pattern in white chalk on the side wall, ready to paint.',
  'Tomorrow is Heritage Day, when South Africans celebrate all their different cultures, and Thandi will finish her wall. But in the night, the rain begins to fall. Drip, drip, drip, splash.',
  'In the morning, Thandi runs outside. The chalk has all washed away! “My plan is gone!” she cries. “Every single line!”',
  'Lumi jumps up to look and knocks over the big pot of red paint. Splash! Now there’s a big red puddle, and Lumi has red paws!',
  'Thandi tries to draw her pattern again from memory, but the lines come out wobbly and wrong, and the shapes don’t fit together.',
  '“Everyone is coming tomorrow,” says Thandi sadly, “and I can’t remember my pattern at all.”',
  'Then {name} notices something small. On Thandi’s wrist is the bead bracelet Gogo made for her, and it has the very same zigzags and steps as her chalk pattern!',
  'So they copy the pattern from the bracelet, row by row, onto the wall. It works! Thandi paints sunny yellow, sky blue and bright red, right inside the lines.',
  'Then Gogo adds thick black lines round every shape, just like the Ndebele women before her. Now the wall is bold and beautiful.',
  'On Heritage Day, the neighbors come in their beaded necklaces and bright blankets. There’s singing and dancing, and a big feast of maize porridge and grilled meat.',
  'Then Gogo spots Lumi’s red paw prints all along the bottom of the wall, and outlines every one in black. Now they’re part of the art! Happy Heritage Day, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Thandi’s village in South Africa, the Ndebele people paint the outside walls of their houses with bright, bold patterns, so each house looks like a giant painting. “Lotjhani!” says Thandi, waving. That means “Hello!” in her language.',
  'Thandi’s grandma, Gogo, paints zigzags, triangles and staircase shapes with a brush made from feathers, all freehand, without a ruler or a plan. Thandi has drawn her very own pattern in white chalk on the side wall, ready to paint.',
  'Tomorrow is Heritage Day, when South Africans celebrate all their different cultures, and Thandi will finish her wall for the party. But in the night, the rain begins to fall. Drip, drip, drip, splash.',
  'In the morning, Thandi runs outside in her slippers. The chalk has all washed away, leaving the wall blank and wet! “My plan is gone!” she cries. “Every single line!”',
  'Lumi jumps up to look and knocks over the big pot of red paint. Splash! Now there’s a big red puddle by the wall, and Lumi has four bright red paws!',
  'Thandi tries to draw her pattern again from memory, but the lines come out wobbly and wrong, and the shapes don’t fit together the way they did before.',
  '“Everyone is coming tomorrow,” says Thandi, sitting down on an upturned bucket, “and I can’t remember my pattern at all.”',
  'Then {name} notices something small. On Thandi’s wrist is the bead bracelet Gogo made for her, and its tiny beads make the very same zigzags and steps as her chalk pattern!',
  'So they copy the pattern from the bracelet, row by row, onto the big wall. It works! Thandi paints sunny yellow, sky blue and bright red, carefully staying inside the lines.',
  'Then Gogo adds thick black lines round every shape, the way Ndebele women have done for many generations, mother to daughter. Now the wall is bold, bright and beautiful.',
  'On Heritage Day, the neighbors come in their beaded necklaces and bright patterned blankets. There’s singing and dancing, and a big feast of maize porridge and grilled meat.',
  'Then Gogo spots Lumi’s red paw prints all along the bottom of the wall, and carefully outlines every one in black. Now they’re part of the pattern too! Happy Heritage Day, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In Thandi’s village in South Africa, the Ndebele people paint the outside walls of their houses with bright, bold patterns, so that each house looks like a giant painting under the wide blue sky. “Lotjhani!” says Thandi, waving. That means “Hello!” in her language, isiNdebele.',
  'Thandi’s grandma, Gogo, paints zigzags, triangles and staircase shapes with a brush made from feathers, all freehand, without a ruler or a plan. “The patterns live in my hands,” she says. Thandi has drawn her very own pattern in white chalk on the side wall, ready to paint.',
  'Tomorrow is Heritage Day, when South Africans celebrate all their many different cultures, and Thandi will finish her wall for the party. But in the night, the rain begins to fall, softly at first, then harder. Drip, drip, drip, splash.',
  'In the morning, Thandi runs outside in her slippers. The chalk has all washed away, leaving the wall blank and wet! “My plan is gone!” she cries. “Every single line, gone!”',
  'Lumi jumps up to look and knocks over the big pot of red paint with a swish of the tail. Splash! Now there’s a big red puddle by the wall, and Lumi has four bright red paws!',
  'Thandi tries to draw her pattern again from memory, but the lines come out wobbly and wrong, and the shapes don’t fit together the way they did before. She rubs them out, and tries again, and again.',
  '“Everyone is coming tomorrow,” says Thandi, sitting down on an upturned bucket with her chin in her hands, “and I can’t remember my pattern at all.”',
  'Then {name} notices something small. On Thandi’s wrist is the bead bracelet Gogo made for her last year, and its tiny colored beads make the very same zigzags and steps as her chalk pattern!',
  'So they copy the pattern from the bracelet, row by row, onto the big wall, counting the beads as they go. It works! Thandi paints sunny yellow, sky blue and bright red, carefully staying inside the lines.',
  'Then Gogo adds thick black lines round every shape, the way Ndebele women have done for many generations, teaching mother to daughter. Now the wall is bold, bright and beautiful, and Thandi is beaming.',
  'On Heritage Day, the neighbors come in their beaded necklaces and bright patterned blankets. There’s singing and dancing, and a big feast of maize porridge called pap and meat grilled over the fire.',
  'Then Gogo spots Lumi’s red paw prints all along the bottom of the wall, and carefully outlines every one in black, with a smile. Now they’re part of the pattern too, and visitors ask what they mean! Happy Heritage Day, {name}!',
];

export default {
  id: 'house-that-wanted-patterns',
  title: 'The House That Wanted Patterns',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'In Thandi’s Ndebele village in South Africa, houses are painted with bright, bold patterns. Thandi has drawn her own design in chalk, but overnight the rain washes it all away!',
  lesson:
    'The things our families teach us stay with us, and mistakes can become part of something beautiful.',
  artStyle:
    'Bold, graphic South African Ndebele-inspired picture-book art: whitewashed village houses painted with big geometric patterns of zigzags, triangles and steps in bright yellow, sky blue, red and green, every shape outlined in thick black, a grandma in beaded neck rings and a colorful blanket painting freehand with a feather brush, a girl with a bead bracelet of the same pattern, a rain-washed blank wall, a fox with bright red paws beside a spilled paint pot, a Heritage Day party with beadwork and blankets under a wide blue sky. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'Thandi’s village of brightly painted houses.',
    'Gogo painting freehand; Thandi’s chalk pattern on the side wall.',
    'Rain falling in the night.',
    'Thandi staring at the blank, washed wall.',
    'Lumi knocking over the red paint; red paws.',
    'Thandi drawing wobbly lines.',
    'Thandi sitting sadly on an upturned bucket.',
    'The child pointing at Thandi’s bead bracelet.',
    'Copying the bracelet pattern onto the wall.',
    'Gogo adding thick black outlines.',
    'The Heritage Day party with beadwork and blankets.',
    'Lumi’s paw prints outlined in black as part of the art.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'Which paint should {name} help mix for Thandi’s wall: sunny yellow, or sky blue?',
      options: [
        {
          icon: '💛',
          label: 'Sunny yellow',
          line: '{name} stirs a pot of sunny yellow paint. Ready for tomorrow!',
        },
        {
          icon: '💙',
          label: 'Sky blue',
          line: '{name} stirs a pot of sky-blue paint. Ready for tomorrow!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help: draw a brand-new pattern, or ask the cousins to remember?',
      options: [
        {
          icon: '✏️',
          label: 'A new pattern',
          line: '{name} draws a new pattern. It’s nice, but it isn’t Thandi’s.',
        },
        {
          icon: '🗣️',
          label: 'Ask the cousins',
          line: '{name} asks the cousins. They all remember it differently!',
        },
      ],
    },
  ],
} satisfies StarterStory;
