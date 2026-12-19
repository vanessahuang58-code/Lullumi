import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Ants! Look, {name}!',
  'Pop! So small!',
  'The case: a lost city!',
  'Clue one: a puddle.',
  'Big grass! Splash!',
  'Shh! A beetle!',
  'A dark tunnel.',
  'A stone door. Stuck!',
  'Clue! Click!',
  'The lost city!',
  'All the ants! Yay!',
  'Case closed!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} watches ants carry big crumbs.',
  'An ant waves. Pop! They shrink!',
  '“The case: find the Lost City!” says Ada.',
  'They cross a puddle on a leaf raft.',
  'Tall grass. A dewdrop falls. Splash! “Eek!” says Dream.',
  'Shh! A big beetle is sleeping. Dream holds her mouth.',
  'Lumi’s tail lights the dark tunnel.',
  'A big stone door! It will not open.',
  '{name} finds a clue. Twist. Click!',
  'The Lost City! Room for every ant!',
  'All the ants march in. Hooray!',
  'They grow big again. Case closed!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Fact: an ant can carry a crumb bigger than itself. {name}, Lumi and Dream watch a line of ants do it.',
  'One ant waves them closer. They step into a ring of clover. Pop, pop, pop! Now they are ant-sized!',
  '“I’m Scout Ada,” says the ant. “Our nest is too full. The case: find the Lost City of the Ants!”',
  'Clue one on the map: cross the big lake. It’s a puddle! Water striders skate right on top of it.',
  'Next, the grass jungle. Each blade is a tree. A dewdrop falls. SPLASH! Everyone is soaked. “Eek!” squeaks Dream. Dream always squeaks.',
  'Shh! A beetle as big as a bus is sleeping. Zzzz. Detectives must be very, very quiet. Dream holds her mouth very tight.',
  'Clue two: the old oak roots. A dark tunnel goes down. Lumi’s tail glows like a flashlight.',
  'At the end is a round stone door with carved ants. Push! Pull! It will not move.',
  '{name} looks closely, like a good detective. One acorn cap doesn’t match. Twist. Click! It opens!',
  'The Lost City! Tall halls, mushroom lamps and a honeydew fountain. There’s room for every ant!',
  'Ada fetches the whole colony. In they march, two by two. The queen ant bows to {name}. “Eek!” says Dream, happily this time.',
  'Pop, pop, pop! They grow big again. A tiny ant waves from the oak tree. Case closed!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Detective fact: an ant can carry something much heavier than itself. {name}, Lumi the fox and Dream the bunny lie in the garden and watch a long line of ants do it, each one carrying a crumb bigger than its body.',
  'One tiny ant stops, looks up and waves them closer. They shuffle into a ring of clover, and pop, pop, pop! They shrink right down to the size of ants. Every detective needs a good disguise.',
  '“I’m Scout Ada,” says the ant, unrolling a map drawn on a rose petal. “Our nest is far too crowded. So here is the case: find the Lost City of the Ants!” The detectives nod. They’re on it.',
  'Clue one on the map: cross the great lake. The great lake is a puddle! They paddle a leaf raft with twig oars. Detective fact: water striders are so light they can skate right on top of the water.',
  'Next comes the grass jungle, where every blade is as tall as a tree and daisies are umbrellas. A dewdrop wobbles high above and falls. SPLASH! Everyone is soaked, like a giant water balloon. “Eek!” squeaks Dream, who squeaks at every surprise, even small ones.',
  'Then they tiptoe past a big black beetle, as big as a bus, fast asleep under a leaf and snoring like an engine. Zzzz. Detectives must be very quiet. Nobody makes a sound, not even a giggle. Dream presses both paws over her mouth, just in case. One tiny squeak slips out. The beetle snorts, rolls over, and keeps snoring. Phew.',
  'Clue two: the roots of the old oak tree. They duck into a long, dark tunnel. Lumi’s tail glows like a detective’s flashlight, and their shadows stretch tall on the earthy walls.',
  'At the end of the tunnel stands a big round stone door, carved all over with marching ants. Wrong guess: it’s a push door. They push. They pull. They push all together. It won’t budge one bit.',
  '{name} looks very closely at the carvings, the way a good detective would. One little acorn cap doesn’t quite match the rest. Clue three! {name} twists it. Click. With a deep rumble, the door rolls open!',
  'Inside is the Lost City of the Ants: tall halls dug deep in the earth, glowing mushroom lamps, winding stairs, cozy sleeping rooms and a sparkly honeydew fountain. There’s room for every single ant!',
  'Scout Ada races home to fetch the whole colony. Soon a long line of ants marches down the tunnel and into the city, two by two, cheering and waving. The queen ant gives {name} a little bow. “Eek!” squeaks Dream, but this time it is a happy squeak, and the whole city cheers back.',
  'Pop, pop, pop! The friends step back through the clover ring and grow big again, blinking in the sun. Now, when {name} walks past the old oak, a tiny ant waves hello. Case closed!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Detective fact: an ant can carry something much, much heavier than itself. On a lazy, sunny afternoon, {name}, Lumi the fox and Dream the bunny lie in the garden and watch a long line of ants prove it, each one carrying a crumb bigger than its own body.',
  'One tiny ant stops, looks straight up at them and waves, beckoning them closer. They shuffle into a ring of clover, and pop, pop, pop! They shrink right down to the size of ants. Every detective needs a good disguise.',
  '“I’m Scout Ada,” says the ant, unrolling a map drawn on a dried rose petal. “Our nest is far too crowded. We’re sleeping on top of each other. So here is the case: find the Lost City of the Ants!” The detectives nod. They’re on the case.',
  'Clue one on the map: cross the great lake. The great lake turns out to be a puddle! They climb onto a curly leaf raft and paddle with twig oars. Detective fact: water striders are so light they can skate right on top of the water.',
  'Next comes the grass jungle, where every blade is as tall as a tree and the daisies are like umbrellas overhead. A dewdrop wobbles and falls from high above. SPLASH! Everyone is soaked, like a giant water balloon. “Eek!” squeaks Dream, who squeaks at every surprise, even small ones.',
  'Then they tiptoe past a big black beetle, as big as a bus, fast asleep under a leaf and snoring like a rumbling engine. Zzzz. Detectives must be very, very quiet. Nobody makes a single sound, not even a giggle. Dream presses both paws over her mouth, just in case. One tiny squeak slips out. The beetle snorts, rolls over, and keeps snoring. Phew.',
  'Clue two: the twisty roots of the old oak tree. They duck down into a long, dark, earthy tunnel. Lumi’s tail glows like a detective’s flashlight, and their shadows stretch out tall on the walls.',
  'At the end of the tunnel stands a big round stone door, carved all over with marching ants. First guess: it’s a push door. They push. They pull. They push all together, as hard as they can. Wrong guess. It won’t budge one bit.',
  'So {name} looks very closely at the carvings, the way a good detective would, and spots a little acorn cap that doesn’t quite match the rest. Clue three! {name} twists it. Click. With a deep, grinding rumble, the great door rolls open!',
  'Inside is the Lost City of the Ants: tall halls dug deep into the earth, glowing mushroom lamps, winding staircases, cozy sleeping rooms and a sparkling honeydew fountain in the middle. There’s room for every single ant!',
  'Scout Ada races home to fetch the whole colony. Soon a long, long line of ants comes marching down the tunnel and into the city, two by two, cheering and waving their tiny arms. The queen ant gives {name} a little bow. “Eek!” squeaks Dream, but this time it is a happy squeak, and the whole city cheers back.',
  'Pop, pop, pop! The friends step back through the clover ring and grow big again, blinking in the sunshine. And now, whenever {name} walks past the old oak tree, a tiny ant waves hello from the roots. Case closed!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Detective fact: an ant can carry something many times heavier than itself. On a lazy, sunny afternoon, {name}, Lumi the fox and Dream the bunny lie on their tummies in the garden, chins in their hands, and watch a long line of ants prove it, each one marching along with a crumb bigger than its own body.',
  'One tiny ant stops, looks straight up at them and waves, beckoning them closer with two little legs. They shuffle forward into a ring of clover, and pop, pop, pop! They shrink right down to the size of ants. Every good detective needs a disguise, after all.',
  '“I’m Scout Ada,” says the ant, unrolling a map drawn on a dried rose petal. “Our nest is far too crowded. We’re sleeping on top of each other. But this very old map shows the way. So here is your case: find the Lost City of the Ants!” The detectives nod. They’re on the case.',
  'Clue one on the map: cross the great lake. The great lake turns out to be a puddle! They climb aboard a curly leaf raft and paddle across with twig oars. Detective fact: water striders are so light that they skate right on top of the water, gliding past like ice dancers.',
  'Next comes the grass jungle, where every blade is as tall as a tree and the daisies are like umbrellas overhead. A dewdrop wobbles high above, then falls. SPLASH! Everyone is soaked, as if someone dropped a giant water balloon. Detective note: bring a towel next time. “Eek!” squeaks Dream, who squeaks at every surprise, even small ones.',
  'Then they tiptoe very, very quietly past a big black beetle, as big as a bus, fast asleep under a leaf and snoring like a rumbling engine. Zzzz. Shh, shh. Detectives must be silent. Nobody makes a single sound, not even a tiny giggle. Dream presses both paws over her mouth, just in case. One tiny squeak slips out. The beetle snorts, rolls over, and keeps snoring. Phew.',
  'Clue two: the great twisty roots of the old oak tree. They duck down into a long, dark, earthy tunnel. Lumi’s tail glows brightly, lighting the way like a detective’s flashlight, and their shadows stretch out tall on the walls.',
  'At the very end of the tunnel stands a big round stone door, carved all over with marching ants. First guess: it must be a push door. They push. They pull. They push all together, as hard as they possibly can. Wrong guess. It won’t budge one bit.',
  'So {name} looks very closely at the carvings, the way a good detective would, and spots a little acorn cap that doesn’t quite match the rest. Clue three! {name} twists it. Click. With a deep, grinding rumble, the great stone door rolls slowly open!',
  'Inside is the Lost City of the Ants: tall halls carved deep into the earth, glowing mushroom lamps, winding staircases, cozy sleeping chambers and a sparkling honeydew fountain right in the middle. Detective fact: real ant nests have rooms for sleeping, food and babies. There’s room here for every single ant!',
  'Scout Ada races home to fetch the whole colony. Soon a long, long line of ants comes marching down the tunnel and into the city, two by two, cheering and waving their tiny arms. The queen ant steps forward and gives {name} a little bow. “Eek!” squeaks Dream, but this time it is a happy squeak, and the whole city cheers back.',
  'Pop, pop, pop! The friends step back through the clover ring and grow big again, blinking in the bright sunshine. And now, whenever {name} walks past the old oak tree, a tiny ant waves hello from between the roots. Case closed!',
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
