import type { PageTexts, StarterStory } from '../types';

// Told quietly and slowly, like a lullaby: short lines, soft sounds and a
// "hush" that comes back, for the first night Luna spent on the ground.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Far away, a star. Hush.',
  'Little Luna peeks down.',
  'Oops! Down, down, down.',
  'Plop. Soft grass.',
  'A glow! {name} sees it.',
  'Hello, little light. Scared?',
  '“I fell. I want home.”',
  'My star is far away.',
  'A ladder? Too short.',
  'Luna hums. Star path!',
  'Home is up there.',
  'Goodbye is hard.',
  'Her star twinkles.',
  'Luna helps a lost moth.',
  'Goodnight, star.',
  'Hush. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Far, far away, up past the moon, there’s a little star. A pup made of light sleeps next to it. Her name is Luna.',
  'Luna likes to look down from the sky. She sees a meadow. She sees a small window, and a child is inside.',
  'One night, she leans over too far. Oh no! Luna falls out of the sky. She falls slowly, like snow.',
  'Plop! Luna lands in the soft grass. Everything is so big here. And now the sky is so far away.',
  '{name} looks out the window and sees a little light in the grass. It goes on and off, on and off. What is it?',
  '{name} goes outside to see. “Hello, little light,” says {name}. It’s Luna! She’s very scared.',
  '“I fell down,” says Luna. “I want to go home. But I’m not scared!” Her star blinks. It always blinks when she says something that isn’t true.',
  '“See that little star? That’s my home,” says Luna. “It’s really very big. It just looks small because it’s so far away.”',
  '{name} gets a ladder, so that Luna can climb up to the sky. But the ladder is too short.',
  'Then Luna hums a song. The stars hear it, and they line up to make a path of light!',
  'The path goes all the way up to her star. Now Luna can go home! She puts one paw on it. Then she looks back at {name}.',
  'Luna starts to cry. She wants to go home, but she doesn’t want to say goodbye to {name}. “I’m fine,” says Luna. Blink, blink goes her star.',
  'Then her big star shines down on her. It’s like it says, “I’m always here. You can look up and see me every night.”',
  'So Luna stays here with {name} for now. That same night, Luna meets a lost moth. She makes a path of stars to help it get home.',
  'Now every night, Luna looks up at the sky. “Goodnight, star,” she says. And her star blinks back at her.',
  'Luna didn’t have to say goodbye. She just says goodnight. Goodnight, Luna. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Far, far away, past the moon and past the clouds, there is a little star. Hush. Beside it sleeps a pup made of starlight. Her name is Luna.',
  'Luna loves to peek over the edge of the sky. Down below are tiny lights, a silver meadow, and one small window with a child inside.',
  'One night, Luna leans a little too far. Oh! Down she tumbles, slowly, softly, like a snowflake. Down, and down, and down.',
  'Plop. She lands in a meadow of cool silver grass. Hush. Everything here is so big, and the sky is so far up.',
  'In the small window, {name} sees a glow in the grass. A little light, blinking on and off, like a firefly that’s lost.',
  '{name} tiptoes out in pajamas, with a blanket. “Hello, little light,” whispers {name}. Luna’s star patch flickers. She is scared.',
  'Slowly, Luna creeps closer. “I fell,” she whispers. “I want to go home.” She looks up. Her star is so small. “I’m not scared,” she adds. Her star patch flickers: flick, flick. It always does that when she isn’t telling the whole truth.',
  '“Every star is a sun, did you know?” says Luna. “Mine is just very, very far away. That’s why it looks so tiny from here.”',
  '{name} brings a ladder. Too short. {name} ties a lantern to a kite. Not high enough. The sky is very big.',
  'Then Luna hums her sleepy little hum. The stars lean in to listen. She joins them with lines of light, one, two, three, into a shining path.',
  'The star path goes all the way up, up, up to her star. Luna can go home. She puts one paw on it. Then she looks back at {name}.',
  'Luna’s eyes fill up with tears. Saying goodbye is the hardest thing in the world. “I’m fine,” she says. Flick, flick.',
  'Up above, her star twinkles, bright and steady. As if it is saying, “I will always be here. Every night. Just look up.”',
  'So Luna stays in the meadow, for now. That very night, she draws a star path for a lost little moth, and it finds its way home.',
  'Every night after that, Luna looks up and whispers, “Goodnight, star.” And every night, her star twinkles back.',
  'It isn’t goodbye. It’s goodnight. Hush now. Goodnight, Luna. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Far, far away, past the moon and past the clouds and past the place where the wind stops, there is a little star. Hush. Beside it sleeps a pup made of starlight. Her name is Luna.',
  'Luna loves to peek over the edge of the sky. Down below are tiny lights, a silver meadow, a winding river, and one small window with a child inside, getting ready for bed.',
  'One night, Luna leans just a little too far. Oh! Down she tumbles, slowly and softly, the way a snowflake falls. Down, and down, and down, past the moon, past the clouds.',
  'Plop. She lands in a meadow of cool silver grass. Hush. Everything here is so big. The flowers are taller than she is, and the sky is very, very far up.',
  'In the small window, {name} sees a glow in the grass. A little light, blinking on and off, on and off, like a firefly that has lost its way.',
  '{name} tiptoes out in pajamas, holding a soft blanket. “Hello, little light,” whispers {name}. Luna’s star patch flickers quickly. She is frightened, and very far from home.',
  'Slowly, slowly, Luna creeps closer. “I fell,” she whispers. “I want to go home.” She looks up at the sky. Her star is only a tiny speck. “I’m not scared,” she adds. Her star patch flickers: flick, flick. It always does that when she isn’t telling the whole truth.',
  '“Every star is a sun, did you know?” says Luna softly. “A big, bright sun. Mine is just very, very far away. That’s why it looks so tiny from here.”',
  '{name} brings a ladder. It is much too short. {name} ties a lantern to a kite and lets out all the string. Still not high enough. The sky is very, very big.',
  'Then Luna hums her sleepy little hum. The stars lean in to listen. And with lines of soft light she joins them, one, two, three, four, like dot-to-dot, into a long, shining path.',
  'The star path curls all the way up, up, up to her star. Luna can go home now. She puts one paw on the first step. Then she stops, and looks back at {name}.',
  'Luna’s eyes fill up with tears. Saying goodbye, even to someone she just met, is the hardest thing in the whole world for Luna. “I’m fine,” she says. Flick, flick.',
  'Up above, her star twinkles, bright and steady and warm. It is as if it is saying, “I will always be here. Every single night. All you have to do is look up.”',
  'So Luna stays in the silver meadow, for now. That very night, she draws a star path for a lost little moth, and the moth flutters all the way home.',
  'Every night after that, Luna looks up and whispers, “Goodnight, star.” And every night, without fail, her star twinkles back.',
  'Because it isn’t goodbye. It’s goodnight, and goodnight always comes with a good morning. Hush now. Goodnight, Luna. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Far, far away, past the moon and past the clouds and past the place where even the wind stops blowing, there is a little star. Hush. Beside it, curled up like a sleeping kitten, is a pup made of starlight. Her name is Luna.',
  'Luna loves to peek over the edge of the sky. Down below are tiny lights, a silver meadow, a winding river like a ribbon, and one small window with a child inside, getting ready for bed.',
  'One night, Luna leans just a little bit too far. Oh! Down she tumbles, slowly and softly, the way a snowflake falls when there is no wind. Down, and down, and down, past the moon, past the clouds.',
  'Plop. She lands in a meadow of cool silver grass. Hush. Everything here is so big. The flowers are taller than she is, the crickets are loud, and the sky is very, very far up.',
  'In the small window, {name} sees a glow in the grass. A little light, blinking on and off, on and off, like a firefly that has somehow lost its way.',
  '{name} tiptoes out in pajamas, holding a soft blanket. “Hello, little light,” whispers {name}, kneeling down. Luna’s star patch flickers quickly. She is frightened, and she is very far from home.',
  'Slowly, slowly, Luna creeps closer to the blanket. “I fell,” she whispers. “I want to go home.” She looks up at the enormous sky. Her star is only a tiny speck. “I’m not scared,” she adds. Her star patch flickers: flick, flick. It always does that when she isn’t telling the whole truth.',
  '“Every star is a sun, did you know?” says Luna softly. “A big, bright, warm sun. Mine is just very, very far away. That’s why it looks so tiny from here, like a crumb of light.”',
  '{name} brings a ladder from the shed. It is much, much too short. {name} ties a lantern to a kite and lets out every bit of string. Still not nearly high enough. The sky is very, very big.',
  'Then Luna hums her sleepy little hum. The stars lean in to listen. And with lines of soft light she joins them together, one, two, three, four, like dot-to-dot, into a long, shining path.',
  'The star path curls all the way up, up, up to her own little star. Luna can go home now. She puts one paw on the first glowing step. Then she stops, and looks back at {name}.',
  'Luna’s eyes fill up with tears. Saying goodbye, even to someone she has only just met, is the very hardest thing in the whole world for Luna. “I’m fine,” she says. Flick, flick.',
  'Up above, her star twinkles, bright and steady and warm. It is as if it is saying, “I will always be here, Luna. Every single night. All you ever have to do is look up.”',
  'So Luna stays in the silver meadow, for now. That very same night, she draws a star path for a lost little moth, and the moth flutters along it all the way home.',
  'Every night after that, Luna looks up and whispers, “Goodnight, star.” And every night, without ever once forgetting, her star twinkles back.',
  'Because it isn’t goodbye. It’s goodnight, and goodnight always comes with a good morning. Hush now. Goodnight, Luna. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Far, far away, past the moon and past the clouds and past the place where even the wind stops blowing, there is a little star. Hush. Beside it, curled up like a sleeping kitten in a basket, is a pup made entirely of starlight. Her name is Luna.',
  'Luna loves to peek over the edge of the sky. Down below are tiny lights, a silver meadow, a winding river like a ribbon dropped from a parcel, and one small window with a child inside, brushing teeth and getting ready for bed.',
  'One night, Luna leans just a little bit too far. Oh! Down she tumbles, slowly and softly, turning over and over, the way a snowflake falls when there is no wind at all. Down, and down, and down, past the moon, past the clouds.',
  'Plop. She lands in a meadow of cool silver grass. Hush. Everything here is so big. The flowers are taller than she is, the crickets are louder than she ever imagined, and the sky, her sky, is very, very far up.',
  'In the small window, {name} sees a glow in the grass. A little light, blinking on and off, on and off, like a firefly that has somehow lost its way and doesn’t know which way to fly.',
  '{name} tiptoes out in pajamas, holding a soft blanket, careful not to make a sound. “Hello, little light,” whispers {name}, kneeling down in the cool grass. Luna’s star patch flickers quickly. She is frightened, and she is very, very far from home.',
  'Slowly, slowly, Luna creeps closer to the blanket. “I fell,” she whispers. “I want to go home.” She looks up at the enormous sky. Her star is only a tiny speck, so small that {name} has to squint to see it. “I’m not scared,” she adds. Her star patch flickers: flick, flick. It always does that when she isn’t telling the whole truth.',
  '“Every star is a sun, did you know?” says Luna softly. “A big, bright, warm sun, just like yours. Mine is only very, very far away. That’s why it looks so tiny from here, like a crumb of light on a dark tablecloth.”',
  '{name} brings a ladder from the garden shed. It is much, much too short. {name} ties a lantern to a kite and lets out every last bit of string. Still not nearly high enough. The sky is very, very big, and a pup is very small.',
  'Then Luna closes her eyes and hums her sleepy little hum. The stars lean in to listen. And with lines of soft silver light she joins them together, one, two, three, four, like dot-to-dot, into a long, shining path across the dark.',
  'The star path curls all the way up, up, up to her own little star. Luna can go home now. She puts one paw on the first glowing step, and it chimes softly. Then she stops, and looks back at {name}.',
  'Luna’s eyes fill up with tears. Saying goodbye, even to someone she has only just met, is the very hardest thing in the whole world for Luna. It feels like the end of everything. “I’m fine,” she says. Flick, flick.',
  'Up above, her star twinkles, bright and steady and warm. It is as if it is saying, “I will always be here, Luna. Every single night, wherever you are. All you ever have to do is look up.”',
  'So Luna stays in the silver meadow, for now. That very same night, she draws a twinkly star path for a lost little moth who can’t find the moonflowers, and the moth flutters along it all the way home.',
  'Every night after that, Luna looks up and whispers, “Goodnight, star.” And every night, without ever once forgetting, her faraway star twinkles back, as if it has been waiting all day to hear it.',
  'Because it isn’t goodbye. It’s goodnight, and a goodnight always comes with a good morning tucked inside it. Hush now. Goodnight, Luna. Goodnight, {name}.',
];

export default {
  id: 'luna-fell-out-of-the-sky',
  title: 'Luna Fell Out of the Sky',
  mood: 'bedtime',
  genre: 'friends',
  blurb:
    'One night a little star pup leans too far over the edge of the sky and tumbles down into {name}’s meadow. Luna wants to go home, but goodbye turns out to be the hardest part.',
  lesson:
    'Goodnight isn’t goodbye, and the people and places we love are still there when we can’t touch them.',
  artStyle:
    'Hushed, dreamy bedtime art in soft watercolour and ink, in the Lullumi Storybook Galaxy look (Night mode): deep indigo and violet skies, warm amber window light, lots of calm empty space. A silver-blue meadow with tall flowers and a winding river; a small cottage with one lit window. Luna is a small grey wolf pup with a glowing gold star on her head, a star that glows and flickers with her feelings. Star paths are drawn as thin glowing silver lines joining stars like dot-to-dot. Low contrast, gentle, slow.',
  scenes: [
    'A tiny star far past the moon; Luna curled up asleep beside it.',
    'Luna peeking over the edge of the sky at a meadow and a lit window.',
    'Luna tumbling softly down through the night like a snowflake.',
    'Luna small in tall silver grass, looking up at the far-away sky.',
    'The child at the window noticing a blinking glow in the grass.',
    'The child kneeling in pajamas with a blanket; Luna’s patch flickering.',
    'Luna creeping onto the blanket, looking up at her tiny star.',
    'Luna and the child looking up together; the far star very small.',
    'A ladder much too short; a lantern on a kite not high enough.',
    'Luna humming, joining stars with silver lines into a path.',
    'The shining star path curling up to the sky; Luna’s paw on the first step.',
    'Luna looking back at the child, tears in her eyes.',
    'Luna’s star twinkling bright and steady above.',
    'Luna drawing a star path for a little moth.',
    'Luna looking up, whispering goodnight to her star.',
    'The cottage at night: the child in bed, Luna curled on the windowsill, the star above.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'Luna is scared. How should {name} help her feel safe: sit very still and wait, or hum a soft song?',
      options: [
        {
          icon: '🤫',
          label: 'Sit still and wait',
          line: '{name} sits very still, and waits, and waits.',
        },
        {
          icon: '🎶',
          label: 'Hum softly',
          line: '{name} hums a soft, slow song.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'What should {name} give Luna to remember this place: a corner of the blanket, or a smooth pebble?',
      options: [
        {
          icon: '🧸',
          label: 'The blanket corner',
          line: '{name} holds out the soft corner of the blanket.',
        },
        {
          icon: '🪨',
          label: 'A smooth pebble',
          line: '{name} holds out a smooth, round pebble from the river.',
        },
      ],
    },
  ],
} satisfies StarterStory;
