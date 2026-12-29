import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Diwali in Mumbai!',
  'Round, swirly… pointy.',
  '“Sorry, sorry,” says Tikoni.',
  'Nine little lamps.',
  'Puff! Dark again.',
  'Oh, Jalebi Ji.',
  'Tikoni feels the wind.',
  '{name} sees a point.',
  'Crisp. Warm. Brave.',
  'Glow, glow, glow!',
  'Sparkles over the sea!',
  'Small can be brave.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s Diwali in India! Diwali is a holiday full of lights. {name} is with Aaji. That’s Grandma. They make a picture on the floor out of colored powder. It’s called a rangoli.',
  'There’s a plate full of treats. Look! They can talk! Gol and Mol are round. Jalebi Ji is all swirls. Tikoni is a samosa. That’s a little pie with three pointy corners.',
  'Tikoni doesn’t like her corners. They poke her friends. “Sorry, sorry,” she says. She moves far away from everyone, by the door.',
  '{name} puts nine little lamps outside. They’re called diyas. Each one has a tiny flame. They look so pretty in the dark!',
  'Then the wind blows in from the sea. Puff, puff, puff! It blows out all the lamps. Now it’s dark.',
  '“I can stop the wind!” says Jalebi Ji. She stands in front of a lamp. But she’s made of swirls, and swirls have holes. The wind goes right through her!',
  'Tikoni is by the door, so she feels the wind first. “Sorry,” she whispers. “But I know where the wind comes from. It comes from the sea.”',
  '{name} looks at Tikoni. She’s flat on the bottom, so she won’t fall over. She’s pointy on top, so the wind will go around her. She can stop the wind!',
  '“Me?” asks Tikoni. She’s scared. “Touch your three corners,” says {name}. “Say, ‘I’m crisp. I’m warm. I’m brave.’”',
  'Tikoni stands in front of a lamp, and Aaji lights it. The wind can’t blow it out! They do it again and again. Now all nine lamps glow!',
  'Boom! There are fireworks over the sea! The neighbors come and bring sweets to share.',
  'Now Tikoni sits with all her friends. Nobody eats her, because you never eat a friend! She’s small and pointy, and she’s very brave.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Diwali night in Mumbai, India, the festival of lights. The sea breathes in and out. {name} helps Aaji, Grandma, make a rangoli by the door: a picture in colored powder.',
  'On Aaji’s brass plate sit the Diwali treats: round Gol and Mol, and swirly Jalebi Ji. Beside them is Tikoni, a small samosa with three pointy corners.',
  'Tikoni feels too pointy and too plain. Each time a corner pokes someone, she whispers, “Sorry, sorry,” and scoots farther away.',
  '{name} sets nine little clay lamps along the balcony rail. They’re called diyas. Each one holds oil, a cotton wick and one small flame.',
  'Then the wind rolls in from the sea. Puff, puff, puff! All nine flames go out, and Gol and Mol roll under a chair.',
  '“Leave this to me,” sighs Jalebi Ji. She stands in front of a lamp and spreads her grand swirls. But swirls are mostly holes, and the wind whistles right through.',
  'Tikoni, who has scooted all the way to the door, feels it first. “Sorry,” she says, “but the wind comes from the sea.”',
  '{name} looks at Tikoni. She has a flat bottom, so she sits steady. She has a pointy top, so the wind slides around her, like water round a boat.',
  '“You can stop the wind,” says {name}. Tikoni trembles. “Touch each corner,” {name} says softly. “One for crisp. One for warm. One for brave.”',
  'Tikoni stands in front of each diya, point to the sea. Aaji relights it, and {name} counts. One flame, then two, then nine.',
  'Fireworks bloom over the sea. Neighbors bring sweets, and Mr. Fernandes lights one tiny sparkler. “Enough excitement,” he says.',
  'Nobody eats Tikoni; you never eat a friend. Jalebi Ji makes room for her on the plate. Being small and pointy can be brave too, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It is Diwali night in Mumbai, and the whole city is slipping on its lights like bangles. {name} helps Aaji pour pink and yellow powder into a rangoli by the door.',
  'Inside, on Aaji’s shiny brass plate, sit Gol and Mol, the round laddoo twins, grand Jalebi Ji with her golden swirls, and one small samosa named Tikoni.',
  'Tikoni feels too pointy and too plain. Each time a corner pokes someone, she whispers, “Sorry, sorry,” and scoots a little farther away, until she is nearly off the plate.',
  '{name} sets nine clay diyas along the balcony rail. Each tiny bowl holds oil and a cotton wick, and Aaji lights them with one match. Above them, a paper star lantern sways.',
  'Then the wind rolls in from the dark sea. Puff! Puff! Puff! One by one, the little flames go out, and Gol and Mol roll away under Aaji’s chair.',
  '“Leave this to me,” sighs Jalebi Ji, and spreads her swirls in front of a lamp. But swirls are mostly holes. The wind whistles straight through. Out goes the flame.',
  'Tikoni, who has scooted all the way to the balcony door, feels the wind first. “Sorry,” she whispers, “so sorry, but it always comes from the sea side.”',
  '{name} looks at Tikoni: a flat bottom that sits steady, a pointy top that does not wobble. Wind slides around a point, like water around the front of a boat.',
  'But Tikoni trembles. So {name} kneels close. “Touch each corner,” {name} says softly. “One for crisp. One for warm. One for brave.” Tikoni touches all three.',
  'Tikoni stands in front of each diya, point to the sea, and the wind slides by. Aaji relights each wick from the one before, and {name} counts. One, then two, then nine. The balcony glows.',
  'Fireworks bloom over the sea. Neighbors come up the stairs with boxes of sweets to share, and Mr. Fernandes lights one very small sparkler. “That is enough excitement,” he says.',
  'Nobody eats Tikoni; you never eat a friend. Jalebi Ji makes room in the middle of the plate. Small and pointy can be brave, {name}. Tikoni knows it now. So do you.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It is Diwali night in Mumbai, and the whole city is slipping on its lights like bangles. The sea breathes in and out. {name} helps Aaji pour pink and yellow powder into a rangoli by the door.',
  'Inside, on Aaji’s shiny brass plate, sit Gol and Mol, the round laddoo twins, grand Jalebi Ji with her golden, sticky swirls, and one small, plain samosa named Tikoni.',
  'Tikoni feels too pointy and too plain. Each time a corner pokes someone, she whispers, “Sorry, sorry,” and scoots a little farther away, until she is sitting all alone by the balcony door.',
  '{name} sets nine clay diyas along the balcony rail. Each tiny bowl holds oil and a cotton wick, and Aaji lights them with a match. Above them, a paper star lantern sways and glows.',
  'Then the wind rolls in from the dark sea. Puff! Puff! Puff! One by one, the little flames go out. Gol and Mol roll away under Aaji’s chair, and only one match is left in the box.',
  '“Leave this to me,” sighs Jalebi Ji, spreading her swirls in front of a lamp. But swirls are mostly holes. The wind whistles straight through, the flame goes out, and Jalebi Ji is stuck to the rail.',
  'Tikoni, at the balcony door, feels the wind before anyone. “Sorry,” she whispers, “so very sorry, but it always comes from the sea side. It just tickled all three of my corners.”',
  '{name} looks at Tikoni: a flat bottom that sits steady, a pointy top that does not wobble at all. Wind slides around a point, just the way water slides around the front of a boat.',
  'But Tikoni trembles, and her crust goes pale. So {name} kneels close. “Touch each corner,” {name} says softly. “One for crisp. One for warm. One for brave.” Tikoni touches all three.',
  'Tikoni stands in front of each diya, point to the sea, and the wind slides gently by. Aaji strikes the last match and lights each wick from the one before, while {name} counts. One, then two, then nine. The whole balcony glows.',
  'Fireworks bloom like flowers over the sea. Neighbors climb the stairs with boxes of sweets to share, and Mr. Fernandes from downstairs lights one very small sparkler. “That is enough excitement for one year,” he says.',
  'Nobody eats Tikoni; you never eat a friend. Jalebi Ji, unstuck at last, makes room in the middle of the plate. “Only because the edge is drafty,” she sniffs. Small and pointy can be brave, {name}. So can you.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It is Diwali night in Mumbai, the festival of lights, and the whole city is slipping on its lights like bangles. The sea breathes in and out below. {name} helps Aaji pour pink, yellow and green powder into a rangoli by the front door.',
  'Inside, on Aaji’s shiny brass plate, sit Gol and Mol, the round laddoo twins, grand Jalebi Ji with her golden, sticky swirls, and one small, plain, three-cornered samosa named Tikoni.',
  '“So round,” Tikoni thinks. “So swirly. And me, all elbows.” Each time a corner pokes someone, she whispers, “Sorry, sorry,” and scoots a little farther away, until she is sitting all alone by the balcony door.',
  '{name} sets nine clay diyas along the balcony rail, one for each pot of basil and marigolds. Each tiny bowl holds oil and a cotton wick, and Aaji lights them with a match. Above them, a paper star lantern sways and glows.',
  'Then the wind rolls in from the dark sea, cool and salty. Puff! Puff! Puff! One by one, the little flames go out. Gol and Mol roll away under Aaji’s chair, and when Aaji shakes the matchbox, only one match is left.',
  '“Leave this to me,” sighs Jalebi Ji, who has never once been asked to do anything. She spreads her swirls in front of a lamp. But swirls are mostly holes. The wind whistles straight through, the flame goes out, and Jalebi Ji is stuck to the rail.',
  'Tikoni, way over at the balcony door, feels the wind before anyone else. “Sorry,” she whispers, “so very sorry to bother you, but it always comes from the sea side. It just tickled all three of my corners.”',
  '{name} looks at Tikoni, really looks: a flat bottom that sits steady, a pointy top that does not wobble at all. Wind does not push a point over. It slides around it, just the way water slides around the front of a boat.',
  'But Tikoni trembles, and her crust goes pale as flour. So {name} kneels close. “When you feel too small, touch each corner,” {name} says softly. “One for crisp. One for warm. One for brave.” Tikoni touches all three, slowly.',
  'Tikoni stands in front of each diya, point to the sea, and the wind slides gently by on either side. Aaji strikes the very last match and lights each wick from the one before, while {name} counts out loud. One, then two, then nine. The whole balcony glows.',
  'Fireworks bloom like flowers over the sea, and the city glitters back. Neighbors climb the stairs with boxes of sweets to share, and Mr. Fernandes from downstairs lights one very small sparkler. “That is enough excitement for one year,” he says.',
  'Nobody eats Tikoni; you never eat a friend. Jalebi Ji, unstuck at last, makes room in the middle of the plate. “Only because the edge is drafty,” she sniffs. Small and pointy can be brave, {name}. Tikoni knows it now. So do you.',
];

export default {
  id: 'brave-little-samosa',
  title: 'The Brave Little Samosa',
  mood: 'daytime',
  genre: 'cultures',
  voice: 'tender-lyrical',
  touches: ['silly-food', 'feelings-strategy'],
  blurb:
    'On Diwali night in Mumbai, Tikoni the samosa feels too pointy next to the round and swirly sweets. But when the sea wind blows out every lamp on the balcony, {name} discovers that pointy is exactly what brave looks like.',
  lesson: 'Your shape, whatever it is, can be just right for the job.',
  artStyle:
    'Glowing gouache and cut-paper picture-book art with soft, layered edges and tiny hand-printed patterns: a high Mumbai apartment balcony on Diwali night, looking out over a dark, curving sea and a city strung with lights like bangles; a row of nine small terracotta diyas with golden flames along a painted iron rail, pots of basil and marigolds, a paper star lantern swaying above; a rangoli of pink, yellow and green petals and dots by the front door. Tikoni is a small, golden-brown, three-cornered samosa with crimped edges, big shy eyes and stubby little arms. Gol and Mol are two round, orange laddoo twins who roll everywhere. Jalebi Ji is a grand, glossy orange swirl with a lofty, put-upon expression. Aaji is a warm grandmother in a green sari with her glasses on a chain; Mr. Fernandes is a tall, calm neighbor in a pressed shirt holding one very small sparkler. Palette of deep indigo, saffron, marigold, rose pink and warm lamp gold; tender, glowing and gently funny, nothing scary.',
  scenes: [
    'A Mumbai balcony at dusk over the sea; the child and Aaji pouring colored powder into a rangoli by the door.',
    'A brass plate with two round laddoos, a grand swirly jalebi and one small triangle samosa.',
    'Tikoni scooting away from the plate, whispering sorry, a corner poking a laddoo.',
    'The child setting nine little clay diyas along the balcony rail under a paper star lantern.',
    'Sea wind blowing out the flames; two laddoos rolling under a chair.',
    'Jalebi Ji spread in front of a lamp, wind whistling through her swirls, stuck to the rail.',
    'Tikoni by the balcony door, corners fluttering in the breeze, pointing toward the sea.',
    'The child looking closely at Tikoni’s flat bottom and pointy top; a little boat on the sea behind.',
    'The child kneeling, Tikoni touching each of her three corners.',
    'Tikoni standing point-first before a diya as Grandma relights the wicks and the child counts; the balcony glowing.',
    'Fireworks over the sea; neighbors with sweet boxes; Mr. Fernandes with one tiny sparkler.',
    'Tikoni in the middle of the brass plate beside the brightest diya, Jalebi Ji sniffing beside her.',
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
      ask: 'What should {name} draw in the middle of the rangoli: a lotus or a peacock?',
      options: [
        {
          icon: '🪷',
          label: 'A pink lotus',
          line: 'In the middle, {name} draws a pink lotus with eight round petals.',
        },
        {
          icon: '🦚',
          label: 'A blue peacock',
          line: 'In the middle, {name} draws a peacock with a long blue tail.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Which diya should Aaji light first, {name}?',
      options: [
        {
          icon: '🚪',
          label: 'The one by the door',
          line: '{name} points to the first diya, the one near the door.',
        },
        {
          icon: '🌿',
          label: 'The one by the basil',
          line: '{name} points to the first diya, the one beside the basil pot.',
        },
      ],
    },
  ],
} satisfies StarterStory;
