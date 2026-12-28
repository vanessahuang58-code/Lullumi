import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Show day, {name}!',
  'Flutter, tummy!',
  'Butterflies out!',
  'So many!',
  'Catch them!',
  'Up, Dream!',
  'Curtain time!',
  'Slow breath…',
  'Dance together!',
  'Hello, butterfly!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Today is the big show! {name} is going to dance. Lumi and Dream will dance too.',
  '{name} is nervous. {name}’s tummy feels funny, like there are butterflies in it! Flutter, flutter!',
  'It’s time to sing a warm-up song. {name} opens wide to sing. Out fly real butterflies!',
  'Now there are butterflies all over! They land on the teacher’s glasses!',
  'Lumi tries to catch them in a hat. But more and more come out!',
  'The butterflies pick Dream up by the ears! Up she floats! “Help!”',
  'Then the music starts, and the curtain opens. Everyone is looking! The butterflies flap very fast!',
  '{name}’s heart is going very fast too. So {name} takes a slow breath. In… and out. The butterflies slow down!',
  'Now the butterflies float softly around {name}. {name} dances, and they dance too!',
  'Everyone claps! Then a butterfly flies out of the teacher’s hat. The teacher was nervous too!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Today is the big spring show. {name} is going to dance as a sunflower, with Lumi the fox and Dream the bunny.',
  'Backstage, {name}’s tummy feels funny. Flutter, flutter, flutter. It feels like butterflies are inside.',
  '{name} opens wide to sing a warm-up song. Out flies a butterfly! Then another, and another!',
  'Soon there are butterflies everywhere: on the curtains, on the piano and on the teacher’s glasses!',
  'Lumi tries to catch them in a top hat. But every time Lumi gets one, two more flutter out!',
  'A big swirl of butterflies picks Dream up by the ears and floats her up to the ceiling. “Wheee… help!”',
  'Then the music starts and the curtain opens. Everyone is watching! The butterflies flap faster and faster.',
  '{name} notices something. The butterflies flap just as fast as {name}’s heart. So {name} breathes slowly. In… and out.',
  'The butterflies slow down and float gently around {name}, like a sparkly costume. {name} dances, and they dance too!',
  'Everyone claps and cheers. Then the teacher bows, and a little butterfly flutters out of her hat. She was nervous too!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Today is the big spring show at school. {name} is going to dance as a sunflower, with Lumi the fox as a bumblebee and Dream the bunny as a raindrop. Everyone’s families are coming.',
  'Backstage, {name}’s tummy starts to feel funny. Flutter, flutter, flutter. “It feels like I have butterflies in my tummy,” {name} whispers. Lumi nods. “That’s called nerves.”',
  '{name} opens wide to sing a warm-up song. “La la…” Out flies a bright yellow butterfly! Then a blue one, and an orange one, and a purple one with spots!',
  'Soon there are butterflies everywhere backstage. They land on the curtains, they tap on the piano keys and they sit in a row on the teacher’s glasses. “Goodness!” she says.',
  'Lumi tries to catch them in a magician’s top hat. But it’s no use. Every time Lumi catches one butterfly, two more flutter out of {name}’s tummy and fly away!',
  'Then a big swirl of butterflies picks Dream up by her long ears and floats her all the way up to the ceiling. “Wheee… oh dear… help!” squeaks Dream, dangling like a balloon.',
  'Just then, the music starts and the curtain opens. All the families are watching! The butterflies flap faster and faster, and {name}’s tummy flutters harder than ever.',
  '{name} notices something. The butterflies flap just as fast as {name}’s heart is beating. So {name} puts a hand on {name}’s tummy and breathes slowly. In… two, three. Out… two, three.',
  'The butterflies slow down. They float gently down and swirl around {name} like a sparkly, fluttering costume. Dream drifts down too. {name} begins to dance, and the butterflies dance too!',
  'Everyone claps and cheers. It’s the most beautiful show ever! Then the teacher takes a bow, and a little butterfly flutters out from under her hat. She was nervous too!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Today is the big spring show at school. {name} is going to dance as a sunflower, with Lumi the fox as a buzzy bumblebee and Dream the bunny as a raindrop. All the families are coming, and the hall is already filling up.',
  'Backstage, {name}’s tummy starts to feel funny. Flutter, flutter, flutter. “It feels like I have butterflies in my tummy,” {name} whispers. Lumi nods wisely. “That’s called nerves. Everyone gets them.”',
  '{name} opens wide to sing a little warm-up song. “La la la…” And out flies a bright yellow butterfly! Then a blue one, then an orange one, then a purple one with silver spots!',
  'Soon there are butterflies everywhere backstage. They land on the velvet curtains, they tap-dance on the piano keys and they sit in a neat row along the teacher’s glasses. “Goodness gracious!” she says, peering through wings.',
  'Lumi tries to catch them in a magician’s top hat. But it’s no use at all. Every time Lumi catches one butterfly, two more flutter out of {name}’s tummy and fly off in different directions!',
  'Then a big swirl of butterflies picks Dream up by her long ears and floats her all the way up to the ceiling. “Wheee… oh dear… somebody help!” squeaks Dream, dangling up there like a fluffy balloon.',
  'Just then, the music starts and the curtain swishes open. All the families are watching! The butterflies flap faster and faster, and {name}’s tummy flutters harder than ever before.',
  '{name} notices something important. The butterflies are flapping exactly as fast as {name}’s heart is beating. So {name} puts a hand on {name}’s tummy and breathes slowly. In… two, three. Out… two, three.',
  'The butterflies slow down. They float gently down and swirl around {name} like a sparkly, fluttering costume of every color. Dream drifts softly down too. {name} begins to dance, and the butterflies dance right along!',
  'Everyone claps and cheers. It’s the most beautiful show the school has ever seen! Then the teacher steps forward to take a bow, and a little butterfly flutters out from under her hat. She was nervous too!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Today is the big spring show at school. {name} is going to dance as a sunflower, with Lumi the fox as a buzzy bumblebee and Dream the bunny as a shiny raindrop. All the families are coming, and the hall is already filling up with chattering grown-ups and squeaky chairs.',
  'Backstage, {name}’s tummy starts to feel funny. Flutter, flutter, flutter. “It feels like I have butterflies in my tummy,” {name} whispers. Lumi nods wisely, antennae bobbing. “That’s called nerves. Everyone gets them, even grown-ups.”',
  '{name} opens wide to sing a little warm-up song. “La la la…” And out flies a bright yellow butterfly! Then a blue one, then an orange one, then a purple one with silver spots, then a tiny green one no bigger than a fingernail!',
  'Soon there are butterflies everywhere backstage. They land on the red velvet curtains, they tap-dance on the piano keys and they sit in a neat row along the teacher’s glasses. “Goodness gracious me!” she says, peering out through a fluttering wall of wings.',
  'Lumi tries to catch them in a magician’s top hat, leaping and swooping. But it’s no use at all. Every time Lumi catches one butterfly, two more flutter out of {name}’s tummy and fly off in completely different directions!',
  'Then a big swirl of butterflies picks Dream up by her long ears and floats her all the way up to the ceiling, past the lights. “Wheee… oh dear… somebody help!” squeaks Dream, dangling up there like a fluffy white balloon.',
  'Just then, the music starts and the curtain swishes open. All the families are watching, and somebody’s grandpa is already waving! The butterflies flap faster and faster, and {name}’s tummy flutters harder than it ever has before.',
  '{name} notices something important. The butterflies are flapping exactly as fast as {name}’s heart is beating. They aren’t trying to ruin anything. They’re just excited. So {name} puts a hand on {name}’s tummy and breathes slowly. In… two, three. Out… two, three.',
  'The butterflies slow down. They float gently down and swirl around {name} like a sparkly, fluttering costume of every color in the rainbow. Dream drifts softly down onto the stage too. {name} begins to dance, and the butterflies dance right along, in loops and spirals.',
  'Everyone claps and cheers and stamps their feet. It’s the most beautiful show the school has ever seen! Then the teacher steps forward to take a bow, lifts her hat, and a little butterfly flutters out from underneath it. She was nervous too!',
];

export default {
  id: 'tummy-butterflies',
  title: 'The Tummy Butterflies',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'On the day of the big show, {name}’s tummy feels fluttery, and then real butterflies start flying out! Soon they’re everywhere, and the curtain is about to open.',
  lesson: 'Nervous feelings are normal; slow breaths help, and nerves can even help us shine.',
  artStyle:
    'Bright, whimsical picture-book art in luminous watercolor and colored pencil with a sense of swirling motion: a school hall backstage with red velvet curtains, a piano, kids in costumes (a sunflower, a bumblebee, a raindrop), hundreds of colorful butterflies of every size pouring out of a child’s mouth, sitting in a row on a teacher’s glasses, tap-dancing on piano keys, lifting a bunny up to the ceiling by her ears, and finally swirling around a dancing child like a living costume on a spotlit stage, a teacher with a butterfly under her hat. Sunny yellows, sky blues, petal pinks and warm stage gold. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Joyful, gentle and clear.',
  scenes: [
    'A busy school hall before the spring show; the child in a sunflower costume, Lumi the orange fox as a bumblebee, Dream the white bunny as a raindrop.',
    'Backstage, the child holding a fluttery tummy; Lumi explaining nerves.',
    'The child singing a warm-up; colorful butterflies flying out one after another.',
    'Butterflies everywhere backstage: on curtains, piano keys and in a row on the teacher’s glasses.',
    'Lumi leaping with a top hat to catch butterflies as more flutter out.',
    'A swirl of butterflies lifting Dream by her ears up to the ceiling.',
    'The curtain opening on a full hall of families; butterflies flapping wildly.',
    'The child with a hand on tummy, breathing slowly; the butterflies beginning to slow.',
    'The child dancing in a spotlight wrapped in a swirling costume of butterflies; Dream drifting down.',
    'Families cheering; the teacher bowing as a little butterfly flutters out from under her hat.',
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
      ask: 'What should {name} say to the first butterfly: “Shoo!” or “Hello”?',
      options: [
        {
          icon: '👋',
          label: 'Say hello',
          line: '“Hello, little butterfly,” says {name}. It does a happy loop-the-loop.',
        },
        {
          icon: '💨',
          label: 'Say shoo',
          line: '“Shoo!” says {name}. But the butterfly just flutters off and brings its friends.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What should {name} hold for a brave feeling: Lumi’s paw, or Dream’s soft ear?',
      options: [
        {
          icon: '🦊',
          label: 'Lumi’s paw',
          line: '{name} holds Lumi’s warm paw tight. Lumi gives a little squeeze back.',
        },
        {
          icon: '🐰',
          label: 'Dream’s ear',
          line: '{name} reaches up and holds the tip of Dream’s soft ear as she floats.',
        },
      ],
    },
  ],
} satisfies StarterStory;
