import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Recess on the MOON?”',
  '3, 2, 1... Moon!',
  'Swing! So high!',
  'Hop... still up!',
  'Kick! Bye, ball!',
  'Pick me! Pick me!',
  'Tobiah, all alone.',
  '“I pick Tobiah!” says {name}.',
  'Look! Footprints!',
  'Hop in my prints!',
  'Everyone hops!',
  'Thump. Earth hop.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '“Put your helmets on! It’s time for recess,” says Ms. Bellweather, the teacher. “On the MOON?” asks {name}. Yes!',
  'The class gets on the rocket bus. Three, two, one… blast off! Up they go, all the way to the moon!',
  'On the moon, everything is very light. So the swings go super high! Ms. Bellweather counts them. She counts everything.',
  '{name} jumps. Up, up! It takes a long time to come down. “I’m still up here!” says {name}.',
  'Mateo kicks the ball too hard. On the moon, it doesn’t come back down. It just floats away! Bye, ball!',
  'Now they can’t play ball. So they play a hopping game. Amara and Mateo pick who is on their teams.',
  'But nobody picks Tobiah. He feels left out. He draws a sad face in the moon dust with his boot.',
  'Next time, {name} gets to pick. “I pick Tobiah first!” Tobiah looks up. “Me? First?”',
  '“I’m not good at hopping,” says Tobiah. “But look at your footprints!” says {name}. They have zigzags! There’s no wind on the moon, so footprints stay and stay.',
  'That gives them an idea for a new game! Tobiah hops. Then everyone has to hop in his footprints!',
  'The whole class plays. Even Ms. Bellweather hops! When they look down from up high, their footprints make a big smiley face.',
  'Now they’re back at school. {name} and Tobiah try to hop high. Thump! You can’t jump that high here. But it’s still fun!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '“Coats on, helmets on, it’s recess,” says Ms. Bellweather. “Recess on the MOON?” asks {name}. “Where else?” says Ms. Bellweather.',
  'The rocket bus rumbles. “Three, two, one!” counts Ms. Bellweather, who counts everything. Up, up, and down onto soft grey moon dust.',
  'The moon pulls on you much less than Earth does. The swings go so high! “That’s swing number twelve,” counts Ms. Bellweather.',
  '{name} hops and floats, and floats, and floats. “I’m still up here!” There’s time to wave at Earth before landing.',
  'Mateo always kicks too hard. He kicks the ball, and it sails away, slow as a soap bubble, over a crater. “Bye, ball!”',
  'No ball, so it’s the moon-hop game. Amara and Mateo are captains. “I pick Lola!” “I pick Ruben!” One by one, names are called.',
  'Tobiah isn’t picked. He stands by himself and draws in the dust with his boot. A circle. A rocket. A sad face.',
  'Next round, {name} is captain. {name} doesn’t even think about it. “I pick Tobiah first!” Tobiah looks up. “Me? First?”',
  '“I’m not a good hopper,” says Tobiah. “But look at your footprints!” says {name}. They have zigzags. And on the moon, footprints stay and stay.',
  'So they invent a brand-new game: Footprint Follow. Tobiah hops, and everyone hops in his prints. Then {name} hops, and everyone follows.',
  'The whole class plays, even Ms. Bellweather, in big slow hops. “Hop number two hundred!” And from above, their footprints make a giant smiley face.',
  'Back on Earth, {name} and Tobiah try a moon hop in the playground. Thump. Much shorter. They laugh anyway. And Mateo’s ball? Still on the moon.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '“Coats on, helmets on, it’s recess,” says Ms. Bellweather, clapping twice. “Recess on the MOON?” asks {name}. “Where else would we have it?” says Ms. Bellweather. “Line up by the rocket bus.”',
  'The rocket bus rumbles and shakes. “Three, two, one!” counts Ms. Bellweather, who counts absolutely everything. Up, up, up, and down onto soft grey moon dust, fine as flour.',
  'The moon pulls on you much less than Earth does, so everything is lighter. The swings go so high that {name}’s feet point at the stars. “That’s swing number twelve,” counts Ms. Bellweather.',
  '{name} jumps and floats, and floats, and floats. “Ms. Bellweather! I’m still up here!” There’s enough time to wave at Earth, a blue marble in the black sky, before landing.',
  'Mateo always kicks too hard. Always. He kicks the ball, and it sails away, slow as a soap bubble, up and over a crater and out of sight. “Bye, ball!” says everyone.',
  'No ball, so it’s the moon-hop game instead. Amara and Mateo are captains. “I pick Lola!” “I pick Ruben!” “I pick Sanjay!” One by one, all the names are called. Almost all.',
  'Tobiah isn’t picked. He stands by himself near the crater and draws in the dust with the toe of his boot. A circle. A rocket. A face with a wobbly, sad mouth.',
  'Next round, {name} gets to be captain. {name} doesn’t even have to think about it. “I pick Tobiah! First!” Tobiah looks up from his drawing. “Me? First? Really?”',
  '“But I’m not a good hopper,” says Tobiah. “Look at your footprints, though!” says {name}. His boots make perfect zigzag prints. With no wind on the moon, footprints stay for a very long time.',
  'So they invent a brand-new game, right there: Footprint Follow. Tobiah hops first, and everyone hops in his zigzag prints. Then {name} leads. Then Amara. The paths swirl and loop.',
  'The whole class plays, even Ms. Bellweather, in big slow grown-up hops. “Hop number two hundred and six!” And when they look down from the rocket bus, their footprints make a giant smiley face.',
  'Back on Earth, {name} and Tobiah try a moon hop in the school playground. Thump. Much, much shorter. They laugh anyway. And Mateo’s ball? It’s still somewhere on the moon.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '“Coats on, helmets on, it’s recess,” says Ms. Bellweather, clapping twice. “Recess on the MOON?” asks {name}. “Where else would we have it?” says Ms. Bellweather. “Line up by the rocket bus, please. No pushing.”',
  'The rocket bus rumbles and shakes and hums. “Three, two, one!” counts Ms. Bellweather, who counts absolutely everything, even sandwiches. Up, up, up, and down onto soft grey moon dust, fine as flour.',
  'The moon pulls on you much less than Earth does, so everything feels lighter. The swings go so high that {name}’s feet point straight at the stars. “That’s swing number twelve,” counts Ms. Bellweather. “Thirteen. Fourteen.”',
  '{name} jumps and floats, and floats, and floats. “Ms. Bellweather! I’m still up here!” There’s enough time to wave at Earth, hanging like a blue marble in the black sky, before landing with a soft puff.',
  'Mateo always kicks too hard. Always, always. He kicks the ball, and it sails away, slow as a soap bubble, up and over a crater and right out of sight. “Bye, ball!” says everyone, waving.',
  'No ball, so it’s the moon-hop game instead. Amara and Mateo are captains. “I pick Lola!” “I pick Ruben!” “I pick Sanjay!” One by one, all the names are called, faster and faster. Almost all of them.',
  'Tobiah isn’t picked. He stands by himself near the edge of the crater and draws in the dust with the toe of his boot. A circle. A rocket. A face with a wobbly, sad mouth. Nobody notices.',
  'Next round, {name} gets to be captain. {name} doesn’t even have to think about it, not for one second. “I pick Tobiah! First!” Tobiah looks up from his dust drawing. “Me? First? Really?”',
  '“But I’m not a good hopper,” says Tobiah, looking at his boots. “Look at your footprints, though!” says {name}. His boots make perfect zigzag prints. With no wind on the moon, footprints can stay for a very, very long time.',
  'So they invent a brand-new game, right there and then: Footprint Follow. Tobiah hops first, and everyone hops in his zigzag prints. Then {name} leads, then Amara, then Ruben. The paths swirl and loop like ribbons.',
  'The whole class plays, even Ms. Bellweather, in big slow grown-up hops. “Hop number two hundred and six!” And when they look down from the rocket bus window, their footprints make a giant smiley face on the moon.',
  'Back on Earth, {name} and Tobiah try a moon hop in the school playground. Thump. Much, much shorter. They laugh anyway, and Tobiah picks {name} first. And Mateo’s ball? It’s still somewhere on the moon.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  '“Coats on, helmets on, it’s recess,” says Ms. Bellweather, clapping twice, the way she always does. “Recess on the MOON?” asks {name}. “Where else would we have it?” says Ms. Bellweather. “Line up by the rocket bus, please. No pushing. Snacks in pockets.”',
  'The rocket bus rumbles and shakes and hums. “Three, two, one!” counts Ms. Bellweather, who counts absolutely everything, even sandwiches, even sneezes. Up, up, up through the stars, and then down onto soft grey moon dust, fine as flour.',
  'The moon pulls on you much less than Earth does, so everything feels lighter, even your lunchbox. The swings go so high that {name}’s feet point straight at the stars. “That’s swing number twelve,” counts Ms. Bellweather. “Thirteen. Fourteen.”',
  '{name} jumps and floats, and floats, and floats, legs paddling like a swimmer. “Ms. Bellweather! I’m still up here!” There’s enough time to wave at Earth, hanging like a blue marble in the black sky, before landing with a soft, dusty puff.',
  'Mateo always kicks too hard. Always, always, always. He kicks the ball, and it sails away, slow as a soap bubble, up and over a crater and right out of sight. “Bye, ball!” says everyone, waving, while Ms. Bellweather writes it down.',
  'No ball, so it’s the moon-hop game instead. Amara and Mateo are captains, standing very tall. “I pick Lola!” “I pick Ruben!” “I pick Sanjay!” One by one, all the names are called, faster and faster. Almost all of them.',
  'Tobiah isn’t picked. He stands by himself near the edge of the crater and draws in the dust with the toe of his boot, round and round. A circle. A rocket. A face with a wobbly, sad mouth. Nobody notices, except {name}.',
  'Next round, {name} gets to be captain. {name} doesn’t even have to think about it, not for one single second. “I pick Tobiah! First!” Tobiah looks up from his dust drawing as if he hasn’t heard right. “Me? First? Really?”',
  '“But I’m not a good hopper,” says Tobiah, looking down at his boots. “Look at your footprints, though!” says {name}. His boots make perfect zigzag prints, crisp as cookie cutters. With no wind on the moon, footprints can stay for a very, very long time.',
  'So they invent a brand-new game, right there and then, and call it Footprint Follow. Tobiah hops first, and everyone hops in his zigzag prints. Then {name} leads, then Amara, then Ruben. The paths swirl and loop across the dust like ribbons.',
  'The whole class plays, even Ms. Bellweather, in big slow grown-up hops with her arms out. “Hop number two hundred and six!” And when they look down from the rocket bus window, their footprints make a giant smiley face on the moon.',
  'Back on Earth, {name} and Tobiah try a moon hop in the school playground. Thump. Much, much shorter. They laugh anyway, and at the next game, Tobiah picks {name} first. And Mateo’s ball? As far as anyone knows, it’s still somewhere on the moon.',
];

export default {
  id: 'recess-on-the-moon',
  title: 'Recess on the Moon',
  mood: 'daytime',
  genre: 'adventure',
  voice: 'family-talk',
  touches: ['silly-future', 'big-little-moments'],
  blurb:
    '{name}’s class takes the rocket bus to the moon for recess! Swings go sky-high and hops last forever, but when Tobiah isn’t picked for a game, {name} knows just what to do.',
  lesson: 'Picking someone first can change their whole day.',
  artStyle:
    'Bright, playful picture-book art in chunky gouache and colored pencil with speckled moon-dust textures: a yellow rocket-shaped school bus parked on soft grey moon dust, a playground set up beside a crater with swings and a slide, the black sky full of stars and Earth hanging like a blue-and-green marble. Children in puffy coats and round bubble helmets with colorful stickers. Ms. Bellweather is a tall teacher with a clipboard, big earrings and a bright headwrap over her helmet. Tobiah is small, with a striped scarf and zigzag-tread boots; Mateo has a soccer shirt; Amara has two bouncing braids. Footprints swirl across the dust, and from above they make a smiley face. Silvery greys, rocket yellow and Earth blue; joyful, warm and a little silly.',
  scenes: [
    'Ms. Bellweather clapping by the rocket bus; {name} asking, “On the MOON?”',
    'The rocket bus landing in a puff of grey moon dust.',
    'Swings going super high, feet pointing at the stars.',
    '{name} floating in a long hop, waving at Earth.',
    'Mateo’s ball sailing away over a crater.',
    'Amara and Mateo picking teams; children lining up.',
    'Tobiah alone, drawing in the dust with his boot.',
    '{name} pointing at Tobiah: first pick!',
    'Tobiah’s zigzag footprints, close up.',
    'Everyone hopping in a line of footprints.',
    'From the rocket bus window: footprints making a giant smiley face.',
    '{name} and Tobiah doing a short Earth hop in the school playground.',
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
      ask: 'What should {name} bring to moon recess?',
      options: [
        {
          icon: '🪢',
          label: 'A jump rope',
          line: '{name} grabs a jump rope and clips on a helmet.',
        },
        {
          icon: '🧃',
          label: 'A juice box',
          line: '{name} grabs a juice box and clips on a helmet.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Tobiah is all alone. How should {name} help?',
      options: [
        {
          icon: '🤝',
          label: 'Sit with Tobiah',
          line: '{name} sits down in the dust next to Tobiah.',
        },
        {
          icon: '👋',
          label: 'Wave Tobiah over',
          line: '{name} waves at Tobiah, a big, slow moon wave.',
        },
      ],
    },
  ],
} satisfies StarterStory;
