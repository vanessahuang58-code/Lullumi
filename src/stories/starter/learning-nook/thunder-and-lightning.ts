import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about thunderstorms, guided by Luna the wolf pup, who
// counts everything, finds waiting hard, and says she is NOT scared of
// thunder: thunderstorms grow in tall, dark clouds; bits of ice and water
// bump about inside and build up electricity, like a rubbed balloon; lightning
// is a giant spark, for a moment hotter than the surface of the Sun; it heats
// the air so fast that the air bursts outwards with the boom of thunder;
// thunder is only a sound; light travels faster than sound, so you see the
// flash first; counting the seconds tells how far away it is (about three
// seconds for each kilometre, five for each mile); "When thunder roars, go
// indoors"; Benjamin Franklin invented the lightning rod, which gives
// lightning a safe path to the ground; storms bring rain that plants need,
// and they pass.
//
// Facts checked against: NOAA National Severe Storms Laboratory, "Severe
// Weather 101: Lightning Basics"; U.S. National Weather Service, "Lightning
// Safety" and "Understanding Lightning: Thunder"; UK Met Office, "Thunder and
// lightning"; Franklin Institute, "Benjamin Franklin's Lightning Rod."

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'BOOM! Hi, {name}. I’m Luna. Not scared!',
  'Big dark clouds!',
  'Bump, bump! Ice!',
  'FLASH! Lightning!',
  'BOOM! Thunder!',
  'Flash... count... BOOM!',
  'Go inside! Cosy!',
  'A safe roof!',
  'Wait, wait, wait...',
  'Bye-bye, storm! Night, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'BOOM! Eek! Hi, {name}. I’m Luna the wolf pup. I’m NOT scared of thunder. Nope. What is it, anyway?',
  'Storms grow in tall, dark clouds called thunderclouds.',
  'Inside, little bits of ice bump and bump. That makes electricity!',
  'Then FLASH! A giant spark jumps. That’s lightning!',
  'Lightning makes the air go BOOM! That’s thunder. Thunder is just a sound.',
  'You see the flash first, then hear the boom. Let’s count! One, two, three... BOOM!',
  'When thunder roars, go indoors! Inside is cosy and safe.',
  'Long ago, Benjamin Franklin made metal rods that keep houses safe from lightning.',
  'Waiting for a storm to pass is hard. Let’s count, cuddle and wait.',
  'The booms are far away now. The storm is gone. Okay, maybe I was a teeny bit scared. Goodnight, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'BOOM! Eek! Hi, {name}. I’m Luna the wolf pup. I’m NOT scared of thunder. Nope. Not even a little. I’m just... hiding under this blanket for fun. What is thunder, anyway? Let’s find out!',
  'Thunderstorms grow in very tall, dark clouds called thunderclouds. They can be taller than mountains! Inside, the wind whooshes up and down.',
  'Inside the cloud, little bits of ice and water bump and rub together. That builds up electricity, like when you rub a balloon on your hair and it crackles!',
  'When there’s too much electricity, FLASH! A giant spark jumps from the cloud, to another cloud or down to the ground. That’s lightning!',
  'Lightning makes the air super hot, super fast. The air bursts out with a BOOM! That’s thunder. Thunder is just the sound of lightning. A sound can’t hurt you.',
  'Light is faster than sound, so you see the flash first, then hear the boom. Count the seconds in between! The bigger the number, the farther away the storm is.',
  'Here’s a rule to remember: when thunder roars, go indoors! Inside a house or a car is cosy and safe.',
  'Long ago, a man named Benjamin Franklin invented the lightning rod. It’s a metal rod on a roof that gives lightning a safe path down to the ground.',
  'Waiting for a storm to pass is hard for me. So I count, I cuddle my blanket, and I listen to the rain. The rain helps the plants grow!',
  'Flash... one, two, three, four, five, six, seven, eight... boom. Far away! The storm is moving on. Okay, maybe I was a teeny bit scared. And that’s okay. Goodnight, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'BOOM! Eek! Hi, {name}. I’m Luna the wolf pup. I’m NOT scared of thunder. Nope. Not even a little. I’m just... hiding under this blanket for fun, with my tail over my nose. What is thunder, anyway? Let’s find out together!',
  'Thunderstorms grow in very tall, dark clouds called thunderclouds. They can be much taller than mountains! Inside, strong winds whoosh up and down, like a giant invisible lift.',
  'Inside the cloud, little bits of ice and water get tossed about. They bump and rub together, and that builds up electricity, like when you rub a balloon on your hair and it crackles and sticks!',
  'When there’s too much electricity, FLASH! A giant spark jumps from the cloud, to another cloud or down to the ground. That’s lightning! For a moment, it’s hotter than the outside of the Sun.',
  'Lightning heats the air so fast that the air bursts outwards with a BOOM! That’s thunder. A rumble is thunder from far away. Thunder is just the sound lightning makes. A sound can’t hurt you, even a big one.',
  'Light travels much faster than sound, so you see the flash first, then hear the boom. Count the seconds in between! About every three seconds means the storm is one kilometre farther away. Counting is my favourite.',
  'Here’s a rule to remember: when thunder roars, go indoors! Inside a house or a car is cosy and safe. Stay out of the bath and the pool until the storm is over.',
  'Long ago, a scientist named Benjamin Franklin learned that lightning is electricity. He invented the lightning rod, a metal rod on a roof that gives lightning a safe path down to the ground. Many tall buildings still have them!',
  'Waiting for a storm to pass is hard for me. I want it gone NOW. So I count the seconds, I cuddle my blanket, and I listen to the rain on the roof. The rain gives the plants a big drink!',
  'Flash... one, two, three, four, five, six, seven, eight, nine, ten... rumble. Far away! The storm is moving on. Okay, maybe I was a teeny bit scared. Feeling scared and staying safe is brave. Goodnight, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'BOOM! Eek! Hi, {name}. I’m Luna the wolf pup. I’m NOT scared of thunder. Nope. Not even a little. I’m just... hiding under this blanket for fun, with my tail over my nose and my ears flat. What is thunder, anyway? Let’s be weather scientists and find out together!',
  'Thunderstorms grow in very tall, dark clouds called thunderclouds, or cumulonimbus clouds. They can be much taller than mountains, with flat tops like anvils! Inside, strong winds whoosh up and down, like a giant invisible lift.',
  'Inside the cloud, little bits of ice, hail and water get tossed about. They bump and rub together, and that builds up electricity, like when you rub a balloon on your hair and it crackles and sticks to the wall!',
  'When there’s too much electricity, FLASH! A giant spark jumps from the cloud, to another cloud or down to the ground. That’s lightning! For a moment, it’s hotter than the outside of the Sun. Somewhere in the world, lightning flashes many times every second.',
  'Lightning heats the air so fast that the air bursts outwards with a BOOM! That’s thunder. A long, low rumble is thunder from far away. Thunder is just the sound lightning makes. A sound can’t hurt you, even a very big one.',
  'Light travels much faster than sound, so you see the flash first, then hear the boom. Count the seconds in between! About every three seconds means the storm is one kilometre away, or every five seconds, one mile. If the numbers get bigger, the storm is leaving. Counting is my favourite.',
  'Here’s a rule to remember: when thunder roars, go indoors! Inside a house or a car is cosy and safe. Stay out of the bath, the pool and the sea until the storm has passed, and stay inside for a while after the last rumble.',
  'Long ago, a scientist named Benjamin Franklin showed that lightning is electricity. Then he invented the lightning rod, a metal rod on a roof, joined by a wire to the ground. It gives lightning a safe path down, so the house stays safe. Many tall buildings still have them!',
  'Waiting for a storm to pass is hard for me. I want it gone NOW. So I count the seconds, I cuddle my blanket, and I listen to the rain drumming on the roof. Storms bring rain that gives plants, rivers and animals a big drink!',
  'Flash... one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve... rumble. Far away! The storm is moving on. Okay, maybe I was a teeny bit scared. Feeling scared and staying safe is a brave thing to do. Goodnight, {name}!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'BOOM! Eek! Hi, {name}. I’m Luna the wolf pup. I’m NOT scared of thunder. Nope. Not even a little. I’m just... hiding under this blanket for fun, with my tail over my nose and my ears flat. My whole wolf family howls at storms, but I count them instead. What is thunder, anyway? Let’s be weather scientists and find out together!',
  'Thunderstorms grow in very tall, dark clouds called thunderclouds, or cumulonimbus clouds. They can be much taller than mountains, with flat tops like a blacksmith’s anvil! Inside, strong winds whoosh up and down, like a giant invisible lift going up and down very fast.',
  'Inside the cloud, little bits of ice, hail and water get tossed about. They bump and rub together, and that builds up electricity: some parts of the cloud get one kind of charge and some parts get another. It’s like when you rub a balloon on your hair and it crackles and sticks to the wall!',
  'When there’s too much electricity, FLASH! A giant spark jumps from the cloud, to another cloud or down to the ground. That’s lightning! For a moment, the air around it gets about five times hotter than the outside of the Sun. Somewhere in the world, lightning flashes many times every second.',
  'Lightning heats the air so fast that the air bursts outwards with a BOOM! That’s thunder. A sharp crack means the lightning was close, and a long, low rumble is thunder from far away, bouncing off hills and clouds. Thunder is just the sound lightning makes. A sound can’t hurt you, even a very big one.',
  'Light travels much, much faster than sound, so you see the flash first, then hear the boom. Count the seconds in between! About every three seconds means the storm is one kilometre away, or every five seconds, one mile. If the numbers get bigger each time, the storm is leaving. Counting is my favourite thing.',
  'Here’s a rule to remember: when thunder roars, go indoors! Inside a house or a car with a metal roof is cosy and safe. Stay out of the bath, the pool and the sea until the storm has passed, and stay inside for a while after the last rumble, because lightning can reach farther than you think.',
  'Long ago, a scientist named Benjamin Franklin showed that lightning is electricity. Then he invented the lightning rod, a pointed metal rod on a roof, joined by a wire to the ground. It gives lightning a safe path down, so the house doesn’t catch fire. Many tall buildings, like skyscrapers and church towers, still have them!',
  'Waiting for a storm to pass is hard for me. I want it gone NOW, and storms don’t hurry. So I count the seconds, I cuddle my blanket, and I listen to the rain drumming on the roof. Storms bring rain that gives plants, rivers and thirsty animals a big drink!',
  'Flash... one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve, thirteen, fourteen, fifteen... rumble. Far away! The storm is moving on. Okay, maybe I was a teeny bit scared. Feeling scared and still staying calm and safe is a very brave thing to do. Goodnight, {name}!',
];

export default {
  id: 'thunder-and-lightning',
  title: 'Thunder and Lightning',
  mood: 'daytime',
  genre: 'learnWeather',
  blurb:
    'Luna the wolf pup is NOT scared of thunder (she’s just hiding under a blanket for fun), so she and {name} find out what a storm really is: bumping ice, a giant spark hotter than the Sun, a boom that is only a sound, and a counting trick that tells how far away it is.',
  lesson:
    'True facts: thunderstorms form in tall cumulonimbus clouds; colliding ice and water particles build up electrical charge; lightning is a giant electrical spark, briefly about five times hotter than the Sun’s surface; it heats air so fast that the air expands with the sound of thunder; light travels faster than sound, so the flash comes first, and about 3 seconds per kilometre (5 per mile) tells the distance; “When thunder roars, go indoors,” and stay away from water; Benjamin Franklin showed lightning is electricity and invented the lightning rod; storms bring rain that plants need. Also: feeling scared and staying safe is brave.',
  artStyle:
    'Cosy, rainy-window weather picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, ending at a calm bedtime), with a storm-and-shelter palette: slate grey, soft indigo, warm lamplight gold, rain blue and a flash of pale yellow, with a little raindrop border. Luna is a small grey wolf pup with a gold star on her head and a fluffy tail she wraps over her nose. Lightning is drawn bright but soft-edged, always seen from safely indoors or far away, never striking anyone. The pages show Luna under a blanket, a towering anvil-shaped cloud, ice bits bumping inside a cloud like a balloon crackling, a zig-zag of lightning far away, a big gentle BOOM in letters, Luna counting on her paws at the window, a cosy house with a lightning rod, Benjamin Franklin with his rod, rain on the roof and plants drinking, and Luna asleep as the storm drifts away.',
  scenes: [
    'Luna the wolf pup hiding under a blanket with her tail over her nose after a BOOM; the child peeking in beside her.',
    'A towering thundercloud with a flat anvil top, much taller than a far-off mountain, seen from a cosy window.',
    'Inside a cloud: little ice bits bumping and crackling, and a balloon rubbed on a child’s hair, crackling the same way.',
    'A bright, soft zig-zag of lightning far away over the hills, seen safely through the window.',
    'The air bursting outwards with a big gentle BOOM in bubbly letters; Luna’s ears flattening.',
    'Luna counting seconds on her paws at the window, numbers floating up, the child counting along.',
    'The child and Luna dashing indoors into a cosy lamplit house as the first fat raindrops fall.',
    'Benjamin Franklin long ago pointing up at a pointed metal rod on a rooftop, with a wire running safely down to the ground.',
    'Rain drumming on the roof, flowers and plants outside drinking it up; Luna cuddling her blanket and counting.',
    'The storm drifting far away over the hills, the sky clearing, Luna asleep with her tail curled around her and the child.',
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
      ask: 'FLASH! How should {name} count the seconds: one elephant, two elephants, or one banana, two bananas?',
      options: [
        {
          icon: '🐘',
          label: 'Elephants',
          line: '{name} counts: one elephant, two elephants, thr- BOOM! That’s close, so it’s time to head inside.',
        },
        {
          icon: '🍌',
          label: 'Bananas',
          line: '{name} counts: one banana, two bananas, thr- BOOM! That’s close, so it’s time to head inside.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What cosy thing should {name} and Luna do while the storm rolls away: build a blanket fort, or read a story?',
      options: [
        {
          icon: '⛺',
          label: 'Blanket fort',
          line: '{name} and Luna build a blanket fort and snuggle inside, counting the flashes as the storm rolls away.',
        },
        {
          icon: '📖',
          label: 'Read a story',
          line: '{name} reads Luna a story by lamplight, stopping to count the flashes as the storm rolls away.',
        },
      ],
    },
  ],
  voice: 'counting-days',
  touches: ['grumpy-heart', 'feelings-strategy', 'counting-along'],
} satisfies StarterStory;
