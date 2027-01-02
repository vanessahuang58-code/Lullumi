import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A lost kitten! Mew.',
  'Shh. Tiptoe, {name}.',
  'Bakery. Puff, puff.',
  'Bridge. Creak, creak.',
  'Fountain. Drip, drop.',
  'Dog. Snore, snore.',
  'Clock. Tick, tock.',
  'Up the hill.',
  'The blue door!',
  'Kitten curls up.',
  'Tiptoe home.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s late at night. {name} finds a tiny kitten by the door. The kitten has a tag on her neck. It says: MUFFET. BLUE DOOR. BUTTON HILL.',
  '“She’s lost!” {name} tells Luna the star pup. “Let’s take her home.” But everyone in town is asleep. We can’t be loud, we’ll tiptoe through.',
  'They walk by the bakery. The bread dough goes puff, puff. We can’t be loud, we’ll tiptoe through.',
  'They walk over an old bridge. It’s made of wood. It goes creak, creak. We can’t be loud, we’ll tiptoe through.',
  'They walk by a fountain. The water goes drip, drop. Muffet wants to play with it, but {name} holds on to her. Shh!',
  'They walk by a big dog. He’s asleep next to a gate. Snore, snore. Don’t wake him up! We can’t be loud, we’ll tiptoe through.',
  'They walk by the town clock. It goes tick, tock. It’s always a little late, but nobody minds.',
  'Which way do they go now? {name} looks at the kitten’s tag. It says Button Hill. So they go up, up, up the hill.',
  'At the top of the hill, there’s a blue door! This is Muffet’s house. The window is open just a little bit.',
  'Muffet climbs in the window and gets into her bed. She’s home! She’s so tired that she goes right to sleep.',
  '{name} and Luna walk back home. Tick, tock. Snore, snore. Drip, drop. Creak, creak. Puff, puff. Shh!',
  'Now {name} gets into bed, too. It’s warm and cozy, just like Muffet’s bed. Goodnight, Muffet. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Late one night, {name} found a tiny kitten on the doorstep. She was chasing a moth. Her tag said: “Muffet. Blue Door. Button Hill.”',
  '“We must take her home,” whispered {name}. Luna nodded. But the whole town was asleep. We can’t be loud, we’ll tiptoe through.',
  'Here is the bakery, where the night baker kneads the bread. The dough goes puff, puff. Puff, puff. We can’t be loud, we’ll tiptoe through.',
  'Here is the old bridge over the canal. Its boards go creak, creak. Creak, creak. Tiptoe on the edges. We can’t be loud, we’ll tiptoe through.',
  'Here is the fountain in the square. Drip, drop. Drip, drop. Muffet tries to catch the drips. {name} holds her close. Kittens love to chase anything that moves.',
  'Here is a big dog, asleep by a gate. Snore, snore. Snore, snore. We can’t be loud, we’ll tiptoe through.',
  'Here is the town clock. Tick, tock. Tick, tock. It is always four minutes late, and nobody minds.',
  'Which way now? All the lanes look the same. Then {name} remembered the tag: Button Hill. Up, up, softly up.',
  'At the very top was a blue door, and a window left open just a crack, the size of one small kitten.',
  'Muffet climbed in and curled up in her basket. Her paws twitched. She was chasing moths in her dreams.',
  'Then {name} and Luna tiptoed home again: tick, tock, snore, snore, drip, drop, creak, creak, puff, puff. Shh.',
  'And {name} curled up in bed, just like the kitten, warm and still. We can’t be loud. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Late one night, {name} heard a tiny mew. On the doorstep sat a kitten, batting at a moth. Muffet chased anything that fluttered. That’s how she got lost. Her tag said: “Muffet. Blue Door. Button Hill.”',
  '“We must take her home,” whispered {name}. Luna’s star tail glowed softly. But the whole town of Hushbury was fast asleep. So, we can’t be loud, we’ll tiptoe through.',
  'Here is the bakery, where the night baker kneads tomorrow’s bread. The dough rises in its bowls: puff, puff. Puff, puff. The baker winks and puts a floury finger to his lips. We can’t be loud, we’ll tiptoe through.',
  'Here is the old bridge over the canal. Its wooden boards go creak, creak. Creak, creak. Tiptoe on the edges, where the boards are quiet. We can’t be loud, we’ll tiptoe through.',
  'Here is the fountain in the square. Drip, drop. Drip, drop. Muffet reaches out a paw to catch the shiny drips. {name} holds her close. We can’t be loud, we’ll tiptoe through.',
  'Here is a big shaggy dog, asleep by a gate with one ear inside out. Snore, snore. Snore, snore. Nobody breathe too loudly. We can’t be loud, we’ll tiptoe through.',
  'Here is the town clock in its tower. Tick, tock. Tick, tock. It is always four minutes late, and everyone in Hushbury has agreed not to mention it.',
  'Which way now? In the dark, all the lanes look the same. Then {name} remembered the tag: Button Hill. And the only lane that went up was the one with the little round stones. Up, up, softly up.',
  'At the very top was a blue door with a brass knocker shaped like a fish. Beside it, a window was left open just a crack, exactly the size of one small kitten.',
  'Muffet climbed in, turned around three times and curled up in her basket. Her tail went still. Her paws twitched. She was chasing moths in her dreams.',
  'Then {name} and Luna tiptoed home, slower now: tick, tock, snore, snore, drip, drop, creak, creak, puff, puff. Quieter. And quieter. Shh.',
  'And {name} curled up in bed, warm and still, just like the kitten. Luna’s glow went soft and low. The whole town was asleep, and now, so are you. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Late one night, {name} heard a tiny mew. On the doorstep sat a kitten, batting at a moth. Muffet chased anything that fluttered, and that is exactly how she got lost. Her little tag said: “Muffet. Blue Door. Button Hill.”',
  '“We must take her home,” whispered {name}, tucking Muffet close. Luna’s star tail glowed softly. But the whole town of Hushbury was fast asleep, every window dark. So, we can’t be loud, we’ll tiptoe through.',
  'Here is the bakery, where the night baker kneads tomorrow’s bread. The dough rises slowly in its bowls: puff, puff. Puff, puff. The baker winks and puts a floury finger to his lips. We can’t be loud, we’ll tiptoe through.',
  'Here is the old bridge, humped over the canal. Its wooden boards go creak, creak. Creak, creak. Tiptoe on the edges, where the boards are quiet and the moon is in the water. We can’t be loud, we’ll tiptoe through.',
  'Here is the fountain in the cobbled square. Drip, drop. Drip, drop. Muffet reaches out one paw to catch the shiny, fluttery drips. {name} holds her close, just in time. We can’t be loud, we’ll tiptoe through.',
  'Here is a big shaggy dog, asleep by a gate with one ear flipped inside out. Snore, snore. Snore, snore. Nobody breathe too loudly. Nobody even blink too loudly. We can’t be loud, we’ll tiptoe through.',
  'Here is the town clock, high in its tower. Tick, tock. Tick, tock. It is always four minutes late, and everyone in Hushbury has politely agreed not to mention it.',
  'Which way now? In the dark, all the lanes look the same. Then {name} remembered the tag: Button Hill. And only one lane went up, the one paved with little round stones, like buttons. Up, up, softly up.',
  'At the very top was a blue door with a brass knocker shaped like a fish. Beside it, a window had been left open just a crack, exactly the size of one small, lost kitten.',
  'Muffet climbed in, turned around three times and curled up in her basket by the stove. Her tail went still. Her eyes went shut. Her paws twitched. She was chasing moths in her dreams.',
  'Then {name} and Luna tiptoed home again, slower now and slower: tick, tock, snore, snore, drip, drop, creak, creak, puff, puff. Quieter. And quieter. And quieter still. Shh.',
  'And {name} curled up in bed, warm and still, just like the kitten. Luna’s glow went soft and low, like a nightlight. The whole town was asleep, and now, so are you. We can’t be loud. Goodnight.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Late one night, when even the streetlamps looked sleepy, {name} heard a tiny mew. On the doorstep sat a kitten, batting at a moth. Muffet chased anything that fluttered, and that is exactly how she had got lost. Her little tag said: “Muffet. Blue Door. Button Hill.”',
  '“We must take her home,” whispered {name}, tucking Muffet close. Luna’s star tail glowed softly, the way it did when she was ready for an adventure. But the whole town of Hushbury was fast asleep, every window dark. So, we can’t be loud, we’ll tiptoe through.',
  'Here is the bakery, where the night baker kneads tomorrow’s bread while everyone else sleeps. The dough rises slowly in its bowls: puff, puff. Puff, puff. The baker winks and puts a floury finger to his lips. We can’t be loud, we’ll tiptoe through.',
  'Here is the old bridge, humped over the canal like a sleeping cat. Its wooden boards go creak, creak. Creak, creak. Tiptoe on the edges, where the boards are quiet and the moon is floating in the water. We can’t be loud, we’ll tiptoe through.',
  'Here is the fountain in the cobbled square. Drip, drop. Drip, drop. Muffet reaches out one paw to catch the shiny, fluttery drips, because of course she does. {name} holds her close, just in time. We can’t be loud, we’ll tiptoe through.',
  'Here is a big shaggy dog, asleep by a gate with one ear flipped inside out and one paw in his water bowl. Snore, snore. Snore, snore. Nobody breathe too loudly. Nobody even blink too loudly. We can’t be loud, we’ll tiptoe through.',
  'Here is the town clock, high in its tower, with the moon resting on its shoulder. Tick, tock. Tick, tock. It is always four minutes late, and everyone in Hushbury has politely agreed, a long time ago, not to mention it.',
  'Which way now? In the dark, all the lanes look the same, and Muffet is no help at all. Then {name} remembered the tag: Button Hill. And only one lane went up, the one paved with little round stones, like buttons. Up, up, softly up.',
  'At the very top was a blue door with a brass knocker shaped like a fish, which seemed right for a cat’s house. Beside it, a window had been left open just a crack, exactly the size of one small, lost kitten. Someone was waiting.',
  'Muffet climbed in, turned around three times and curled up in her basket by the warm stove. Her tail went still. Her eyes went shut. Then her paws began to twitch, just a little. She was chasing moths in her dreams.',
  'Then {name} and Luna tiptoed home again, slower now, and slower: tick, tock, snore, snore, drip, drop, creak, creak, puff, puff. Quieter. And quieter. And quieter still, until the only sound was their own soft steps. Shh.',
  'And {name} curled up in bed, warm and still, just like the kitten. Luna curled at the foot of the bed, and her glow went soft and low, like a nightlight. The whole town was asleep, and now, so are you. We can’t be loud. Goodnight.',
];

export default {
  id: 'tiptoe-through-the-sleeping-town',
  title: 'Tiptoe Through the Sleeping Town',
  mood: 'bedtime',
  genre: 'sleepy',
  voice: 'rhyme-chant',
  touches: ['slow-down', 'shout-along'],
  blurb:
    'A moth-chasing kitten turns up on the doorstep, and {name} and Luna must carry her home through a town that is fast asleep. Whisper the chorus together: “We can’t be loud, we’ll tiptoe through.”',
  lesson: 'Going gently and quietly is its own kind of brave.',
  artStyle:
    'Soft, cozy night-town art in muted risograph print layers of midnight blue, dusky rose and warm lamplight yellow, with slightly offset colors and grainy texture: a crooked little town of cobbled lanes, a lit bakery window with rising dough in bowls, a humped wooden bridge over a moonlit canal, a round fountain in a square, a clock tower with the moon resting on it, a lane of button-round stones climbing a hill to a blue door with a fish-shaped knocker. Muffet is a tiny fluffy grey kitten with white socks and a round tag; Luna is a small grey wolf pup with a glowing gold star on her head whose tail is the brightest thing on every page. A floury night baker, a shaggy dog with one ear inside out. Each spread gets darker and quieter. Calm and sleepy.',
  scenes: [
    'A tiny grey kitten batting at a moth on {name}’s doorstep at night.',
    '{name} carrying the kitten, Luna glowing, the dark sleeping town ahead.',
    'A lit bakery window; a floury baker winking; dough puffing in bowls.',
    'Tiptoeing along the edge of a humped wooden bridge over a moonlit canal.',
    'The fountain in the cobbled square; the kitten reaching for a drip.',
    'A shaggy dog asleep by a gate, one ear inside out, paw in his bowl.',
    'The town clock tower with the moon resting on its shoulder.',
    'A lane of round button stones winding up a hill in the dark.',
    'A blue door with a fish-shaped knocker and a window open a crack.',
    'The kitten curled in her basket by a warm stove, dreaming of moths.',
    '{name} and Luna tiptoeing home through the quiet town.',
    '{name} asleep in bed, Luna’s soft glow at the foot of the bed.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'How should {name} carry the kitten: in a little basket, or wrapped in a soft scarf?',
      options: [
        {
          icon: '🧺',
          label: 'In a basket',
          line: '{name} tucks Muffet into a little basket.',
        },
        {
          icon: '🧣',
          label: 'In a soft scarf',
          line: '{name} wraps Muffet in a soft scarf.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should Luna help {name} find the way: glow her star, or sniff the cobbles?',
      options: [
        {
          icon: '⭐',
          label: 'Glow her star',
          line: 'Luna’s star glows softly on the cobbles.',
        },
        {
          icon: '🐾',
          label: 'Sniff the cobbles',
          line: 'Luna sniffs the cobbles, nose down, tail up.',
        },
      ],
    },
  ],
} satisfies StarterStory;
