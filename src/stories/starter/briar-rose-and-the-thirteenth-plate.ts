import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A baby princess! Hooray!',
  'Twelve fairies. Twelve plates.',
  'Twinkle! Happy wishes.',
  'Thistle is left out. Hmph!',
  'Prick! Yawn. Everyone sleeps.',
  'Prickly briars grow and grow.',
  '{name} and Lumi find Thistle.',
  '“I’m sorry,” says Thistle.',
  'We need one more plate!',
  'Come and sit, Thistle!',
  'Sing! Roses! Everyone wakes!',
  'Thirteen plates. Goodnight!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'In a moon castle, a baby princess is born. Her name is Briar Rose.',
  'The King wants a party. Thirteen star fairies live nearby, but he has only twelve gold plates. So he asks just twelve fairies.',
  'At the party, each fairy gives the baby a happy wish. “Be kind!” “Be clever!” Twinkle, twinkle!',
  'Then in comes Fairy Thistle. She is the one who was left out. “Hmph! One day the princess will prick her finger and sleep and sleep!”',
  'Years later, Briar Rose pricks her finger on a spinning wheel. The magic starts. Yawn! Everyone in the castle falls asleep.',
  'They sleep for a hundred years. Prickly bushes called briars grow all around the castle.',
  'One day, {name} and Lumi find the castle. Fairy Thistle is sitting outside, all alone. She is crying.',
  '“I was sad because I was left out,” says Thistle. “I’m sorry I made that mean wish. Can you help me fix it?”',
  '“There was no plate for you,” says {name}. “You need a plate of your own. Let’s make one!”',
  'The briars bend out of the way to let them in. They put the new plate on the table. “Sit with us, Thistle!”',
  'Thistle is so happy that she sings. Her song stops the sleepy magic. The briars turn into roses, and everyone wakes up!',
  'Now the King has thirteen plates, so nobody is left out. Everyone is friends. Goodnight!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Long ago, in a castle on the moon, a baby princess is born. Her name is Briar Rose, and everyone cheers.',
  'The King has only twelve golden plates. So he asks twelve star fairies to the party, and leaves one fairy out.',
  'Each fairy gives the baby a wish. “Be kind!” “Be clever!” “Sing like a bird!” Twinkle, twinkle!',
  'Then Fairy Thistle bursts in, hurt and cross. “Nobody asked me! One day, she will prick her finger and fall asleep!”',
  'Years later, Briar Rose finds an old spinning wheel and pricks her finger. Yawn! The whole castle falls asleep.',
  'Prickly briars grow over the castle, higher and higher. For a hundred years, everyone sleeps.',
  'One day, {name} and Lumi the fox find the castle. Outside, Fairy Thistle sits all alone, crying.',
  '“I was so sad to be left out,” says Thistle. “I’m sorry I said that wish. Now I can’t fix it alone.”',
  '{name} thinks hard. “You never got a plate! Let’s make you a thirteenth plate, so you belong too.”',
  'The briars bend aside to let them in. They set the table, and {name} says, “Come and sit with us, Thistle.”',
  'Fairy Thistle sings a wake-up song. The briars turn into roses, and everyone wakes up with a giant yawn! The sleeping spell is broken because Thistle isn’t sad anymore.',
  'The King says sorry. Thistle says sorry. Now there are thirteen plates and lots of new friends. Goodnight!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Long ago, in a silver castle on the moon, a baby princess is born. Her name is Briar Rose, and the whole kingdom cheers and plans the biggest party ever.',
  'But the King has only twelve golden plates. “We can only ask twelve fairies,” he says. So twelve star fairies are invited, and the thirteenth, Fairy Thistle, is left out.',
  'At the party, each fairy gives the baby a wish. “Be kind!” “Be clever!” “Laugh like a bubbling brook!” Twinkle, twinkle, the wishes float down like snowflakes.',
  'Then the doors bang open. Fairy Thistle stands there, hurt and cross. “Nobody asked me! So here is my wish: one day she’ll prick her finger on a spinning wheel and fall fast asleep!”',
  'Years later, on her birthday, Briar Rose finds an old spinning wheel in a dusty tower. Prick! She yawns a huge yawn, and so does everyone else. The whole castle falls asleep, even the cat.',
  'Prickly briars grow around the sleeping castle, higher and higher and thicker and thicker. For a hundred years, nobody wakes up.',
  'One day, {name} and Lumi the fox find the briar castle. Outside, on a mossy rock, sits a small fairy with thistle-purple wings, crying all by herself.',
  '“I’m Thistle,” she sniffs. “I was so sad to be left out that I said a mean wish. I’m sorry, but I can’t undo it on my own.”',
  '{name} thinks hard. “The trouble started because you never got a plate. So let’s make you one! A thirteenth plate, just for you, so you belong too.”',
  'When they walk up with the new plate, the prickly briars bend aside to let them in. They set the table, add the thirteenth plate, and {name} says, “Come and sit with us, Thistle.”',
  'Fairy Thistle sits down and sings a soft wake-up song. The briars burst into pink roses, and everyone in the castle wakes up with a giant yawn. The cook finishes stirring the pudding.',
  'The King says, “I’m sorry I left you out.” Thistle says, “I’m sorry I was mean.” Briar Rose gives her a hug. Now there are always thirteen plates at every party. Goodnight!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Long ago, in a silver castle on the moon, a baby princess is born. Her name is Briar Rose, and the whole kingdom cheers and starts planning the biggest party the moon has ever seen.',
  'But the King has only twelve golden plates. “We can only ask twelve fairies,” he says with a shrug. So twelve star fairies are invited, and the thirteenth, Fairy Thistle, is left out.',
  'At the party, each fairy gives the baby a wish. “Be kind!” “Be clever!” “Laugh like a bubbling brook!” Twinkle, twinkle, the wishes float down over the cradle like snowflakes.',
  'Then the doors bang open. Fairy Thistle stands there, hurt and cross. “Nobody asked me! So here is my wish: one day she’ll prick her finger on a spinning wheel and fall fast asleep!”',
  'Years later, on her birthday, Briar Rose finds an old spinning wheel in a dusty tower. Prick! She yawns a huge yawn, and so does everyone else. The whole castle falls asleep, even the cat and the flies on the wall.',
  'Prickly briars grow around the sleeping castle, higher and higher and thicker and thicker, until only the tallest tower peeks out. For a hundred years, nobody wakes up.',
  'One day, {name} and Lumi the fox find the briar castle. Outside, on a mossy rock, sits a small fairy with thistle-purple wings, crying all by herself.',
  '“I’m Thistle,” she sniffs. “I was so sad to be left out that I said a mean wish, and I’ve been sorry for a hundred years. But I can’t undo it on my own.”',
  '{name} thinks hard. “The trouble started because you never got a plate. So let’s make you one! A thirteenth plate, just for you, so you know you belong too.”',
  'When they walk up with the new plate, the prickly briars bend aside to let them in, as if they’ve been waiting. They set the long table, add the thirteenth plate, and {name} says, “Come and sit with us, Thistle.”',
  'Fairy Thistle sits down and sings a soft wake-up song. The briars burst into pink roses, and everyone in the castle wakes up with a giant yawn. The cook finishes stirring the pudding, and the cat finishes her stretch.',
  'The King says, “I’m sorry I left you out.” Thistle says, “I’m sorry I was mean.” Briar Rose gives her a big hug. From then on, there are always thirteen plates at every party, and one spare, just in case. Goodnight!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Long ago, in a silver castle on the moon, a baby princess is born. Her name is Briar Rose, and the whole kingdom cheers and starts planning the biggest, sparkliest party the moon has ever seen.',
  'But the King has only twelve golden plates. “We can only ask twelve fairies,” he says with a shrug, not thinking much about it. So twelve star fairies are invited, and the thirteenth, Fairy Thistle, is left out.',
  'At the party, each fairy gives the baby a wish. “Be kind!” “Be clever!” “Laugh like a bubbling brook!” “Dance like a moonbeam!” Twinkle, twinkle, the wishes float down over the cradle like snowflakes.',
  'Then the doors bang open. Fairy Thistle stands there, hurt and cross, her wings trembling. “Nobody asked me! So here is my wish: one day she’ll prick her finger on a spinning wheel and fall fast asleep!”',
  'Years later, on her birthday, Briar Rose finds an old spinning wheel in a dusty tower she has never explored. Prick! She yawns a huge yawn, and so does everyone else. The whole castle falls asleep, even the cat and the flies on the wall.',
  'Prickly briars grow around the sleeping castle, higher and higher and thicker and thicker, until only the tip of the tallest tower peeks out. For a hundred years, nobody wakes up, and nobody can get in.',
  'One day, {name} and Lumi the fox find the briar castle while out exploring. Outside, on a mossy rock, sits a small fairy with thistle-purple wings, crying quietly all by herself.',
  '“I’m Thistle,” she sniffs. “I was so sad to be left out that I said a mean wish, and I’ve been sorry for a hundred years. But a wish made in anger can’t be undone on my own.”',
  '{name} thinks very hard. “The trouble started because you never got a plate. So let’s make you one! A thirteenth plate, just for you, so you know for sure that you belong too.”',
  'When they walk up with the new plate, the prickly briars bend aside to let them in, as if they’ve been waiting all this time. They set the long table, add the thirteenth plate, and {name} says, “Come and sit with us, Thistle.”',
  'Fairy Thistle sits down and sings a soft wake-up song. The briars burst into pink roses, and everyone in the castle wakes up with a giant yawn. The cook finishes stirring the pudding, and the cat finishes her very long stretch.',
  'The King says, “I’m sorry I left you out.” Thistle says, “I’m sorry I was mean.” Briar Rose gives her a big hug, and they become best friends. From then on, there are always thirteen plates at every party, and one spare, just in case. Goodnight!',
];

export default {
  id: 'briar-rose-and-the-thirteenth-plate',
  title: 'Briar Rose and the Thirteenth Plate',
  mood: 'bedtime',
  genre: 'fairytales',
  source: { tale: 'Little Briar Rose', origin: 'The Brothers Grimm, Germany, 1812' },
  blurb:
    'A left-out fairy’s cross wish puts a whole moon castle to sleep for a hundred years, until {name} and Lumi find her and think of the kindest way to wake everyone up.',
  lesson:
    'Leaving someone out can hurt a lot; a sorry and a seat at the table can fix what anger broke.',
  artStyle:
    'Soft painterly storybook art with a gentle galaxy glow: deep indigo and violet skies, a silver castle on the moon, golden plates, twisting briars that burst into pink roses, rounded friendly shapes and a calm, cozy mood. Lumi is a small orange fox with a softly glowing tail. Fairy Thistle is small with thistle-purple wings, sad rather than scary.',
  scenes: [
    'A silver castle on the moon; the King and Queen holding baby Briar Rose as the kingdom cheers.',
    'A long table with twelve golden plates; twelve star fairies arriving; a small purple-winged fairy watching from outside.',
    'Twelve fairies sprinkling twinkling wishes over the cradle.',
    'Fairy Thistle in the doorway, hurt and cross, wings trembling.',
    'Briar Rose by an old spinning wheel in a dusty tower, yawning; everyone in the castle falling asleep, the cat too.',
    'Prickly briars growing over the whole sleeping castle under a starry sky.',
    'The child and Lumi finding Fairy Thistle crying on a mossy rock outside the briars.',
    'Thistle explaining, looking sorry, wings drooping.',
    'The child holding up an idea: a thirteenth plate.',
    'The briars bending aside; the child setting the thirteenth plate on the long table; Thistle invited to sit.',
    'Thistle singing; briars bursting into pink roses; everyone waking with big yawns; the cook stirring pudding.',
    'The King and Thistle saying sorry; Briar Rose hugging Thistle; a party with thirteen plates; the child yawning.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 7,
      ask: 'How should {name} cheer up Fairy Thistle: share a sweet moon-berry, or tell her a silly joke?',
      options: [
        {
          icon: '🫐',
          label: 'Share a moon-berry',
          line: '{name} shares a sweet moon-berry with Thistle. She takes a tiny bite and stops crying.',
        },
        {
          icon: '😄',
          label: 'Tell a silly joke',
          line: '“Why did the moon skip dinner? It was full!” says {name}. Thistle gives a tiny, wobbly smile.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} make the thirteenth plate from: a slice of silver moonlight, or a flat shiny star?',
      options: [
        {
          icon: '🌙',
          label: 'Silver moonlight',
          line: '{name} cuts a round slice of silver moonlight. It makes a perfect, shimmering plate.',
        },
        {
          icon: '⭐',
          label: 'A shiny star',
          line: '{name} finds a flat, shiny star and polishes it. It makes a perfect, twinkling plate.',
        },
      ],
    },
  ],
} satisfies StarterStory;
