import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'The bed is a boat!',
  'Sail, sail.',
  'Starfish swim by.',
  'Hello, whale.',
  'A tiny star. Sniff.',
  'Lost star.',
  'There! The Star Bear.',
  'Up you go.',
  'Yawn, bear.',
  'Sail home.',
  'Back in bed.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}’s bed turns into a little boat.',
  'It sails onto the Milky Way river.',
  'Twinkly starfish swim all around them.',
  'A comet whale glides by, singing softly.',
  'A tiny star sits all alone, sniffling.',
  'It fell from the Star Bear’s nose.',
  'They find the bear with no nose.',
  '{name} lifts the little star back up.',
  'The Star Bear yawns and curls up.',
  'The starry river carries them home.',
  'The boat is a bed again.',
  'The Star Bear winks. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Creak! {name}’s bed rocks. The blanket rises up like a sail, and out the window they go.',
  'The bed boat sails up onto the Milky Way, a wide river of soft, shining starlight.',
  'Lumi steers. Dream holds the lantern. Little starfish swim by, twinkling.',
  'A great comet whale glides past, singing a long, low song. Ooooo.',
  'On a tiny cloud sits a tiny star, sniffling. “I’m lost,” it whispers.',
  '“I fell from the Star Bear,” says the little star. “Now the bear has no nose.”',
  'They sail along, looking up. There is the Star Bear, with a gap where its nose should be.',
  '{name} reaches up very gently and puts the little star back in place. Twinkle!',
  'The Star Bear gives a big starry yawn, curls up, and settles down to sleep.',
  'The boat turns for home. The starry river carries them, slowly, slowly.',
  'Back through the window they float. The blanket sail folds softly down.',
  'Out in the sky, the Star Bear winks, its nose shining bright. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Creak, creak. At bedtime, {name}’s bed begins to rock. The blanket rises up like a sail, the pillow becomes the bow, and out through the open window they float.',
  'The bed boat sails up and up, onto the Milky Way, a wide, slow river of shining starlight that winds all the way across the night sky.',
  'Lumi the fox steers with a silver oar, and Dream the bunny holds the lantern up high. All around them, little starfish swim by, twinkling softly in the water.',
  'A great comet whale glides past them, long and glowing, with a sparkly tail. It sings a long, low, sleepy song as it goes. Ooooo, oooooo.',
  'Then they see a tiny cloud floating on the river. On it sits a tiny star, all alone, sniffling. “I’m lost,” it whispers. “I don’t know the way home.”',
  '“I fell from the Star Bear,” says the little star. “I was the bear’s shiny nose. Now the poor bear has no nose at all, and I can’t get back up.”',
  'So they sail along slowly, looking up at the shapes in the stars. And there it is: the Star Bear, made of twinkles, with a little dark gap where its nose should be.',
  '{name} stands up carefully in the boat, reaches up very gently, and places the little star right back where it belongs. Twinkle! The bear is whole again.',
  'The Star Bear gives a big, slow, starry yawn, stretches out its starry paws, and curls up in a ball to sleep, right there in the sky.',
  'Then the boat turns around for home. The starry river carries them gently, slowly, slowly, rocking from side to side like a cradle.',
  'Back through the open window they float. The blanket sail folds softly down, the pillow becomes a pillow again, and the boat is just a bed once more.',
  '{name} looks out of the window. High in the sky, the Star Bear gives a sleepy wink, its little nose shining brighter than ever. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Creak, creak, creak. At bedtime, {name}’s bed begins to rock gently, like a boat on water. The blanket rises up like a sail, the pillow becomes the bow, and out through the open window they float.',
  'The bed boat sails up and up and up, onto the Milky Way, a wide, slow river of shining starlight that winds all the way across the night sky, from one side to the other.',
  'Lumi the fox steers with a silver oar, and Dream the bunny holds the lantern up high to light the way. All around them, little starfish swim by, twinkling softly in the starry water.',
  'A great comet whale glides past them, long and glowing, with a sparkly tail that trails behind like a ribbon. It sings a long, low, sleepy song as it goes. Ooooo, oooooo.',
  'Then they see a tiny cloud floating along on the river. On it sits a tiny star, all alone, sniffling quietly. “I’m lost,” it whispers. “And I don’t know the way home.”',
  '“I fell from the Star Bear,” says the little star, wiping its eyes. “I was the bear’s shiny nose. Now the poor bear has no nose at all, and I can’t get back up by myself.”',
  'So they sail along slowly, looking up at all the shapes in the stars. And there it is: the Star Bear, made all of twinkles, with a little dark gap right where its nose should be.',
  '{name} stands up carefully in the rocking boat, reaches up very, very gently, and places the little star right back where it belongs. Twinkle! The Star Bear is whole again.',
  'The Star Bear gives a big, slow, starry yawn, stretches out its starry paws, and curls up in a cozy ball to sleep, right there across the sky.',
  'Then the boat turns around for home. The starry river carries them gently, slowly, slowly, rocking softly from side to side like a cradle, while the comet whale hums far away.',
  'Back through the open window they float, as quiet as a feather. The blanket sail folds softly down, the pillow becomes a pillow again, and the boat is just a bed once more.',
  '{name} looks out of the window one last time. High in the sky, the Star Bear gives a sleepy wink, its little nose shining brighter than ever before. Goodnight, Star Bear. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Creak, creak, creak. At bedtime, just as the lights go out, {name}’s bed begins to rock gently, like a boat on calm water. The blanket rises up like a sail, the pillow becomes the curved bow, and out through the open window they float, into the night.',
  'The bed boat sails up and up and up, past the treetops and the clouds, onto the Milky Way: a wide, slow river of shining starlight that winds all the way across the night sky, from one edge of the world to the other.',
  'Lumi the fox steers carefully with a silver oar, and Dream the bunny holds the lantern up high to light the way ahead. All around them, little starfish swim by, twinkling softly in the starry water like scattered glitter.',
  'A great comet whale glides slowly past them, long and glowing, with a sparkly tail that trails behind it like a ribbon of light. It sings a long, low, sleepy song as it goes, so deep that the boat hums along. Ooooo, oooooo.',
  'Then they spot a tiny cloud drifting along on the river, all by itself. On it sits a tiny star, all alone, sniffling quietly to itself. “I’m lost,” it whispers when it sees them. “And I don’t know the way home.”',
  '“I fell from the Star Bear,” explains the little star, wiping its eyes with a glimmer. “I was the bear’s shiny nose. Now the poor old bear has no nose at all, and I’m much too small to get back up there by myself.”',
  'So they sail along slowly, gazing up at all the shapes in the stars: a swan, a teapot, a great big spoon. And there it is at last: the Star Bear, made all of twinkles, with a little dark gap right where its nose should be.',
  '{name} stands up carefully in the gently rocking boat, reaches up very, very gently with both hands, and places the little star right back where it belongs. Twinkle! The Star Bear is whole again, from its ears to its nose.',
  'The Star Bear gives a big, slow, starry yawn that ripples across the whole sky, stretches out its long starry paws, and curls up in a cozy ball to sleep, right there among the other stars.',
  'Then the boat turns slowly around for home. The starry river carries them gently, slowly, slowly, rocking softly from side to side like a cradle, while far away the comet whale still hums its sleepy song.',
  'Back through the open window they float, as quiet as a feather drifting down. The blanket sail folds softly down, the pillow becomes just a pillow again, and the boat is simply {name}’s warm bed once more.',
  '{name} peeks out of the window one last time. High up in the sky, the Star Bear gives a slow, sleepy wink, its little nose shining brighter than it ever has before. Goodnight, Star Bear. Goodnight, Milky Way. Goodnight, {name}.',
];

export default {
  id: 'dream-boat-on-the-milky-way',
  title: 'The Dream Boat on the Milky Way',
  mood: 'bedtime',
  genre: 'sleepy',
  blurb:
    'At bedtime your bed creaks, your blanket rises like a sail, and you float out of the window onto the Milky Way, a river of starlight, where a tiny lost star needs help getting home.',
  lesson: 'Helping someone find their way home is one of the kindest things we can do.',
  artStyle:
    'Soft, dreamy bedtime picture-book art in glowing watercolor and gouache: a child’s bed turned into a little boat with a blanket sail floating out of a window, the Milky Way as a wide, shining river of starlight, twinkling starfish, a long glowing comet whale with a ribbon tail, a tiny star on a little cloud, constellations drawn in gentle lines (a swan, a teapot, a spoon, a big Star Bear missing its nose). Deep navy, violet, silver and soft gold. Lumi is a small orange fox with a softly glowing tail and a silver oar, Dream a white bunny holding a lantern. Floaty, magical and calm.',
  scenes: [
    'A bed rocking at night, its blanket rising like a sail, floating out of an open window.',
    'The bed boat sailing onto the Milky Way, a wide river of shining starlight.',
    'Lumi the orange fox steering with a silver oar, Dream the white bunny holding a lantern, starfish twinkling around.',
    'A great glowing comet whale gliding past, singing, its tail like a ribbon.',
    'A tiny star sniffling alone on a little cloud floating on the starry river.',
    'The little star explaining; a picture of the Star Bear constellation with a missing nose.',
    'Constellations overhead (a swan, a teapot, a spoon) and the Star Bear with a dark gap at its nose.',
    'The child standing in the boat, gently placing the little star back as the bear’s nose.',
    'The Star Bear constellation yawning and curling up to sleep across the sky.',
    'The boat drifting home down the starry river, rocking like a cradle.',
    'The boat floating back through the window, the blanket sail folding down.',
    'The child at the window as the Star Bear winks, its nose shining; then the child asleep.',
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
      ask: 'What should {name} do on the starry river: trail a hand in the starlight, or count the starfish?',
      options: [
        {
          icon: '✋',
          label: 'Trail a hand',
          line: '{name} trails a hand in the river. The starlight feels cool and tickly, like bubbles.',
        },
        {
          icon: '⭐',
          label: 'Count the starfish',
          line: '{name} counts the starfish: one, two, three, four… there are too many to count!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} whisper to the little star: “Sleep tight,” or “Shine bright”?',
      options: [
        {
          icon: '😴',
          label: '“Sleep tight”',
          line: '“Sleep tight, little star,” whispers {name}. The star twinkles a tiny, happy twinkle.',
        },
        {
          icon: '✨',
          label: '“Shine bright”',
          line: '“Shine bright, little star,” whispers {name}. The star glows a little brighter.',
        },
      ],
    },
  ],
} satisfies StarterStory;
