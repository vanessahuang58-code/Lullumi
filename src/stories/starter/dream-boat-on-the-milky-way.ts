import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'The bed is a boat!',
  'Goodnight, town. Goodnight, cat.',
  'Sail, sail.',
  'Starfish swim by.',
  'Hello, whale.',
  'Dreams float by. Pop.',
  'A tiny star. Sniff.',
  'Lost star.',
  'Come in, little star. Warm.',
  'There! The Star Bear.',
  'Up, up. Slow and still.',
  'Up you go.',
  'Yawn, bear.',
  'Night, star swan. Night, stars.',
  'Sail home.',
  'Dream the bunny sleeps. Shh.',
  'Back in bed.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'At bedtime, {name}’s bed starts to rock. The blanket goes up like a sail. The bed is a boat! It floats out the window.',
  'They float over the town. All the lights go out, one by one. The town is going to sleep. {name} waves goodnight.',
  'The boat floats up, up to the stars. It sails onto the Milky Way. That is a river made of starlight.',
  'Lumi and Dream are in the boat too. Little starfish swim all around them. Twinkle, twinkle.',
  'A big whale made of starlight glides by. It sings a soft, slow song. Ooooo.',
  'Soft, round bubbles float by. There is a dream inside each one. The dreams are going to children who are asleep.',
  'A tiny star is sitting on a cloud, all alone. Sniff, sniff. “I’m lost,” it says.',
  '“I fell off the Star Bear,” says the little star. The Star Bear is a big bear made of stars. “I was the bear’s nose!”',
  '“Come with us,” says {name}. The little star is cold, so {name} tucks it in. Now it is warm, and it glows.',
  'They sail and look up at the sky. There is the Star Bear! It has an empty spot where its nose should be.',
  'The bear is very high up. So the river lifts the boat up, up, up.',
  'Now {name} can reach. {name} gently puts the little star back on the bear’s face. Twinkle! The Star Bear has a nose again.',
  'The Star Bear is happy now. It yawns a big yawn and curls up to sleep.',
  'The other stars get sleepy too. The swan made of stars sleeps. The spoon made of stars sleeps. Shh.',
  'Now it is time to go home. The starry river carries the boat, slowly, slowly.',
  'Dream the bunny falls asleep in the boat. {name} pulls up the blanket to keep Dream warm.',
  'They float back in through the window. The sail is a blanket, and the boat is a bed again.',
  'Far up in the sky, the Star Bear winks to say thank you. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Creak! {name}’s bed rocks. The blanket rises up like a sail. The bed has turned into a boat, and out the window it goes!',
  'They float over the sleepy town. Click. The last light goes out. A cat looks up. {name} waves. The cat waves its tail.',
  'The bed boat sails up onto the Milky Way, a wide river of soft, shining starlight.',
  'Lumi steers. Dream holds the lantern so they can see the way. Little starfish swim along beside them, twinkling.',
  'A great whale made of comet light glides past, singing a long, low song. Ooooo.',
  'Soft bubbles float down the river. There’s a dream inside each one. They’re floating to sleeping children.',
  'On a tiny cloud sits a tiny star, sniffling. “I’m lost,” it whispers.',
  '“I fell from the Star Bear,” says the little star. “That’s the big bear made of stars. I was its nose! Now the bear has no nose.”',
  '“Come into our boat,” says {name}. The little star is cold. {name} tucks it in. Soon it glows, as warm as milk.',
  'They sail along, looking up. There is the Star Bear, with a gap where its nose should be.',
  'The bear is very high up. The river lifts the boat, higher and higher. Nearly there. The bear looks bigger and bigger.',
  '{name} reaches up very gently and puts the little star back in place. Twinkle! The Star Bear can smell the night flowers again.',
  'The Star Bear gives a big starry yawn, curls up, and settles down to sleep.',
  'The other stars get sleepy, too. A star swan tucks in its head. A big star spoon lies down. Shh.',
  'The boat turns for home. The starry river carries them, slowly, slowly. The dreams float along beside them.',
  'Dream’s ears droop. Dream’s eyes close. {name} pulls the blanket over Dream. Lumi gives a big yawn.',
  'Back through the window they float. The blanket sail folds softly down. The boat is just a cozy bed again.',
  'Far out in the sky, the Star Bear winks to say thank you, its nose shining bright. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Creak, creak. At bedtime, {name}’s bed begins to rock. The blanket rises up like a sail, the pillow becomes the bow, and out through the open window they float.',
  'They float over the sleepy town. Click. The last light goes out. A cat on a roof looks up. {name} waves. The cat waves its tail.',
  'The bed boat sails up and up, onto the Milky Way, a wide, slow river of shining starlight that winds all the way across the night sky.',
  'Lumi the fox steers with a silver oar, and Dream the bunny holds the lantern up high. All around them, little starfish swim by, twinkling softly in the water.',
  'A great comet whale glides past them, long and glowing, with a sparkly tail. It sings a long, low, sleepy song as it goes. Ooooo, oooooo.',
  'Soft bubbles float down the river. There’s a dream inside each one. One dream is about pancakes. One is about a sheep in a hat. They’re floating to sleeping children.',
  'Then they see a tiny cloud floating on the river. On it sits a tiny star, all alone, sniffling. “I’m lost,” it whispers. “I don’t know the way home.”',
  '“I fell from the Star Bear,” says the little star. “I was the bear’s shiny nose. Now the poor bear has no nose at all, and I can’t get back up.”',
  '“Come into our boat,” says {name}. The little star is cold. {name} tucks it under a corner of the blanket. Soon it glows, as warm as a cup of milk.',
  'So they sail along slowly, looking up at the shapes in the stars. And there it is: the Star Bear, made of twinkles, with a little dark gap where its nose should be.',
  'The bear is very high up. The river lifts the boat, higher and higher. Dream piles up the pillows. Lumi holds the boat still. Nearly there.',
  '{name} stands up carefully in the boat, reaches up very gently, and places the little star right back where it belongs. Twinkle! The bear is whole again.',
  'The Star Bear gives a big, slow, starry yawn, stretches out its starry paws, and curls up in a ball to sleep, right there in the sky.',
  'The other shapes in the stars get sleepy, too. A swan tucks in its head. A teapot puts its lid on. A big spoon lies down next to it. Shh.',
  'Then the boat turns around for home. The starry river carries them gently, slowly, slowly, rocking from side to side like a cradle.',
  'Dream’s ears droop. Dream’s eyes close. The lantern burns low. {name} pulls the blanket over Dream. Lumi gives a big yawn.',
  'Back through the open window they float. The blanket sail folds softly down, the pillow becomes a pillow again, and the boat is just a bed once more.',
  '{name} looks out of the window. High in the sky, the Star Bear gives a sleepy wink, its little nose shining brighter than ever. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Creak, creak, creak. At bedtime, {name}’s bed begins to rock gently, like a boat on water. The blanket rises up like a sail, the pillow becomes the bow, and out through the open window they float.',
  'They float over the rooftops, low and slow. Down below, the town is going to sleep. Click, goes a lamp. Click, goes another. A gray cat on a chimney looks up. {name} waves. The cat blinks slowly.',
  'The bed boat sails up and up and up, onto the Milky Way, a wide, slow river of shining starlight that winds all the way across the night sky, from one side to the other.',
  'Lumi the fox steers with a silver oar, and Dream the bunny holds the lantern up high to light the way. All around them, little starfish swim by, twinkling softly in the starry water.',
  'A great comet whale glides past them, long and glowing, with a sparkly tail that trails behind like a ribbon. It sings a long, low, sleepy song as it goes. Ooooo, oooooo.',
  'Round, soft bubbles come floating down the river, and there’s a dream in every one. Here’s a dream about pancakes. Here’s a dream about a sheep in a hat. {name} gives one a tiny push.',
  'Then they see a tiny cloud floating along on the river. On it sits a tiny star, all alone, sniffling quietly. “I’m lost,” it whispers. “And I don’t know the way home.”',
  '“I fell from the Star Bear,” says the little star, wiping its eyes. “I was the bear’s shiny nose. Now the poor bear has no nose at all, and I can’t get back up by myself.”',
  '“Come into our boat,” says {name}, and holds out both hands. The star weighs hardly anything, and it’s cold at the tips. {name} tucks a corner of the blanket around it. Slowly it begins to glow.',
  'So they sail along slowly, looking up at all the shapes in the stars. And there it is: the Star Bear, made all of twinkles, with a little dark gap right where its nose should be.',
  'It’s very high up. But the river swells, slow and smooth, like someone taking a deep breath, and lifts the little boat higher and higher. Dream piles up the pillows. Lumi holds the silver oar quite still.',
  '{name} stands up carefully in the rocking boat, reaches up very, very gently, and places the little star right back where it belongs. Twinkle! The Star Bear is whole again.',
  'The Star Bear gives a big, slow, starry yawn, stretches out its starry paws, and curls up in a cozy ball to sleep, right there across the sky.',
  'A yawn that size is catching. The swan yawns, and tucks its head under a starry wing. The teapot yawns, and its lid goes down with a tiny clink. The big spoon lies down beside it.',
  'Then the boat turns around for home. The starry river carries them gently, slowly, slowly, rocking softly from side to side like a cradle, while the comet whale hums far away.',
  'Dream is meant to be holding the lantern. But one long ear goes down, and then the other, and the lantern sinks softly onto the pillow. {name} tucks Dream in. Lumi gives a great, wide yawn.',
  'Back through the open window they float, as quiet as a feather. The blanket sail folds softly down, the pillow becomes a pillow again, and the boat is just a bed once more.',
  '{name} looks out of the window one last time. High in the sky, the Star Bear gives a sleepy wink, its little nose shining brighter than ever before. Goodnight, Star Bear. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Creak, creak, creak. At bedtime, just as the lights go out, {name}’s bed begins to rock gently, like a boat on calm water. The blanket rises up like a sail, the pillow becomes the curved bow, and out through the open window they float, into the night.',
  'They float over the rooftops, low and slow. Down below, the town is going to sleep. Click, goes a lamp. Click, goes another. A gray cat on a chimney looks up. {name} waves. The cat blinks slowly, and tucks its nose under its tail.',
  'The bed boat sails up and up and up, past the treetops and the clouds, onto the Milky Way: a wide, slow river of shining starlight that winds all the way across the night sky, from one edge of the world to the other.',
  'Lumi the fox steers carefully with a silver oar, and Dream the bunny holds the lantern up high to light the way ahead. All around them, little starfish swim by, twinkling softly in the starry water like scattered glitter.',
  'A great comet whale glides slowly past them, long and glowing, with a sparkly tail that trails behind it like a ribbon of light. It sings a long, low, sleepy song as it goes, so deep that the boat hums along. Ooooo, oooooo.',
  'Round, soft bubbles come floating down the river, and there’s a dream in every one. Here’s a dream about pancakes. Here’s a dream about a sheep in a hat. {name} gives one a tiny push, to help it on its way to somebody asleep.',
  'Then they spot a tiny cloud drifting along on the river, all by itself. On it sits a tiny star, all alone, sniffling quietly to itself. “I’m lost,” it whispers when it sees them. “And I don’t know the way home.”',
  '“I fell from the Star Bear,” explains the little star, wiping its eyes with a glimmer. “I was the bear’s shiny nose. Now the poor old bear has no nose at all, and I’m much too small to get back up there by myself.”',
  '“Come into our boat,” says {name}, and holds out both hands. The star weighs hardly anything, and it’s cold at the tips. {name} tucks a corner of the blanket around it. Slowly it begins to glow, as warm as a cup of milk.',
  'So they sail along slowly, gazing up at all the shapes in the stars: a swan, a teapot, a great big spoon. And there it is at last: the Star Bear, made all of twinkles, with a little dark gap right where its nose should be.',
  'It’s very high up. But the river swells, slow and smooth, like someone taking a deep breath, and lifts the little boat higher and higher. Dream piles up the pillows. Lumi holds the silver oar quite still. They’re nearly there.',
  '{name} stands up carefully in the gently rocking boat, reaches up very, very gently with both hands, and places the little star right back where it belongs. Twinkle! The Star Bear is whole again, from its ears to its nose.',
  'The Star Bear gives a big, slow, starry yawn that ripples across the whole sky, stretches out its long starry paws, and curls up in a cozy ball to sleep, right there among the other stars.',
  'A yawn that size is catching. The swan yawns, and tucks its head under a starry wing. The teapot yawns, and its lid goes down with a tiny clink. The big spoon lies down beside it. All across the sky, the shapes grow still.',
  'Then the boat turns slowly around for home. The starry river carries them gently, slowly, slowly, rocking softly from side to side like a cradle, while far away the comet whale still hums its sleepy song.',
  'Dream is meant to be holding the lantern. But one long ear goes down, and then the other, and the lantern sinks softly onto the pillow. {name} tucks Dream in. Lumi gives a great, wide yawn. There’s no hurry. The river knows the way.',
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
    'The bed boat floating low over a sleeping town, a gray cat on a rooftop looking up; dark windows, one lamp being switched off, the child waving.',
    'The bed boat sailing onto the Milky Way, a wide river of shining starlight.',
    'Lumi the orange fox steering with a silver oar, Dream the white bunny holding a lantern, starfish twinkling around.',
    'A great glowing comet whale gliding past, singing, its tail like a ribbon.',
    'Round, softly glowing bubbles drifting past the boat, a small dream inside each one: a stack of pancakes, a dancing sheep, a tiny train; the child cupping one gently.',
    'A tiny star sniffling alone on a little cloud floating on the starry river.',
    'The little star explaining; a picture of the Star Bear constellation with a missing nose.',
    'The tiny star tucked under a corner of the blanket on the child’s lap, glowing warm; Dream’s lantern and Lumi’s oar at the edges of the picture.',
    'Constellations overhead (a swan, a teapot, a spoon) and the Star Bear with a dark gap at its nose.',
    'The boat gently rising on a slow swell of starlight right beneath the Star Bear’s chin; Lumi holding the oar still, Dream stacking pillows for the child to stand on.',
    'The child standing in the boat, gently placing the little star back as the bear’s nose.',
    'The Star Bear constellation yawning and curling up to sleep across the sky.',
    'The other constellations settling down: the swan tucking its head under a wing of stars, the teapot’s lid closing, the spoon lying down beside it.',
    'The boat drifting home down the starry river, rocking like a cradle.',
    'Dream asleep against the pillow bow with the lantern burning low, Lumi yawning at the oar; the child pulling the blanket sail’s edge over Dream.',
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
      afterPage: 4,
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
      afterPage: 12,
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
