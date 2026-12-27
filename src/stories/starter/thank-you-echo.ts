import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hike, {name}!',
  'Too hot!',
  'TOO HOT!',
  'Grumble, grumble!',
  'Rumble!',
  'Rocks roll!',
  'Shh…',
  'Thank you, sun!',
  'Flowers!',
  'You’re welcome!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}, Lumi and Dream go for a long walk to Echo Canyon. It has tall red walls made of rock.',
  'It’s a hot day. “Too hot!” grumbles Lumi. “My paws hurt!”',
  '“TOO HOT! MY PAWS HURT!” says a giant voice. Who said that? It’s an echo! The sound hits the rock walls and bounces back.',
  '“I’m thirsty!” grumbles Dream. “I’M THIRSTY!” says the echo. Every time they grumble, the echo gets louder!',
  'Soon the grumbles are bouncing all around them. Rumble, rumble, rumble!',
  'The grumbles are so loud that the canyon shakes! Little rocks start to roll down the walls!',
  '“Shh!” says {name}. “The echo says what we say. If we grumble, it grumbles too. Let’s say something nice!”',
  '“Thank you, sun!” calls {name}. “Thank you, sun!” sings the echo. This time it sounds soft and happy, and the rocks stop rolling.',
  'They all call out more thank-yous. It’s like magic! Every time the echo says thank you, a flower opens on the rocks!',
  '“Thank you, echo!” calls Lumi. This time, the echo doesn’t copy. It says, “YOU’RE WELCOME!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny go on a long hike to Echo Canyon, where the red rocks are tall.',
  'It’s a hot day. “Too hot!” grumbles Lumi. “My paws hurt!”',
  'From the canyon walls comes a giant voice: “TOO HOT! MY PAWS HURT!” It’s the echo! The sound hits the rock walls and bounces right back.',
  '“I’m thirsty!” grumbles Dream. “I’M THIRSTY!” booms the echo. Every grumble comes back louder.',
  'Soon grumbles are bouncing all around the canyon, getting bigger and bigger. Rumble, rumble!',
  'The grumbles are so loud that the canyon starts to shake. Little rocks wobble and roll down the walls. Clatter, clatter!',
  '{name} puts a finger to {name}’s lips. “Shh! The echo copies everything we say. Let’s say something nice.”',
  '“Thank you, sun, for being warm!” calls {name}. “THANK YOU, SUN!” sings the echo, gently. And the rocks stop rolling.',
  'Everyone calls out thank-yous. With each one, a flower blooms on the red rocks, until the canyon is full of color!',
  '“Thank you, echo!” calls Lumi. And the echo answers, all by itself: “YOU’RE WELCOME!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny go on a long hike to Echo Canyon, where the red rocks are as tall as castles and the river sparkles far below.',
  'It’s a very hot day, and the path is very long. “Too hot!” grumbles Lumi, panting. “My paws hurt! This is the worst hike ever!”',
  'From the canyon walls comes a giant, booming voice: “TOO HOT! MY PAWS HURT! WORST HIKE EVER!” Everyone jumps. It’s the echo, and it’s loud!',
  '“I’m thirsty!” grumbles Dream. “I’M THIRSTY!” booms the echo. “My backpack is heavy!” “MY BACKPACK IS HEAVY!” Every grumble comes back even louder.',
  'Soon grumbles are bouncing all around the canyon, from wall to wall, getting bigger and grumpier. Rumble, rumble, RUMBLE! A grumpy cloud gathers overhead.',
  'The canyon starts to shake. Little rocks wobble and roll down the walls. Clatter, clatter, clatter! A lizard runs for cover. “Uh-oh,” whispers Dream.',
  '{name} puts a finger to {name}’s lips. “Shh! The echo copies everything we say,” {name} whispers. “What if we gave it something nicer to say?”',
  '{name} takes a breath and calls out, “Thank you, sun, for keeping us warm!” And the echo sings back, softly, “THANK YOU, SUN!” The rocks stop wobbling.',
  '“Thank you, river!” “Thank you, shady tree!” “Thank you, friends!” With every thank-you, a flower blooms on the red rocks, until the whole canyon is full of color.',
  'The grumpy cloud floats away. “Thank you, echo!” calls Lumi. There’s a pause. Then the echo answers, all by itself: “YOU’RE VERY WELCOME!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny go on a long hike to Echo Canyon, where the red rocks are as tall as castles and the river sparkles like a silver ribbon far below.',
  'It’s a very hot day, and the dusty path is very long. “Too hot!” grumbles Lumi, panting. “My paws hurt! This is the worst hike in the history of hikes!”',
  'From the canyon walls comes a giant, booming voice: “TOO HOT! MY PAWS HURT! WORST HIKE EVER!” Everyone jumps a mile. It’s the echo, and it’s very, very loud!',
  '“I’m thirsty!” grumbles Dream. “I’M THIRSTY!” booms the echo. “My backpack is heavy!” “MY BACKPACK IS HEAVY!” Every single grumble comes bouncing back even louder than before.',
  'Soon grumbles are bouncing all around the canyon, from wall to wall, growing bigger and grumpier with every bounce. Rumble, rumble, RUMBLE! A small grumpy cloud gathers overhead.',
  'The canyon starts to shake. Little rocks wobble and roll down the walls. Clatter, clatter, clatter! A lizard scurries for cover under a cactus. “Uh-oh,” whispers Dream, holding her ears.',
  '{name} puts a finger to {name}’s lips. “Shh! The echo copies everything we say,” {name} whispers. “We’ve been feeding it grumbles. What if we gave it something nicer to say?”',
  '{name} takes a deep breath and calls out, “Thank you, sun, for keeping us warm!” And the echo sings back, softly and sweetly, “THANK YOU, SUN!” The rocks stop wobbling.',
  '“Thank you, river!” “Thank you, shady tree!” “Thank you, friends!” With every thank-you, a flower blooms on the red rocks, pink and yellow and blue, until the whole canyon is full of color.',
  'The grumpy cloud floats away, and a cool breeze blows. “Thank you, echo!” calls Lumi. There’s a long pause. Then the echo answers, all by itself: “YOU’RE VERY WELCOME!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny go on a long hike to Echo Canyon, where the red rocks rise as tall as castles and the river sparkles like a silver ribbon far, far below.',
  'It’s a very hot day, and the dusty path seems to go on forever. “Too hot!” grumbles Lumi, panting with tongue out. “My paws hurt! This is the worst hike in the entire history of hikes!”',
  'From the canyon walls comes a giant, booming voice: “TOO HOT! MY PAWS HURT! WORST HIKE EVER!” Everyone jumps a mile into the air. It’s the echo, and it’s very, very loud indeed!',
  '“I’m thirsty!” grumbles Dream. “I’M THIRSTY!” booms the echo. “My backpack is heavy!” “MY BACKPACK IS HEAVY!” “Are we there yet?” “ARE WE THERE YET?” Every single grumble comes bouncing back even louder than before.',
  'Soon grumbles are bouncing all around the canyon, from wall to wall, growing bigger and grumpier with every bounce, like snowballs rolling downhill. Rumble, rumble, RUMBLE! A small, scowling cloud gathers overhead.',
  'The canyon starts to shake. Little rocks wobble and roll down the steep walls. Clatter, clatter, clatter! A lizard scurries for cover under a prickly cactus. “Uh-oh,” whispers Dream, holding her long ears down.',
  '{name} puts a finger to {name}’s lips. “Shh! The echo copies everything we say,” {name} whispers. “We’ve been feeding it grumbles all morning, so it’s full of grumpiness. What if we gave it something nicer to say?”',
  '{name} takes a deep breath and calls out, “Thank you, sun, for keeping us warm!” And the echo sings back, softly and sweetly, like a choir, “THANK YOU, SUN!” The rocks stop wobbling at once.',
  '“Thank you, river, for the sparkles!” “Thank you, shady tree!” “Thank you, friends, for coming with me!” With every thank-you, a flower blooms on the red rocks, pink and yellow and blue, until the whole canyon is bursting with color.',
  'The scowling cloud floats away, and a cool breeze blows through the canyon, smelling of flowers. “Thank you, echo!” calls Lumi. There’s a long, long pause. Then the echo answers, all by itself: “YOU’RE VERY WELCOME!”',
];

export default {
  id: 'thank-you-echo',
  title: 'The Thank-You Echo',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'On a hot hike to Echo Canyon, every grumble comes booming back louder: “TOO HOT! MY PAWS HURT!” Soon the grumbles are so big that the whole canyon starts to rumble.',
  lesson: 'What we put out comes back to us, and saying thank you can change a whole day.',
  artStyle:
    'Sun-baked, dramatic picture-book art in warm watercolor and gouache with towering perspectives: a red-rock canyon with walls as tall as castles, a silver river far below, a dusty winding path, grumbles drawn as jagged gray speech-shapes bouncing wall to wall and growing bigger, a small scowling cloud, pebbles clattering down, a lizard under a cactus, then thank-yous drawn as soft golden ribbons and flowers blooming pink, yellow and blue across the red rocks. Rusty reds, desert gold, sky blue and bright flower colors. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny with a little backpack. Warm, funny and clear.',
  scenes: [
    'A hike to a red-rock canyon with castle-tall walls; the child, Lumi the orange fox and Dream the white bunny with backpacks.',
    'Lumi panting and grumbling on a hot dusty path.',
    'A booming echo bouncing back from the canyon walls; everyone jumping.',
    'Dream grumbling; jagged gray grumble-shapes bouncing back bigger.',
    'Grumbles bouncing wall to wall; a small scowling cloud gathering overhead.',
    'Pebbles clattering down; a lizard hiding under a cactus.',
    'The child with a finger to lips, whispering an idea.',
    'The child calling a thank-you to the sun; a soft golden echo; the rocks stilling.',
    'Flowers blooming across the red rocks with each thank-you.',
    'The cloud drifting away; Lumi calling out; the echo answering “You’re welcome!”',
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
      ask: 'What should {name} shout to test the echo: “Hello!” or a silly “Banana!”?',
      options: [
        {
          icon: '👋',
          label: 'Hello!',
          line: '“Hello!” calls {name}. “HELLO!” booms the echo. But then the others start grumbling again.',
        },
        {
          icon: '🍌',
          label: 'Banana!',
          line: '“Banana!” calls {name}. “BANANA!” booms the echo. But then the others start grumbling again.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'Where should {name} help everyone wait safely: behind a big boulder, or behind a big tree?',
      options: [
        {
          icon: '🪨',
          label: 'Behind a boulder',
          line: '{name} leads everyone behind a big boulder, where it’s quiet and safe.',
        },
        {
          icon: '🌳',
          label: 'Behind a tree',
          line: '{name} leads everyone behind a big tree, where it’s quiet and safe.',
        },
      ],
    },
  ],
} satisfies StarterStory;
