import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Soft cloud, {name}.',
  'Spin, spin, spin!',
  'Sleepy Snoozles.',
  'Luna tries. Whirr!',
  'Lumi tries. Giggle!',
  'Nova sings. Hush…',
  'Dream listens.',
  'A little star!',
  'Stuck and tickly.',
  'Magic book. Float…',
  'Wiggle, wiggle. Free!',
  'Sorry, says star.',
  'Spin… slow… stop.',
  'Night-night, Snoozles.',
  'Goodnight, planet.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is riding home on a soft cloud. Lumi the fox, Dream the bunny, Nova the cat and Luna the wolf pup are there, too.',
  'They see a tiny planet. It’s spinning around and around, very fast. “I’m so tired,” it says. “But I can’t stop spinning!”',
  'Little round people live there. They’re called Snoozles. Their beds are spinning, too! “Please help us,” they say. “We can’t sleep!”',
  'Luna has big paws. She tries to hold the planet still. But it’s going too fast! Whirr! It slips out of her paws.',
  'Next, Lumi makes funny faces at the planet. The planet laughs and laughs. But that makes it spin even faster!',
  'Next, Nova sings a soft song. The planet’s eyes start to close. Then, pop! Its eyes are open again.',
  'Dream has long ears, so she can hear very well. She listens to the planet. Hee-hee-hee! “It’s laughing!” she says. “Something is tickling it!”',
  '{name} looks under the planet. There’s a little gold star stuck there! Its points are tickling the planet. That’s why it can’t stop spinning!',
  'They have to get the star out. But the planet is too round and too wobbly. Nobody can reach under it.',
  '{name} has a magic book. When {name} reads it out loud, the words come out and glow. They float under the planet and lift it up!',
  'Now Dream can reach the star. She wiggles it, very gently. Wiggle, wiggle, pop! The star is free!',
  '“I’m sorry,” says the little star. “I was playing tag, and I got stuck!” Then it flies back home to the sky.',
  'Nothing is tickling the planet now. So it goes slower and slower. Spin, spin, stop.',
  'The Snoozles’ beds stop spinning, too. The Snoozles get under their blankets. They yawn, and they all go to sleep.',
  'The little planet closes its eyes. Now it can sleep, too. The friends wave, and the cloud takes them home. Goodnight, little planet.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'One soft, quiet night, {name}, Lumi the fox, Dream the bunny, Nova the cat and Luna the wolf pup are floating home on a fluffy lilac cloud.',
  'Far away, a tiny planet is spinning round and round, so fast it makes them dizzy. “I’m sooo tired,” it whispers. “But I can’t stop spinning.”',
  'On the planet live tiny round Snoozles in nightcaps. Their pillows slide, their blankets twirl, and their beds go spin, spin, spin. “Please help us sleep!”',
  '“We’ll help,” says {name}. Luna holds the little planet very gently in her big paws. But whirr! It spins right out of them.',
  'Next, Lumi makes the funniest faces to take the planet’s mind off spinning. The planet giggles… and spins even faster!',
  'Then Nova sings the softest lullaby. The planet’s eyes droop, and droop… and then POP! They are wide open again.',
  'Everyone sighs. But Dream points her long ears at the planet and listens. Under the whirring, there is a tiny sound: hee-hee-hee. “Something is tickling it.”',
  '{name} lies down at the edge of the cloud and peeks underneath. There, stuck under the planet, is a little golden star, its points tickling, tickling, tickling.',
  'But the planet is round and wobbly, and the little star is stuck tight. Nobody can reach it.',
  'Then {name} remembers the magic book. {name} opens it and reads the words very softly. The glowing words float out and lift the planet, gently, gently.',
  'Luna holds the book steady. Lumi’s tail lights the way. Dream reaches under with her soft paws, and wiggles, and wiggles… and the little star pops free!',
  '“Sorry!” giggles the little star. “I was playing tag with the comets and got stuck.” Nova gives it a soft boost, and it twinkles home to the sky.',
  'The tiny planet slows down. Spin… spin… sp-i-n. Its clouds settle like blankets. Its oceans go smooth and still.',
  'All over the planet, the Snoozles’ beds stop. They pull up their blankets, yawn tiny yawns, and drift to sleep.',
  'The little planet closes its eyes and dreams beneath a blanket of stars. The friends wave goodbye, and the cloud carries everyone home. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'One soft, quiet night, {name}, Lumi the fox, Dream the bunny, Nova the cat and Luna the wolf pup are floating home on a fluffy lilac cloud. Lumi yawns. Dream’s ears droop.',
  'Then Luna points. Far away, a tiny planet is spinning round and round and round, so fast it makes them dizzy just watching. “I’m sooo tired,” it whispers. “But I just can’t stop spinning.”',
  'On the planet live tiny round creatures called Snoozles, in little nightcaps. Snoozles love to sleep more than anything. But tonight their pillows slide, their blankets twirl, and their beds go spin, spin, spin.',
  '“We’ll help,” says {name}. First, Luna holds the little planet very gently in her big, strong paws. But whirr! It spins right out of them, like a top.',
  'Next, Lumi makes the funniest faces to take the planet’s mind off spinning: a crossed-eyes face, a puffed-cheeks face, a wiggly-nose face. The planet giggles… and spins even faster!',
  'Then Nova sits very still and whispers the softest lullaby. “Hush now, little planet, slow and round…” The planet’s eyes droop, and droop… and then POP! They are wide open again.',
  'Everyone sighs. But Dream isn’t sighing. She points her long ears at the planet and listens very carefully. Under the whirring, there is a tiny sound: hee-hee-hee. “Something,” says Dream, “is tickling it.”',
  '{name} lies down at the very edge of the cloud and peeks underneath. There, stuck under the planet, is a little golden star, its five points tickling, tickling, tickling. No wonder it can’t stop!',
  'But the planet is very round and very wobbly, and the little star is stuck tight. Every time someone reaches for it, the planet wobbles away.',
  'Then {name} remembers the magic book of floating words. {name} opens it and reads very softly: “Float, little planet, gentle and slow.” The glowing words drift out like ribbons and lift the planet, gently, gently.',
  'Luna holds the book steady. Lumi’s glowing tail lights the way. And Dream reaches under with her soft paws, and wiggles, and wiggles… and the little star pops free!',
  '“Sorry!” giggles the little star. “I was playing tag with the comets and got stuck.” Nova gives it a soft boost with her paw, and it twinkles back up to its place in the sky.',
  'The tiny planet slows down. Spin… spin… sp-i-n… stop. Its clouds settle around it like soft blankets. Its oceans go smooth and still.',
  'All over the planet, the Snoozles’ beds stop spinning. They pull up their blankets, fluff their pillows, yawn tiny yawns and drift off to sleep, one by one.',
  'The little planet closes its eyes and dreams beneath a blanket of stars. The friends wave goodbye, and the lilac cloud carries everyone softly home. {name} yawns too. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'One soft, quiet night, {name}, Lumi the fox, Dream the bunny, Nova the cat and Luna the wolf pup are floating home on a fluffy lilac cloud, after a long day of adventures. Lumi yawns a big yawn. Dream’s ears droop.',
  'Then Luna points. Far away, a tiny planet with a golden ring is spinning round and round and round, so fast it makes them dizzy just watching. “I’m sooo tired,” it whispers. “But I just can’t stop spinning.”',
  'On the planet live tiny round creatures called Snoozles, in little striped nightcaps. Snoozles love to sleep more than anything in the world. But tonight their pillows slide, their blankets twirl, and their beds go spin, spin, spin.',
  '“We’ll help,” says {name}. First, Luna holds the little planet very gently in her big, strong paws, to slow it down. But whirr! It spins right out of them, like a spinning top.',
  'Next, Lumi makes the funniest faces to take the planet’s mind off spinning: a crossed-eyes face, a puffed-cheeks face, a wiggly-nose face. The planet giggles and giggles… and spins even faster!',
  'Then Nova sits very still on the cloud and whispers the softest lullaby: “Hush now, little planet, slow and round, the stars are sleeping all around…” The planet’s eyes droop, and droop… and then POP! They are wide open again.',
  'Everyone sighs. But Dream isn’t sighing. She points her long ears at the planet and listens, very, very carefully. Under the whirring, there is a tiny sound: hee-hee-hee. “Shh,” says Dream. “Something is tickling it.”',
  '{name} lies down at the very edge of the cloud and peeks underneath. There, stuck under the planet, is a little golden star, its five points tickling, tickling, tickling. No wonder the planet can’t stop spinning!',
  'But the planet is very round and very wobbly, and the little star is stuck tight. Every time someone reaches for it, the planet giggles and wobbles away.',
  'Then {name} remembers the magic book of floating words, tucked in a pocket. {name} opens it and reads very softly: “Float, little planet, gentle and slow.” The glowing words drift out like silver ribbons and lift the planet, gently, gently.',
  'Luna holds the book open and steady. Lumi’s glowing tail lights the way like a lantern. And Dream reaches under with her soft paws, and wiggles, and wiggles… and the little star pops free!',
  '“Sorry!” giggles the little star. “I was playing tag with the comets and got stuck.” Nova gives it a soft boost with her paw, and it twinkles back up to its place in the sky, where it belongs.',
  'The tiny planet slows down. Spin… spin… sp-i-n… stop. Its fluffy clouds settle around it like soft blankets. Its little oceans go smooth and still, like glass.',
  'All over the planet, the Snoozles’ beds stop spinning. They pull up their blankets, fluff their pillows, yawn tiny yawns and drift off to sleep, one by one, snoring softly.',
  'The little planet closes its eyes and dreams beneath a blanket of stars. The friends wave goodbye, and the lilac cloud carries everyone slowly, softly home. {name} yawns a big yawn too. Goodnight, little planet.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'One soft, quiet night, {name}, Lumi the fox, Dream the bunny, Nova the cat and Luna the wolf pup are floating home on a fluffy lilac cloud, after a long day of adventures. Lumi yawns an enormous yawn. Dream’s ears droop sleepily over her eyes.',
  'Then Luna points. Far away, a tiny planet with a golden ring is spinning round and round and round, so fast it makes them dizzy just watching. They float closer. “I’m sooo tired,” it whispers. “But I just can’t stop spinning.”',
  'On the planet live tiny round creatures called Snoozles, in little striped nightcaps. Snoozles love to sleep more than anything in the whole world. But tonight their pillows slide, their blankets twirl, and their beds go spin, spin, spin across the floor.',
  '“We’ll help,” says {name}. First, Luna holds the little planet very gently in her big, strong paws, to try to slow it down. But whirr! It spins right out of them, like a spinning top that refuses to stop.',
  'Next, Lumi makes the funniest faces to take the planet’s mind off spinning: a crossed-eyes face, a puffed-cheeks face, a wiggly-nose face and a face nobody can describe. The planet giggles and giggles… and spins even faster!',
  'Then Nova sits very still on the cloud, tucks her tail around her paws and whispers the softest lullaby: “Hush now, little planet, slow and round, the stars are sleeping all around…” The planet’s eyes droop, and droop… and then POP! They are wide open again.',
  'Everyone sighs. But Dream isn’t sighing. She points her long ears at the planet and listens, very, very carefully, the way only a bunny can. Under the whirring, there is a tiny sound: hee-hee-hee. “Shh,” says Dream. “Something is tickling it.”',
  '{name} lies down flat at the very edge of the cloud and peeks underneath. There, stuck under the planet, is a little golden star, its five points tickling, tickling, tickling. No wonder the poor planet can’t stop spinning!',
  'But the planet is very round and very wobbly, and the little star is stuck tight. Every time someone reaches for it, the planet giggles helplessly and wobbles away, out of reach.',
  'Then {name} remembers the magic book of floating words, tucked safely in a pocket. {name} opens it and reads very softly, so as not to startle anyone: “Float, little planet, gentle and slow.” The glowing words drift out like silver ribbons and lift the planet, gently, gently.',
  'Luna holds the book open and steady with her big paws. Lumi’s glowing tail lights the way like a lantern. And Dream reaches under with her soft paws, and wiggles, and wiggles, very patiently… and the little star pops free!',
  '“Sorry!” giggles the little star. “I was playing tag with the comets, and I hid under here and got stuck.” Nova gives it a soft boost with her paw, and it twinkles back up to its own place in the sky, where it belongs.',
  'The tiny planet slows down. Spin… spin… sp-i-n… stop. Its fluffy clouds settle around it like soft, heavy blankets. Its little oceans go smooth and still, like glass, reflecting the stars.',
  'All over the planet, the Snoozles’ beds stop spinning at last. They pull up their blankets, fluff their pillows, yawn tiny yawns and drift off to sleep, one by one, snoring the softest little snores.',
  'The little planet closes its eyes and dreams beneath a blanket of stars. The friends wave goodbye, and the lilac cloud carries everyone slowly, softly home through the hush of space. {name} yawns a big yawn too. Goodnight, little planet.',
];

export default {
  id: 'tiny-planet-couldnt-sleep',
  title: 'The Little Planet That Couldn’t Sleep',
  mood: 'bedtime',
  genre: 'sleepy',
  blurb:
    'A tiny planet is spinning too fast to fall asleep, and its little Snoozles are dizzy and tired, until Dream hears a giggle and {name} finds out what is tickling it.',
  lesson:
    'Listening carefully and being patient and gentle can fix big problems, and everyone needs rest.',
  artStyle:
    'Soft, dreamy bedtime picture-book art in watercolour washes with coloured-pencil scribble texture (feel reference: story-art-references/tiny-planet-couldnt-sleep.png): lots of pale paper and soft blurry edges, a tiny coral-and-turquoise planet with a golden ring and a sleepy face, swirly pencil motion lines, tiny round fuzzy Snoozles in striped nightcaps, a fluffy lilac cloud, a little golden star with a giggly face, glowing words drifting like silver ribbons from a magic book. Coral orange, turquoise, lilac and violet. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny, Nova a fluffy grey cat, Luna a small grey wolf pup with a glowing gold star on her head, all with sleepy curved-line eyes. Calm, slow and cozy.',
  scenes: [
    'The child and the four friends, Lumi the orange fox, Dream the white bunny, Nova the grey cat and Luna the grey wolf pup, floating on a fluffy lilac cloud in a pale starry sky.',
    'A tiny ringed planet spinning fast with swirly motion lines and a tired face.',
    'Tiny round Snoozles in nightcaps, their beds and pillows sliding round.',
    'Luna gently holding the planet in big paws as it spins out of them.',
    'Lumi making funny faces; the planet giggling and spinning faster.',
    'Nova singing a lullaby, soft music notes drifting to the planet.',
    'Dream with long ears pointed at the planet, listening.',
    'The child peeking over the cloud’s edge at a little golden star stuck under the planet.',
    'The round, wobbly planet just out of reach.',
    'The child reading a magic book; glowing words floating out like ribbons and lifting the planet.',
    'Dream wiggling the little star free while Luna holds the book and Lumi’s tail glows.',
    'The giggling little star twinkling back up into the sky.',
    'The planet slowing; clouds settling like blankets; smooth oceans.',
    'Snoozles tucked in their beds, falling asleep.',
    'The sleeping little planet under a blanket of stars; the friends drifting home on the cloud.',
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
      ask: 'What should {name} say to the tired little planet: “Hello, little planet,” or “Don’t worry, we’re here to help”?',
      options: [
        {
          icon: '👋',
          label: 'Hello',
          line: '“Hello, little planet,” says {name} softly. The planet blinks a dizzy, sleepy blink.',
        },
        {
          icon: '💜',
          label: 'We’re here to help',
          line: '“Don’t worry, we’re here to help,” says {name}. The planet gives a tiny, tired smile.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} call down to the little stuck star: “Hold on, we’re coming!” or “Are you okay down there?”',
      options: [
        {
          icon: '⭐',
          label: 'Hold on!',
          line: '“Hold on, little star, we’re coming!” calls {name} softly.',
        },
        {
          icon: '💬',
          label: 'Are you okay?',
          line: '“Are you okay down there?” whispers {name}. “Hee-hee, it tickles!” says the little star.',
        },
      ],
    },
  ],
} satisfies StarterStory;
