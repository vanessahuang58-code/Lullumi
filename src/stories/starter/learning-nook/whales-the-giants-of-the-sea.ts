import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about whales, guided by Homer the otter, whose busy
// brain jumps from idea to idea: whales are mammals that breathe air through
// blowholes; the blue whale is the biggest animal that has ever lived, with a
// heart about the size of a small car; baleen whales filter tiny krill and
// toothed whales catch fish; humpbacks sing long songs that change over time;
// whales leap and splash; calves drink their mothers' milk; grey whales swim
// thousands of miles each year; sperm whales nap floating upright.
//
// Facts checked against: NOAA Fisheries, "Blue Whale," "Humpback Whale" and
// "Gray Whale" (fisheries.noaa.gov); Smithsonian Ocean, "Whales"; Miller et
// al. (2008), Current Biology, "Stereotypical resting behavior of the sperm
// whale."

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! I’m Homer! Ooh, whales!',
  'Puff! Whales breathe air!',
  'So, so big!',
  'Big gulp! Tiny food!',
  'Whales sing! Oooo!',
  'Jump! SPLASH!',
  'A baby whale!',
  'Swim far, far away!',
  'Shh. Whales nap.',
  'Calm and slow. Night, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Homer the otter! My brain is busy, busy, busy. Ooh, look! Whales!',
  'Whales live in the sea, but they breathe air, through a blowhole on top of their head. Puff!',
  'The blue whale is the biggest animal that has ever lived. Even bigger than dinosaurs!',
  'Some whales gulp tiny shrimp-like krill. Others have teeth and catch fish.',
  'Humpback whales sing long, beautiful songs under the water. Oooo!',
  'Whales leap right out of the water and land with a giant SPLASH!',
  'A baby whale is called a calf. It drinks milk and swims close to its mum.',
  'Some whales swim very far each year, to warm water and back again.',
  'Some whales nap floating straight up and down, like sleepy logs!',
  'Whales are big and slow and calm. My busy brain feels calm too, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! I’m Homer the otter! My brain is busy, busy, busy. Ooh, a shell! Ooh, a crab! Ooh, a boat! Wait. WAIT. Look out there. Is that... a WHALE? Let’s go!',
  'Whales live in the sea, but they are mammals, like us. They breathe air, through a blowhole on top of their head. When they breathe out, it makes a big misty spout. Puff!',
  'The blue whale is the biggest animal that has ever lived, even bigger than any dinosaur! Its heart is as big as a small car.',
  'Some whales have bristles in their mouths, like a giant comb. They gulp water and catch millions of tiny shrimp-like krill. Other whales have teeth and catch fish.',
  'Humpback whales sing long, beautiful songs under the water, full of moans, squeaks and whoops. Their songs can last for hours!',
  'Whales sometimes leap right out of the water and land with a giant SPLASH! It’s called breaching. Nobody knows exactly why. Maybe for fun!',
  'A baby whale is called a calf. It drinks its mother’s milk and swims right beside her, close enough to touch.',
  'Grey whales swim thousands of miles every year, from cold seas to warm lagoons to have their babies, and all the way back.',
  'Sperm whales take short naps floating straight up and down in the water, like giant sleepy logs. Shh!',
  'Whales are big and slow and calm, and their songs are so peaceful. Listen, {name}. Oooo. My busy brain is calm now too.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! I’m Homer the otter! My brain is busy, busy, busy, like a hundred bubbles popping. Ooh, a shell! Ooh, a crab! Ooh, a boat! Ooh, a cloud shaped like a sandwich! Wait. WAIT. Look out there, far out in the sea. Is that... a WHALE? Let’s go!',
  'Whales live in the sea, but they are not fish. They are mammals, like us. They breathe air, through a blowhole on top of their head, so they swim up to the surface to breathe. When they breathe out, it makes a big misty spout. Puff!',
  'The blue whale is the biggest animal that has ever lived, even bigger than any dinosaur! It can be longer than a basketball court. Its heart is about the size of a small car, and its tongue weighs as much as an elephant!',
  'Some whales, like blue whales and humpbacks, have bristles called baleen in their mouths, like a giant comb. They gulp huge mouthfuls of water and catch millions of tiny shrimp-like krill. Other whales, like sperm whales, have teeth and catch fish and squid.',
  'Humpback whales sing long, beautiful songs under the water, full of moans, squeaks and whoops. Their songs can last for hours and be heard far away. And each year, the songs slowly change, like new verses!',
  'Whales sometimes leap right out of the water and land with a giant SPLASH! It’s called breaching. Scientists think it might be a way to talk to other whales, to shake off itchy things, or maybe just for fun!',
  'A baby whale is called a calf. It drinks its mother’s rich milk and grows very fast. A calf swims right beside its mother, close enough to touch, for a long time.',
  'Grey whales make one of the longest trips of any animal. Every year, they swim thousands of miles, from cold Arctic seas to warm lagoons in Mexico to have their babies, and then all the way back.',
  'Whales sleep in a special way, because they have to remember to breathe. Sperm whales take short naps floating straight up and down in the water, like giant sleepy logs. Shh!',
  'Whales are big and slow and calm, and their songs are so peaceful. Listen, {name}. Oooo. Ooooo. You know what? My busy brain feels calm now too. Floaty. Slow. Like a whale.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! I’m Homer the otter! My brain is busy, busy, busy, like a hundred bubbles popping at once. Ooh, a shell! Ooh, a crab! Ooh, a boat! Ooh, a cloud shaped like a sandwich! I forgot what I was saying. Wait. WAIT. Look out there, far out in the sea. Is that... a WHALE? Let’s go!',
  'Whales live in the sea, but they are not fish. They are mammals, like us, so they breathe air, feed their babies milk and are warm-blooded. They breathe through a blowhole on top of their head, so they swim up to the surface to breathe. When they breathe out, it makes a big misty spout. Puff!',
  'The blue whale is the biggest animal that has ever lived, even bigger than any dinosaur! It can be longer than a basketball court and heavier than thirty elephants. Its heart is about the size of a small car, and its tongue alone weighs as much as an elephant!',
  'Some whales, like blue whales and humpbacks, have bristles called baleen in their mouths, like a giant comb. They gulp huge mouthfuls of water, push it out through the baleen, and keep millions of tiny shrimp-like krill. Other whales, like sperm whales and orcas, have teeth and catch fish and squid.',
  'Humpback whales sing long, beautiful songs under the water, full of moans, squeaks, whoops and groans. Their songs can last for hours and be heard many miles away. All the singers in one area sing the same song, and each year it slowly changes, like adding new verses!',
  'Whales sometimes leap right out of the water and land with a giant SPLASH! It’s called breaching. Scientists think it might be a way to send a message to other whales, to shake off itchy barnacles, or maybe just for fun! A humpback can leap almost all the way out.',
  'A baby whale is called a calf. It drinks its mother’s rich, thick milk and grows very fast. A baby blue whale can gain about 200 pounds every day! A calf swims right beside its mother, close enough to touch, for many months.',
  'Grey whales make one of the longest trips of any animal. Every year, they swim about 10,000 miles there and back, from cold Arctic seas full of food to warm, calm lagoons in Mexico where they have their babies, and then all the way back again.',
  'Whales sleep in a special way, because they have to remember to come up and breathe. Some rest one half of their brain at a time. Sperm whales take short naps floating straight up and down in the water, all together, like giant sleepy logs. Shh!',
  'Whales are big and slow and calm, and their songs are so peaceful. Listen, {name}. Oooo. Ooooo. You know what? My busy brain feels calm now too. Floaty. Slow. Like a whale. Ooh, a starfish! No. No. Slow. Like a whale.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! I’m Homer the otter! My brain is busy, busy, busy, like a hundred bubbles popping at once. Ooh, a shell! Ooh, a crab! Ooh, a boat! Ooh, a cloud shaped like a sandwich! Ooh, sandwiches! I forgot what I was saying. Wait. WAIT. Look out there, far out in the sea, where the water just went puff. Is that... a WHALE? Let’s go!',
  'Whales live in the sea, but they are not fish. They are mammals, like us, so they breathe air, feed their babies milk and are warm-blooded, with thick blubber to stay cosy in cold water. They breathe through a blowhole on top of their head, so they swim up to the surface to breathe. When they breathe out, it makes a big misty spout. Puff!',
  'The blue whale is the biggest animal that has ever lived, even bigger than any dinosaur! It can be longer than a basketball court and heavier than thirty elephants. Its heart is about the size of a small car, its tongue alone weighs as much as an elephant, and its call is one of the loudest sounds any animal makes.',
  'Some whales, like blue whales and humpbacks, have bristles called baleen in their mouths, like a giant comb made of the same stuff as your fingernails. They gulp huge mouthfuls of water, push it out through the baleen, and keep millions of tiny shrimp-like krill. Other whales, like sperm whales and orcas, have teeth and catch fish and squid.',
  'Humpback whales sing long, beautiful songs under the water, full of moans, squeaks, whoops and groans, mostly sung by the males. Their songs can last for hours and be heard many miles away. All the singers in one area sing the same song, and each year it slowly changes, like adding new verses, and new songs can even spread from one ocean to another!',
  'Whales sometimes leap right out of the water and land with a giant SPLASH! It’s called breaching. Scientists think it might be a way to send a message to other whales far away, to shake off itchy barnacles, or maybe just for fun! A humpback, as heavy as a school bus, can leap almost all the way out.',
  'A baby whale is called a calf. It drinks its mother’s rich, thick milk and grows very fast. A baby blue whale can gain about 200 pounds every single day! A calf swims right beside its mother, close enough to touch, for many months, riding along in the swirl of water she makes.',
  'Grey whales make one of the longest trips of any animal. Every year, they swim about 10,000 miles there and back, from cold Arctic seas full of food to warm, calm lagoons in Mexico where they have their babies, and then all the way back again. People line the coast to watch them pass.',
  'Whales sleep in a special way, because they have to remember to come up and breathe. Some rest one half of their brain at a time, while the other half keeps watch. Sperm whales take short naps floating straight up and down in the water, all together in a group, like giant sleepy logs. Scientists once drifted right among them by accident. Shh!',
  'Whales are big and slow and calm, and their songs are so peaceful. Listen, {name}. Oooo. Ooooo. You know what? My busy brain feels calm now too. Floaty. Slow. Like a whale. Ooh, a starfish! No. No. Slow. Like a whale. Breathe in, breathe out, puff. That’s better.',
];

export default {
  id: 'whales-the-giants-of-the-sea',
  title: 'Whales: The Giants of the Sea',
  mood: 'daytime',
  genre: 'learnOceans',
  blurb:
    'Homer the otter’s busy brain spots a whale, and off he goes with {name}! They find out that whales breathe air, that the blue whale is the biggest animal ever, that humpbacks sing, that calves drink milk, and that whales nap standing up. Listening to whale song calms Homer’s busy brain.',
  lesson:
    'True facts: whales are mammals that breathe air through blowholes; the blue whale is the largest animal ever, with a heart about the size of a small car; baleen whales filter krill and toothed whales catch fish and squid; humpback songs last hours and change each year; whales breach; calves drink milk (a blue whale calf gains about 200 pounds a day); grey whales migrate about 10,000 miles a year; sperm whales nap floating upright.',
  artStyle:
    'Calm, gentle science picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with an ocean palette: deep blue, teal, foam white, sunny gold and soft coral, with a little wave-and-bubble border. Homer is a sleek brown otter with a pale face, quick bright eyes and twitchy whiskers, always juggling a shell or two, little thought-bubbles popping around his head. The pages show a whale spouting far out at sea, a blowhole puffing mist, a huge blue whale with tiny boats and a little car beside it for size, a humpback gulping krill through baleen, humpbacks singing with music swirls under water, a whale breaching with a giant splash, a mother whale and calf, grey whales travelling past a coast, sperm whales napping upright in the deep blue, and Homer floating calmly on his back. Peaceful.',
  scenes: [
    'Homer the otter on a rock juggling shells, thought-bubbles popping, pointing at a whale spout far out at sea; the child beside him.',
    'A whale at the surface breathing out a big misty spout from its blowhole; the child giggling in the spray.',
    'A huge blue whale gliding past, with a small car and a tiny boat beside it to show how big it is.',
    'A humpback whale gulping a mouthful of water full of tiny pink krill, its baleen like a giant comb.',
    'Humpback whales singing under the water, music swirls rippling out; Homer and the child listening, eyes closed.',
    'A humpback leaping right out of the water and landing with a giant splash; the child cheering.',
    'A mother whale and her calf swimming side by side, close enough to touch, sunbeams in the water.',
    'Grey whales travelling past a long coast, warm lagoons and palm trees ahead.',
    'Sperm whales napping floating straight up and down in the deep blue water, like giant sleepy logs.',
    'Homer floating calmly on his back on gentle waves, a shell on his tummy, the child floating beside him, a whale tail in the distance.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'The humpbacks are singing! How should {name} sing along: a low, long hum, or a high, squeaky whistle?',
      options: [
        {
          icon: '🎶',
          label: 'A low hum',
          line: '{name} hums low and long: Mmmmmm. A whale hums right back!',
        },
        {
          icon: '🎵',
          label: 'A high whistle',
          line: '{name} whistles high and squeaky: Wheee-oo! A whale whoops right back!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'The grey whales are swimming past. What should {name} do: count the whales, or wave to every tail?',
      options: [
        {
          icon: '🔢',
          label: 'Count them',
          line: '{name} counts: one, two, three, four, five whales! Homer loses count at three.',
        },
        {
          icon: '👋',
          label: 'Wave to tails',
          line: '{name} waves to every tail. Flip, flip, flip! The tails seem to wave back.',
        },
      ],
    },
  ],
  voice: 'pals-dialogue',
  touches: ['talks-to-reader', 'feelings-strategy', 'ask-why'],
} satisfies StarterStory;
