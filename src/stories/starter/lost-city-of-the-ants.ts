import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Ants! March, march.',
  'Tiny, tiny {name}!',
  'A map!',
  'A leaf boat.',
  'Big grass! Splash!',
  'Shh. A beetle.',
  'A dark tunnel.',
  'A big door. Stuck.',
  'Twist! Open!',
  'The Lost City!',
  'March in, ants!',
  'Wave, wave!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} watches a line of marching ants.',
  'They step in a clover ring and shrink!',
  'Scout Ada shows them an old map.',
  'They cross a puddle on a leaf raft.',
  'The grass is as tall as trees!',
  'They tiptoe past a snoring beetle.',
  'Lumi’s tail lights the dark tunnel.',
  'A big stone door will not open.',
  '{name} twists an acorn knob. It opens!',
  'Inside is the Lost City of the Ants!',
  'All the ants march into their new home.',
  'Now an ant waves when {name} walks by.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In the garden, {name}, Lumi and Dream lie on the grass, watching a long line of marching ants.',
  'A tiny ant waves at them. They step into a ring of clover and, pop, shrink to ant size!',
  '“I’m Scout Ada,” says the ant. “Our nest is too crowded. This map shows a Lost City!”',
  'First they cross a puddle as big as a lake, paddling on a leaf raft.',
  'Then they march through the grass jungle. A dewdrop falls, SPLASH, like a water balloon!',
  'They tiptoe past a beetle as big as a bus. It snores. Shh, shh.',
  'They go down into a dark tunnel under the old oak. Lumi’s tail lights the way.',
  'At the end is a big round stone door. They push. They pull. It won’t budge.',
  'Then {name} spots a little acorn cap in the carvings. {name} twists it, and the door rumbles open!',
  'Inside is the Lost City: glowing mushrooms, carved halls and room for every ant.',
  'Ada fetches the whole colony. A long line of ants marches in, cheering.',
  'Pop! The friends are big again. Now, whenever {name} walks by the oak, an ant waves.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On a sunny afternoon, {name}, Lumi the fox and Dream the bunny lie on their tummies in the garden, watching a long line of ants marching along, carrying crumbs.',
  'One tiny ant stops and waves at them, beckoning. They step into a ring of clover, and, pop, pop, pop, they shrink right down to the size of ants!',
  '“I’m Scout Ada,” says the ant, unrolling a map drawn on a petal. “Our nest is far too crowded. But this old map shows the way to the Lost City of the Ants!”',
  'First they must cross a puddle as big as a lake. They climb aboard a curly leaf raft and paddle across with twigs, while water striders skate past.',
  'Next they march through the grass jungle, where every blade is as tall as a tree. A dewdrop falls from above, SPLASH, like a giant water balloon!',
  'Then they tiptoe very quietly past a big black beetle, as big as a bus, fast asleep and snoring. Zzzz. Shh, shh. Nobody makes a sound.',
  'At last they reach the roots of the old oak tree and go down into a long, dark tunnel. Lumi’s tail glows brightly, lighting the way.',
  'At the end of the tunnel is a big round stone door, covered in carvings of ants. They push. They pull. They push again. It won’t budge one bit.',
  'Then {name} looks very closely at the carvings and spots a little acorn cap that doesn’t match. {name} twists it. Click. With a rumble, the door rolls open!',
  'Inside is the Lost City of the Ants: tall halls carved in the earth, glowing mushroom lamps, and a sparkling honeydew fountain. There’s room for every ant!',
  'Scout Ada races home to fetch the whole colony. Soon a long, long line of ants comes marching into the city, cheering and waving their tiny arms.',
  'Pop, pop, pop! The friends step back through the clover ring and grow big again. Now, whenever {name} walks past the old oak, a tiny ant waves hello.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On a sunny afternoon, {name}, Lumi the fox and Dream the bunny lie on their tummies in the garden, chins in their hands, watching a long line of ants marching along, carrying crumbs.',
  'One tiny ant stops, looks up at them and waves, beckoning them closer. They step into a ring of clover, and, pop, pop, pop, they shrink right down to the size of ants!',
  '“I’m Scout Ada,” says the ant, unrolling a map drawn on a rose petal. “Our nest is far too crowded. But this very old map shows the way to the Lost City of the Ants!”',
  'First they must cross a puddle as big as a lake. They climb aboard a curly leaf raft and paddle across with twigs, while water striders skate past them like dancers.',
  'Next they march into the grass jungle, where every blade is as tall as a tree. A dewdrop falls from high above, SPLASH, soaking them like a giant water balloon!',
  'Then they tiptoe very, very quietly past a big black beetle, as big as a bus, fast asleep and snoring loudly. Zzzz. Shh, shh. Nobody makes a single sound.',
  'At last they reach the twisty roots of the old oak tree and go down into a long, dark tunnel. Lumi’s tail glows brightly, lighting the way like a lantern.',
  'At the end of the tunnel is a big round stone door, covered in carvings of ants. They push. They pull. They push all together. But it won’t budge one bit.',
  'Then {name} looks very closely at the carvings and spots a little acorn cap that doesn’t quite match the rest. {name} twists it. Click. With a deep rumble, the door rolls open!',
  'Inside is the Lost City of the Ants: tall halls carved deep into the earth, glowing mushroom lamps, winding staircases and a sparkling honeydew fountain. There’s room for every ant!',
  'Scout Ada races home to fetch the whole colony. Soon a long, long line of ants comes marching into the city, two by two, cheering and waving their tiny arms.',
  'Pop, pop, pop! The friends step back through the clover ring and grow big again. Now, whenever {name} walks past the old oak tree, a tiny ant waves hello from the roots.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On a lazy, sunny afternoon, {name}, Lumi the fox and Dream the bunny lie on their tummies in the garden, chins in their hands, watching a long line of ants marching along the path, each one carrying a crumb bigger than itself.',
  'One tiny ant stops, looks straight up at them and waves, beckoning them closer with two little legs. They shuffle forward into a ring of clover, and, pop, pop, pop, they shrink right down to the size of ants!',
  '“I’m Scout Ada,” says the ant, unrolling a map drawn on a dried rose petal. “Our nest is far too crowded; we’re sleeping on top of each other. But this very old map shows the way to the Lost City of the Ants!”',
  'First they must cross a puddle as big as a lake. They climb aboard a curly leaf raft and paddle across with twigs as oars, while water striders skate past them on the surface, gliding like ice dancers.',
  'Next they march into the grass jungle, where every blade is as tall as a tree and the daisies are like umbrellas overhead. A dewdrop wobbles and falls from high above, SPLASH, soaking them all like a giant water balloon!',
  'Then they tiptoe very, very quietly past a big black beetle, as big as a bus, fast asleep under a leaf and snoring like a rumbling engine. Zzzz. Shh, shh. Nobody makes a single sound, not even a giggle.',
  'At last they reach the great twisty roots of the old oak tree and duck down into a long, dark, earthy tunnel. Lumi’s tail glows brightly, lighting the way like a lantern, and their shadows stretch out tall on the walls.',
  'At the very end of the tunnel stands a big round stone door, covered all over in carvings of marching ants. They push. They pull. They push all together, as hard as they can. But it won’t budge one bit.',
  'Then {name} looks very closely at the carvings, the way an explorer would, and spots a little acorn cap that doesn’t quite match the rest. {name} twists it. Click. With a deep, grinding rumble, the great door rolls open!',
  'Inside is the Lost City of the Ants: tall halls carved deep into the earth, glowing mushroom lamps, winding staircases, cozy sleeping chambers and a sparkling honeydew fountain in the middle. There’s room for every single ant!',
  'Scout Ada races home to fetch the whole colony. Soon a long, long line of ants comes marching down the tunnel and into the city, two by two, cheering and waving their tiny arms, and the queen ant gives {name} a little bow.',
  'Pop, pop, pop! The friends step back through the clover ring and grow big again, blinking in the sunshine. And now, whenever {name} walks past the old oak tree, a tiny ant waves hello from between the roots.',
];

export default {
  id: 'lost-city-of-the-ants',
  title: 'The Lost City of the Ants',
  mood: 'daytime',
  genre: 'adventure',
  blurb:
    'You step into a ring of clover and, pop, shrink to the size of an ant! Scout Ada has an old map to the Lost City of the Ants, and the journey crosses puddle lakes, grass jungles and a snoring beetle.',
  lesson: 'Brave explorers look closely, work as a team, and help others find a place to belong.',
  artStyle:
    'Exciting, detailed adventure picture-book art in rich watercolor and ink with dramatic tiny-world scale: a child-sized view of a garden at ant scale, a brave little ant scout with a rose-petal map, a curly leaf raft on a puddle lake with water striders, a towering grass jungle with umbrella daisies, a giant dewdrop splash, a bus-sized beetle snoring under a leaf, a dark root tunnel lit by a glowing fox tail, a round carved stone door with an acorn-cap knob, an underground city with glowing mushroom lamps and a honeydew fountain. Earthy browns, leaf greens, warm amber glow. Lumi is a small orange fox with a glowing tail, Dream a white bunny. Adventurous, wondrous and clear.',
  scenes: [
    'The child, Lumi the orange fox and Dream the white bunny lying in the garden watching a line of marching ants.',
    'The friends stepping into a clover ring and shrinking to ant size; a tiny ant waving.',
    'Scout Ada the ant unrolling a map drawn on a rose petal.',
    'The friends paddling a curly leaf raft across a puddle lake; water striders skating.',
    'A towering grass jungle; a giant dewdrop splashing down on the friends.',
    'The friends tiptoeing past a bus-sized beetle snoring under a leaf.',
    'A dark tunnel under oak roots, lit by Lumi’s glowing tail.',
    'A big round stone door carved with ants; the friends pushing it.',
    'The child twisting an acorn-cap knob; the door rumbling open.',
    'The Lost City: carved halls, glowing mushroom lamps and a honeydew fountain.',
    'A long line of ants marching into their new city, cheering; the queen bowing.',
    'The child, big again, walking past the oak as a tiny ant waves from the roots.',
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
      ask: 'What should {name} pack for the journey: a crumb of cookie, or a seed for a snack?',
      options: [
        {
          icon: '🍪',
          label: 'A cookie crumb',
          line: '{name} packs a cookie crumb. At ant size, it’s as big as a whole cake!',
        },
        {
          icon: '🌻',
          label: 'A seed',
          line: '{name} packs a sunflower seed. At ant size, it’s as big as a loaf of bread!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} walk through the dark tunnel: holding hands in a line, or singing a brave song?',
      options: [
        {
          icon: '🤝',
          label: 'Hold hands',
          line: '{name} holds hands with everyone in a line, so nobody gets lost in the dark.',
        },
        {
          icon: '🎵',
          label: 'Sing a brave song',
          line: '{name} sings a brave marching song, and the tunnel echoes it back.',
        },
      ],
    },
  ],
} satisfies StarterStory;
