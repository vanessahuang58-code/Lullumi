import type { PageTexts, StarterStory } from '../types';

// Told by Nova herself in a whispery, very serious cat-detective voice
// ("The night was quiet. Too quiet."), which she takes far more seriously
// than anyone else does.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am Nova. I am a cat detective.',
  'Lanterns are gone!',
  'My helper: {name}.',
  'Oops. I push a thimble. Clink!',
  'Wax drips. A clue!',
  'Tiny giggles. A clue!',
  'I was a lost kitten once.',
  'Lanterns helped me home.',
  'Clink! The tower is hollow!',
  'Squeeze! In we go.',
  'The Moonmoths!',
  '“Dusk is lost!”',
  'A big light for Dusk!',
  'Dusk is home!',
  'Lanterns go back.',
  'Case closed. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'My name is Nova. I am a cat. I am also a detective. That means I solve mysteries.',
  'One night, it was too quiet and too dark. The lanterns that light up our town were gone! Somebody took them. But who?',
  'Every detective needs a helper. My helper is {name}. {name} is very good at seeing things.',
  'First, I push a tiny metal cup off the roof. Clink, clink! It rolls away. Why did I do that? I am a cat. Cats do that.',
  'Then we find a clue. There are drips of candle wax on the roof. Somebody carried the lanterns this way!',
  'Here is another clue. Tee-hee! We hear tiny giggles, high up in the dark. Who is that?',
  'I know this roof well. When I was a kitten, I got lost up here. I was cold and scared.',
  'Then the lanterns came on, one by one. I followed the lights all the way home. So I love those lanterns. I have to find them!',
  'Clink! Far away, my little cup rolls into the old clock tower. It makes a big echo. So the tower must be empty inside. It’s a good place to hide things!',
  'There is a tiny hole in the wall. I put my whiskers in first. If my whiskers fit, then I fit. They fit! In I go.',
  'All the lanterns are here! And so are two little moths. They are Dot and Dash, the Moonmoths. They took the lanterns!',
  '“We’re sorry!” they cry. “Our sister Dusk is lost in the dark. We wanted to make a big, bright light, so she can find us.”',
  '{name} has an idea. “Put all the lanterns in the window, up high. Then Dusk can see them from far away!”',
  'So we do. The light shines out across the sky. And here comes a tired little moth. It’s Dusk! She followed the light home.',
  'In the morning, we put all the lanterns back where they go. The Moonmoths help.',
  'The mystery is solved. The town is bright again. Goodnight, Lantern Town. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'The name is Nova. I am a cat. I work the rooftops of Lantern Town. I am also, in case you didn’t know, a detective.',
  'The night was quiet. Too quiet. Because one by one, the lanterns of Lantern Town were disappearing. Something was up. Something small.',
  'Every great detective needs a helper. Mine is {name}. {name} has good eyes and does not ask too many questions. Mostly.',
  'First, I push a little thimble off the ledge. Clink, clink, clink, all the way down. Why? I am a cat. We do that. Moving on.',
  'Clue number one: tiny drips of candle wax, all along the roof ridge. Somebody carried lanterns this way. Somebody with very small feet.',
  'Clue number two: giggles. Tiny, high giggles, up in the dark. Lantern thieves do not usually giggle. I wrote that down.',
  'I know these rooftops well. Once, a long time ago, I was a lost kitten up here, cold and scared, with no idea which way was home.',
  'The lamplighter’s lanterns came on, one by one, like a path. I followed them all the way home. So these lanterns? They matter to me.',
  'Then, from far away: clink! That thimble rolled all the way into the old clock tower. And the clink echoed. The tower was hollow inside.',
  'There was only one way in: a gap in the bricks no wider than a ruler. My whiskers are as wide as I am. If my whiskers fit, I fit. They fit.',
  'Inside: every missing lantern, glowing in a big pile. And two little Moonmoths, Dot and Dash, looking very guilty.',
  '“We’re sorry!” cried Dot. “Our sister Dusk got lost in the clouds,” said Dash. “We wanted to make a light so big she could find us!”',
  'I understood. I was lost once too. {name} had an idea: hang all the lanterns in the tower window, so the light shines out across the whole sky.',
  'The tower window blazed like a lighthouse. And out of the clouds, flutter, flutter, came a small, tired moth. Dusk was home.',
  'In the morning, we put every lantern back where it belonged. The Moonmoths said sorry to the whole town. Then they giggled. They can’t help it.',
  'Case closed. The night was quiet again. Just right quiet. Goodnight, Lantern Town. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'The name is Nova. I am a cat. I work the rooftops of Lantern Town, where the chimneys are tall and the shadows are long. I am also, in case you didn’t know, a detective.',
  'The night was quiet. Too quiet. Because one by one, the paper lanterns of Lantern Town were disappearing from their strings. Something was up. Something small.',
  'Every great detective needs a helper. Mine is {name}. {name} has sharp eyes, quiet feet, and does not ask too many questions. Mostly.',
  'First, I push a little silver thimble off the ledge. Clink, clink, clink, all the way down the roof. Why? I am a cat. We do that. Moving on.',
  'Clue number one: tiny drips of candle wax, all along the roof ridge, like a dotted line. Somebody carried lanterns this way. Somebody with very small feet.',
  'Clue number two: giggles. Tiny, high, fluttery giggles, somewhere up in the dark. In my experience, lantern thieves do not usually giggle. I wrote that down.',
  'I know these rooftops better than anyone. Once, a long time ago, I was a lost kitten up here, cold and scared and small, with no idea which way was home.',
  'Then the lamplighter came by, and the lanterns came on, one by one, like a path of little moons. I followed them all the way home. So these lanterns? They matter to me.',
  'Then, from far away, I heard it: clink! My thimble had rolled all the way across the roofs and into the old clock tower. And the clink echoed. The tower was hollow inside.',
  'There was only one way in: a crack in the bricks no wider than a ruler. My whiskers are about as wide as I am. If my whiskers fit, I fit. They fit.',
  'Inside: every missing lantern, glowing in a big, warm pile. And two little Moonmoths, Dot and Dash, looking very, very guilty.',
  '“We’re so sorry!” cried Dot. “Our sister Dusk got lost in the clouds,” said Dash. “We wanted to make a light so big that she could find her way back to us!”',
  'I understood. I was lost once too. Then {name} had a good idea: hang all the lanterns in the tower’s big round window, so the light would shine out across the whole sky.',
  'The tower window blazed like a lighthouse. And out of the clouds, flutter, flutter, came one small, tired moth with a long twirly tail. Dusk was home.',
  'In the morning, we put every lantern back on its string. The Moonmoths said sorry to the whole town, very politely. Then they giggled. They really can’t help it.',
  'Case closed. The night was quiet again. The good kind of quiet. Goodnight, Lantern Town. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'The name is Nova. I am a cat. I work the rooftops of Lantern Town, where the chimneys are tall, the shadows are long, and the pigeons know better than to ask questions. I am also, in case you didn’t know, a detective.',
  'The night was quiet. Too quiet. Because one by one, the paper lanterns of Lantern Town were disappearing from their strings, and nobody had seen a thing. Something was up. Something small.',
  'Every great detective needs a helper. Mine is {name}. {name} has sharp eyes, quiet feet, a good flashlight, and does not ask too many questions. Mostly.',
  'First, I push a little silver thimble off the ledge with one paw. Clink, clink, clink, all the way down the slanted roof. Why did I do that? I am a cat. We do that. Moving on.',
  'Clue number one: tiny drips of candle wax, all along the roof ridge, like a dotted line on a map. Somebody carried lanterns this way. Somebody with very small feet, and a lot of them.',
  'Clue number two: giggles. Tiny, high, fluttery giggles, somewhere up in the dark above the chimneys. In my experience, lantern thieves do not usually giggle. I wrote that down. Twice.',
  'I know these rooftops better than anyone. Once, a long time ago, I was a lost kitten up here, cold and scared and very small, with no idea which way was home.',
  'Then the lamplighter came by with a long pole, and the lanterns came on, one by one, like a path of little moons. I followed them all the way home. So these lanterns? They matter to me.',
  'Then, from far away, I heard it: clink! My thimble had rolled all the way across the rooftops and into the old clock tower. And the clink echoed, around and around. The tower was hollow inside.',
  'There was only one way in: a crack in the bricks no wider than a ruler. “Will you fit?” asked {name}. My whiskers are about as wide as I am. If my whiskers fit, I fit. They fit.',
  'Inside: every missing lantern, glowing in a big, warm, wobbly pile. And two little Moonmoths, Dot and Dash, looking very, very guilty indeed.',
  '“We’re so sorry!” cried Dot. “Our little sister Dusk got lost in the clouds tonight,” said Dash. “We wanted to make a light so big that she could find her way back to us!”',
  'I understood. I was lost once too. Then {name} had a very good idea: hang all the lanterns in the tower’s big round window, so the light would shine out across the whole sky at once.',
  'The tower window blazed like a lighthouse. We waited. And then, out of the clouds, flutter, flutter, came one small, tired moth with a long twirly tail. Dusk was home.',
  'In the morning, we put every single lantern back on its string. The Moonmoths said sorry to the whole town, very politely, one by one. Then they giggled. They really can’t help it.',
  'Case closed. The night was quiet again. The good kind of quiet, with lanterns in it. Goodnight, Lantern Town. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'The name is Nova. I am a cat. I work the rooftops of Lantern Town, where the chimneys are tall, the shadows are long, and the pigeons know better than to ask questions. I am also, in case you didn’t already know, a detective. A very good one.',
  'The night was quiet. Too quiet. Because one by one, the paper lanterns of Lantern Town were disappearing from their strings, and nobody had seen a thing. The baker was worried. The mayor was worried. Something was up. Something small.',
  'Every great detective needs a helper. Mine is {name}. {name} has sharp eyes, quiet feet, a good flashlight, and does not ask too many questions. Mostly. Sometimes {name} asks why I’m talking like this. I ignore that.',
  'First, I push a little silver thimble off the ledge with one paw. Clink, clink, clink, all the way down the slanted roof. Why did I do that? I am a cat. We do that. Nobody knows why, not even us. Moving on.',
  'Clue number one: tiny drips of candle wax, all along the roof ridge, like a dotted line on a treasure map. Somebody carried lanterns this way. Somebody with very small feet, and a great many of them.',
  'Clue number two: giggles. Tiny, high, fluttery giggles, somewhere up in the dark above the chimneys. In my long experience, lantern thieves do not usually giggle. I wrote that down. Twice. And underlined it.',
  'I know these rooftops better than anyone in town. Once, a long time ago, I was a lost kitten up here, cold and scared and very small, with no idea at all which way was home.',
  'Then the old lamplighter came by with his long pole, and the lanterns came on, one by one, like a path of little moons across the roofs. I followed them all the way home. So these lanterns? They matter to me. More than I usually say.',
  'Then, from far away, I heard it: clink! My thimble had rolled all the way across the rooftops and into the old clock tower. And the clink echoed, around and around and around. The tower was hollow inside. Interesting.',
  'There was only one way in: a crack in the bricks no wider than a ruler. “Will you even fit?” asked {name}. My whiskers are about as wide as I am, so they tell me whether a gap is big enough. If my whiskers fit, I fit. They fit.',
  'Inside: every missing lantern, glowing in a big, warm, wobbly pile that reached halfway up the clock. And two little Moonmoths, Dot and Dash, looking very, very guilty indeed, with wax on their feet.',
  '“We’re so sorry!” cried Dot. “Our little sister Dusk got lost in the clouds tonight,” said Dash. “We looked and looked. We wanted to make a light so big that she could find her way back to us!”',
  'I understood. I was lost once too, and a light brought me home. Then {name} had a very good idea: hang all the lanterns together in the tower’s big round window, so the light would shine out across the whole sky at once.',
  'The tower window blazed like a lighthouse over the sleeping town. We waited. And waited. And then, out of the clouds, flutter, flutter, came one small, tired moth with a long twirly tail. Dusk was home.',
  'In the morning, we put every single lantern back on its string, exactly where it belonged. The Moonmoths said sorry to the whole town, very politely, one by one. Then they giggled. They really, truly can’t help it.',
  'Case closed. The night was quiet again. The good kind of quiet, with lanterns in it, and three moths asleep in a row. Goodnight, Lantern Town. Goodnight, {name}. Detective Nova, signing off.',
];

export default {
  id: 'nova-of-the-rooftops',
  title: 'Nova of the Rooftops',
  mood: 'bedtime',
  genre: 'friends',
  blurb:
    'The night was quiet. Too quiet. The lanterns of Lantern Town are vanishing, and Detective Nova (a cat) and her helper {name} follow a trail of wax drips and tiny giggles across the rooftops.',
  lesson:
    'When someone does something wrong, finding out why can lead to helping instead of blaming.',
  artStyle:
    'Moody-but-cozy rooftop mystery art in watercolour and ink, in the Lullumi Storybook Galaxy look: a deep blue night over Lantern Town, slanted tile roofs, tall chimneys, strings of glowing paper lanterns (some strings empty), an old brick clock tower with a big round window. Playful detective touches: Nova’s little notebook, a magnifying glass, dotted wax drips like a map trail, a silver thimble. Nova is a sleek, very fluffy blue-gray cat with amber eyes and a serious expression; the Moonmoths (Dot, Dash and Dusk) are three small pale-green moths with long twirly tails. A soft flashback page shows a tiny lost kitten following lanterns home. Calm enough for evening, with a gentle sense of mystery.',
  scenes: [
    'Nova on a chimney top under the moon, looking very serious.',
    'Empty lantern strings over Lantern Town.',
    'Nova and the child on the rooftop with a flashlight and notebook.',
    'Nova pushing a thimble off a ledge with one paw; it bouncing down.',
    'Dotted wax drips along a roof ridge.',
    'Nova’s ears up, listening to giggles in the dark.',
    'Flashback: a tiny lost kitten alone on the rooftops.',
    'Flashback: lanterns lighting one by one; the kitten following them home.',
    'The thimble rolling into the old clock tower; an echo drawn as rings.',
    'Nova squeezing through a narrow crack, whiskers first.',
    'Inside the tower: a glowing pile of lanterns and two guilty Moonmoths.',
    'Dot and Dash explaining, a little lost moth drawn in a thought bubble.',
    'The child and Nova hanging lanterns in the round tower window.',
    'The tower window blazing like a lighthouse; Dusk fluttering home.',
    'Morning: everyone rehanging lanterns; the Moonmoths bowing and giggling.',
    'Lantern Town quiet again; three moths asleep in a row; Nova on her chimney.',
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
      ask: 'How should Detective Nova’s helper {name} follow the trail: shine the flashlight on the wax, or stop and listen very carefully?',
      options: [
        {
          icon: '🔦',
          label: 'Follow the wax',
          line: '{name} shines the flashlight along the wax drips.',
        },
        {
          icon: '👂',
          label: 'Listen hard',
          line: '{name} cups both ears and listens very hard.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'The Moonmoths are sorry. What should {name} say to them: “It’s okay, let’s help,” or “Next time, ask first”?',
      options: [
        {
          icon: '🤗',
          label: 'Let’s help',
          line: '“It’s okay,” says {name}. “Let’s find Dusk together.”',
        },
        {
          icon: '🙋',
          label: 'Ask first',
          line: '“Next time, ask first,” says {name} kindly. “Now let’s find Dusk.”',
        },
      ],
    },
  ],
} satisfies StarterStory;
