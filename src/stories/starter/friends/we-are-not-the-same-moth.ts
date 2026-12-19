import type { PageTexts, StarterStory } from '../types';

// Told by three little voices that keep finishing each other's sentences,
// sometimes wrongly, until each moth finds the part only they can say.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“We are Dot…” “…Dash…” “…and Dusk!”',
  '“Hi, Moonmoths!” Which is which?',
  '“We like…” “…the moon!” “…pancakes?”',
  'Luna has a message!',
  'Fly, fly! What did she say?',
  '“The moon falls down! Bring a bunny!”',
  'Barnaby puts Dream in a pot!',
  '{name} says, “Wait!”',
  '“One at a time,” says {name}.',
  'Dash counts: twelve!',
  'Dusk sees: white flowers!',
  'Dot hums: party!',
  'Moonflowers! Midnight! Honey!',
  'Twelve bongs. Flowers open!',
  'Dot hums. Dash counts. Dusk sees.',
  '“We are a team!” Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '“We are Dot…” “…Dash…” “…and Dusk!” “We are the Moonmoths!”',
  'Everyone calls them “the Moonmoths.” Nobody knows which is which.',
  'They finish each other’s sentences. “We love…” “…the moon!” “…and pancakes?”',
  'Luna gives them a message for Barnaby the bear. It’s important!',
  'They fly off. But each one remembers only a little bit.',
  'They tell Barnaby: “The moon is falling! Bring a bunny in a pot!”',
  'Sleepy Barnaby carries Dream the bunny in a honey pot. Oh dear.',
  '{name} sees them. “What is going on?”',
  '“Let’s hear each of you, one at a time,” says {name}.',
  'Dash loves numbers. “Luna said twelve. Midnight!”',
  'Dusk loves colors. “She said white flowers. Moonflowers!”',
  'Dot loves sounds. “She said it like a song: party! Bring honey!”',
  '“The moonflowers open at midnight. Bring honey for the party!”',
  'At midnight, the white moonflowers open. Dash counts twelve chimes.',
  'Dot hums. Dash counts. Dusk names every color. Each one is different.',
  '“We are not the same…” “…but we are…” “…a team!” Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '“We are Dot…” “…and Dash…” “…and Dusk!” “We are the Moonmoths!” “We live in the moonflower patch…” “…and we fly at night…” “…and we are the SAME!” says everyone else.',
  'Nobody can tell them apart. “Hello, Dash!” says Lumi. “I’m Dot,” says Dot. “Hello, Dot!” says Dream. “I’m Dusk,” says Dusk. It happens all day long.',
  'They finish each other’s sentences, every time. “We love…” “…the moon!” “…and…” “…pancakes?” “No, Dash.” “I’m Dusk.” They giggle until their wings shake.',
  'One evening, Luna gives them an important message. “Tell Barnaby: tonight the moonflowers open at midnight. Bring your honey pot for the party.”',
  'Off they fly, tails spinning. “Our twirly tails mix up the bats,” they say. But the message gets mixed up too. Each moth only remembers a little piece of it.',
  'They wake up Barnaby the bear. “Tonight…” “…the moon…” “…falls down!” “At midnight…” “…bring a bunny…” “…in a pot!” Barnaby blinks. “Oh no,” he yawns.',
  'So sleepy Barnaby finds Dream the bunny, pops her gently into his big honey pot, and carries her off to watch the moon fall down. “Um,” says Dream from the pot.',
  'That’s when {name} sees them: a bear, a bunny in a honey pot, and three moths all talking at once. “Wait!” says {name}. “What’s going on?”',
  '“One at a time,” says {name}. “Let’s hear each of you. What did Luna really say?” The moths look at each other. Nobody has ever asked them one at a time.',
  'Dash goes first. “I love numbers. I remember the number! Luna said twelve o’clock. That’s midnight!”',
  'Then Dusk. “I love colors. I remember the color! Luna said white flowers. That means the moonflowers!”',
  'Then Dot. “I love sounds. I remember how she said it, like a little song: ‘Bring your honey for the PARTY!’”',
  'Put together, it makes sense at last. “The moonflowers open at midnight. Bring honey for the party!” “Oh,” says Barnaby. “Not a bunny.” Dream climbs out of the pot.',
  'At midnight, the bell chimes, and Dash counts every bong: twelve! The moonflowers open, white and glowing. Everyone eats honey on the soft grass.',
  'Now everyone knows which moth is which. Dot is the one who hums. Dash is the one who counts. Dusk is the one who notices every color.',
  '“We are not the same…” says Dot. “…but we are…” says Dash. “…a team!” says Dusk. And for once, they all finish the sentence together. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '“We are Dot…” “…and Dash…” “…and Dusk!” “We are the Moonmoths!” “We live in the moonflower patch…” “…and we fly at night…” “…and we are exactly the SAME!” says everybody else in the meadow.',
  'Nobody can tell them apart. “Hello, Dash!” says Lumi. “I’m Dot,” says Dot. “Hello, Dot!” says Dream. “I’m Dusk,” says Dusk. “Hello, Moonmoths!” says everyone. It happens all day long, every day.',
  'They finish each other’s sentences, every single time. “We love…” “…the moon!” “…and…” “…pancakes?” “No, Dash, that’s not what I was going to say.” “I’m Dusk.” And they giggle until their wings shake.',
  'One evening, Luna the star pup gives them a very important message. “Please tell Barnaby: tonight the moonflowers open at midnight. Bring your honey pot for the party.”',
  'Off they fly, tails spinning. “Our long twirly tails spin when we fly, so the bats get mixed up!” they giggle. But the message gets mixed up too. Each moth only remembers a little piece of it.',
  'They wake up Barnaby the bear. “Tonight…” says Dot. “…the moon…” says Dusk. “…falls down!” says Dash. “At midnight…” “…bring a bunny…” “…in a pot!” Barnaby blinks. “Oh no,” he yawns.',
  'So sleepy Barnaby finds Dream the bunny, pops her very gently into his big honey pot, and carries her off across the meadow to watch the moon fall down. “Um,” says Dream from inside the pot.',
  'That’s when {name} sees them: a bear, a bunny in a honey pot, and three moths all talking at once. “Wait!” says {name}. “What is going on?”',
  '“One at a time, please,” says {name}. “Let’s hear each of you on your own. What did Luna really say?” The moths look at each other. Nobody has ever asked them one at a time before.',
  'Dash goes first. “I love numbers. I count everything. And I remember the number! Luna said twelve o’clock. That’s midnight!”',
  'Then Dusk. “I love colors. I notice every color there is. And I remember the color! Luna said white flowers. That means the moonflowers!”',
  'Then Dot. “I love sounds. I hum all day. And I remember how she said it, like a little song: ‘Bring your honey for the PARTY!’”',
  'Put together, it finally makes sense. “The moonflowers open at midnight. Bring honey for the party!” “Ohhh,” says Barnaby slowly. “Not a bunny. Honey.” Dream climbs out of the pot and brushes herself off.',
  'At midnight, the old bell chimes, and Dash counts every single bong: twelve! The moonflowers open, white and glowing like little lamps. Everyone eats honey on the soft, cool grass.',
  'And now everyone in the meadow knows which moth is which. Dot is the one who hums. Dash is the one who counts. Dusk is the one who notices every single color.',
  '“We are not the same…” says Dot. “…but we are…” says Dash. “…a team!” says Dusk. And for once, they all finish the sentence exactly right, together. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '“We are Dot…” “…and Dash…” “…and Dusk!” “We are the Moonmoths!” “We live in the moonflower patch…” “…and we fly at night…” “…and we are exactly the SAME!” says everybody else in the whole meadow, before they can finish.',
  'Nobody can tell them apart. “Hello, Dash!” says Lumi. “I’m Dot,” says Dot. “Hello, Dot!” says Dream. “I’m Dusk,” says Dusk. “Hello, Moonmoths!” says everyone else, which is easier. It happens all day long, every single day.',
  'They finish each other’s sentences, every single time. “We love…” “…the moon!” “…and…” “…pancakes?” “No, Dash, that’s not what I was going to say at all.” “I’m Dusk.” And they giggle until their pale green wings shake.',
  'One evening, Luna the star pup flutters them over to her. She gives them a very important message. “Please tell Barnaby: tonight the moonflowers open at midnight. Bring your honey pot for the party.”',
  'Off they fly into the dark, tails spinning. “Our long twirly tails spin when we fly, so the bats get mixed up and can’t catch us!” they giggle. But the message gets mixed up too. Each moth only remembers a little piece of it.',
  'They wake up Barnaby the bear. “Tonight…” says Dot. “…the moon…” says Dusk. “…falls down!” says Dash. “At midnight…” “…bring a bunny…” “…in a pot!” Barnaby blinks slowly, twice. “Oh no,” he yawns. “That sounds serious.”',
  'So sleepy Barnaby finds Dream the bunny, pops her very gently into his big honey pot, and carries her off across the meadow to watch the moon fall down. “Um,” says Dream politely, from inside the pot.',
  'That’s when {name} sees them: a bear in a nightcap, a bunny in a honey pot, and three moths all talking at once, louder and louder. “Wait!” says {name}. “What is going on?”',
  '“One at a time, please,” says {name}. “Let’s hear each of you on your own. What did Luna really say?” The moths look at each other in surprise. Nobody has ever asked them one at a time before.',
  'Dash goes first. “I love numbers. I count everything: stars, steps, sneezes. And I remember the number! Luna said twelve o’clock. That’s midnight!”',
  'Then Dusk. “I love colors. I notice every color there is, even in the dark. And I remember the color! Luna said white flowers. That means the moonflowers!”',
  'Then Dot. “I love sounds. I hum all day long. And I remember how she said it, like a little song that goes up at the end: ‘Bring your honey for the PARTY!’”',
  'Put together, it finally makes sense. “The moonflowers open at midnight. Bring honey for the party!” “Ohhh,” says Barnaby, very slowly. “Not a bunny. Honey.” Dream climbs out of the pot and brushes off her ears.',
  'At midnight, the old bell chimes, and Dash counts every single bong: twelve! The moonflowers open, one by one, white and glowing like little lamps. Everyone eats honey together on the soft, cool grass.',
  'And now everyone in the meadow knows which moth is which. Dot is the one who hums. Dash is the one who counts. Dusk is the one who notices every single color. Three different moths, each one special.',
  '“We are not the same…” says Dot. “…but we are…” says Dash. “…a team!” says Dusk. And for once, they all finish the sentence exactly right, together. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  '“We are Dot…” “…and Dash…” “…and Dusk!” “We are the Moonmoths!” “We live in the moonflower patch…” “…and we fly at night…” “…and we are exactly the SAME!” says everybody else in the whole meadow, before the moths can even finish.',
  'Nobody can tell them apart. “Hello, Dash!” says Lumi. “I’m Dot,” says Dot. “Hello, Dot!” says Dream. “I’m Dusk,” says Dusk. “Hello, Moonmoths!” says everybody else, because it’s easier. It happens all day long, every single day, and it is a tiny bit annoying.',
  'They finish each other’s sentences, every single time, whether anyone wants them to or not. “We love…” “…the moon!” “…and…” “…pancakes?” “No, Dash, that is not what I was going to say at all.” “I’m Dusk.” And they giggle until their pale green wings shake.',
  'One evening, Luna the star pup calls them over. She gives them a very important message, and says it slowly and clearly. “Please tell Barnaby: tonight the moonflowers open at midnight. Bring your honey pot for the party.”',
  'Off they fly into the dark, tails spinning. “Our long twirly tails spin when we fly, so the bats get mixed up and can’t catch us!” they giggle. But the message gets mixed up too, somewhere over the pond. Each moth only remembers one little piece of it.',
  'They wake up Barnaby the bear. “Tonight…” says Dot. “…the moon…” says Dusk. “…falls down!” says Dash. “At midnight…” “…bring a bunny…” “…in a pot!” Barnaby blinks slowly, twice, which is how he thinks. “Oh no,” he yawns. “That sounds very serious.”',
  'So sleepy Barnaby finds Dream the bunny, pops her very gently into his big honey pot, and carries her off across the meadow to watch the moon fall down. “Um,” says Dream politely, from inside the pot. “Is this… the plan?”',
  'That’s when {name} sees them: a bear in a nightcap, a bunny in a honey pot, and three moths all talking at once, louder and louder and faster and faster. “Wait!” says {name}. “What is going on?”',
  '“One at a time, please,” says {name}. “Let’s hear each of you on your own. What did Luna really say?” The moths look at each other in surprise. In their whole lives, nobody has ever asked them one at a time before.',
  'Dash goes first. “I love numbers. I count everything: stars, steps, sneezes, sheep. And I remember the number! Luna said twelve o’clock. That’s midnight!”',
  'Then Dusk. “I love colors. I notice every color there is, even in the dark, even the gray ones. And I remember the color! Luna said white flowers. That means the moonflowers!”',
  'Then Dot. “I love sounds. I hum all day long, and I remember tunes. And I remember how she said it, like a little song that goes up at the end: ‘Bring your honey for the PARTY!’”',
  'Put together, it finally makes perfect sense. “The moonflowers open at midnight. Bring honey for the party!” “Ohhh,” says Barnaby, very slowly. “Not a bunny. Honey.” Dream climbs out of the pot, brushes off her ears, and says it was actually quite cozy.',
  'At midnight, the old bell in the village chimes, and Dash counts every single bong: twelve! The moonflowers open, one by one, white and glowing like little lamps. Everyone eats honey together on the soft, cool grass, and Dusk names all the colors of the night.',
  'And now everyone in the meadow knows which moth is which. Dot is the one who hums. Dash is the one who counts. Dusk is the one who notices every single color. Three different moths, each one special, and nobody calls them “the Moonmoths” anymore. Well, hardly ever.',
  '“We are not the same…” says Dot. “…but we are…” says Dash. “…a team!” says Dusk. And for once, they all finish the sentence exactly right, together, at exactly the same time. Goodnight, {name}.',
];

export default {
  id: 'we-are-not-the-same-moth',
  title: 'We Are Not the Same Moth',
  mood: 'bedtime',
  genre: 'friends',
  blurb:
    'Dot, Dash and Dusk always finish each other’s sentences, and nobody can tell them apart. When they mix up an important message (“bring a bunny in a pot!”), {name} finds out what makes each moth special.',
  lesson: 'Brothers, sisters and best friends can be a team and still each be their very own self.',
  artStyle:
    'Soft, glowing night-meadow art in watercolour and ink, in the Lullumi Storybook Galaxy look (Night mode), with gentle humor. The three Moonmoths are small pale-green moths with long twirly tails and shimmering wings that glow like night-lights; they look almost alike, with one tiny difference each that readers can spot (Dot has a round spot, Dash a little stripe, Dusk a lavender wing tip). Speech is shown as three little overlapping speech bubbles. The moonflower patch, a pond, the old village bell tower, Luna (a small grey wolf pup with a glowing gold star on her head), Barnaby (a big sleepy brown bear in a striped nightcap) carrying Dream (a white bunny) in a big honey pot. White moonflowers opening at midnight like little lamps.',
  scenes: [
    'Three nearly identical moths in a row over the moonflower patch.',
    'Lumi and Dream greeting the wrong moths; the moths correcting them.',
    'The three moths giggling mid-sentence, three overlapping speech bubbles.',
    'Luna giving the moths a message under the moon.',
    'The moths flying off, tails spinning; the message turning into a jumble of words.',
    'The moths waking up a very sleepy Barnaby.',
    'Barnaby carrying Dream in a honey pot across the meadow, looking up at the moon.',
    'The child stopping the strange parade.',
    'The child kneeling, asking each moth one at a time.',
    'Dash counting on tiny legs, a big 12 glowing.',
    'Dusk pointing at white moonflowers.',
    'Dot humming, little music notes floating up.',
    'Dream climbing out of the honey pot; Barnaby’s slow “Ohhh.”',
    'Midnight: the bell chiming, moonflowers opening, everyone eating honey.',
    'Each moth doing their own thing: humming, counting, naming colors.',
    'The three moths together on one moonflower, saying the last line at once.',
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
      ask: 'Can {name} tell the moths apart? Guess: is the one in the middle Dot, or Dash?',
      options: [
        {
          icon: '⚪',
          label: 'Dot',
          line: '“Dot?” guesses {name}. “Dash!” giggles the middle one.',
        },
        {
          icon: '➖',
          label: 'Dash',
          line: '“Dash?” guesses {name}. “Dusk!” giggles the middle one.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'There’s a bunny in a honey pot! What should {name} do first: help Dream out, or ask the moths what happened?',
      options: [
        {
          icon: '🍯',
          label: 'Help Dream out',
          line: '{name} helps Dream sit up comfortably in the pot. “Thank you,” says Dream.',
        },
        {
          icon: '🦋',
          label: 'Ask the moths',
          line: '{name} turns to the three moths, who are all talking at once.',
        },
      ],
    },
  ],
} satisfies StarterStory;
