import type { PageTexts, StarterStory } from './types';

/** Ages 4-5 at the hardest level and ages 6-7 at the easiest share these words. */
const fourToFiveChallenging: PageTexts = [
  'Every morning at the Howling Peaks, Luna the star pup howls, “Aroo!” and the mountains howl back, “Aroo-roo-roo!” But today, nothing comes back. Luna’s echo is missing! So {name}, Lumi the fox and Dream the bunny come to help.',
  'They pull a sled up the snowy mountain path. Mountain goats leap from rock to rock. “Hello!” shouts {name}. “Hello-ello-ello!” say the mountains. Other echoes are fine. Only Luna’s is missing.',
  'At the top of the path lives Old Goat, the keeper of the echoes. He has a long white beard. “Every echo lives in Echo Canyon,” he says. “Go and look there.”',
  'Echo Canyon has walls of shiny blue ice. Hundreds of echoes bounce around like little bubbles of light. They copy everything: giggles, footsteps, even Dream’s hiccups!',
  'Luna howls, “Aroo!” But nothing comes back. They look behind the icicles. They look in the little caves. No Luna echo anywhere. Luna’s tail droops.',
  'At the end of the canyon is a giant pile of soft new snow, from last night’s snowfall. Dream hops in and sinks up to her ears! Everything there is very, very quiet.',
  'Then {name} notices something. When anyone talks near the soft snow, the sound just goes fff, and disappears. “Soft snow swallows sounds!” says {name}. “Luna’s echo must be stuck in there!”',
  'There’s too much snow to dig. Then {name} grins. “Sleds!” They whoosh down the snow pile again and again, pushing the snow away, until a smooth ice wall shines underneath.',
  'Luna takes a deep breath. “Aroo!” And back it comes: “AROO-ROO-ROO!” Luna’s little echo pops out, sparkling, and bounces everywhere. All the echoes join in. The whole mountain sings!',
  'Back home, Luna can’t stop smiling. But a tiny bit of echo came home stuck in Dream’s ear. At dinner, Dream sneezes, “Achoo!” and the echo says, “Choo-choo-choo!” Everyone laughs, even {name}.',
];

/** Ages 6-7 at the middle level and ages 8-9 at the easiest share these words. */
const sixToSevenHarder: PageTexts = [
  'Every morning at the Howling Peaks, Luna the star pup howls, “Aroo!” and the mountains howl back, “Aroo-roo-roo!” But today, nothing comes back at all. Luna’s echo is missing! So {name}, Lumi the fox and Dream the bunny rush over to help.',
  'They pull a wooden sled up the snowy mountain path. Mountain goats leap from rock to rock. “Hello!” shouts {name}. “Hello-ello-ello!” answer the mountains. The other echoes are fine. Only Luna’s is missing.',
  'At the top of the path lives Old Goat, the keeper of the echoes. He has a long white beard and very wise eyes. “Every echo lives in Echo Canyon,” he says. “Go and look for Luna’s there.”',
  'Echo Canyon has tall walls of shiny blue ice. Hundreds of echoes bounce around like little bubbles of light. They copy everything they hear: giggles, footsteps, and even Dream’s hiccups!',
  'Luna howls, “Aroo!” But nothing comes back. They look behind the long icicles. They peek into the little caves. There’s no Luna echo anywhere. Luna’s tail droops, and her stars dim.',
  'At the end of the canyon is a giant pile of soft, fluffy new snow from last night’s snowfall. Dream hops in and sinks right up to her ears! Everything there is very, very quiet.',
  'Then {name} notices something. When anyone talks near the soft snow, the sound just goes fff, and disappears. “Soft snow swallows sounds!” says {name}. “Luna’s echo must be stuck in there!”',
  'There’s far too much snow to dig. Then {name} grins. “Sleds!” They whoosh down the snow pile again and again, pushing the snow away each time, until a smooth ice wall shines underneath.',
  'Luna takes a deep breath. “Aroo!” And back it comes: “AROO-ROO-ROO!” Luna’s little echo pops out, sparkling, and bounces all over. Then all the echoes join in. The whole mountain sings!',
  'Back home, Luna can’t stop smiling. But a tiny bit of echo came home stuck in Dream’s ear. At dinner, Dream sneezes, “Achoo!” and the echo says, “Choo-choo-choo!” Everyone laughs, especially {name}.',
];

/** Ages 6-7 at the hardest level and ages 8-9 at the middle level share these words. */
const sixToSevenChallenging: PageTexts = [
  'Every morning at the Howling Peaks, Luna the star pup howls, “Aroo!” and the mountains happily howl back, “Aroo-roo-roo!” But today, nothing comes back at all, not even a whisper. Luna’s echo is missing! So {name}, Lumi the fox and Dream the bunny rush over to help find it.',
  'They pull a wooden sled up the steep, snowy mountain path. Mountain goats leap from rock to rock above them. “Hello!” shouts {name}. “Hello-ello-ello!” answer the mountains. So the other echoes are fine. Only Luna’s is missing.',
  'At the very top of the path lives Old Goat, the keeper of the echoes. He has a long white beard that blows in the wind and very wise eyes. “Every echo in these mountains lives in Echo Canyon,” he says slowly. “Go and look for Luna’s there.”',
  'Echo Canyon has tall walls of shiny blue ice, smooth as glass. Hundreds of echoes bounce around inside, like little bubbles of light. They copy everything they hear: giggles, footsteps, sniffles, and even Dream’s hiccups, which makes Dream hiccup even more!',
  'Luna howls her best howl. “Aroo!” But nothing comes back. They look behind the long, dripping icicles. They peek into all the little caves. There’s no Luna echo anywhere. Luna’s tail droops, and the stars in her fur grow dim.',
  'At the far end of the canyon is a giant pile of soft, fluffy new snow from last night’s snowfall. Dream hops in to look and sinks right up to her ears! Everything around the snow pile is very, very quiet.',
  'Then {name} notices something that nobody else has. When anyone talks near the soft snow, the sound just goes fff, and disappears. “Soft snow swallows sounds!” says {name}. “Luna’s echo must be stuck in there and can’t bounce back!”',
  'There’s far too much snow to dig with paws. Then {name} grins and points at the sled. “Sleds!” They whoosh down the snow pile again and again, pushing more snow away each time, until a smooth, shiny ice wall gleams underneath.',
  'Luna takes the deepest breath of her life. “Aroo!” And back it comes: “AROO-ROO-ROO!” Luna’s little echo pops out, sparkling, and bounces all over the canyon. Then all the other echoes join in. The whole mountain sings!',
  'Back home, Luna can’t stop smiling and wagging. But a tiny bit of echo came home stuck in Dream’s ear. At dinner, Dream sneezes, “Achoo!” and the echo says, “Choo-choo-choo!” Everyone laughs, especially {name}.',
];

export default {
  id: 'luna-and-the-missing-echo',
  title: 'Luna and the Missing Echo',
  mood: 'daytime',
  genre: 'adventure',
  blurb:
    'Every morning, Luna the star pup howls and the Howling Peaks howl back. But today her echo is missing! You, Lumi and Dream climb the snowy mountains to find it.',
  lesson:
    'When something goes missing, look and listen carefully: the clue is often in the quietest place.',
  artStyle:
    'Crisp, airy mountain adventure picture-book art with glittering snow and ice textures and dramatic heights: jagged snowy peaks, leaping mountain goats, a wise old goat with a long white beard, a canyon of shining blue ice walls, echoes drawn as little bouncing bubbles of light, long icicles and small caves, a giant pile of fluffy snow, a wooden sled whooshing down. Icy blues, soft whites and starry silver, with warm reds. Luna is a small grey wolf pup with a glowing gold star on her head and twinkling stars in her fur; Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Brave, bright and playful.',
  scenes: [
    'Snowy Howling Peaks: Luna the star pup howling with no echo, ears drooping; the child, Lumi the orange fox and Dream the white bunny arriving to help.',
    'The friends pulling a sled up a snowy mountain path, mountain goats leaping above; the child shouting hello.',
    'Old Goat, keeper of the echoes, with a long white beard, pointing the way.',
    'Echo Canyon: tall blue ice walls and hundreds of echoes like bouncing bubbles of light; Dream hiccupping.',
    'The friends searching behind long icicles and in little caves; Luna’s tail drooping.',
    'A giant pile of soft new snow at the end of the canyon; Dream sunk in it up to her ears.',
    'The child noticing a sound going “fff” and vanishing into the soft snow.',
    'The friends whooshing down the snow pile on a sled, pushing snow away to reveal a shining ice wall.',
    'Luna howling and her sparkling echo bouncing out, all the echoes singing.',
    'At home at dinner: Dream sneezing and a tiny echo going “choo-choo-choo”; everyone laughing.',
  ],
  text: {
    '2-3': {
      simple: [
        'Aroo! No echo!',
        'Up the snow!',
        'Old Goat. Hello!',
        'Echoes! Bounce!',
        'Where is it?',
        'Snow! Sink!',
        'Shh! Fff…',
        'Sled! Whoosh!',
        'AROO-ROO-ROO!',
        'Achoo! Choo-choo, {name}!',
      ],
      harder: [
        'Luna howls. No echo comes back!',
        'The friends go up the mountain.',
        'Old Goat says, “Look in the canyon.”',
        'Echoes bounce like bubbles!',
        'No echo for Luna anywhere.',
        'A big pile of soft snow!',
        '{name} says, “Snow eats sounds!”',
        'They sled and push the snow away.',
        'AROO! The echo is back!',
        'Achoo! Choo-choo! Ha ha, {name}!',
      ],
      challenging: [
        'Luna howls, but today her echo doesn’t come back!',
        'The friends pull a sled up the snowy mountain.',
        'Old Goat says, “Echoes live in Echo Canyon.”',
        'Echoes bounce like bubbles and copy giggles!',
        'Luna howls. Nothing comes back. Where is it?',
        'Dream sinks in a big pile of soft snow!',
        '{name} says, “Soft snow swallows sounds!”',
        'Whoosh! They sled the snow away. Ice!',
        'AROO-ROO-ROO! Luna’s echo pops out!',
        'At dinner, Dream sneezes. Choo-choo! Ha, {name}!',
      ],
    },
    '4-5': {
      simple: [
        'When you shout in the mountains, the sound comes back to you. That’s an echo! Luna the star pup howls, but today no echo comes back.',
        '{name}, Lumi the fox and Dream the bunny want to help her find it. They pull a sled up the mountain. “Hello!” shouts {name}. “Hello-ello!” say the mountains.',
        'They ask Old Goat. “All the echoes live in Echo Canyon,” he says. “Go and look there!”',
        'The canyon has walls made of ice. Echoes bounce all around, like little bubbles of light! They say every sound you make.',
        'Luna howls. “Aroo!” But her echo isn’t here. They look and look for it. Luna is sad.',
        'Then they see a very big pile of soft snow. Dream hops into it. She goes in all the way up to her ears!',
        '{name} shouts at the snow, but no sound comes back. “Soft snow stops sounds! Luna’s echo is stuck under there!”',
        '“Let’s push the snow away with our sled!” says {name}. They slide down again and again. Now the hard ice shows. Sounds can bounce again!',
        'Luna howls again. “Aroo!” “AROO-ROO-ROO!” say the mountains. Her echo is back!',
        'At dinner, Dream sneezes. “Achoo!” “Choo-choo-choo!” says a little echo in her ear. It came home with them! Everyone laughs.',
      ],
      harder: [
        'Every morning, Luna the star pup howls and the mountains howl back. That’s an echo, a sound that bounces off the mountain and comes back. But today, her echo is missing!',
        '{name}, Lumi and Dream pull a sled up the snowy path. “Hello!” shouts {name}. “Hello-ello!” say the mountains.',
        'Old Goat, the keeper of echoes, strokes his beard. “All echoes live in Echo Canyon. Look there.”',
        'Echo Canyon has walls of blue ice. Hundreds of echoes bounce like bubbles of light, copying every sound!',
        'Luna howls, but nothing comes back. They look behind icicles and in caves. Luna’s tail droops. “Where could it be?” she whispers.',
        'At the end of the canyon is a giant pile of soft new snow. Dream hops in and sinks to her ears!',
        '{name} notices that sounds near the snow just disappear. “Soft snow swallows sounds! The echo’s stuck!” Sounds bounce off hard things, like rock and ice, but soft snow traps them.',
        '“Sleds!” says {name}. They whoosh down the snow pile again and again, until shiny ice shows through. Hard ice is just right for bouncing sounds.',
        'Luna howls, “Aroo!” Back comes, “AROO-ROO-ROO!” Her echo bounces out, and the whole mountain sings!',
        'At dinner, Dream sneezes, “Achoo!” A tiny echo in her ear says, “Choo-choo-choo!” Everyone laughs!',
      ],
      challenging: fourToFiveChallenging,
    },
    '6-7': {
      simple: fourToFiveChallenging,
      harder: sixToSevenHarder,
      challenging: sixToSevenChallenging,
    },
    '8-9': {
      simple: sixToSevenHarder,
      harder: sixToSevenChallenging,
      challenging: [
        'Every morning at the Howling Peaks, Luna the star pup climbs onto her favorite rock and howls, “Aroo!” and the mountains happily howl back, “Aroo-roo-roo!” But today, nothing comes back at all, not even a whisper. Luna’s echo is missing! So {name}, Lumi the fox and Dream the bunny rush over, scarves flapping, to help find it.',
        'They pull a wooden sled up the steep, snowy mountain path, puffing little clouds of breath. Mountain goats leap from rock to rock high above them. “Hello!” shouts {name}. “Hello-ello-ello!” answer the mountains. So the other echoes are perfectly fine. Only Luna’s is missing.',
        'At the very top of the path lives Old Goat, the keeper of the echoes. He has a long white beard that flutters in the wind and very wise, twinkly eyes. “Every echo in these mountains lives in Echo Canyon,” he says slowly. “If Luna’s echo is anywhere, it will be there.”',
        'Echo Canyon has tall walls of shiny blue ice, smooth as a mirror. Hundreds of echoes bounce around inside, like little bubbles of light. They copy everything they hear: giggles, footsteps, sniffles, and even Dream’s hiccups, which only makes Dream hiccup even more!',
        'Luna howls her very best howl. “Aroo!” But nothing comes back. They search behind the long, dripping icicles. They peek into every one of the little caves. There’s no Luna echo anywhere. Luna’s tail droops, and the stars in her fur grow dim.',
        'At the far end of the canyon is a giant pile of soft, fluffy new snow, left behind by last night’s snowfall. Dream hops in to take a look and sinks right up to her ears! Everything around the snow pile is strangely, completely quiet.',
        'Then {name} notices something that nobody else has. When anyone talks near the soft snow, the sound doesn’t bounce. It just goes fff, and disappears. “Soft snow swallows sounds!” says {name}. “Luna’s echo must be stuck in there, and it can’t bounce back!”',
        'There’s far too much snow to dig with paws. Then {name} grins and points at the sled. “Sleds!” They whoosh down the snow pile again and again, laughing, pushing more and more snow away each time, until a smooth, shiny ice wall gleams underneath.',
        'Luna takes the deepest breath of her whole life. “Aroo!” And back it comes, loud and clear: “AROO-ROO-ROO!” Luna’s little echo pops out, sparkling, and bounces joyfully all over the canyon. Then all the other echoes join in. The whole mountain sings!',
        'Back home, Luna can’t stop smiling and wagging. But it turns out a tiny bit of echo came home stuck in Dream’s ear. At dinner, Dream sneezes, “Achoo!” and the echo says, “Choo-choo-choo!” Everyone laughs until their tummies hurt, especially {name}.',
      ],
    },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'What should {name} shout next to the mountains: “Good morning!” or {name}’s very own name?',
      options: [
        {
          icon: '👋',
          label: '“Good morning!”',
          line: '“Good morning!” shouts {name}. “Morning-orning-orning!” say the mountains, one after another.',
        },
        {
          icon: '📣',
          label: 'Shout my name',
          line: '“{name}!” shouts {name}. And the mountains shout “{name}! {name}! {name}!” right back.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} howl with Luna: a great big “AROOO!” or a tiny little “yip”?',
      options: [
        {
          icon: '🐺',
          label: 'A big AROOO',
          line: '{name} howls a great big “AROOO!” and the mountains howl it back, even bigger.',
        },
        {
          icon: '🐶',
          label: 'A tiny yip',
          line: '{name} gives a tiny “yip!” A tiny echo yips back. Luna thinks it’s the cutest thing ever.',
        },
      ],
    },
  ],
} satisfies StarterStory;
