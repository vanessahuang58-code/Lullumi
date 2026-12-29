import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Evening walk!',
  'Blink, blink, glow.',
  'Not Flick. No glow.',
  'Come along, Flick.',
  'The garden.',
  'The long grass.',
  'The little bridge.',
  'Up the hill.',
  'Breathe in. Breathe out.',
  'Glow!',
  'So many lights.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s a warm night. {name}, Lumi and Dream go for a walk.',
  'The fireflies come to light the way. Blink, blink. They glow!',
  'But one tiny firefly can’t glow. His name is Flick. “I can’t do it!” he says.',
  '“Come with us anyway,” says {name}. So Flick rides along with {name}.',
  'They walk through the garden. The fireflies light up the roses.',
  'They walk through the long grass. The crickets sing softly.',
  'They walk over the little bridge. The water sparkles.',
  'They sit down on the hill. Flick is sad. He still can’t glow.',
  '“Take a slow breath,” says {name}. “In, like you smell a flower. Now out.”',
  'Flick breathes in and out. Now he isn’t worried. And he starts to glow!',
  'All the fireflies glow together, like little stars.',
  'They go home. Flick glows at the window all night. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On a warm summer evening, {name}, Lumi and Dream go on a lantern walk.',
  'The fireflies come to be their lanterns. Blink, blink. They glow, one by one.',
  'All except tiny Flick. Flick squeezes and wiggles, but no light comes. “I can’t!”',
  '“Come along anyway,” says {name} kindly, and Flick rides along, holding on tight.',
  'Through the garden they go. The fireflies light up the roses and the old gate.',
  'Through the long grass they go. The crickets chirp a soft, slow song.',
  'Over the little wooden bridge they go. The stream sparkles in the firefly light.',
  'They sit on top of the hill to watch the stars. Flick is still dark, and sad.',
  '“Try this,” says {name}. “Breathe in slowly, like smelling a flower. Breathe out.”',
  'Flick breathes in and out, slowly. Flick feels calm. And there is a soft glow!',
  'Flick glows warm and bright. All the fireflies glow together, like stars on the hill.',
  'They walk home. Flick glows on {name}’s window all night. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On a warm summer evening, when the sky is turning purple, {name}, Lumi the fox and Dream the bunny set off on a lantern walk to see the stars.',
  'They don’t need jars or candles. The fireflies come to be their lanterns. Blink, blink, blink, they glow, one by one, golden and green.',
  'All except one. Tiny Flick squeezes and wiggles and tries very hard, but no light comes at all. “I can’t do it,” Flick says in a small voice.',
  '“That’s okay. Come along anyway,” says {name} kindly. So Flick comes too, holding on tight, while the other fireflies float ahead.',
  'Through the garden they go. The fireflies light up the sleeping roses, the old wooden gate and a snail sliding home along the wall.',
  'Through the long grass they go, swish, swish. The crickets are chirping a soft, slow song, and the grass smells sweet and green.',
  'Over the little wooden bridge they go. Below them, the stream sparkles and giggles in the firefly light, as if it’s full of tiny coins.',
  'At last they sit down on top of the hill to watch the stars come out. But Flick is still dark, and Flick feels sad and wiggly inside.',
  '“Let’s try something together,” says {name}. “Breathe in slowly, like you’re smelling a flower. Then breathe out slowly, like blowing out a candle.”',
  'Flick breathes in, slowly. Flick breathes out, slowly. Again, and again. Flick starts to feel calm and still inside. And then, there it is: a soft, warm glow!',
  'Flick glows warm and bright, brighter than anyone. All the fireflies glow together around the hill, like a crown of stars sitting on the grass.',
  'They walk home together, and Flick glows on {name}’s windowsill all night long, like a tiny nightlight. Breathe in. Breathe out. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On a warm summer evening, when the sky is turning purple and the air smells of cut grass, {name}, Lumi the fox and Dream the bunny set off on a lantern walk to see the stars.',
  'They don’t need jars or candles or torches. The fireflies come to be their lanterns. Blink, blink, blink, they glow, one by one, golden and green, floating all around.',
  'All except one. Tiny Flick squeezes and wiggles and tries very, very hard, but no light comes at all. “I can’t do it,” Flick says in a small, wobbly voice. “I never can.”',
  '“That’s okay. Come along with us anyway,” says {name} kindly. So Flick comes too, holding on tight, while the other fireflies float ahead, lighting the way.',
  'Through the garden they go. The fireflies light up the sleeping roses, the old wooden gate, and a little snail sliding slowly home along the garden wall.',
  'Through the long grass they go, swish, swish, swish. The crickets are chirping a soft, slow song, and the grass smells sweet and green and cool.',
  'Over the little wooden bridge they go, one plank at a time. Below them, the stream sparkles and giggles in the firefly light, as if it’s full of tiny golden coins.',
  'At last they sit down on top of the hill to watch the stars come out. But Flick is still dark, and Flick feels sad and fidgety and wiggly inside.',
  '“Let’s try something together,” says {name} gently. “Breathe in slowly, like you’re smelling a flower. Then breathe out slowly, like you’re blowing out a birthday candle.”',
  'Flick breathes in, slowly. Flick breathes out, slowly. Again, and again, and again. Flick starts to feel calm and still and quiet inside. And then, there it is: a soft, warm glow!',
  'Flick glows warm and bright, brighter than anyone else. All the fireflies glow together around the hill, like a crown of stars that has fallen down onto the grass.',
  'They walk home together, and Flick glows on {name}’s windowsill all night long, like a tiny nightlight. Breathe in slowly. Breathe out slowly. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On a warm summer evening, when the sky is turning purple and the air smells of cut grass and honeysuckle, {name}, Lumi the fox and Dream the bunny set off on a lantern walk, all the way up the hill to see the stars.',
  'They don’t need jars or candles or torches. The fireflies come to be their lanterns. Blink, blink, blink, they glow, one by one, golden and green, floating all around them like sparks from a gentle fire.',
  'All except one. Tiny Flick squeezes and wiggles and scrunches and tries very, very hard, but no light comes at all, not even a flicker. “I can’t do it,” Flick says in a small, wobbly voice. “I never can.”',
  '“That’s okay. You can come along with us anyway,” says {name} kindly. So Flick comes too, holding on tight, while the other fireflies float on ahead in a glowing ribbon, lighting the way.',
  'Through the garden they go. The fireflies light up the sleeping roses with their petals closed, the old wooden gate that creaks a little, and a tiny snail sliding slowly home along the top of the garden wall.',
  'Through the long grass they go, swish, swish, swish, the cool blades brushing their knees. The crickets are chirping a soft, slow song, and the grass smells sweet and green and fresh with evening dew.',
  'Over the little wooden bridge they go, one careful plank at a time. Below them, the stream sparkles and giggles in the firefly light, as if someone has scattered a whole handful of tiny golden coins into the water.',
  'At last they sit down together on top of the hill to watch the stars come out, one by one. But Flick is still dark, and Flick feels sad and fidgety and wiggly inside, like a bee in a jar.',
  '“Let’s try something together,” says {name} gently. “Breathe in slowly, like you’re smelling a beautiful flower. Then breathe out slowly, like you’re blowing out a birthday candle. Shall we do it together?”',
  'Flick breathes in, slowly. Flick breathes out, slowly. Again, and again, and again, with {name} doing it too. Flick starts to feel calm and still and quiet inside. And then, right there, it appears: a soft, warm glow!',
  'Flick glows warm and bright, brighter than anyone else on the hill. And all the fireflies glow together around them, like a crown of stars that has floated down from the sky to rest on the grass.',
  'They walk home together under the stars, and Flick glows on {name}’s windowsill all night long, like a tiny nightlight that never runs out. Breathe in slowly. Breathe out slowly. Goodnight, Flick. Goodnight, {name}.',
];

export default {
  id: 'firefly-lantern-walk',
  title: 'The Firefly Lantern Walk',
  mood: 'bedtime',
  genre: 'sleepy',
  blurb:
    'On a warm summer evening the fireflies light your walk up the hill to see the stars. Every firefly glows, except tiny Flick, who tries and tries but can’t make even a flicker.',
  lesson: 'Slow, deep breaths help us feel calm, and calm is when our own light shines.',
  artStyle:
    'Soft, glowing bedtime picture-book art in watercolor with warm luminous highlights: a purple summer dusk, a ribbon of golden and green fireflies, one tiny firefly named Flick with an unlit tail, a sleeping rose garden and creaky wooden gate, long dewy grass with crickets, a little wooden bridge over a sparkling stream, a grassy hilltop under the first stars, fireflies circling the hill like a crown. Deep violet, midnight blue, warm gold and soft green. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Gentle, warm and calming.',
  scenes: [
    'A purple summer dusk: the child, Lumi the orange fox and Dream the white bunny setting off on a walk.',
    'Fireflies blinking on one by one, golden and green, all around the friends.',
    'Tiny Flick the firefly squeezing hard with no light, looking small and sad.',
    'The child kindly inviting Flick along; the other fireflies floating ahead.',
    'A sleeping rose garden, an old wooden gate and a snail on the wall in firefly light.',
    'The friends swishing through long dewy grass; crickets chirping.',
    'A little wooden bridge over a stream sparkling with golden reflections.',
    'The friends sitting on a hilltop under the first stars; Flick still dark.',
    'The child showing Flick how to breathe in slowly, like smelling a flower.',
    'Flick breathing out slowly and beginning to glow softly.',
    'All the fireflies glowing in a ring around the hilltop like a crown of stars.',
    'Flick glowing on the child’s windowsill like a nightlight; the child asleep.',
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
      ask: 'Where should Flick ride along with {name}: on a fingertip, or on top of Dream’s ear?',
      options: [
        {
          icon: '☝️',
          label: 'On a fingertip',
          line: 'Flick rides on {name}’s fingertip, light as a crumb, and feels very safe.',
        },
        {
          icon: '🐰',
          label: 'On Dream’s ear',
          line: 'Flick rides on top of Dream’s soft ear, swaying gently with every hop.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} say to Flick: “You did it!” or “I knew you could”?',
      options: [
        {
          icon: '🎉',
          label: '“You did it!”',
          line: '“You did it!” whispers {name}. Flick does a happy little loop in the air.',
        },
        {
          icon: '💛',
          label: '“I knew you could”',
          line: '“I knew you could,” whispers {name}. Flick glows a little warmer.',
        },
      ],
    },
  ],
} satisfies StarterStory;
