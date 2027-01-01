import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Mix, mix! Cake!',
  'Sniff, sniff. Lion!',
  'KA-ZOOO-DOOO! Ow, ow!',
  'Hee-HAW-hup! Splat!',
  'Clip-clop! Go, {name}!',
  'Stop. Turn. Gulp.',
  'ROOOAAAR! Eep!',
  'Clippity-clop! Thud, thud!',
  'KA-ZOOO! Ow!',
  'Mitts! Ahhh.',
  '“Sorry.” “Me too.”',
  'Nom, nom! Hee-haw!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Mix, stir, plop! {name} and Wigsby make a big cake at the ranch. Wigsby is a small donkey.',
  'Sniff, sniff! A big lion smells the cake. He comes over the dunes to see. Dunes are hills of sand. Eep! Wigsby hides!',
  'There’s a rooster here too. His name is Kazooley. When he crows, KA-ZOOO-DOOO! It’s so loud that it hurts the lion’s ears. He runs away!',
  'But Wigsby thinks, “He ran away from ME!” Hee-HAW! He kicks up his feet. Splat! The cake lands on Kazooley.',
  'So Wigsby runs after the lion. Clip-clop, clip-clop! “Wait, Wigsby!” yells {name}.',
  'Now they’re far, far away. The lion stops. He turns around. He’s SO big!',
  'ROOOAAAR! It’s so loud that Wigsby’s red scarf blows off! Eep! Now he’s scared.',
  'Wigsby runs home as fast as he can! Thud, thud! The lion comes after him. He has something in his paw.',
  'KA-ZOOO-DOOO! The lion stops. He puts his paws on his ears. “Oh!” says Wigsby. “He’s scared of the crow, not of me!”',
  'The poor lion! His ears hurt. {name} puts two oven mitts on them. Now it’s quiet. “Ahhh,” says the lion.',
  '“You dropped this,” says the lion. It’s the scarf! “I didn’t roar at you. I was just yawning!” “I’m sorry I chased you,” says Wigsby.',
  'Nom, nom! They all eat the cake. Kazooley crows again. But the lion has his mitts on, so he just smiles!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Mix, stir, plop! {name} and Wigsby Biscuitheel, a tiny donkey in a red bandana, bake a big cactus-pear cake.',
  'Sniff, sniff, SNIFF. A huge, shaggy lion pads over the sand dune, licking his lips. Wigsby hides behind {name}. Eep!',
  'Then Kazooley the little rooster crows. KA-ZOOO-DLE-DOOO! The lion slaps his paws over his ears. “Ow, ow, OW!” Off he runs!',
  '“He ran away from ME!” brays Wigsby. Hee-HAW-hup! He does his victory kick. Thwack! Splat! The cake lands on Kazooley.',
  'Clip-clop, clip-clop! Wigsby chases the lion over the dunes. “Run, lion, run!” {name} runs after them. “Wait, Wigsby!”',
  'Far, far away, it is very quiet. No crowing at all. The lion stops. He turns round. He is VERY big. Gulp.',
  'The lion opens his huge mouth. ROOOOAAAAR! FWOOMP goes the sand. Wigsby’s bandana flies off. His ears blow backwards. Eep!',
  'Clippity-clippity-clop! Wigsby gallops home faster than ever. Thud, thud, thud! The lion follows, holding something in his paw.',
  'KA-ZOOO-DLE-DOOO! The lion stops and clamps his ears. “Ow!” Wigsby blinks. “Oh. It was the crowing. Not me.”',
  '{name} sees the lion’s sore ears and grabs two oven mitts. Squish, squish! Lion earmuffs. “Ahhhh,” sighs the lion.',
  'The lion holds out the bandana. “You dropped this.” “Sorry I boasted,” says Wigsby. “I was only yawning,” says the lion.',
  'Nom, nom, nom! Everyone eats cake. Kazooley crows. The lion just smiles. Wigsby does a very tiny, very careful hee-haw-hup.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Mix, stir, plop! At Pinwheel Ranch, {name} and Wigsby Biscuitheel, a tiny donkey in a red spotty bandana, bake a big cactus-pear cake. Kazooley the rooster practises crowing. “Shh!” says Wigsby.',
  'Sniff, sniff, SNIFF. A huge, shaggy lion with a dusty golden mane pads over the sand dune, licking his lips at the cake. Wigsby hides behind {name}. His knees knock. Eep!',
  'Then Kazooley takes a big breath. KA-ZOOO-DLE-DOOO! It sounds like a broken trumpet. The lion slaps his paws over his ears. “Ow, ow, OW!” Off he runs, mane flapping!',
  '“He ran away from ME!” brays Wigsby. “I’m SO scary!” Hee-HAW-hup! He does his victory kick. Thwack! The cake flies up and lands on Kazooley. Splat!',
  'Clip-clop, clip-clop! Wigsby chases the lion over the dunes, past the cactus and the windmill. “Run, lion, run! Fear the donkey!” {name} runs after them. “Wigsby, wait!”',
  'Far, far away, it is very, very quiet. No crowing at all. Only wind. The lion stops. He turns round slowly. Up close, he is VERY big. Wigsby gulps.',
  'The lion opens his enormous mouth. ROOOOAAAAR! FWOOMP goes the sand. Wigsby’s bandana flies off. His ears blow backwards. His tail goes straight out. Eep!',
  'Clippity-clippity-clop! Wigsby gallops home faster than he has ever galloped. Thud, thud, thud! The lion follows, holding something small and red in his paw.',
  'KA-ZOOO-DLE-DOOO! The lion stops and clamps his paws over his ears again. “Ow!” Wigsby blinks. “Oh,” he says in a small voice. “It was the crowing. It wasn’t me at all.”',
  '{name} sees that the lion’s ears are sore and grabs two fluffy oven mitts. Squish, squish! Lion earmuffs. Kazooley crows again. The lion doesn’t even twitch. “Ahhhh,” he sighs.',
  'The lion holds out the red bandana. “You dropped this.” “Sorry I showed off,” says Wigsby. “I thought I was the scary one.” “I was only yawning,” says the lion, “and very hungry.”',
  'Nom, nom, nom! Everyone eats cake. Kazooley crows. The lion in his oven mitts just smiles. And Wigsby does a very tiny, very careful hee-haw-hup that knocks over nothing at all.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Mix, stir, plop! At Pinwheel Ranch, {name} and Wigsby Biscuitheel, a tiny donkey in a red spotty bandana, bake a big pink cactus-pear cake. Kazooley the rooster practises crowing on the fence. “Shh!” says Wigsby.',
  'Sniff, sniff, SNIFF. A huge, shaggy lion with a dusty golden mane pads over the sand dune, licking his lips at the cake. Wigsby dives behind {name}. His knobbly knees knock together. Eep!',
  'Then Kazooley takes an enormous breath. KA-ZOOO-DLE-DOOO! It sounds like a broken trumpet falling down the stairs. The lion slaps his paws over his ears. “Ow, ow, OW!” Off he runs, mane flapping!',
  '“He ran away from ME!” brays Wigsby. “I’m SO scary! I’m the scariest donkey in the world!” Hee-HAW-hup! He does his victory kick. Thwack! The cake flies up and lands on Kazooley. Splat!',
  'Clip-clop, clip-clop! Wigsby chases the lion over the dunes, past the cactus and the creaky windmill. “Run, lion, run! Fear the mighty donkey!” {name} runs after them. “Wigsby, wait for me!”',
  'Far, far away, it is very, very quiet. No crowing at all. Only the wind. The lion stops. He turns round, slowly, slowly. Up close, he is VERY big. Wigsby gulps a dry little gulp.',
  'The lion opens his enormous mouth. ROOOOAAAAR! FWOOMP goes the sand. Wigsby’s bandana flies right off. His ears blow backwards. His tail sticks straight out like a broom. Eep, eep, EEP!',
  'Clippity-clippity-clop! Wigsby gallops home faster than he has ever galloped in his whole life. Thud, thud, thud! The lion lumbers after him, holding something small and red in his paw.',
  'KA-ZOOO-DLE-DOOO! The lion skids to a stop and clamps his paws over his ears again. “Ow!” Wigsby blinks. “Oh,” he says in a very small voice. “It was the crowing. It wasn’t me at all.”',
  '{name} notices that the lion’s ears look sore and pink and grabs two fluffy oven mitts. Squish, squish! Lion earmuffs. Kazooley crows again. The lion doesn’t even twitch. “Ahhhh,” he sighs happily.',
  'The lion holds out the red bandana. “You dropped this.” “Sorry I showed off,” says Wigsby, hanging his head. “I thought I was the scary one.” “I was only yawning,” says the lion, “and very hungry.”',
  'Nom, nom, nom! Everyone eats cake, even the bits on Kazooley. Kazooley crows. The lion in his oven mitts just smiles. And Wigsby does a very tiny, very careful hee-haw-hup that knocks over nothing at all.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Mix, stir, plop! At Pinwheel Ranch, on a dusty red planet with two suns, {name} and Wigsby Biscuitheel, a tiny donkey in a red spotty bandana, bake a big pink cactus-pear cake. Kazooley the rooster practises crowing on the fence. “Shh!” says Wigsby.',
  'Sniff, sniff, SNIFF. A huge, shaggy lion with a dusty golden mane and enormous furry ears pads over the sand dune, licking his lips at the cake. Wigsby dives behind {name}. His knobbly little knees knock together. Eep!',
  'Then Kazooley takes an enormous breath. KA-ZOOO-DLE-DOOO! It sounds like a broken trumpet falling down the stairs. The lion slaps his paws over his big ears. “Ow, ow, OW!” Off he runs, mane flapping, dust puffing!',
  '“He ran away from ME!” brays Wigsby, puffing out his chest. “I’m SO scary! I’m the scariest donkey in the whole galaxy!” Hee-HAW-hup! He does his victory kick. Thwack! The cake flies up, up, up, and lands on Kazooley. Splat!',
  'Clip-clop, clip-clop! Wigsby chases the lion over the dunes, past the cactus and the creaky windmill. “Run, lion, run! Fear the mighty donkey!” {name} runs after them, waving both arms. “Wigsby, wait for me! This is a bad idea!”',
  'Far, far away, it is very, very quiet. No crowing at all. Only the wind, and one tumbleweed. The lion stops. He turns round, slowly, slowly. Up close, he is VERY big. Bigger than the windmill. Wigsby gulps a dry little gulp.',
  'The lion opens his enormous mouth. ROOOOAAAAR! FWOOMP goes the sand. Wigsby’s bandana flies right off. His ears blow backwards. His tail sticks straight out like a broom. His fur stands up in a fuzzy cloud. Eep, eep, EEP!',
  'Clippity-clippity-clop! Wigsby gallops home faster than he has ever galloped in his whole life. {name} is close behind. Thud, thud, thud! The lion lumbers after them, holding something small and red very carefully in his paw.',
  'KA-ZOOO-DLE-DOOO! The lion skids to a stop and clamps his paws over his ears again. “Ow!” Wigsby peeks out and blinks. “Oh,” he says in a very small voice. “It was the crowing. The lion never ran from me at all.”',
  '{name} notices that the lion’s big ears look sore and pink inside, and grabs two fluffy oven mitts from the kitchen. Squish, squish! Lion earmuffs. Kazooley crows his loudest crow. The lion doesn’t even twitch. “Ahhhh,” he sighs happily.',
  'The lion holds out the red bandana. “You dropped this.” “Sorry I showed off,” says Wigsby, hanging his head. “I thought I was the scary one, so I chased you.” “I was only yawning,” says the lion kindly, “and very, very hungry.”',
  'Nom, nom, nom! Everyone eats cake, even the bits on Kazooley. Kazooley crows. The lion in his oven-mitt earmuffs just smiles a big, sleepy smile. And Wigsby does a very tiny, very careful hee-haw-hup that knocks over nothing at all.',
];

export default {
  id: 'wigsby-biscuitheel-chased-a-lion-oops',
  title: 'Wigsby Biscuitheel Chased a Lion (Oops)',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'mischief',
  touches: ['cheeky-and-patient', 'silly-food'],
  source: {
    tale: 'The Ass, the Cock, and the Lion',
    origin: 'Aesop’s Fables (Townsend no. 111)',
  },
  blurb:
    'When a lion runs away holding his ears, tiny Wigsby the donkey is sure it’s because he is terrifying, so off he gallops to chase it. Lots of clip-clops, one very big yawn, a cake landing on a rooster and two oven mitts later, {name} works out who the lion was really running from.',
  lesson: 'Don’t puff yourself up over something somebody else did: know what you can really do.',
  artStyle:
    'Loose, energetic ink-and-wash cartoons with bright crayon colour on rough paper, full of speed lines, dust puffs, big hand-lettered sound words (KA-ZOOO-DLE-DOOO, ROOOAAAR, CLIP-CLOP) and bouncy physical comedy. Palette of dusty red sand, cactus green, sunny orange and turquoise sky, with two small suns side by side. Pinwheel Ranch has a wooden fence, a creaky windmill, tall cacti, rolling dunes and an outdoor kitchen table. Wigsby Biscuitheel is a tiny grey donkey, no taller than the child’s waist, with a big white nose, knobbly knees, long ears and a red spotty bandana; when proud he does a back-legs kick with a little star burst. Kazooley is a small, round, copper-and-black bantam rooster with a floppy red comb and huge lungs, his crows drawn as zigzag trumpet waves. The lion is enormous, gentle and shaggy, with a dusty golden mane, very big furry ears that go pink inside, and patient half-closed eyes; at the end he wears two fluffy yellow oven mitts over his ears. The cake is a tall pink cactus-pear cake. Cheeky, warm and silly, never scary: even the big yawn-roar looks more windy than fierce.',
  scenes: [
    'Pinwheel Ranch under two suns: the child and Wigsby in his bandana stirring a giant bowl; Kazooley crowing on the fence; Wigsby shushing him.',
    'A huge shaggy lion padding over a dune, sniffing the pink cake; Wigsby hiding behind the child, knees knocking.',
    'Kazooley crowing a zigzag KA-ZOOO-DLE-DOOO; the lion clamping his paws over his ears and running off in a puff of dust.',
    'Wigsby doing a proud victory kick, star burst at his hooves; the cake flying up and splatting onto Kazooley.',
    'Wigsby chasing the lion over the dunes past cactus and windmill; the child running behind, waving.',
    'A wide, empty, quiet desert, one tumbleweed; the lion turning round, towering over tiny Wigsby, who gulps.',
    'The lion’s giant yawn-roar: sand billowing, Wigsby’s bandana flying off, ears and tail blown straight back, fur fluffed up.',
    'Wigsby galloping home with speed lines, the child close behind; the lion lumbering after, holding the red bandana carefully.',
    'Back at the ranch: Kazooley crowing, the lion clamping his ears again; Wigsby peeking out, realising.',
    'The child fitting two fluffy yellow oven mitts over the lion’s ears; the lion sighing happily while Kazooley crows.',
    'The lion holding out the bandana with one claw; Wigsby hanging his head; the child smiling.',
    'Everyone eating cake at the table, cake crumbs on Kazooley, the lion in oven-mitt earmuffs smiling; Wigsby doing a tiny careful kick.',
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
      ask: 'How should {name} follow Wigsby: run fast, or zoom in the wheelbarrow?',
      options: [
        {
          icon: '👟',
          label: 'Run fast',
          line: 'Zoom! {name} runs as fast as can be.',
        },
        {
          icon: '🛒',
          label: 'Zoom in the wheelbarrow',
          line: 'Rattle, rattle! {name} zooms down the dune in the wheelbarrow.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Back at the ranch, what should {name} do: shout “Crow, Kazooley!” or ring the ranch bell?',
      options: [
        {
          icon: '🐓',
          label: 'Crow, Kazooley!',
          line: '“Crow, Kazooley!” shouts {name}.',
        },
        {
          icon: '🔔',
          label: 'Ring the ranch bell',
          line: '{name} rings the ranch bell. Kazooley thinks it is morning.',
        },
      ],
    },
  ],
} satisfies StarterStory;
