import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Larks on call, {name}!',
  'Bye, Captain!',
  'Yak. Phone. Brrring!',
  'Code Yellow! Pack!',
  '“Stand down.”',
  'Brrring! Tangled!',
  'Code Orange! Pack!',
  'Brrring… snore.',
  'Cord… a sunflower?',
  '“I’ll do it MYSELF!”',
  'Code Gold! Go!',
  'No nest too small!',
  'Clatter, clatter! Done!',
  '“Larks on call!”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Some little birds called larks live in the wheat. They have a helping team! Today, {name} is on the team too.',
  'Captain Maudie is the mom. She goes to get food. “Listen to the farmer,” she says. “Tell me when she’ll cut the wheat.”',
  'Yolanda the farmer is a big, hairy yak. She calls on the phone. Brrring! “I’ll ask my neighbours to cut the wheat!”',
  'Oh no! Their nest is in the wheat! The chicks start to pack up everything. Quick, quick!',
  '“Stop,” says Captain Maudie. “She’s waiting for her neighbours. So nothing will happen yet.”',
  'The neighbours don’t come. So Yolanda calls her cousins. The phone cord gets stuck on her horns!',
  'The chicks start to pack again. “Stop,” says Captain Maudie. “Her cousins are busy. Nothing will happen yet.”',
  'The cousins don’t come. So Yolanda calls some helpers. She waits and waits. Then she falls asleep.',
  '{name} looks at the phone. Where does the cord go? It’s just tied to a sunflower! Nobody can hear her!',
  '{name} shows Yolanda the flower. Yolanda laughs and laughs. “So that’s why nobody came! I’ll cut the wheat MYSELF!”',
  '“She’ll do it herself?” says Captain Maudie. “Then it will really happen. NOW we have to move!”',
  'The chicks carry the twigs. {name} carries the nest. They take it to a safe place.',
  'The next day, Yolanda cuts all the wheat by herself. Clatter, clatter! She’s done by lunch.',
  'Now the larks live in the scarecrow’s hat. Brrring! The phone really rings! “Hello! Do you need help?”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Roll call in the wheat! Peeko, Earwiggle, Bodge, little Mote, and {name}. “Larks on call! No nest too small!”',
  'Captain Maudie Larkin flies off for seeds. “While I’m gone, listen for the farmer. Report everything!”',
  'Farmer Yolanda Shagwell, a big shaggy yak, picks up her giant phone. “Wheat’s ripe! I’ll ring the neighbours to cut it.”',
  'Code Yellow! Mote blows the dandelion siren. Bodge packs the twigs. The whole nest is in a flap.',
  'Captain Maudie lands. “Stand down, team. If she’s waiting for the neighbours, nothing will happen yet.”',
  'Next day, no neighbours. “I’ll ring my cousins!” says Yolanda. Brrring! The curly cord tangles round her horns.',
  'Code Orange! The chicks pack even faster. Captain Maudie lands. “Stand down. Cousins have their own wheat.”',
  'Next day, no cousins. Yolanda rings the Harvest Helpers. Then she waits, and waits, and falls asleep by the phone.',
  '{name} follows the long curly cord through the wheat, all the way to the end. It’s tied to a sunflower!',
  'Yolanda stares, then laughs a big yak laugh. “No wonder nobody came! I’ll cut it MYSELF, first thing tomorrow!”',
  'Earwiggle zooms back to report. Captain Maudie’s feathers stand up. “NOW we move! Code Gold! Larks on call!”',
  'Peeko finds a new spot. Bodge carries twigs. Earwiggle warns the mice. Mote carries one feather. {name} carries the nest.',
  'Next morning, Yolanda pedals her clattery wheat-cutter herself. Clatter, clatter! The whole field is done by lunch.',
  'Yolanda finds the larks in her scarecrow’s straw hat. The phone rings for real! Mote answers. “Larks on call!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Roll call in the wheat! Peeko, lookout. Earwiggle, listener. Bodge, builder. Little Mote, siren. And {name}, chief carrier. “Larks on call! No nest too small!”',
  'Captain Maudie Larkin straightens her red bandana and flies off to find breakfast seeds. “While I’m gone, team, listen for the farmer. Report everything!”',
  'Farmer Yolanda Shagwell, a big shaggy yak, pushes her giant old telephone through the wheat in a wheelbarrow. “Wheat’s ripe! I’ll ring the neighbours to cut it tomorrow!”',
  'Code Yellow! Mote blows the dandelion siren, pfeee! Bodge starts packing twigs. Peeko spins the straw spyglass. The whole nest is in a flap.',
  'Captain Maudie lands with a seed in her beak. “Stand down, team. If the farmer is waiting for the neighbours to do it, nothing will happen yet.”',
  'Next day, no neighbours come. “I’ll ring my cousins!” says Yolanda, dialling faster. Brrring! Brrring! The long curly cord tangles round and round her horns.',
  'Code Orange! The chicks pack so fast that everything ends up piled on Bodge. Captain Maudie lands. “Stand down. Cousins have their own wheat to cut.”',
  'Next day, no cousins come either. Yolanda rings the Harvest Helpers. Then she waits by the phone, and waits, and falls asleep with her hooves crossed.',
  '{name} spots something odd and follows the long curly cord through the wheat, past a beetle, round a stone, all the way to the end. It’s tied to a sunflower!',
  'Yolanda wakes up and stares at the sunflower. Then she laughs a big, rumbly yak laugh. “No wonder nobody came! Right. I’ll cut it MYSELF, first thing tomorrow!”',
  'Earwiggle zooms back to report. Captain Maudie’s feathers stand straight up. “When the farmer says she’ll do it herself, it will really happen. NOW we move! Code Gold!”',
  'Peeko spots a safe new home. Bodge carries the twigs. Earwiggle warns the field mice. Mote carries one tiny feather. {name} carries the whole nest. No nest too small!',
  'Next morning, Yolanda pedals her clattery wheat-cutter round the field herself, singing at the top of her voice. Clatter, clatter! The whole field is done by lunch.',
  'Yolanda finds the larks snug in her scarecrow’s straw hat and keeps it there all summer. Then the phone rings, for real! Mote answers. “Larks on call!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Roll call in the wheat! Peeko, lookout, with a straw spyglass. Earwiggle, listener, with a petal ear-trumpet. Bodge, builder. Little Mote, siren. And {name}, chief carrier. “Larks on call! No nest too small!”',
  'Captain Maudie Larkin straightens her red bandana and flies off to find breakfast seeds. “While I’m gone, team, listen for the farmer. Report everything. Even the boring bits.”',
  'Farmer Yolanda Shagwell, a big shaggy yak, pushes her giant old telephone through the wheat in a wheelbarrow. “Wheat’s ripe!” she booms. “I’ll ring the neighbours to cut it tomorrow!” Brrring!',
  'Code Yellow! Mote blows the dandelion siren, pfeee! Bodge starts packing twigs. Peeko spins round with the straw spyglass. Earwiggle repeats the news four times. The whole nest is in a flap.',
  'Captain Maudie lands with a seed in her beak. “Stand down, team,” she says calmly. “If the farmer is waiting for the neighbours to do it, nothing will happen yet. Breakfast!”',
  'Next day, no neighbours come. “I’ll ring my cousins, then!” says Yolanda, dialling faster. Brrring! Brrring! The long curly cord tangles round and round her horns until she looks like a parcel.',
  'Code Orange! The chicks pack so fast that everything ends up piled on top of Bodge. Captain Maudie lands. “Stand down. Cousins have their own wheat to cut. Nothing will happen yet.”',
  'Next day, no cousins come either. So Yolanda rings the Harvest Helpers. Then she waits by the phone, and waits, and waits, and falls fast asleep with her hooves crossed.',
  '{name} spots something odd and follows the long curly cord through the wheat, past a beetle, round a big stone, all the way to the very end. It isn’t plugged into anything. It’s tied to a sunflower!',
  'Yolanda wakes up and stares at the sunflower. Then she laughs a big, rumbly yak laugh. “No wonder nobody came! Well, if I want it done, I’ll do it MYSELF. First thing tomorrow!”',
  'Earwiggle zooms back to report. Captain Maudie’s feathers stand straight up. “Neighbours and cousins never came. But when the farmer says she’ll do it herself, it will happen. NOW we move! Code Gold!”',
  'Peeko spots a safe new home. Bodge carries the twigs. Earwiggle hears the field mice and warns them too. Mote carries one tiny feather, very proudly. {name} carries the whole nest. No nest too small!',
  'Next morning, Yolanda pedals her clattery wheat-cutter round and round the field herself, singing at the top of her voice. Clatter, clatter! The whole field is done by lunch. “Why didn’t I do this days ago?”',
  'Yolanda finds the larks snug in her scarecrow’s straw hat, so she leaves it there all summer. Then the old phone rings, for real this time! Mote hops over and answers it. “Larks on call!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Roll call in the wheat! Peeko, lookout, with a straw spyglass. Earwiggle, listener, with a petal ear-trumpet. Bodge, builder, with a grass tool belt. Little Mote, siren. And {name}, chief carrier. “Larks on call! No nest too small!”',
  'Under the big ringed planet, Captain Maudie Larkin straightens her red bandana and flies off to find breakfast seeds. “While I’m gone, team, listen carefully for the farmer. Report everything. Even the boring bits.”',
  'Farmer Yolanda Shagwell, a big shaggy yak, pushes her giant old telephone through the wheat in a wheelbarrow, the curly cord trailing behind. “Wheat’s ripe!” she booms. “I’ll ring the neighbours to cut it tomorrow!” Brrring!',
  'Code Yellow! Mote blows the dandelion siren, pfeee! Bodge starts packing twigs. Peeko spins round and round with the straw spyglass. Earwiggle repeats the news four times, louder each time. The whole nest is in a flap.',
  'Captain Maudie lands with a seed in her beak. “Stand down, team,” she says calmly. “If the farmer is waiting for the neighbours to do it, nothing will happen yet. Now, who wants breakfast?”',
  'Next day, no neighbours come at all. “I’ll ring my cousins, then!” says Yolanda, dialling faster and faster. Brrring! Brrring! The long curly cord tangles round and round her horns until she looks like a parcel.',
  'Code Orange! The chicks pack so fast that everything they own ends up piled on top of poor Bodge. Captain Maudie lands. “Stand down. Cousins have their own wheat to cut. Nothing will happen yet.”',
  'Next day, no cousins come either. So Yolanda rings the Harvest Helpers, and the Very Important Harvest Office. Then she waits by the phone, and waits, and waits, and falls fast asleep with her hooves crossed.',
  '{name} spots something odd and follows the long curly cord through the wheat, past a busy beetle, round a big mossy stone, all the way to the very end. It isn’t plugged into anything at all. It’s tied to a sunflower in a bow!',
  'Yolanda wakes up and stares at the sunflower for a very long time. Then she laughs a big, rumbly yak laugh that shakes the wheat. “No wonder nobody came! Well, if I want it done, I’ll do it MYSELF. First thing tomorrow!”',
  'Earwiggle zooms back to report. Captain Maudie’s feathers stand straight up. “Neighbours and cousins never came. But when the farmer says she’ll do the job herself, it will really happen. NOW we move! Code Gold!”',
  'Peeko spots a safe new home by the fence. Bodge carries the twigs. Earwiggle hears the field mice squeaking and warns them too. Mote carries one tiny feather, very proudly. {name} carries the whole nest. No nest too small!',
  'Next morning, Yolanda pedals her clattery wheat-cutter round and round the field herself, singing at the top of her voice. Clatter, clatter! The whole field is finished by lunch. “Goodness,” she puffs. “Why didn’t I do this days ago?”',
  'Yolanda finds the larks snug in her scarecrow’s floppy straw hat, so she leaves it there all summer, and the mice get a cosy corner of the barn. Then the old phone rings, for real this time! Mote hops over and answers. “Larks on call!”',
];

export default {
  id: 'farmer-yolanda-is-ringing-someone',
  title: 'Farmer Yolanda Is Ringing Someone (Larks on Call!)',
  mood: 'daytime',
  genre: 'fablesEffort',
  voice: 'rescue-mission',
  touches: ['rescue-team', 'kind-heroes'],
  source: { tale: 'The Lark and Her Young Ones', origin: 'Aesop’s Fables (Townsend no. 215)' },
  blurb:
    'A yak farmer keeps ringing someone else to cut her wheat, and every time, a tiny lark rescue team panics. Code Yellow! Code Orange! Then {name} follows the phone cord to the end, and finds a sunflower.',
  lesson: 'If a job really needs doing, don’t wait for someone else. Do it yourself.',
  artStyle:
    'Warm risograph-style print look with grainy texture and slightly offset colour layers, bold simple shapes and lots of tall golden wheat stalks framing every page, seen from a tiny lark’s-eye view so the yak looks gigantic. Palette: wheat gold, poppy red, sky teal, sunflower yellow and soft plum, with a big pale ringed planet always hanging in the sky over Goldmeadow. Captain Maudie Larkin is a small speckled brown skylark with a little crest and a red bandana knotted round her neck. Her chicks are fluffy round brown balls: Peeko holds a hollow straw as a spyglass; Earwiggle carries a pink petal ear-trumpet; Bodge wears a belt of grass blades with twig tools tucked in; Mote is the tiniest, with a yellow dandelion clock she blows as a siren. Farmer Yolanda Shagwell is an enormous shaggy brown yak with curved cream horns, a blue spotted neckerchief and muddy wellies, pushing a squeaky wheelbarrow holding a huge old-fashioned black telephone whose curly cord trails endlessly through the wheat; in each scene the cord is more tangled round her horns. Her wheat-cutter is a clattery red tricycle with a spinning paddle at the front. The scarecrow wears a floppy straw hat with a blue ribbon. The child wears a little red bandana to match the team.',
  scenes: [
    'Golden wheat under a ringed planet; the lark nest on the ground; the chicks and the child in a row saluting with wings and hands, each holding a gadget; Captain Maudie in her red bandana.',
    'Captain Maudie taking off over the wheat with a wave; the chicks pressing their ears to the stalks.',
    'Farmer Yolanda the shaggy yak pushing her wheelbarrow with a giant telephone, dialling, the curly cord snaking away through the wheat.',
    'Panic in the nest: Mote blowing the dandelion siren, Bodge stuffing twigs in a bundle, Peeko spinning with the straw spyglass, the child holding the nest.',
    'Captain Maudie landing calmly with a seed in her beak, wing up: “Stand down.” The chicks flopping in relief.',
    'Yolanda on the phone again, the curly cord wound round and round her horns like ribbon on a parcel.',
    'A tall wobbly pile of everything the chicks own balanced on little Bodge; Captain Maudie with one eyebrow raised.',
    'Yolanda asleep sitting by the telephone, hooves crossed, a big snore bubble; the phone silent.',
    'The child following the curly cord deep through the wheat, past a beetle and a mossy stone, to its end tied in a bow round a sunflower.',
    'Yolanda holding the sunflower end of the cord, laughing so hard the wheat shakes; the child laughing too.',
    'Captain Maudie with feathers standing up, pointing a wing to the sky; the chicks in action poses: Code Gold!',
    'A sunset rescue line through the wheat: Peeko leading, Bodge with twigs, Earwiggle guiding a family of field mice, Mote carrying one feather, the child carrying the whole nest toward the scarecrow.',
    'Morning: Yolanda pedalling the clattery red wheat-cutter tricycle, wheat flying, a big grin; the field almost done.',
    'The scarecrow with the lark nest snug in its straw hat; Yolanda smiling up; the old telephone hung on the scarecrow’s arm, ringing, and tiny Mote answering it.',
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
      ask: 'The farmer is ringing for help! What should {name} do first?',
      options: [
        {
          icon: '🚨',
          label: 'Sound the alarm',
          line: '“Alarm!” cries {name}.',
        },
        {
          icon: '📝',
          label: 'Write it down',
          line: '{name} scribbles a quick report on a leaf.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'The cord is tied to a sunflower! How should {name} tell the sleeping farmer?',
      options: [
        {
          icon: '👋',
          label: 'Tap her shoulder',
          line: '{name} gently taps a big shaggy shoulder.',
        },
        {
          icon: '🌻',
          label: 'Tickle with the flower',
          line: '{name} tickles a big shaggy nose with the sunflower.',
        },
      ],
    },
  ],
} satisfies StarterStory;
