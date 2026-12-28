import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Midnight. Wiggle, wiggle.',
  'A glow crayon! Zoom!',
  'Slowly. A moon.',
  'A shiny path.',
  'A little boat.',
  'Stars. One, two…',
  'A sleepy whale.',
  'Hmmm. Home.',
  'Soft line.',
  'A bed for {name}.',
  'Covers up.',
  'Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s the middle of the night. Everyone is asleep. Only {name} is awake.',
  'There’s a magic crayon under the pillow. It draws with light! Zig! Zag! It draws much too fast.',
  '“Slowly,” whispers {name}. {name} holds the crayon, and they draw a moon. The moon lights up the room.',
  'Then they draw a path made of light. It goes out the window and over the roofs. {name} walks on it.',
  'The path stops at a quiet sea. {name} draws a little boat to ride in.',
  'The crayon draws stars in the water. One… two… three. It’s getting slower now.',
  'Then they draw a big whale. The whale is sleepy too. It yawns, and the yawn sounds like a soft song.',
  '{name} and the boat ride home on the whale’s back. The whale hums all the way.',
  'Now the crayon is getting tired. Its light is very, very soft.',
  'They’re home. {name} draws one more thing. It’s a big, soft bed! And {name} climbs in.',
  'The crayon draws a blanket, all by itself. It goes slowly up to {name}’s chin.',
  'The crayon lies down on the pillow. Its light gets small. Goodnight, whale. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It is midnight. Papa is snoring. Mr. Biscuit the goldfish sleeps with eyes open, because fish have no eyelids. Only {name} is awake.',
  'Under the pillow is a crayon the color of moonlight. It wants to draw fast. Zig! Zag! A wild line of light zooms across the ceiling.',
  '“Slowly,” whispers {name}, holding the crayon gently. Together, they draw a moon, and the whole room turns silver.',
  'Under its light, they draw a path out the window. The crayon hurries, and the path goes bumpy, so {name} smooths it.',
  'The path ends at a quiet sea. {name} draws a little boat. Slow line, soft line. The boat waits, rocking gently.',
  'In the water, the crayon draws stars with tiny dots. One… two… three… Each dot comes a little slower than the last.',
  'Then, in one long, low curve, they draw a whale. The whale is sleepy. It yawns, and the yawn is a hum.',
  'The whale carries the boat home on its back, humming. Now the crayon draws slowly all by itself.',
  'The lines get fainter and softer, like whispers. The crayon is small now, and warm, and tired too.',
  'At the window, {name} draws one last thing: a bed, deep and soft, with a pillow like a cloud. And climbs in.',
  'Then the crayon, all by itself, draws the covers up. Slow line. Soft line. All the way to {name}’s chin.',
  'The crayon lies down on the pillow, and its glow goes small. Sleep tight, moon. Goodnight, whale. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It is midnight. Papa is snoring down the hall. Mr. Biscuit the goldfish is asleep with eyes wide open, because fish have no eyelids. Only {name} is awake, with wiggly toes and a busy head.',
  'Under the pillow is a crayon the color of moonlight. It is warm, and it wants to draw fast. Zig! Zag! Zoom! A wild, jumpy line of light races across the ceiling.',
  '“Slowly,” whispers {name}, holding the crayon gently, the way you hold a baby bird. Together, they draw a moon, and the whole room turns soft and silver.',
  'Under its light, they draw a path out the window and over the rooftops. The crayon hurries, and the path goes bumpy, so {name} smooths it, slowly, into a shining ribbon.',
  'The path ends at a quiet sea. {name} draws a little boat. The crayon draws the waves too fast, and the boat bobs. So they draw them again. Slow line, soft line.',
  'Now the sea is calm. In the dark water, the crayon draws stars with tiny dots. One… two… three… Each dot comes a little slower than the last.',
  'Then, in one long, low curve, they draw a whale, as big as a hill and as gentle as a blanket. The whale is sleepy. It yawns, and the yawn is a hum.',
  'The whale carries the little boat home on its broad back, humming the whole way. Now the crayon is not in a hurry. It draws slowly all by itself.',
  'The lines get fainter and softer, like whispers, like breathing. The crayon is small now, and warm, and it is getting tired too.',
  'At the window, {name} draws one last thing: a bed, deep and soft, with a pillow like a cloud and a blanket like a field of stars. And {name} climbs in.',
  'Then the crayon, all by itself, draws the covers up. Slow line. Soft line. Up over the toes, up over the tummy, all the way to {name}’s chin.',
  'The crayon lies down on the pillow, and its glow goes small, small, smaller. Sleep tight, moon. Goodnight, whale. Goodnight, Mr. Biscuit. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It is midnight. Papa is snoring down the hall. Mr. Biscuit the goldfish is asleep with eyes wide open, because fish have no eyelids. Only {name} is awake, with wiggly toes, a busy head and a pillow that will not get comfy.',
  'Under the pillow is a crayon the color of moonlight. It is warm, and it hums, and it wants to draw fast. Zig! Zag! Zoom! A wild, jumpy line of light races across the ceiling and back.',
  '“Slowly,” whispers {name}, holding the crayon gently, the way you might hold a baby bird. Together, they draw a moon, round and quiet, and the whole room turns soft and silver.',
  'Under its light, they draw a path out the window and across the sleeping rooftops. The crayon hurries, and the path goes bumpy, so {name} smooths it, slowly, into a shining ribbon.',
  'The path ends at a quiet sea. {name} draws a little boat. The crayon draws the waves too fast, and the boat bobs and wobbles. So they draw the waves again, smaller and slower. Slow line, soft line.',
  'Now the sea is calm and flat as a sheet. In the dark water, the crayon draws stars with tiny dots. One… two… three… Each dot comes a little slower than the last, like a clock winding down.',
  'Then, in one long, low curve, they draw a whale, as big as a hill and as gentle as a blanket. The whale is sleepy. It opens its great mouth and yawns, and the yawn is a hum.',
  'The whale carries the little boat home on its broad, smooth back, humming the whole way. Now the crayon is not in a hurry at all. It draws slowly all by itself, matching the hum.',
  'The lines get fainter and softer, like whispers, like breathing, like the sound of snow. The crayon is very small now, and warm, and it is getting tired too.',
  'At the window, {name} draws one last thing: a bed, deep and soft, with a pillow like a cloud and a blanket like a field of stars. And {name} climbs in, and sinks down, down.',
  'Then the crayon, all by itself, draws the covers up. Slow line. Soft line. Up over the toes, which are not wiggling anymore. Up over the tummy. All the way to {name}’s chin.',
  'The crayon lies down on the pillow, and its glow goes small, small, smaller. Sleep tight, moon. Goodnight, whale. Goodnight, Mr. Biscuit, who will keep watch. Goodnight, {name}. Sleep now.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It is midnight. Papa is snoring down the hall like a slow train. Mr. Biscuit the goldfish is asleep with eyes wide open, because fish have no eyelids. Only {name} is awake, with wiggly toes, a busy head and a pillow that will not get comfy.',
  'Under the pillow is a crayon the color of moonlight. It is warm, and it hums, and it wants very badly to draw fast. Zig! Zag! Zoom! A wild, jumpy line of light races across the ceiling, around the lampshade and back.',
  '“Slowly,” whispers {name}, holding the crayon gently, the way you might hold a baby bird or a soap bubble. Together, they draw a moon, round and quiet, and the whole room turns soft and silver.',
  'Under its light, they draw a path out the window and across the sleeping rooftops, past chimneys and a weathervane. The crayon hurries, and the path goes bumpy, so {name} smooths it, slowly, into a shining ribbon.',
  'The path ends at a quiet sea. {name} draws a little boat. The crayon draws the waves too fast and too tall, and the boat bobs and wobbles. So they draw the waves again, smaller and slower. Slow line, soft line.',
  'Now the sea is calm and flat as a freshly made bed. In the dark water, the crayon draws stars with tiny dots. One… two… three… Each dot comes a little slower than the last, like a clock winding gently down.',
  'Then, in one long, low curve, they draw a whale, as big as a hill and as gentle as a blanket, with barnacles like freckles. The whale is sleepy. It opens its great mouth and yawns, and the yawn is a long, deep hum.',
  'The whale carries the little boat home on its broad, smooth back, humming the whole way across the silver water. Now the crayon is not in a hurry at all. It draws slowly all by itself, matching the hum.',
  'The lines get fainter and softer, like whispers, like breathing, like the sound of snow falling on snow. The crayon is very small now, worn down to a warm little stub, and it is getting tired too.',
  'At the window, {name} draws one last thing: a bed, deep and soft, with a pillow like a cloud and a blanket like a field of stars. And {name} climbs in, and sinks down, down, into the softness.',
  'Then the crayon, all by itself, draws the covers up. Slow line. Soft line. Up over the toes, which are not wiggling anymore. Up over the tummy, rising and falling. All the way to {name}’s chin.',
  'The crayon lies down on the pillow, and its glow goes small, small, smaller, until it is just a dot. Sleep tight, moon. Goodnight, whale. Goodnight, Mr. Biscuit, who will keep watch. Goodnight, {name}. Sleep now. Sleep.',
];

export default {
  id: 'glow-crayon-at-midnight',
  title: 'The Glow Crayon at Midnight',
  mood: 'bedtime',
  genre: 'sleepy',
  voice: 'tender-lyrical',
  touches: ['draw-your-way', 'slow-down'],
  blurb:
    '{name} can’t sleep, and finds a crayon that draws with light, though it is in a terrible hurry. Together they learn to draw slowly, all the way to dreams.',
  lesson: 'Slowing down, one soft breath at a time, helps a busy head rest.',
  artStyle:
    'Deep, velvety night scenes in wax crayon resist and dark blue watercolor wash, where every glowing line is pale moon-gold crayon showing through the dark like light. A small bedroom with a goldfish bowl on the shelf, a lampshade and a tall window; sleeping rooftops with chimneys and a weathervane; a calm silver sea with dotted reflected stars; a huge, gentle whale with barnacle freckles and half-closed eyes. Early pages have wild, zigzag light lines; later lines grow long, smooth and faint. Mr. Biscuit is a plump orange goldfish with round open eyes. Palette of ink blue, plum and moon gold, getting darker and softer toward the end.',
  scenes: [
    'A dark bedroom; {name} awake, toes wiggling; a goldfish asleep with eyes open.',
    'A wild zigzag line of light racing across the ceiling.',
    '{name} gently drawing a moon in the air; the room turning silver.',
    'A glowing ribbon path out the window over sleeping rooftops.',
    'A little drawn boat at the edge of a quiet sea.',
    'Dotted stars appearing slowly in calm dark water.',
    'A huge sleepy whale drawn in one long curve, yawning.',
    'The whale carrying the boat home on its back.',
    'Faint, soft lines and a tiny warm crayon stub.',
    '{name} drawing a deep soft bed with a starry blanket.',
    'The crayon drawing the covers up to {name}’s chin.',
    'The crayon resting on the pillow, its glow a tiny dot; everyone asleep.',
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
      ask: 'How should {name} finish the moon: round and full, or a thin, kind smile?',
      options: [
        {
          icon: '🌕',
          label: 'Round and full',
          line: '{name} rounds the moon out, full and bright, like a warm plate of milk.',
        },
        {
          icon: '🌙',
          label: 'A thin smile',
          line: '{name} shapes the moon into a thin smile, curved and kind.',
        },
      ],
    },
    {
      afterPage: 5,
      ask: 'What should {name} draw on the little boat: a white sail, or a lantern?',
      options: [
        {
          icon: '⛵',
          label: 'A white sail',
          line: '{name} draws a small white sail. It fills with the softest breeze.',
        },
        {
          icon: '🏮',
          label: 'A lantern',
          line: '{name} draws a little lantern. It glows at the front of the boat.',
        },
      ],
    },
  ],
} satisfies StarterStory;
