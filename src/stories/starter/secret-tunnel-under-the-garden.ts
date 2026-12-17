import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A secret door!',
  'Down, down.',
  'Hello, mole.',
  'Signposts.',
  'Hop, hop, stones.',
  'Choo choo! Mole train!',
  'Squeeze! Pop!',
  'Uh-oh. Roots.',
  '{name} pulls. Open!',
  'A treasure box!',
  'A map!',
  'More tomorrow!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} finds a door under a flowerpot.',
  'A ladder goes down to a tunnel.',
  'A mole called Mister Dig says hello.',
  'Signposts point every which way.',
  'They hop across an underground stream.',
  'A mole train whooshes by. Choo choo!',
  'Dream gets stuck. Push! Pop!',
  'Oh no, a wall of roots. A dead end.',
  '{name} pulls one root. A door opens!',
  'Inside an old tree is a treasure box.',
  'It holds a map of more secret tunnels!',
  'Tomorrow, {name} will explore again.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Planting flowers, {name} lifts a big old pot. Underneath is a tiny wooden door!',
  'Creak. A ladder goes down into a tunnel lit by glowing roots. Down go {name}, Lumi and Dream.',
  'A mole in little glasses says hello. “I’m Mister Dig. An explorer dug these tunnels long ago.”',
  'The tunnel splits. Signposts say “To the Pond,” “To the Carrots” and “To the Treasure.”',
  'They follow the treasure sign. They hop across an underground stream on stepping stones.',
  'Rumble, rumble! A little mole train whooshes past, carrying potatoes. Choo choo!',
  'Next comes a very narrow bit. Dream gets stuck! Push, push. Pop! Dream is through.',
  'But then the tunnel ends at a wall of tangled roots. Is it a dead end?',
  '{name} looks closely. One root has a knot like a handle. {name} pulls it. A door swings open!',
  'They climb up inside the hollow of an old oak tree. In the corner is a treasure box!',
  'Inside is a map of more secret tunnels, and a note: “To the next explorer: keep exploring!”',
  'They go home and put the flowerpot back. Tomorrow, {name} will follow the map!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'While planting flowers in the garden, {name} lifts up a big, old, mossy flowerpot. And underneath it is a tiny wooden door with a round brass handle!',
  'Creak. The door opens onto a wooden ladder, going down into a tunnel lit by softly glowing tree roots. Down go {name}, Lumi the fox and Dream the bunny, step by step.',
  'At the bottom, a mole in little round glasses tips his hat. “I’m Mister Dig,” he says. “A great explorer dug these tunnels long, long ago. Nobody’s used them for years!”',
  'Soon the tunnel splits into three, with wooden signposts. One says “To the Pond.” One says “To the Carrot Patch.” And one says “To the Treasure.” Which way? Treasure, of course!',
  'They follow the treasure sign until they reach an underground stream, gurgling in the dark. Glow-worms light the ceiling like stars, and they hop across on stepping stones.',
  'Then, rumble, rumble! Along some tiny tracks comes a little mole train, whooshing past, carrying a load of potatoes. Choo choo! The mole driver waves.',
  'Next comes a very narrow bit of tunnel. Lumi wriggles through. {name} squeezes through. But Dream gets stuck! Push, push, push. POP! Dream is through.',
  'But then the tunnel ends at a big wall of tangled roots. They look left. They look right. There’s no way through. Is it a dead end?',
  '{name} looks very closely at the roots. One of them has a knot shaped just like a handle. {name} grabs it and pulls. Creeeak! A hidden door swings open!',
  'They climb up and find themselves inside the hollow of an old oak tree in the park. And there, in a cozy corner, is a little wooden treasure box!',
  'Inside the box is an old map showing lots more secret tunnels, and a note in curly writing: “To the next explorer: well done. Now keep exploring!”',
  'They hurry home through the tunnels and put the flowerpot carefully back. Tomorrow, {name} will follow the map to a brand-new adventure!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'While planting flowers in the garden one morning, {name} lifts up a big, old, mossy flowerpot. And underneath it, hidden in the soil, is a tiny wooden door with a round brass handle!',
  'Creak. The little door opens onto a wooden ladder, going down into a tunnel lit by softly glowing tree roots. Down go {name}, Lumi the fox and Dream the bunny, step by careful step.',
  'At the bottom, a mole in little round glasses tips his tiny hat. “I’m Mister Dig,” he says. “A great explorer dug these tunnels long, long ago. Nobody has used them for years and years!”',
  'Soon the tunnel splits three ways, with old wooden signposts. One says “To the Pond.” One says “To the Carrot Patch.” And one says “To the Treasure.” Which way? Treasure, of course!',
  'They follow the treasure sign until they reach an underground stream, gurgling along in the dark. Glow-worms light up the ceiling like tiny stars, and they hop across on slippery stepping stones.',
  'Then, rumble, rumble, rumble! Along some tiny tracks comes a little mole train, whooshing past them, carrying a heavy load of potatoes. Choo choo! The mole driver waves a cheerful paw.',
  'Next comes a very narrow bit of tunnel. Lumi wriggles through. {name} squeezes through sideways. But Dream gets stuck halfway! Push, push, push. POP! Dream shoots out the other side.',
  'But then the tunnel ends at a big wall of tangled, twisty roots. They look left. They look right. They look up. There’s no way through at all. Is it really a dead end?',
  '{name} looks very closely at the roots, one by one. One of them has a knot shaped exactly like a handle. {name} grabs it and pulls hard. Creeeak! A hidden door swings open!',
  'They climb up and find themselves inside the hollow trunk of the old oak tree in the park. And there, tucked in a cozy corner, is a little wooden treasure box with a star on the lid!',
  'Inside the box is an old, crinkly map showing lots and lots more secret tunnels, and a note in curly writing: “To the next explorer: well done. Now keep exploring!”',
  'They hurry home through the tunnels, waving to Mister Dig, and put the flowerpot carefully back in its place. Tomorrow, {name} will follow the map to a brand-new adventure!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'While planting flowers in the garden one sunny morning, {name} lifts up a big, old, mossy flowerpot that has sat in the same corner forever. And underneath it, hidden in the soil, is a tiny wooden door with a round brass handle!',
  'Creak. The little door opens onto a wooden ladder, leading down into a tunnel lit by softly glowing tree roots, like a string of fairy lights. Down go {name}, Lumi the fox and Dream the bunny, step by careful step.',
  'At the bottom, a mole in little round glasses and a waistcoat tips his tiny hat. “I’m Mister Dig,” he says. “A great explorer dug these tunnels long, long ago, when your grandparents were small. Nobody has used them for years and years!”',
  'Soon the tunnel splits three ways, with crooked wooden signposts. One says “To the Pond.” One says “To the Carrot Patch,” which makes Dream’s ears twitch. And one says “To the Treasure.” Which way? Treasure, of course!',
  'They follow the treasure sign until they reach an underground stream, gurgling along in the cool dark. Glow-worms light up the ceiling like tiny stars, and they hop across, one at a time, on round, slippery stepping stones.',
  'Then, rumble, rumble, rumble! Along some tiny tracks comes a little mole train, whooshing past them in a puff of earthy wind, carrying a heavy load of potatoes. Choo choo! The mole driver in a striped cap waves a cheerful paw.',
  'Next comes a very narrow bit of tunnel. Lumi wriggles through easily. {name} squeezes through sideways, breathing in. But Dream gets stuck halfway, ears first! Push, push, push. POP! Dream shoots out the other side like a cork.',
  'But then the tunnel ends at a big wall of tangled, twisty roots, as thick as a jungle. They look left. They look right. They look up. There’s no way through at all. Is it really a dead end, after all that?',
  '{name} doesn’t give up. {name} looks very closely at the roots, one by one, the way a real explorer would. One of them has a knot shaped exactly like a door handle. {name} grabs it and pulls hard. Creeeak! A hidden door swings open!',
  'They climb up and find themselves inside the hollow trunk of the old oak tree in the park, with light streaming in through a knothole. And there, tucked in a cozy corner, is a little wooden treasure box with a star carved on the lid!',
  'Inside the box is an old, crinkly map showing lots and lots more secret tunnels, all over town, and a note in faded, curly writing: “To the next explorer: well done, you found it. Now keep exploring!”',
  'They hurry home through the tunnels, waving goodbye to Mister Dig, and put the flowerpot carefully back in its corner. Tomorrow, {name} will unfold the map and follow it to a brand-new adventure!',
];

export default {
  id: 'secret-tunnel-under-the-garden',
  title: 'The Secret Tunnel Under the Garden',
  mood: 'daytime',
  genre: 'adventure',
  blurb:
    'Under an old flowerpot in the garden, you find a tiny wooden door. Below it is a tunnel lit by glowing roots, with signposts, an underground stream, a mole train and a sign that says “To the Treasure.”',
  lesson:
    'Explorers don’t give up at a dead end: they look closer, and the way through often appears.',
  artStyle:
    'Cozy, detailed underground adventure picture-book art in warm watercolor and ink: a garden flowerpot lifted to reveal a tiny wooden door, a ladder down into a tunnel lit by glowing tree roots like fairy lights, a mole in round glasses and a waistcoat, crooked wooden signposts, an underground stream with stepping stones under glow-worm stars, a little mole train full of potatoes on tiny tracks, a bunny stuck in a narrow gap, a wall of tangled roots with a knot handle, the hollow of an old oak with a star-carved treasure box and a crinkly map. Earthy browns, glowing amber, moss green and cool stream blue. Lumi is a small orange fox with a glowing tail, Dream a white bunny. Curious, cozy and exciting.',
  scenes: [
    'The child in the garden lifting a mossy flowerpot to find a tiny wooden door.',
    'A ladder down into a tunnel lit by glowing roots; the child, Lumi the orange fox and Dream the white bunny climbing down.',
    'Mister Dig the mole in round glasses and a waistcoat tipping his hat.',
    'Three crooked signposts: “To the Pond,” “To the Carrot Patch,” “To the Treasure.”',
    'An underground stream under glow-worm stars; the friends hopping on stepping stones.',
    'A little mole train on tiny tracks whooshing past with potatoes; the driver waving.',
    'Dream stuck in a narrow gap, being pushed through, popping out.',
    'A wall of tangled roots; the friends looking for a way through.',
    'The child pulling a knot-shaped root handle; a hidden door creaking open.',
    'Inside a hollow oak; a little treasure box with a star on the lid.',
    'An old crinkly map of secret tunnels and a curly handwritten note.',
    'The child putting the flowerpot back, map in hand, excited for tomorrow.',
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
      ask: 'How should {name} walk along the treasure tunnel: with big brave strides, or tiny careful steps?',
      options: [
        {
          icon: '🦘',
          label: 'Big brave strides',
          line: '{name} takes big, brave strides along the tunnel. Boing! Boing!',
        },
        {
          icon: '🐾',
          label: 'Tiny careful steps',
          line: '{name} takes tiny, careful steps along the tunnel, one at a time.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Who should climb up through the door first: {name}, or Lumi with that glowing tail?',
      options: [
        {
          icon: '🧒',
          label: 'Me first',
          line: '{name} climbs up first, bravely, with Lumi and Dream right behind.',
        },
        {
          icon: '🦊',
          label: 'Lumi first',
          line: 'Lumi climbs up first, lighting the way, and {name} and Dream follow.',
        },
      ],
    },
  ],
} satisfies StarterStory;
