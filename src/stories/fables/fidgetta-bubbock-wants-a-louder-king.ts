import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Tappa-tap, {name}. Bored!',
  '“We want a KING!”',
  '“What do you want?”',
  'SPLOSH! A clog!',
  'King Clog floats.',
  'Hop, dive. Boring!',
  '“A LOUD king!”',
  'HONK! A goose!',
  '“Lights on! Laps!”',
  'Yawn. Yawn. Yawn.',
  'Wobbly torch. Scared?',
  '“Our clog back, please!”',
  'Lighthouse! Happy honk.',
  'Hello, King Clog.',
  'Shh. Moon. Rocking.',
  '“Nothing. Goodnight, {name}.”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} visits some toads. They live in an old bathtub full of water! Fidgetta the toad taps her toes. Tappa-tap!',
  '“Nothing ever happens here,” says Fidgetta. “It’s so boring! We want a KING!”',
  'A magic cloud is up in the sky. “Little toads, little toads, what do you want?” asks the cloud. “A king!”',
  'So the cloud drops a big wooden shoe in the water. It’s called a clog. SPLOSH! That’s their new king! The toads all hide.',
  'King Clog just floats there. He doesn’t talk. He doesn’t move. He’s only a shoe!',
  'The toads hop on him. They jump off him. They nap on him. “This king is boring!” says Fidgetta.',
  '“Little toads, little toads, what do you want?” asks the cloud. “We want a LOUD king!”',
  'So the cloud sends a big white goose with a bright light. HONK! HONK! He’s very loud!',
  '“I’m King Honkalot!” he shouts. “Turn on the lights! Nobody can sleep! Swim, swim, swim!”',
  'The toads have to swim all night long. They’re so, so tired. Yawn. Yawn. Yawn.',
  'An owl hoots, and the goose shakes. {name} sees it! The goose is scared of the dark. That’s why he wants the lights on!',
  '“Little toads, little toads, what do you want?” asks the cloud. “We want our quiet shoe back!”',
  'But where can the goose go? {name} sees a lighthouse. Its big light is on all night! HONK! The goose loves it. He goes to live there.',
  'King Clog comes back. Fidgetta climbs up on him. “Boring is nice,” she says.',
  'The toads all snuggle on the shoe. It rocks like a little boat. The moon shines on them.',
  '“Little toads, little toads, what do you want?” asks the cloud. “Just sleep.” Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Pebblesnore Hill, {name} sits by the old bathtub pond. Fidgetta Bubbock the toad taps her toes. Tappa-tappa-tap.',
  '“Nothing ever happens in this tub,” Fidgetta grumbles. “Every other pond has a king. We want a KING!”',
  'Up in the sky, Old Driftwool the knitting cloud leans down. “Little toads, little toads, what do you want?” “A king!”',
  'Driftwool drops down a great big wooden clog. SPLOSH! Every toad dives under the water and hides.',
  'After a long while, they peek out. King Clog just floats. He does not speak. He does not even blink.',
  'Soon they hop on him, dive off him, and nap on him. Tappa-tap go Fidgetta’s toes. “Boring king!”',
  'Driftwool leans down again. “Little toads, little toads, what do you want?” “A LOUD king! One who DOES things!”',
  'Driftwool sighs and sends down a big white goose with a gold sash and a bright torch. HONK! HONK!',
  '“I am King Honkalot!” he booms. “Lights on! Nobody sleeps! Line up for laps!” He shines the torch in every eye.',
  'All night the toads swim laps. Fidgetta is not bored now. She is very, very tired. Yawn. Yawn. Yawn.',
  '{name} notices the torch shaking whenever an owl hoots. King Honkalot is not bossy. He is scared of the dark!',
  '“Little toads, little toads, what do you want?” asks Driftwool. “Our quiet old clog back, please! And sleep!”',
  '{name} points to the lighthouse, where the light never goes out. Honkalot honks happily and waddles off to guard it.',
  'King Clog floats back to the middle of the tub. “Boring,” says Fidgetta, climbing on, “is actually lovely.”',
  'The lighthouse beam sweeps slowly past. The toads snuggle down on the clog, rocking gently like a little boat.',
  '“Little toads, little toads, what do you want?” “Nothing at all,” they whisper. Goodnight, toads. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Pebblesnore Hill, under two sleepy moons, {name} sits on the tap of an old bathtub pond. Fidgetta Bubbock, a toad in a striped swimming cap, taps her toes. Tappa-tap.',
  '“Nothing EVER happens in this tub,” grumbles Fidgetta. When she is bored, her toes tap faster. “The pond next door has a king. We want one too! A KING!”',
  'High above, Old Driftwool the cloud puts down her moonbeam knitting and leans close. “Little toads, little toads, what do you want?” “A king!” they croak. “A king for our tub!”',
  'Driftwool drops down a great big wooden clog. SPLOSH! The water sloshes right over the side. Every single toad dives to the bottom and hides behind the plug.',
  'After a long, long while, the toads peek out. King Clog just floats there. He does not speak. He does not wave. He does not even blink.',
  'Soon the toads hop on him, dive off him and have picnics on him. Fidgetta taps her toes. Tappa-tap. “This king is BORING. He doesn’t even say hello!”',
  'Driftwool leans down again, her knitting dangling. “Little toads, little toads, what do you want?” “A LOUD king!” they croak. “A king who DOES things!”',
  'Driftwool sighs a long, misty sigh. Down flaps a big white goose with a gold sash and a very bright torch. HONK! HONK! The whole tub wobbles.',
  '“I am King Honkalot!” he booms. “New rules! Lights ON! Nobody sleeps! Everybody line up for laps!” He shines his torch into every single sleepy eye.',
  'All night long, the toads swim laps. Fidgetta is not bored any more. She is very, very tired. Yawn. Yawn. Behind them, King Clog floats, empty and peaceful.',
  '{name} notices something. Every time an owl hoots, King Honkalot’s torch shakes and wobbles. He is not really bossy. He is scared of the dark, so nobody else may sleep!',
  'Driftwool leans down. “Little toads, little toads, what do you want?” “Our quiet old clog back, please!” croaks Fidgetta. “And SLEEP!” Driftwool smiles. “You had a good king all along.”',
  '{name} points up the hill to the lighthouse, where the big light never, ever goes out. King Honkalot’s eyes go wide. “A castle that is never dark?” He waddles off to guard it.',
  'King Clog bobs back into the middle of the tub, as quiet as ever. Fidgetta climbs on and stretches out. “Boring,” she says, “is actually lovely.”',
  'Far away, the lighthouse beam sweeps slowly round, and a happy honk drifts down. The toads snuggle on King Clog, rocking gently like a little wooden boat.',
  'Driftwool whispers, “Little toads, little toads, what do you want?” “Nothing at all,” they murmur, eyes closing. Goodnight, King Clog. Goodnight, toads. Goodnight, Driftwool. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Pebblesnore Hill, under two sleepy moons, {name} sits on the tap of an old bathtub pond. Fidgetta Bubbock, a plump toad in a striped swimming cap, taps her toes. Tappa-tappa-tap.',
  '“Nothing EVER happens in this tub,” grumbles Fidgetta. When she is bored, her toes tap faster and faster. “The puddle next door has a king. The drainpipe has a king. We want a KING!”',
  'High above, Old Driftwool the cloud puts down her moonbeam knitting and leans close. “Little toads, little toads, what do you want?” “A king!” they all croak at once. “A king for our tub!”',
  'Driftwool drops down a great big wooden clog. SPLOSH! Water sloshes right over the side of the tub. Every single toad dives to the bottom and hides behind the rusty plug, trembling.',
  'After a long, long while, one brave toad peeks out, then another. King Clog just floats there. He does not speak. He does not wave. He does not even blink. He is a clog.',
  'Soon the toads hop on him, dive off him and have pondweed picnics on him. Fidgetta taps her toes. Tappa-tap. “This king is BORING,” she croaks. “He doesn’t even say hello!”',
  'Driftwool leans down again, her knitting dangling like a long grey tail. “Little toads, little toads, what do you want?” “A LOUD king!” they croak. “A king who actually DOES things!”',
  'Driftwool sighs a long, misty sigh. Down flaps an enormous white goose with a gold sash and a very bright torch. HONK! HONK! The whole tub wobbles, and the moons seem to wince.',
  '“I am King Honkalot!” he booms. “New rules! Lights ON! Nobody sleeps! Everybody line up for laps, starting now!” He shines his torch into every single sleepy eye, one by one.',
  'All night long, the toads swim laps around and around the tub. Fidgetta is not bored any more. She is very, very tired. Yawn. Yawn. Yawn. Behind them, King Clog floats, empty and peaceful.',
  '{name} notices something. Every time an owl hoots, King Honkalot’s torch shakes and wobbles. He isn’t really bossy at all. He is scared of the dark, so he won’t let anybody else sleep!',
  'Driftwool leans down. “Little toads, little toads, what do you want?” “Our quiet old clog back, please!” croaks Fidgetta. “And SLEEP!” Driftwool smiles a soft cloud smile. “You had a good king all along.”',
  '{name} points up the hill to the lighthouse, where the light never, ever goes out. King Honkalot’s eyes go wide. “A castle that is never dark?” He honks and waddles off to guard it.',
  'King Clog bobs back into the middle of the tub, as quiet and steady as ever. Fidgetta climbs on and stretches out with a long sigh. “Boring,” she says, “is actually lovely.”',
  'Far away, the lighthouse beam sweeps slowly round and round, and a happy honk drifts down the hill. The toads snuggle on King Clog, rocking gently like a little wooden boat.',
  'Driftwool whispers, “Little toads, little toads, what do you want?” “Nothing at all,” they murmur, their eyes closing. Goodnight, King Clog. Goodnight, toads. Goodnight, Driftwool. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On top of Pebblesnore Hill, under two sleepy moons, {name} sits on the tap of an old bathtub that has turned into a pond. Fidgetta Bubbock, a plump toad in a striped swimming cap, taps her toes. Tappa-tappa-tap.',
  '“Nothing EVER happens in this tub,” grumbles Fidgetta. When she is bored, which is often, her toes tap faster and faster. “The puddle next door has a king. Even the drainpipe has a king. We want a KING!”',
  'High above, Old Driftwool the cloud puts down her moonbeam knitting and leans close, her wool trailing. “Little toads, little toads, what do you want?” “A king!” they all croak at once. “A grand king for our tub!”',
  'Driftwool drops down a great big wooden clog. SPLOSH! Water sloshes right over the side of the tub and soaks {name}’s socks. Every single toad dives to the bottom and hides behind the rusty plug, trembling.',
  'After a long, long while, one brave toad peeks out, then another, then all of them. King Clog just floats there. He does not speak. He does not wave. He does not even blink. He is, after all, a clog.',
  'Soon the toads hop on him, dive off him and have pondweed picnics on his heel. Fidgetta taps her toes. Tappa-tap. “This king is BORING,” she croaks. “He doesn’t do anything! He doesn’t even say hello!”',
  'Driftwool leans down again, her knitting dangling like a long grey tail. “Little toads, little toads, what do you want?” “A LOUD king!” they croak. “A king who bustles and booms and actually DOES things!”',
  'Driftwool sighs a long, misty sigh. Down flaps an enormous white goose with a gold sash across his chest and a very bright torch under his wing. HONK! HONK! The whole tub wobbles, and both moons seem to wince.',
  '“I am King Honkalot!” he booms. “New rules! Lights ON! Nobody sleeps! Everybody line up for laps, starting this very minute!” He shines his dazzling torch into every single sleepy eye, one by one by one.',
  'All night long, the toads swim laps around and around the tub, puffing and paddling. Fidgetta is not bored any more. She is very, very tired. Yawn. Yawn. Yawn. Behind them, King Clog floats, empty and peaceful.',
  '{name} notices something important. Every time an owl hoots or a leaf rustles, King Honkalot’s torch shakes and wobbles. He isn’t really bossy at all. He is scared of the dark, so he won’t let anybody else sleep!',
  'Driftwool leans down. “Little toads, little toads, what do you want?” “Our quiet old clog back, please!” croaks Fidgetta. “And SLEEP!” Driftwool smiles a soft cloud smile. “You had a gentle king all along, my dears.”',
  '{name} points up the hill to the lighthouse, where the light never, ever goes out. King Honkalot’s eyes go wide. “A castle that is never, ever dark?” He honks with joy, polishes his torch, and waddles off to guard it.',
  'King Clog bobs back into the middle of the tub, as quiet and steady as ever. Fidgetta climbs on and stretches out with a long, happy sigh. Her toes are perfectly still. “Boring,” she says, “is actually lovely.”',
  'Far away, the lighthouse beam sweeps slowly round and round, and a proud little honk drifts down the hill. The toads snuggle together on King Clog, rocking gently, gently, like a little wooden boat on the sea.',
  'Driftwool whispers, “Little toads, little toads, what do you want?” “Nothing at all,” they murmur, their eyes closing. Goodnight, King Clog. Goodnight, sleepy toads. Goodnight, Driftwool. Goodnight, King Honkalot. Goodnight, {name}.',
];

export default {
  id: 'fidgetta-bubbock-wants-a-louder-king',
  title: 'Fidgetta Bubbock Wants a Louder King',
  mood: 'bedtime',
  genre: 'fablesEnough',
  voice: 'repeat-predict',
  touches: ['shout-along', 'grumpy-heart', 'slow-down'],
  source: { tale: 'The Frogs Asking for a King', origin: "Aesop's Fables (Townsend no. 48)" },
  blurb:
    'Fidgetta Bubbock is SO bored of her bathtub pond that she asks the knitting cloud for a king. She gets a wooden clog (dull), then a honking goose with a torch who cancels bedtime (much worse). Guess the answer every time, and help {name} find the goose a job where it is never dark.',
  lesson: 'A quiet, gentle friend is better than a loud, bossy one, so be glad of what you have.',
  artStyle:
    'Soft night-time gouache with chalky pastel highlights and gentle grain, a palette of deep indigo, moss green, rusty tin orange and warm lamplight yellow. Pebblesnore Hill is a grassy hump under two round moons, one big and creamy, one small and pink; on top sits an old claw-footed bathtub full of pondweed and lily pads, with a dripping tap where the child sits. A striped lighthouse glows on the far edge of the hill. Fidgetta Bubbock is a plump, olive-brown toad in a red-and-white striped swimming cap, her long toes always drawn with little motion marks when she is bored and perfectly still at the end. The other toads are small, round and speckled. Old Driftwool is a fat grey-white cloud with a kind, droopy face, knitting with two glowing moonbeam needles, a long strand of grey wool always dangling down. King Clog is a big, plain wooden clog with a painted blue heel, floating calmly; it never changes expression because it has none. King Honkalot is a tall white goose with an orange beak, a gold sash across his chest and a chunky silver torch whose beam fills the page; when frightened, his torch beam wobbles in zigzags. The toads get sleepier page by page, with darker eye rings, until they curl up on the clog.',
  scenes: [
    'Night on Pebblesnore Hill under two moons: the child sitting on the bathtub tap, Fidgetta in her striped cap tapping her toes on a lily pad, motion marks round her toes.',
    'Fidgetta stamping, toads waving tiny protest leaves; in the background a puddle and a drainpipe each with a tiny crowned bug.',
    'Old Driftwool the knitting cloud leaning down from the sky, moonbeam needles in hand; the toads shouting upward, mouths wide.',
    'A huge wooden clog splashing into the tub, water spraying over the child; toads diving to hide behind the rusty plug.',
    'Toads peeking over the rim at King Clog floating calmly; one toad waving, the clog doing nothing.',
    'Toads diving off the clog, picnicking on its heel, napping on its toe; Fidgetta tapping her toes, unimpressed.',
    'Driftwool leaning down again, knitting dangling like a grey tail; toads jumping up and down, demanding a loud king.',
    'An enormous white goose with a gold sash flapping down, torch blazing, the whole tub wobbling and both moons squinting.',
    'King Honkalot shining his torch into a row of sleepy toad eyes; a sign on a twig reads LAPS.',
    'Toads swimming tired laps in a circle; Fidgetta yawning hugely; behind them the empty clog floating peacefully in a patch of moonlight.',
    'An owl hooting in a tree and the torch beam zigzagging; the child noticing, Honkalot’s knees knocking.',
    'Toads calling up to Driftwool, pointing at the empty clog; Driftwool smiling softly.',
    'The child pointing across the hill to the glowing lighthouse; Honkalot’s eyes wide with delight.',
    'King Clog bobbing back to the middle of the tub; Fidgetta stretched out on it, toes perfectly still.',
    'The lighthouse beam sweeping across the dark hill, a tiny happy goose in its window; toads snuggled on the clog, rocking.',
    'Everything still: the clog with sleeping toads, Driftwool dozing with her needles crossed, the lighthouse glowing, the child yawning on the tap.',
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
      ask: 'What should {name} do with quiet King Clog: say hello, or tickle his wooden toe?',
      options: [
        {
          icon: '👋',
          label: 'Say hello',
          line: '{name} says hello to King Clog. King Clog says nothing at all.',
        },
        {
          icon: '🪶',
          label: 'Tickle his toe',
          line: '{name} tickles King Clog’s toe. King Clog does not even wiggle.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'How can {name} help scared King Honkalot: hold his wing, or hum him a brave song?',
      options: [
        {
          icon: '🤝',
          label: 'Hold his wing',
          line: '{name} holds King Honkalot’s trembling wing and thinks hard.',
        },
        {
          icon: '🎵',
          label: 'Hum a brave song',
          line: '{name} hums a brave little song and thinks hard.',
        },
      ],
    },
  ],
} satisfies StarterStory;
