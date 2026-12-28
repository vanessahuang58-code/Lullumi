import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Tolly and {name}!',
  'A hen? Me too!',
  'Creeeak! Flat gate.',
  'Mr Kneadle: “Hmph.”',
  'A cat? Me too! Squash!',
  'Rolls, rolls, rolls!',
  'Saffronella dances. Clap!',
  'Saffronella? Me too!',
  'Clomp, clomp, up!',
  'CLATTER! Clatter!',
  'Pfff. “DOWN, Tolly!”',
  'Whizz… plop! Hay!',
  'Too heavy. Sigh.',
  'Look, {name}! Dough!',
  'Up, up, up!',
  'A loaf called Tolly!',
  'Sleep, like you. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Tolly is a big donkey. Tolly loves to copy. That means doing just what someone else does! {name} loves Tolly.',
  'A little hen sits up on the gate. “Tolly, what will you do?” asks {name}. “I’ll do it too!”',
  'So Tolly sits on the gate too. But a donkey is so heavy! Creeeak! The gate falls down.',
  'It’s Mr Kneadle’s gate. He’s a badger who bakes bread, and he’s grumpy. He’s only nice to his bread. He gives it names!',
  'A cat sits in his bread basket. “Tolly, what will you do?” “I’ll do it too!” Squash! Bread rolls fly out!',
  'They roll away down the road. Mr Kneadle runs after them. “Come back, Roland!” That’s the name of a bread roll!',
  'Look up! Saffronella the monkey dances on the roofs. She lights all the lamps. Everyone claps for her!',
  '“Tolly, what will you do?” “I’ll do what Saffronella does!” {name} looks at Tolly’s big feet. “Are you sure?”',
  'Clomp, clomp, clomp! Now Tolly is up on the roof of the bakery. Everyone looks up.',
  'Tolly dances too. CLATTER! The roof can’t hold a donkey! Bits of it fall down.',
  'The loud noise makes the best bread go flat. Mr Kneadle is so mad! “Get DOWN from my roof!” he yells.',
  'Whizz! Tolly slides down, and lands in some hay. “But you all clapped for Saffronella! Why not for me?”',
  '“She’s very light,” says Mr Kneadle. “You’re very heavy.” Tolly is sad, and lets out a long, warm sigh.',
  '{name} sees something. The sigh was so warm that it made the flat bread dough puff up! “Tolly, what can YOU do?”',
  'Tolly breathes on the bread. Up, up, up it goes! “Bread loves to be warm!” says Mr Kneadle. “And your breath is the warmest!”',
  'Now Tolly has a job at the bakery! Mr Kneadle isn’t grumpy now. He even names a new bread Tolly.',
  '“Tolly, what will you do?” whispers {name}. “I’ll go to sleep, just like you.” Goodnight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Yeastwick Hill lives Tolly, a big donkey in a cardigan buttoned all wrong. Tolly loves copying, and {name} loves Tolly.',
  'A brown hen flaps up onto the gate. “Tolly, Tolly, what will you do?” asks {name}. “Whatever the hen does, I’ll do it too!”',
  'Tolly sits on the gate, just like the hen. Creeeak! The gate folds flat into the cabbages. “Hmph,” says somebody inside.',
  'That is Mr Kneadle, the floury badger baker. He is grumpy with everyone except his bread. “You just rise, Doughella,” he whispers.',
  'The cat curls up in the bread basket. “Tolly, Tolly, what will you do?” “I’ll do it too!” Squash! Rolls pop out everywhere.',
  'Mr Kneadle chases the rolls down the lane. “Come back, Roland!” But Tolly is looking up at the roof.',
  'Saffronella Tiptail, the lamp-lighting monkey, dances from chimney to chimney, lighting the star-lamps. Everybody claps, even Mr Kneadle.',
  '“Tolly, Tolly, what will you do?” “Whatever Saffronella does, I’ll do it too!” {name} looks at Tolly’s big hooves. “Are you sure?”',
  'Clomp, clomp, clomp! Tolly climbs right to the top of the bakery roof. The whole street stops and stares.',
  'Tolly twirls. CLATTER! Tolly skips. CLATTER, CLATTER! Tiles slide off and land in the flour sacks. Puff!',
  'Inside, Doughella the best loaf sinks flat. Pfffff. Mr Kneadle bursts outside. “DOWN off my roof, you clattering cardigan!”',
  'Tolly slides down on his bottom, whizz, plop, into the hay cart. “But you clapped for Saffronella! Why not me?”',
  '“Saffronella is light as a teacup. You are heavy as my oven,” says Mr Kneadle. Tolly sighs a long, warm sigh.',
  'Where Tolly sighed, the dough in the tub has puffed up. {name} notices. “Tolly, Tolly, what can YOU do?”',
  'Up, up, up rises the dough. “Dough loves warm breath,” whispers Mr Kneadle, “and you have the warmest on the hill.”',
  'Now Saffronella lights the lamps and Tolly warms the dough. Mr Kneadle names a loaf Tolly, and fixes his buttons.',
  '“Tolly, Tolly, what will you do?” whispers {name}. Tolly curls up by the warm dough tub. “Sleep, just like you.” Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Yeastwick Hill, where the chimneys puff star-shaped steam, lives Tolly Mossbray, a woolly donkey in a cardigan buttoned all wrong. Tolly’s best friend is {name}. Tolly’s favourite game is copying.',
  'A small brown hen flaps up onto the bakery gate to sleep. “Tolly, Tolly, what will you do?” asks {name}. Tolly grins. “Whatever the hen does, I’ll do it too!”',
  'Tolly hops up and sits on the gate, very proudly. Creeeak! The gate bends, sags and folds flat into the cabbages. From the bakery window comes a grumpy “Hmph.”',
  'That is Mr Kneadle, the badger baker, with flour on his eyebrows. He is cross with everybody except his bread. “Never mind them, Doughella,” he tells his best loaf. “You just rise.”',
  'The bakery cat curls up in the bread basket. “Tolly, Tolly, what will you do?” “Whatever the cat does, I’ll do it too!” Squash! Forty rolls pop out and roll away.',
  'Mr Kneadle chases them down the lane. “Up you get, Roland. Come back, Posset!” But Tolly isn’t helping. Tolly is gazing up at the bakery roof.',
  'Up among the chimneys dances Saffronella Tiptail, the lamp-lighting monkey, in stripy socks. She twirls from star-lamp to star-lamp, lighting each one. Everybody claps. Even Mr Kneadle claps.',
  '“Tolly, Tolly, what will you do?” asks {name}, already guessing. “Whatever Saffronella does, I’ll do it too!” {name} looks at the roof, then at Tolly’s four big hooves. “Are you sure?”',
  'Clomp, clomp, clomp! Up goes Tolly, past the chimney pots, to the very top of the roof. Saffronella stops twirling. A moth stops flying. The whole street stares.',
  'Tolly twirls. CLATTER! Tolly skips. CLATTER, CLATTER! Roof tiles slither off and land, plop, in the flour sacks below, sending up great white puffs.',
  'Inside, the oven rattles, and Doughella the best loaf sinks. Pfffff. Flat as a doormat. Out bursts Mr Kneadle. “DOWN off my roof, you great clattering cardigan!”',
  'Tolly sits down in surprise and slides all the way down the tiles on his bottom. Whizz, plop, into the hay cart. “But you clapped for Saffronella! Why not me?”',
  '“Saffronella is as light as a teacup,” says Mr Kneadle. “You are as heavy as my oven. What’s fun for her is a disaster for you.” Tolly sighs a long, warm sigh over the dough tub.',
  '{name} peeks into the dough tub. Where Tolly sighed, the dough has puffed up, round and happy. “Tolly, Tolly,” says {name}, “what can YOU do?”',
  'Up, up, up rises the dough, like a soft white cloud. Mr Kneadle stares. “Dough loves a warm spot,” he whispers, “and you have the warmest breath on Yeastwick Hill.”',
  'Now Saffronella lights the lamps, Tolly warms the dough, and the hen has a new gate. Mr Kneadle names his next loaf Tolly, and buttons Tolly’s cardigan the right way, grumbling.',
  'The lamps glow softly. “Tolly, Tolly, what will you do?” whispers {name}. Tolly curls up beside the warm dough tub. “Sleep,” he yawns, “just like you.” Goodnight, Tolly.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Yeastwick Hill, a little round moon where every chimney puffs star-shaped steam, lives Tolly Mossbray, a big woolly donkey in a cardigan buttoned all wrong. Tolly’s best friend is {name}. Tolly’s favourite game is copying.',
  'At the bakery gate, a small brown hen flaps up and settles on the top bar for the night. “Tolly, Tolly, what will you do?” asks {name}. Tolly grins. “Whatever the hen does, I’ll do it too!”',
  'Tolly hops up and sits on the gate, very proudly, just like the hen. Creeeak! The gate bends, sags and folds flat into the cabbages. From the bakery window comes a grumpy “Hmph.”',
  'That is Mr Kneadle, the badger baker, with flour on his eyebrows and a grumble in his tummy. He is cross with everybody except his bread. “Never mind them, Doughella,” he tells his best loaf. “You just rise.”',
  'Next, the bakery cat curls up in the bread basket, round as a bun. “Tolly, Tolly, what will you do?” “Whatever the cat does, I’ll do it too!” Squash! Forty rolls pop out and bounce away.',
  'Mr Kneadle chases them down the lane, scooping them up one by one. “Up you get, Roland. Come back, Posset!” But Tolly isn’t helping. Tolly is gazing up at the bakery roof.',
  'Up among the chimneys dances Saffronella Tiptail, the lamp-lighting monkey, in her stripy socks. She twirls from star-lamp to star-lamp, lighting each one with a flick. Everybody claps. Even Mr Kneadle claps, with floury paws.',
  '“Tolly, Tolly, what will you do?” asks {name}, already guessing. Tolly’s ears shoot up. “Whatever Saffronella does, I’ll do it too!” {name} looks at the roof, then at Tolly’s four big hooves. “Are you sure?”',
  'Clomp, clomp, clomp! Up goes Tolly, past the chimney pots, until he stands on the very top of the bakery roof. Saffronella stops twirling. A moth stops flying. The whole street stops and stares.',
  'Tolly does a twirl. CLATTER! Tolly does a skip. CLATTER, CLATTER! Roof tiles slither off and land, plop, in the flour sacks below, sending up great white puffs like little clouds.',
  'Inside, the oven rattles, and Doughella, the very best loaf, sinks. Pfffff. Flat as a doormat. Out bursts Mr Kneadle, eyebrows quivering. “DOWN! Down off my roof, you great clattering cardigan!”',
  'Tolly sits down in surprise and slides all the way down the tiles on his bottom. Whizz, plop, into the soft hay cart. “But you clapped for Saffronella!” he says, with straw in his ears. “Why not me?”',
  '“Saffronella is as light as a teacup,” says Mr Kneadle. “You are as heavy as my oven. What’s fun for her is a disaster for you.” Tolly’s ears droop. He sighs a long, warm sigh over the dough tub.',
  '{name} peeks into the dough tub and gasps. Where Tolly sighed, the dough has puffed up, round and fat and happy. “Tolly, Tolly,” says {name}, pointing at the tub, “what can YOU do?”',
  'Up, up, up rises the dough, over the edge of the tub like a soft white cloud. Mr Kneadle stares. “Dough loves a warm spot,” he whispers, “and you have the warmest breath on Yeastwick Hill.”',
  'From then on, Saffronella lights the lamps, Tolly warms the dough, and the hen has a brand-new gate. Mr Kneadle names his next loaf Tolly. He even buttons Tolly’s cardigan the right way, grumbling.',
  'The star-lamps glow softly and the bakery is warm and still. “Tolly, Tolly, what will you do?” whispers {name}. Tolly curls up beside the dough tub. “Sleep,” he yawns, “just like you.” Goodnight, Tolly.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Yeastwick Hill, a little round moon where every chimney puffs star-shaped steam, lives Tolly Mossbray, a big woolly donkey in a cardigan buttoned all wrong. Tolly’s best friend is {name}, and Tolly’s favourite game in all the world is copying.',
  'At the bakery gate, a small brown hen flaps up and settles on the top bar for the night, fluffing her feathers. “Tolly, Tolly, what will you do?” asks {name}. Tolly grins a big toothy grin. “Whatever the hen does, I’ll do it too!”',
  'Tolly hops up and sits on the gate, very proudly, just like the hen. Creeeak. The gate bends, sags and folds flat into the cabbages, with Tolly still sitting on it. From the bakery window comes a grumpy “Hmph.”',
  'That is Mr Kneadle, the badger baker, with flour on his eyebrows and a grumble in his tummy. He is cross with everybody except his bread. He talks to every loaf by name. “Never mind them, Doughella,” he tells his best loaf. “You just rise.”',
  'Next, the bakery cat curls up in the bread basket, round as a bun. “Tolly, Tolly, what will you do?” “Whatever the cat does, I’ll do it too!” Tolly squeezes in. Squash! Forty rolls pop out and bounce away down the lane.',
  'Mr Kneadle chases them, scooping them up one by one. “Up you get, Roland. Come back here, Posset. Nobody is hurt, Rufflestump.” But Tolly isn’t helping. Tolly is gazing up at the bakery roof, where the best show of the evening is starting.',
  'Up among the chimneys dances Saffronella Tiptail, the lamp-lighting monkey, in her stripy socks. She twirls from star-lamp to star-lamp, lighting each one with a flick of her tail. Everybody claps. Even Mr Kneadle claps, with two floury paws.',
  '“Tolly, Tolly, what will you do?” asks {name}, who can already guess. Tolly’s ears shoot straight up. “Whatever Saffronella does, I’ll do it too!” {name} looks at the high roof. Then at Tolly’s four big hooves. Then at the roof again. “Are you sure?”',
  'Clomp, clomp, clomp! Up goes Tolly, past the chimney pots, until he stands on the very top of the bakery roof, wobbling a bit. Saffronella stops twirling and stares. A moth stops flying and stares. The whole street stops and stares.',
  'Tolly does a twirl. CLATTER! Tolly does a skip. CLATTER, CLATTER! Roof tiles slither off one after another and land, plop, plop, plop, in the flour sacks below, sending up great white puffs, like a row of tiny clouds.',
  'Inside, the oven rattles, and Doughella, the very best loaf, sinks. Pfffff. Flat as a doormat. Out bursts Mr Kneadle, eyebrows quivering, flour flying. “DOWN! Down off my roof this minute, you great clattering cardigan!”',
  'Tolly sits down in surprise and slides all the way down the tiles on his bottom. Whizz, plop, into the soft hay cart. “But you clapped for Saffronella!” he says, with straw sticking out of both ears. “Why is it different for me?”',
  '“Saffronella is as light as a teacup,” says Mr Kneadle. “You are as heavy as my oven. What is fun for her is a disaster for you.” Tolly’s ears droop. He leans over the dough tub and sighs a long, slow, warm donkey sigh.',
  '{name} peeks into the dough tub and gasps. Where Tolly sighed, the flat dough has puffed up, round and fat and happy, like a pillow. “Tolly, Tolly,” says {name}, pointing at the tub, “what can YOU do?”',
  'Up, up, up rises the dough, right over the edge of the tub like a soft white cloud. Mr Kneadle stares. “Dough loves a warm spot,” he whispers, “and you, Tolly Mossbray, have the warmest breath on Yeastwick Hill.” He very nearly smiles.',
  'From then on, Saffronella lights the lamps on the roof, Tolly warms the dough in the kitchen, and the hen has a brand-new gate. Mr Kneadle names his next loaf Tolly. He even buttons Tolly’s cardigan the right way, grumbling the whole time.',
  'The star-lamps glow softly now, and the bakery is warm and still. “Tolly, Tolly, what will you do?” whispers {name}. Tolly curls up beside the dough tub, breathing slow and warm. “Sleep,” he yawns, “just like you.” Goodnight, Tolly.',
];

export default {
  id: 'tolly-mossbray-does-it-too',
  title: 'Tolly Mossbray Does It Too (CLATTER!)',
  mood: 'bedtime',
  genre: 'fablesYourself',
  voice: 'repeat-predict',
  touches: ['grumpy-heart', 'shout-along', 'oops-to-wow'],
  source: { tale: 'The Playful Ass', origin: "Aesop's Fables (Townsend no. 99)" },
  blurb:
    'Tolly the donkey copies the hen (the gate folds flat), copies the cat (forty rolls escape) and copies the dancing lamp-lighter monkey on the bakery roof. CLATTER! Help {name} guess what Tolly will do next, and find the one thing only Tolly can do.',
  lesson:
    'What is fun for one friend can be a big mess for another, so find the thing that is just right for you.',
  artStyle:
    'Soft, glowing gouache with chunky crayon texture and warm lamplight, like a cosy old picture book at dusk. Yeastwick Hill is a tiny round moon covered in crooked bakery cottages whose chimneys puff steam shaped like five-pointed stars; deep plum sky, buttery yellow windows, flour-white dust everywhere. Tolly Mossbray is a big, shaggy grey-brown donkey with a cream muzzle and a mustard-yellow knitted cardigan buttoned one hole off, so one side always hangs lower (until the last pages, when it is buttoned straight). Mr Kneadle is a stout badger baker with a striped face, a flour-dusted apron, and eyebrows so floury they look like two little snowdrifts; he holds loaves gently, like babies. Saffronella Tiptail is a small, nimble brown monkey in red-and-white stripy socks with a long lighting pole tucked under her arm. A small brown hen and a round ginger bakery cat appear on several pages. Every loaf has a tiny, sleepy face drawn into its crust.',
  scenes: [
    'Yeastwick Hill at dusk: star-shaped steam puffing from chimneys; Tolly in his wrongly buttoned cardigan beside the child at the bakery gate.',
    'A brown hen settling on top of the bakery gate; Tolly grinning, already lifting a hoof.',
    'Tolly sitting proudly on the gate as it folds flat into the cabbages; a grumpy badger face at the bakery window.',
    'Inside the bakery: Mr Kneadle, floury eyebrows, tenderly patting a plump loaf labelled Doughella in the oven.',
    'Tolly squashed into the bread basket, the cat perched on his head, forty rolls popping out like popcorn.',
    'Mr Kneadle chasing rolls down the lane with his apron held out; Tolly ignoring it all, gazing upward.',
    'Saffronella in stripy socks twirling between chimney pots, lighting star-lamps; the street clapping, Mr Kneadle too.',
    'Tolly with ears straight up; the child looking from the steep roof to Tolly’s big hooves, eyebrows raised.',
    'Tolly wobbling on the roof ridge; Saffronella, a moth and the whole street frozen, staring.',
    'Tiles sliding off the roof and landing in flour sacks, each sending up a white puff cloud; a flour-covered cat.',
    'A sunken, flat loaf in the oven; Mr Kneadle bursting out of the door, eyebrows quivering, flour flying.',
    'Tolly sliding down the roof on his bottom into the hay cart, straw sticking out of both ears.',
    'Mr Kneadle pointing from tiny Saffronella to big Tolly; Tolly drooping and sighing over the dough tub.',
    'The child peeking into the tub, amazed, as the dough puffs up round like a pillow where Tolly breathed.',
    'Dough rising over the tub like a white cloud; Mr Kneadle staring, the corner of his mouth almost smiling.',
    'Busy night montage: Saffronella on the roof, Tolly breathing on the dough, the hen on a new gate; Mr Kneadle buttoning the cardigan straight, and a loaf labelled Tolly.',
    'The quiet warm bakery: Tolly curled up asleep by the dough tub, the child yawning beside him, the star-lamps dimmed.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 8,
      ask: 'How should Tolly get up to the roof, {name}: the woodpile or the rain barrel?',
      options: [
        {
          icon: '🪵',
          label: 'The woodpile',
          line: 'Tolly clambers up the woodpile. Logs roll everywhere.',
        },
        {
          icon: '🛢️',
          label: 'The rain barrel',
          line: 'Tolly climbs onto the rain barrel. Splosh! One hoof goes in.',
        },
      ],
    },
    {
      afterPage: 14,
      ask: 'How should Tolly breathe on the dough, {name}: a big HUFF or a soft, slow sigh?',
      options: [
        {
          icon: '💨',
          label: 'A big HUFF',
          line: '“HUFF!” goes Tolly. The flour flies, but the dough grows.',
        },
        {
          icon: '😌',
          label: 'A soft, slow sigh',
          line: 'Tolly breathes out one soft, slow, warm sigh.',
        },
      ],
    },
  ],
} satisfies StarterStory;
