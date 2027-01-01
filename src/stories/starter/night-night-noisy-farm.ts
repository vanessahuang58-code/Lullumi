import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Night on the farm.',
  'Cow hears… CLUCK!',
  'Hen hears… OINK!',
  'Pig hears… BAA!',
  'Sheep hears… honk.',
  'Goose hears… neigh.',
  'Horse hears… purr.',
  'Cat hears… squeak.',
  'Mouse hears… hoo.',
  'Owl hears… {name}!',
  '“Goodnight, farm.”',
  'Six chicks. Shhh.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'The sun goes down behind the big red barn. {name} looks out the window and listens to the farm.',
  'Sleepy Cow, what do you hear? “I hear Hen. She’s counting her chicks. CLUCK! But one chick is missing!”',
  'Sleepy Hen, what do you hear? “I hear Pig. She’s making her bed. OINK!” Look! A little chick hops by. Hop, hop!',
  'Sleepy Pig, what do you hear? “I hear Sheep. They’re lying down all together. BAA!” There goes the little chick! Hop, hop!',
  'Sleepy Sheep, what do you hear? “I hear Goose. She’s putting her head under her wing. Honk.” Hop, hop!',
  'Sleepy Goose, what do you hear? “I hear Horse. He’s moving his tail. Swish, swish. Neigh.” Hop, hop!',
  'Sleepy Horse, what do you hear? “I hear Cat. She’s lying down on the tractor. Purr.” Hop, hop!',
  'Sleepy Cat, what do you hear? “I hear Mouse. She’s using a sock for a blanket. Squeak.” Hop, hop!',
  'Sleepy Mouse, what do you hear? “I hear Owl. She’s way up high in the barn. Hoo.” Hop, hop, up the ladder!',
  'Owl, what do you hear? “I hear {name} saying goodnight. And I hear a peep! The lost little chick is up here with me!”',
  '“Goodnight, Cow. Goodnight, everyone,” whispers {name}. “Goodnight, little chick. Now it’s time to go home.”',
  'Owl takes the little chick home to Hen. She counts all six of her chicks! Now she can sleep. And {name} sleeps, too.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'The sun slides down behind the big red barn on Hollyhock Farm. {name} leans out of the window to listen.',
  '“Sleepy Cow, sleepy Cow, what do you hear?” “I hear Hen, counting her chicks. One, two, three, four, five… CLUCK?” One chick is missing!',
  '“Sleepy Hen, sleepy Hen, what do you hear?” “I hear Pig, fluffing her straw. OINK!” (A little chick hops past.)',
  '“Sleepy Pig, sleepy Pig, what do you hear?” “I hear Sheep, snuggling into one woolly heap. BAA!” (Hop, hop.)',
  '“Sleepy Sheep, sleepy Sheep, what do you hear?” “I hear Goose, tucking her head under her wing. Honk… honk.”',
  '“Sleepy Goose, sleepy Goose, what do you hear?” “I hear Horse, swishing his tail one last time. Neigh…”',
  '“Sleepy Horse, sleepy Horse, what do you hear?” “I hear Cat, curling up on the warm tractor seat. Purrr…”',
  '“Sleepy Cat, sleepy Cat, what do you hear?” “I hear Mouse, pulling a lost sock over her toes. Squeak.”',
  '“Sleepy Mouse, sleepy Mouse, what do you hear?” “I hear Owl, up in the hayloft. Hoo.” (Hop, hop, up the ladder.)',
  '“Wide-awake Owl, what do you hear?” “I hear {name}, saying goodnight. And a peep. Chick Number Six is here with me.” So that’s where the little chick was hopping to!',
  '{name} whispers to the whole farm, “Goodnight, Cow. Goodnight, everyone. Goodnight, Number Six. Time to go home.”',
  'Owl carries Six back to the washtub. Hen counts: “…five, SIX.” At last she sleeps. So does {name}. Shhh.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'The sun slides down behind the big red barn on Hollyhock Farm. The rooster on the weathervane turns gold. {name} leans out of the bedroom window, ready to listen.',
  '“Sleepy Cow, sleepy Cow, what do you hear?” Cow chews slowly by the gate. “I hear Hen, counting her chicks into bed. One, two, three, four, five… five? CLUCK?”',
  '“Sleepy Hen, sleepy Hen, what do you hear?” Hen counts again. Still five. “I hear Pig, fluffing up her straw pillow. OINK, OINK!” A little yellow chick hops past the pigpen.',
  '“Sleepy Pig, sleepy Pig, what do you hear?” Pig flops down with a happy sigh. “I hear Sheep, snuggling into one big woolly heap. BAA, BAA!” Something small is in that heap.',
  '“Sleepy Sheep, sleepy Sheep, what do you hear?” The sheep blink in the blue light. “I hear Goose, tucking her head under her wing by the pond. Honk… honk.”',
  '“Sleepy Goose, sleepy Goose, what do you hear?” Goose is just a soft white bump now. “I hear Horse, swishing his tail in his stall. Neigh…” Hop, hop, goes someone small.',
  '“Sleepy Horse, sleepy Horse, what do you hear?” Horse lowers his long nose. “I hear Cat, curling up on the warm seat of the green tractor. Purrr…”',
  '“Sleepy Cat, sleepy Cat, what do you hear?” Cat opens one eye. “I hear Mouse, pulling a lost sock over her toes inside an old boot. Squeak.” Mouse makes room for a visitor.',
  '“Sleepy Mouse, sleepy Mouse, what do you hear?” Mouse yawns a tiny yawn. “I hear Owl, up in the dark hayloft. Hoo.” Hop, hop, goes the small someone, up the ladder.',
  '“Wide-awake Owl, wide-awake Owl, what do you hear?” “I hear {name}, saying goodnight. And I hear a peep. Chick Number Six wanted to see the whole farm first.”',
  'So {name} whispers it softly, to the whole farm: “Goodnight, Cow. Goodnight, Pig and Sheep and Goose and Horse. Goodnight, Cat and Mouse. Goodnight, Number Six. Time to go home.”',
  'Owl glides Six back to the washtub. Hen counts: “One, two, three, four, five… SIX.” At last, Hen sleeps. Luna the star pup curls up on the bed. {name} is asleep. Shhh.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'The sun slides down behind the big red barn on Hollyhock Farm. The rooster on the weathervane turns gold, then grey. {name} leans out of the bedroom window, pajamas on, ready to listen to the farm.',
  '“Sleepy Cow, sleepy Cow, what do you hear?” Cow chews slowly by the gate, one ear twitching. “I hear Hen, counting her chicks into bed. Hen counts everything. One, two, three, four, five… five? CLUCK?”',
  '“Sleepy Hen, sleepy Hen, what do you hear?” Hen counts again, and again. Still five. “I hear Pig, fluffing up her straw pillow, just so. OINK, OINK!” A little yellow chick hops past the pigpen.',
  '“Sleepy Pig, sleepy Pig, what do you hear?” Pig flops down with a happy sigh. “I hear Sheep, snuggling into one big woolly heap by the stone wall. BAA, BAA!” Something small and yellow is in that heap.',
  '“Sleepy Sheep, sleepy Sheep, what do you hear?” The sheep blink slowly in the blue light. “I hear Goose, tucking her head under her wing on the edge of the pond. Honk… honk.” Hop, hop.',
  '“Sleepy Goose, sleepy Goose, what do you hear?” Goose is just a soft white bump on the dark water now. “I hear Horse, swishing his tail one last time in his stall. Neigh…” Hop, hop, past the hooves.',
  '“Sleepy Horse, sleepy Horse, what do you hear?” Horse lowers his long velvet nose over the stall door. “I hear Cat, curling up on the warm seat of the old green tractor. Purrr…”',
  '“Sleepy Cat, sleepy Cat, what do you hear?” Cat opens one golden eye. “I hear Mouse, pulling a lost striped sock over her toes, inside an old boot. Squeak.” Mouse politely makes room for a visitor.',
  '“Sleepy Mouse, sleepy Mouse, what do you hear?” Mouse yawns a yawn no bigger than a seed. “I hear Owl, up high in the dark hayloft. Hoo.” Hop, hop, goes the small someone, up the ladder.',
  '“Wide-awake Owl, what do you hear?” Owl turns her round face toward the farmhouse. “I hear {name}, saying goodnight. And I hear a peep. Chick Number Six wanted to see the whole farm before bed.”',
  'So {name} whispers it softly, to the whole sleepy farm: “Goodnight, Cow. Goodnight, Pig and Sheep and Goose and Horse. Goodnight, Cat and Mouse and Owl. Goodnight, Number Six. Time to go home.”',
  'Owl glides Six back to the tin washtub. Hen counts: “One, two, three, four, five… SIX.” At last, Hen sleeps. The moon floats in the water trough. Luna the star pup curls up on the bed. {name} is asleep. Shhh.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'The sun slides down behind the big red barn on Hollyhock Farm. The rooster on the weathervane turns gold, then pink, then grey. {name} leans out of the bedroom window, pajamas on, ready to listen to the whole farm get ready for bed.',
  '“Sleepy Cow, sleepy Cow, what do you hear?” Cow chews slowly by the gate, one ear twitching like a flag. “I hear Hen, counting her chicks into bed. Hen counts everything, even raindrops. One, two, three, four, five… five? CLUCK?”',
  '“Sleepy Hen, sleepy Hen, what do you hear?” Hen counts again, and again, and once more for luck. Still five. “I hear Pig, fluffing up her straw pillow, just so. OINK, OINK!” A little yellow chick hops right past the pigpen.',
  '“Sleepy Pig, sleepy Pig, what do you hear?” Pig flops down in the straw with a long, happy sigh. “I hear Sheep, snuggling into one big woolly heap by the mossy stone wall. BAA, BAA!” Something small and yellow is in that heap.',
  '“Sleepy Sheep, sleepy Sheep, what do you hear?” The sheep blink slowly in the soft blue light. “I hear Goose, tucking her head under her wing on the edge of the pond, where the reeds whisper. Honk… honk.” Hop, hop.',
  '“Sleepy Goose, sleepy Goose, what do you hear?” Goose is only a soft white bump on the dark, still water now. “I hear Horse, swishing his long tail one last time in his stall. Neigh…” Hop, hop, carefully past the big hooves.',
  '“Sleepy Horse, sleepy Horse, what do you hear?” Horse lowers his long velvet nose over the stall door and breathes out warm. “I hear Cat, curling up on the sun-warm seat of the old green tractor. Purrr…”',
  '“Sleepy Cat, sleepy Cat, what do you hear?” Cat opens one golden eye, then slowly closes it again. “I hear Mouse, pulling a lost striped sock over her toes, snug inside an old rubber boot. Squeak.” Mouse politely makes room for a small visitor.',
  '“Sleepy Mouse, sleepy Mouse, what do you hear?” Mouse yawns a yawn no bigger than a sunflower seed. “I hear Owl, up high in the dark hayloft, where the dust floats like tiny stars. Hoo.” Hop, hop, goes the small someone, up the ladder.',
  '“Wide-awake Owl, wide-awake Owl, what do you hear?” Owl turns her round, moon-pale face toward the farmhouse window. “I hear {name}, saying goodnight. And I hear a peep. Chick Number Six wanted to see the whole farm before bed.”',
  'So {name} whispers it softly, to the whole sleepy farm: “Goodnight, Cow by the gate. Goodnight, Pig and Sheep and Goose and Horse. Goodnight, Cat and little Mouse. Goodnight, Owl. And goodnight, Number Six. Time to go home.”',
  'Owl glides Six back to the tin washtub. Hen counts: “One, two, three, four, five… SIX.” And at last, Hen sleeps. The moon floats in the water trough. Luna the star pup curls up at the end of the bed, glowing softly. {name} is asleep. Shhh.',
];

export default {
  id: 'night-night-noisy-farm',
  title: 'Night-Night, Noisy Farm',
  mood: 'bedtime',
  genre: 'sleepy',
  voice: 'repeat-predict',
  touches: ['shout-along', 'slow-down'],
  blurb:
    '“Sleepy Cow, sleepy Cow, what do you hear?” One by one the animals of Hollyhock Farm hear each other getting ready for bed, quieter and quieter, until Owl hears {name} saying goodnight… and one small peep. (Hen has counted her chicks nine times. She keeps getting five.)',
  lesson: 'Slowing down and listening helps the whole world get ready for sleep.',
  artStyle:
    'Soft chalk pastel on deep blue-grey paper, with big, simple animal shapes placed one per spread so a toddler can point and name them. Each page is a little darker than the last: honey-gold sunset on the first page, then lavender, then indigo, ending in a velvety navy lit only by the moon. Warm cream and barn-red accents, smudged edges, visible paper grain. The farm has a big red barn with a rooster weathervane, an old green tractor, a tin washtub nest, a mossy stone wall and a reedy pond. Cow is a black-and-white cow with a pink nose, Hen russet brown, Pig pale pink, the sheep a fluffy cream heap, Goose white, Horse a chestnut brown, Cat a marmalade tabby, Mouse grey with big round ears, Owl a pale barn owl with a heart-shaped face. Luna is a small grey wolf pup with a glowing gold star on her head and a soft glow. One tiny yellow chick, Number Six, wanders through the background of every page (in the sheep heap, past the horse’s hooves, in the mouse’s boot, up the hayloft ladder) for children to spot. The child watches from a lit farmhouse window. Calm, cozy, hushed.',
  scenes: [
    'Sunset over a big red barn with a rooster weathervane; the child leaning out of a lit farmhouse window.',
    'A black-and-white cow by the gate, ear twitching; a russet hen counting five chicks, a sixth chick sneaking off.',
    'The hen and chicks in a hay-lined tin washtub; a pink pig fluffing straw.',
    'The pig flopped in straw; a woolly heap of sheep by a mossy stone wall, a yellow chick peeking from the wool.',
    'Sheep blinking in blue light; a white goose tucking her head under her wing by the reedy pond.',
    'The goose a soft white bump on dark water; a chestnut horse swishing his tail in his stall.',
    'The horse’s velvet nose over the stall door; a marmalade cat curling up on a green tractor seat.',
    'The cat with one eye open; a grey mouse in an old boot under a striped sock, making room for the little chick.',
    'The mouse yawning; the chick hopping up the hayloft ladder toward a pale barn owl.',
    'The owl, chick tucked beside her, turning her heart-shaped face toward the farmhouse window where the child stands.',
    'The child whispering goodnight from the window over the whole moonlit farm.',
    'The owl setting the chick into the tin washtub with five others, Hen finally asleep; the child asleep with Luna the star pup at the foot of the bed.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'How should {name} listen to the farm: cup a hand to one ear, or close both eyes?',
      options: [
        {
          icon: '👂',
          label: 'Cup an ear',
          line: '{name} cups a hand to one ear. Listen…',
        },
        {
          icon: '😌',
          label: 'Close both eyes',
          line: '{name} closes both eyes. Listen…',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} whisper to Cat on the tractor: “Sleep tight” or “Sweet dreams”?',
      options: [
        {
          icon: '🌙',
          label: 'Sleep tight',
          line: '“Sleep tight, Cat,” whispers {name}. Now, even quieter…',
        },
        {
          icon: '💤',
          label: 'Sweet dreams',
          line: '“Sweet dreams, Cat,” whispers {name}. Now, even quieter…',
        },
      ],
    },
  ],
} satisfies StarterStory;
