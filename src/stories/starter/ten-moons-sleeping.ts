import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Ten moons. Bounce, bounce!',
  'Roll… splash! Nine.',
  'Yawn… Eight.',
  'Tuck in. Seven.',
  'Curl up. Six.',
  'Float away. Five.',
  'Shh. Four.',
  'Sit and sleep. Three.',
  'Drift… Two.',
  'Nestle… One.',
  '“Goodnight, {name}.”',
  'Hush. Sleep.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Ten little moons are bouncing on a cloud. Boing, boing! It’s time for bed! {name} and Luna the star pup count the moons as they go to sleep.',
  'The first moon rolls off the cloud. Plop! It lands in the sea. The water rocks it to sleep. Now there are nine little moons.',
  'The next moon does a big yawn. It floats away like a balloon. Now there are eight little moons.',
  'The next moon is very small. It gets under a star. The star is like a warm blanket. Now there are seven little moons.',
  'The next moon curls up and takes a nap. Now there are six little moons. “I’m not sleepy!” says the littlest moon.',
  'The next moon is shy. It hides behind a soft cloud and goes to sleep there. Now there are five little moons.',
  'The next moon lies down on top of a mountain. There’s soft snow up there. Now there are four little moons.',
  'The next moon lies down in a pond. The water is very still. Now there are three little moons.',
  'The next moon goes to sleep over a farm. Now there are two little moons. “Can I bounce one more time?” asks the littlest moon. Boing!',
  'The next moon comes down to {name}’s window. It goes to sleep right there. Now there’s just one little moon.',
  'It’s the littlest moon! It’s not bouncing now. It yawns. “Goodnight, {name},” it whispers. “Goodnight, Luna.”',
  'Now all ten little moons are asleep. {name} and Luna are asleep, too. Shh. Goodnight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Ten little moons on a cloud so deep. Bounce, little moons! Who will sleep? {name} and Luna start to count.',
  'The round, silver moon rolls out. Plop! It lands in the sea and rocks on the waves. Nine little moons.',
  'The peach moon gives a great big yawn and drifts away like a balloon. Eight little moons on a cloud so deep. “I’m not sleepy,” says the littlest moon.',
  'The tiny moon tucks in under a star, like a blanket made of light. Seven little moons. It’s warm under there.',
  'The thin moon curls up into a smile and naps on the edge of the sky. Six little moons. “Can I have a drink?” asks the littlest moon.',
  'The shy moon floats behind a fat pillow cloud. Peekaboo, goodnight. Five little moons on a cloud so deep.',
  'The snowy moon settles on a mountaintop, white on white. Four little moons. Quieter now. “Is it morning yet?” asks the littlest moon.',
  'The bright moon lies down in a still pond and rocks itself to sleep. Three little moons.',
  'The sleepy moon drifts over a farm and hangs above the hay barn. Two little moons on a cloud so deep. “One more bounce?” Boing. A tiny one.',
  'The little moon floats to {name}’s window and rests on the sill. One little moon. Hush.',
  'The last little moon is the littlest, the one with all the questions. It whispers, very quietly, “Goodnight, {name}. Goodnight, Luna.” No more questions now.',
  'Ten little moons, all over the sky. {name} and Luna are fast asleep. Shh. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Ten little moons on a cloud so deep. Bounce, little moons! Who will sleep? {name} and Luna the star pup watch from the window, ready to count them down.',
  'The round, silver moon bounces too high and rolls right off the edge. Plop! It lands in the sea and rocks on the waves. “Nine,” counts {name}.',
  'The peach moon gives a great big yawn, so big its cheeks wobble, and drifts away like a lost balloon. Eight little moons on a cloud so deep. “I’m not even a tiny bit sleepy,” says the littlest moon.',
  'The tiny moon, no bigger than a button, tucks in under a star, like a blanket made of light. “Seven,” whispers Luna.',
  'The thin moon curls up into a sleepy smile and naps on the very edge of the sky, the way a cat sleeps on a step. Six little moons. “Can I have a drink of water?” asks the littlest moon. Luna brings one raindrop.',
  'The shy moon floats behind a fat pillow cloud and peeks out once. Peekaboo, goodnight. Five little moons on a cloud so deep. Who will sleep?',
  'The snowy moon settles on a mountaintop, white on white, so you can hardly see it. “Four,” counts {name}, a little more quietly now. “Is it morning yet?” asks the littlest moon. “Not yet,” says {name}.',
  'The bright moon lies down in a still mill pond. Two moons rock there, the moon and its reflection, both falling asleep. Three little moons.',
  'The sleepy moon drifts over a farm and hangs above the hay barn, where the cows are dreaming. Two little moons on a cloud so deep. “Just one more bounce?” asks the littlest moon. Boing. A very tiny one.',
  'The little moon floats down to {name}’s window and rests on the sill, close enough to touch. One little moon. Who will sleep? Hush.',
  'The last little moon is the littlest, the one with all the questions. It glows like a night-light and whispers, very quietly, “Goodnight, {name}. Goodnight, Luna. Goodnight.” It has run out of questions.',
  'Ten little moons, all over the sky, every one asleep. And the littlest moon watches over {name} and Luna, fast asleep too. Shh. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Ten little moons on a cloud so deep. Bounce, little moons! Who will sleep? {name} and Luna the star pup watch from the window in their pajamas, ready to count them down.',
  'The round, silver moon bounces much too high and rolls right off the fluffy edge. Plop! It lands in the sea and rocks on the slow waves. “Nine,” counts {name}.',
  'The peach moon gives a great big yawn, so big its round cheeks wobble, and drifts away like a lost balloon at a fair. Eight little moons on a cloud so deep. “I’m not even a tiny bit sleepy,” says the littlest moon.',
  'The tiny moon, no bigger than a button, tucks itself in under a star, like a blanket made of soft light. “Seven,” whispers Luna, her tail swishing slowly.',
  'The thin moon curls up into a sleepy smile and naps on the very edge of the sky, the way a cat sleeps on the top step of the stairs. Six little moons. “Can I have a drink of water?” asks the littlest moon. Luna brings one raindrop.',
  'The shy moon floats behind a fat pillow cloud and peeks out once, just once. Peekaboo, goodnight. Five little moons on a cloud so deep. Who will sleep?',
  'The snowy moon settles on a mountaintop, white on white, so quietly that you can hardly see it at all. “Four,” counts {name}, a little more slowly now. “Is it morning yet?” asks the littlest moon. “Not yet,” says {name}.',
  'The bright moon lies down in a still mill pond among the tall reeds. Two moons rock there, the moon and its reflection, both falling asleep together. Three little moons.',
  'The sleepy moon drifts over a farm and hangs above the red hay barn, where the cows are dreaming and the hens are tucked up tight. Two little moons on a cloud so deep. “Just one more bounce?” asks the littlest moon. Boing. A very tiny one.',
  'The little moon floats down, down to {name}’s window and rests on the sill, close enough to touch, warm as a mug of milk. One little moon. Who will sleep? Hush.',
  'The last little moon is the littlest, the one with all the questions. It glows like a night-light, and it whispers, so very quietly, “Goodnight, {name}. Goodnight, Luna. Goodnight, goodnight.” It has run out of questions.',
  'Ten little moons, all over the sky, every one of them asleep. And the littlest moon keeps watch over {name} and Luna, who are fast asleep too. Shh. Goodnight.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Ten little moons on a cloud so deep. Bounce, little moons! Who will sleep? {name} and Luna the star pup watch from the bedroom window in their pajamas, chins on their hands, ready to count every one of them down.',
  'The round, silver moon bounces much too high and rolls right off the fluffy edge of the cloud. Plop! It lands in the sea with hardly a splash and rocks on the slow, dark waves. “Nine,” counts {name}.',
  'The peach moon gives a great big yawn, so big that its round cheeks wobble, and drifts away like a lost balloon at the end of a fair. Eight little moons on a cloud so deep. Who will sleep? “I’m not even a tiny bit sleepy,” says the littlest moon, yawning.',
  'The tiny moon, no bigger than a coat button, tucks itself in under a star, pulling the starlight up to its chin like a blanket made of soft light. “Seven,” whispers Luna, her tail swishing slowly.',
  'The thin moon curls up into a sleepy smile and naps on the very edge of the sky, the way a cat sleeps on the top step of the stairs, with one paw hanging over. Six little moons. “Can I have a drink of water?” asks the littlest moon. Luna brings one cool raindrop.',
  'The shy moon floats behind a fat pillow cloud and peeks out once, just once, with one silver eye. Peekaboo, goodnight. Five little moons on a cloud so deep. Who will sleep?',
  'The snowy moon settles on a mountaintop, white on white, so quietly that even the snow does not notice and you can hardly see it at all. “Four,” counts {name}, a little more slowly now. “Is it morning yet?” asks the littlest moon. “Not yet,” says {name}.',
  'The bright moon lies down in a still mill pond among the tall reeds and the sleeping ducks. Two moons rock there side by side, the moon and its reflection, both falling asleep together. Three little moons.',
  'The sleepy moon drifts over a farm and hangs above the red hay barn, where the cows are dreaming of clover and the hens are tucked up tight in their straw. Two little moons on a cloud so deep. “Just one more bounce?” asks the littlest moon. Boing. A very, very tiny one.',
  'The little moon floats down, down, down to {name}’s window and rests on the sill, close enough to touch and warm as a mug of milk. One little moon on a cloud so deep. Who will sleep? Hush.',
  'The last little moon is the littlest, the one with all the questions. It glows like a night-light in the corner of the dark, and it whispers, so very quietly that you have to lean in to hear, “Goodnight, {name}. Goodnight, Luna. Goodnight, goodnight.” It has finally run out of questions.',
  'Ten little moons, all over the sky, in the sea and the pond, on the mountain and the barn, every one of them asleep. And the littlest moon keeps watch over {name} and Luna, who are fast asleep too. Shh. Goodnight.',
];

export default {
  id: 'ten-moons-sleeping',
  title: 'Ten Little Moons Go to Sleep',
  mood: 'bedtime',
  genre: 'sleepy',
  voice: 'counting-days',
  touches: ['counting-along', 'slow-down'],
  blurb:
    'Ten little moons are bouncing on a cloud bed, and nobody wants to sleep! {name} and Luna count them down, one sleepy moon at a time, until the last little moon whispers goodnight.',
  lesson: 'Everyone finds their own cozy place to rest, and then it’s our turn.',
  artStyle:
    'Soft, dreamy watercolor on thick cotton paper, with wet-in-wet indigo and plum skies that bloom at the edges and tiny white gouache stars dotted on top. Ten little moons, each a different shape and soft color: round silver, plump peach, a button-sized one, a thin crescent, a shy pale one, a snowy white one, a bright gold one, a sleepy lavender one, a tiny pearl one and the last, softest cream one, each with closed or drowsy eyes and rosy cheeks. The cloud bed is a big fluffy cream cloud with a quilted edge. Luna is a small grey wolf pup with a glowing gold star on her head. {name} watches from a bedroom window with a wooden sill. As the pages turn the paintings get darker and quieter, with fewer moons on the cloud and more scattered sleeping across the landscape below.',
  scenes: [
    'Ten little moons bouncing on a fluffy cloud bed; {name} and Luna at the window.',
    'A silver moon rolling off the cloud into the sea.',
    'A peach moon yawning and drifting away like a balloon.',
    'A button-sized moon tucked under a star.',
    'A thin crescent moon curled up on the edge of the sky.',
    'A shy moon peeking from behind a pillow cloud.',
    'A snowy moon on a white mountaintop.',
    'A bright moon and its reflection asleep in a reedy pond.',
    'A lavender moon above a red barn, cows asleep.',
    'A tiny pearl moon resting on {name}’s window sill.',
    'The last soft moon glowing and singing goodnight.',
    '{name} and Luna asleep, moons asleep all over the sky.',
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
      ask: 'How should {name} help the moons get sleepy: blow a soft breeze, or hum a low hum?',
      options: [
        {
          icon: '🌬️',
          label: 'Blow a soft breeze',
          line: '{name} blows a soft, slow breeze across the sky. Hooo.',
        },
        {
          icon: '🎶',
          label: 'Hum a low hum',
          line: '{name} hums a low, slow hum across the sky. Mmmm.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'Five moons left! How should {name} count now: in a whisper, or on fingers?',
      options: [
        {
          icon: '🤫',
          label: 'In a whisper',
          line: '{name} counts in a whisper now, so soft.',
        },
        {
          icon: '🖐️',
          label: 'On fingers',
          line: '{name} counts on quiet fingers now, one, two, three, four, five.',
        },
      ],
    },
  ],
} satisfies StarterStory;
